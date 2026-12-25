import { NextResponse } from "next/server";
import { processContactSubmission } from "@/lib/contactSecurity";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        code: "VALIDATION_ERROR",
        error: "Malformed request payload.",
      },
      { status: 400 }
    );
  }

  const result = await processContactSubmission({
    rawBody,
    headers: request.headers,
  });

  return NextResponse.json(result.body, {
    status: result.status,
    headers: result.headers,
  });
}
