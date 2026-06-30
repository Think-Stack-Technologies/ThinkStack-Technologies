import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, phone, motive, duration } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "thinkstacktechnologies@gmail.com",
      subject: `New Call Scheduled with ${name}`,
      text: `Name: ${name}\nPhone: ${phone}\nMotive: ${motive}\nDuration: ${duration} Minutes`,
      html: `
        <h3>New Call Request</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Motive:</strong> ${motive}</p>
        <p><strong>Duration:</strong> ${duration} Minutes</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "Call scheduled successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error scheduling call:", error);
    return NextResponse.json(
      { message: "Failed to schedule call" },
      { status: 500 }
    );
  }
}
