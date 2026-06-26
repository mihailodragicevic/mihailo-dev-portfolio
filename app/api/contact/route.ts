import { NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT_EMAIL } from "@/lib/data";
import { prisma } from "@/lib/prisma";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { name?: string; email?: string; message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (
    !name ||
    name.length > 100 ||
    !EMAIL_RE.test(email) ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  // 1. Trajni zapis u bazu. Ovo je primarni cilj — ako ovo padne, vraćamo
  //    grešku jer poruka nije nigde sačuvana.
  try {
    await prisma.contactSubmission.create({
      data: { name, email, message },
    });
  } catch (err) {
    console.error("Database error:", err);
    return NextResponse.json({ error: "Could not save message" }, { status: 500 });
  }

  // 2. Email notifikacija. Poruka je već sačuvana u bazi, pa email tretiramo
  //    kao "best effort" — ako Resend nije podešen ili padne, i dalje
  //    vraćamo uspeh korisniku.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY nije postavljen — poruka je sačuvana, ali email nije poslat.");
    return NextResponse.json({ ok: true });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "MihailoDev <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL,
      replyTo: email,
      subject: `Nova poruka sa sajta — ${name}`,
      text: `Ime: ${name}\nEmail: ${email}\n\nPoruka:\n${message}`,
    });

    if (error) {
      console.error("Resend error:", error);
    }
  } catch (err) {
    console.error("Email send error (poruka je sačuvana u bazi):", err);
  }

  return NextResponse.json({ ok: true });
}
