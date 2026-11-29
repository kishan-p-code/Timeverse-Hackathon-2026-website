// Supabase Edge Function: send-registration-email
// Sends a registration confirmation email from tantrautsav26@gmail.com
// to the team lead with all submitted form details.
//
// Required Supabase Secrets:
//   GMAIL_USER         = tantrautsav26@gmail.com
//   GMAIL_APP_PASSWORD = <16-char Gmail App Password>

import nodemailer from "npm:nodemailer@6.9.16";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const {
      registrationId = "Recorded",
      teamName = "",
      teamLeaderName = "",
      email = "",
      mobileNumber = "",
      collegeName = "",
      numberOfMembers = 2,
      memberNames = "",
      feeAmount = 200,
    } = body ?? {};

    if (!email || !teamName || !teamLeaderName) {
      return new Response(
        JSON.stringify({ ok: false, error: "Missing required registration fields." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const gmailUser = Deno.env.get("GMAIL_USER") || "tantrautsav26@gmail.com";
    const gmailAppPassword = Deno.env.get("GMAIL_APP_PASSWORD");

    if (!gmailAppPassword) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: "GMAIL_APP_PASSWORD secret is not configured in Supabase Edge Functions.",
        }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const subject = `Timeverse Hackathon 2026 — Registration Received (${teamName})`;
    const textBody = [
      `Hello ${teamLeaderName},`,
      "",
      "Thank you for registering for Timeverse Hackathon 2026 (Tantra Utsav 2026-27)!",
      "Here are the details you submitted:",
      "",
      `Registration ID : ${registrationId}`,
      `Team Name       : ${teamName}`,
      `Team Lead       : ${teamLeaderName}`,
      `Email           : ${email}`,
      `Mobile Number   : ${mobileNumber}`,
      `College         : ${collegeName}`,
      `Team Size       : ${numberOfMembers} Members`,
      `Member Names    : ${memberNames}`,
      `Fee Payable     : Rs. ${feeAmount} (Rs. 100 per person)`,
      `Payment Status  : Pending Admin Verification`,
      "",
      "Our organizing team will verify your payment screenshot shortly.",
      "Official WhatsApp Group: https://chat.whatsapp.com/CrIOaciIDD9DcQdzLD6b3x",
      "",
      "Regards,",
      "Timeverse Hackathon Team — Tantra Utsav",
      gmailUser,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; border: 1px solid #e5e2d9; border-radius: 12px; overflow: hidden;">
        <div style="background: linear-gradient(90deg, #b45309, #0f766e); padding: 20px 24px; color: #ffffff;">
          <div style="font-size: 12px; letter-spacing: 1px; text-transform: uppercase; opacity: 0.9;">Tantra Utsav 2026–27</div>
          <h2 style="margin: 6px 0 0; font-size: 20px;">Timeverse Hackathon 2026 — Registration Received</h2>
        </div>
        <div style="padding: 24px;">
          <p style="margin-top: 0;">Hello <strong>${escapeHtml(teamLeaderName)}</strong>,</p>
          <p>Thank you for registering! Your payment screenshot has been uploaded and is currently <strong>Pending Admin Verification</strong>.</p>
          <table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e2d9; font-weight: bold;">Registration ID</td><td style="padding: 8px; border-bottom: 1px solid #e5e2d9;">${escapeHtml(registrationId)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e2d9; font-weight: bold;">Team Name</td><td style="padding: 8px; border-bottom: 1px solid #e5e2d9;">${escapeHtml(teamName)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e2d9; font-weight: bold;">Team Lead</td><td style="padding: 8px; border-bottom: 1px solid #e5e2d9;">${escapeHtml(teamLeaderName)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e2d9; font-weight: bold;">Email</td><td style="padding: 8px; border-bottom: 1px solid #e5e2d9;">${escapeHtml(email)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e2d9; font-weight: bold;">Mobile Number</td><td style="padding: 8px; border-bottom: 1px solid #e5e2d9;">${escapeHtml(mobileNumber)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e2d9; font-weight: bold;">College / University</td><td style="padding: 8px; border-bottom: 1px solid #e5e2d9;">${escapeHtml(collegeName)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e2d9; font-weight: bold;">Team Size</td><td style="padding: 8px; border-bottom: 1px solid #e5e2d9;">${escapeHtml(numberOfMembers)} Members</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e2d9; font-weight: bold;">Member Names</td><td style="padding: 8px; border-bottom: 1px solid #e5e2d9;">${escapeHtml(memberNames)}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e2d9; font-weight: bold;">Fee Amount</td><td style="padding: 8px; border-bottom: 1px solid #e5e2d9;">₹${escapeHtml(feeAmount)} (₹100 / person)</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Payment Status</td><td style="padding: 8px; color: #b45309; font-weight: bold;">Pending Admin Verification</td></tr>
          </table>
          <p style="margin-bottom: 16px;">Join the official WhatsApp group for updates and Round 1 PPT submission details:</p>
          <a href="https://chat.whatsapp.com/CrIOaciIDD9DcQdzLD6b3x" style="display: inline-block; background: #0f766e; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: bold;">Join Official WhatsApp Group</a>
          <p style="margin-top: 22px; font-size: 12px; color: #64748b;">Sent from ${escapeHtml(gmailUser)} &bull; Timeverse Hackathon 2026</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Timeverse Hackathon 2026" <${gmailUser}>`,
      to: email,
      replyTo: gmailUser,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return new Response(
      JSON.stringify({ ok: true }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: err instanceof Error ? err.message : String(err) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
