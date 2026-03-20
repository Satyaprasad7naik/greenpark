import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { newsletterSchema } from "@/lib/validations/newsletter";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = newsletterSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const supabase = createServerSupabaseClient();

    const { error } = await supabase.from("subscribers").upsert(
      {
        email: parsed.data.email,
        status: "active",
        source: "footer",
      },
      { onConflict: "email" },
    );

    if (error) {
      return NextResponse.json(
        {
          success: false,
          message: "Unable to save subscription right now.",
        },
        { status: 500 },
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    if (resendApiKey && fromEmail) {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: fromEmail,
        to: parsed.data.email,
        subject: "Welcome to Green Park Journal",
        text: "Thank you for subscribing. You will receive seasonal notes, menu launches, and special experiences from Green Park.",
      });
    }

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
