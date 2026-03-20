import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const secret = request.headers.get("x-revalidate-secret");
  const expectedSecret = process.env.SANITY_REVALIDATE_SECRET;

  if (expectedSecret && secret !== expectedSecret) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = (await request.json()) as { path?: string; tag?: string };

    if (payload.path) {
      revalidatePath(payload.path);
    }

    if (payload.tag) {
      revalidateTag(payload.tag);
    }

    revalidatePath("/");

    return NextResponse.json({ success: true, now: Date.now() });
  } catch {
    return NextResponse.json({ success: false, message: "Invalid payload" }, { status: 400 });
  }
}
