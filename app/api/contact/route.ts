// /app/api/contact/route.ts

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    formData.append("access_key", "1cbc4557-1623-421b-aa23-8a40bb5be0e0");
    formData.append("from_name", "Portfolio Contact Form");
    formData.append("subject", "New Contact Form Submission");
    formData.append("redirect", ""); // Prevent redirection

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    console.log("Web3Forms response:", result);

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: result.message || "Failed to send message" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { success: false, message: "Server error, please try again later." },
      { status: 500 }
    );
  }
}
