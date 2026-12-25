import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await req.json();

    // TODO: Integrasikan dengan Resend atau email service lain
    // const { data, error } = await resend.emails.send({...});

    return NextResponse.json(
      { success: true, message: "Pesan terkirim" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Gagal mengirim pesan" },
      { status: 500 }
    );
  }
}
