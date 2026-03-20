import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import React from "react";
import ContactConfirmation from "@/lib/email/ContactConfirmation";
import InternalNotification from "@/lib/email/InternalNotification";
import { trackServerEvent } from "@/lib/analytics/plausible";
import { contactSubmissionSchema } from "@/lib/validations/contact";

type RateLimitEntry = number[];

const WINDOW_MS = 60 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 3;

const memoryRateLimit = new Map<string, RateLimitEntry>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return realIp || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const history = memoryRateLimit.get(ip) ?? [];
  const freshHistory = history.filter((timestamp) => timestamp >= windowStart);

  if (freshHistory.length >= MAX_REQUESTS_PER_WINDOW) {
    memoryRateLimit.set(ip, freshHistory);
    return true;
  }

  freshHistory.push(now);
  memoryRateLimit.set(ip, freshHistory);
  return false;
}

async function verifyTurnstileToken(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    return true;
  }

  const formData = new FormData();
  formData.append("secret", secret);
  formData.append("response", token);
  formData.append("remoteip", ip);

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: formData,
    cache: "no-store",
  });

  if (!response.ok) {
    return false;
  }

  const data = (await response.json()) as { success?: boolean };
  return Boolean(data.success);
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = contactSubmissionSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const ip = getClientIp(request);

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please try again in about an hour.",
        },
        { status: 429 },
      );
    }

    const turnstileValid = await verifyTurnstileToken(data.turnstileToken, ip);

    if (!turnstileValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Captcha verification failed. Please try again.",
        },
        { status: 400 },
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceRole) {
      return NextResponse.json(
        {
          success: false,
          message: "Service temporarily unavailable. Please try again shortly.",
        },
        { status: 500 },
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceRole, {
      auth: { persistSession: false },
    });

    const ipHash = createHash("sha256").update(ip).digest("hex");

    const { error: insertError } = await supabase.from("inquiries").insert({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      visit_date: data.visitDate,
      party_size: data.partySize,
      message: data.message || null,
      source: "website",
      ip_hash: ipHash,
      metadata: {
        userAgent: request.headers.get("user-agent") ?? null,
      },
    });

    if (insertError) {
      return NextResponse.json(
        {
          success: false,
          message: "Could not save your request. Please retry in a moment.",
        },
        { status: 500 },
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const notifyEmail = process.env.RESEND_NOTIFY_EMAIL;

    if (resendApiKey && fromEmail && notifyEmail) {
      const resend = new Resend(resendApiKey);

      const formattedDate = new Date(data.visitDate).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });

      await Promise.allSettled([
        resend.emails.send({
          from: fromEmail,
          to: data.email,
          subject: "Your Green Park inquiry is received",
          react: React.createElement(ContactConfirmation, {
            name: data.name,
            visitDate: formattedDate,
            partySize: data.partySize,
          }),
        }),
        resend.emails.send({
          from: fromEmail,
          to: notifyEmail,
          subject: `New inquiry: ${data.name} (${data.partySize})`,
          react: React.createElement(InternalNotification, {
            name: data.name,
            email: data.email,
            phone: data.phone || undefined,
            visitDate: formattedDate,
            partySize: data.partySize,
            message: data.message || undefined,
            source: "website",
            submittedAt: new Date().toLocaleString("en-IN"),
          }),
        }),
      ]);
    }

    await trackServerEvent("contact_form_submitted", {
      url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://greenpark.com"}/#reserve`,
      ip,
      userAgent: request.headers.get("user-agent") ?? undefined,
      props: {
        partySize: data.partySize,
      },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 },
    );
  }
}
