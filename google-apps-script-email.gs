// ============================================================================
// Timeverse Hackathon 2026 - Google Apps Script Email Sender (No Supabase)
// ============================================================================
// Setup (while signed into tantrautsav26@gmail.com):
// 1. Go to https://script.google.com -> New project
// 2. Paste this entire file and Save
// 3. Click Deploy -> New deployment -> Select type: Web app
//    - Execute as: Me (tantrautsav26@gmail.com)
//    - Who has access: Anyone
// 4. Authorize Gmail permissions and copy the Web App URL (/exec)
// 5. Paste that URL into GOOGLE_SCRIPT_EMAIL_URL in supabase-config.js
// ============================================================================

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents || "{}");
    var email = String(data.email || "").trim();
    var teamName = String(data.teamName || "").trim();
    var teamLeaderName = String(data.teamLeaderName || "").trim();

    if (!email || !teamName || !teamLeaderName) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: "Missing required fields" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var registrationId = String(data.registrationId || "Recorded");
    var mobileNumber = String(data.mobileNumber || "");
    var collegeName = String(data.collegeName || "");
    var numberOfMembers = String(data.numberOfMembers || "2");
    var memberNames = String(data.memberNames || "");
    var feeAmount = String(data.feeAmount || "200");

    var subject = "Timeverse Hackathon 2026 - Registration Received (" + teamName + ")";
    var plainBody = [
      "Hello " + teamLeaderName + ",",
      "",
      "Thank you for registering for Timeverse Hackathon 2026 (Tantra Utsav 2026-27)!",
      "Here are the details you submitted:",
      "",
      "Registration ID : " + registrationId,
      "Team Name       : " + teamName,
      "Team Lead       : " + teamLeaderName,
      "Email           : " + email,
      "Mobile Number   : " + mobileNumber,
      "College         : " + collegeName,
      "Team Size       : " + numberOfMembers + " Members",
      "Member Names    : " + memberNames,
      "Fee Payable     : Rs. " + feeAmount + " (Rs. 100 per person)",
      "Payment Status  : Pending Admin Verification",
      "",
      "Our organizing team will verify your payment screenshot shortly.",
      "Official WhatsApp Group: https://chat.whatsapp.com/CrIOaciIDD9DcQdzLD6b3x",
      "",
      "Regards,",
      "Timeverse Hackathon Team - Tantra Utsav (tantrautsav26@gmail.com)"
    ].join("\n");

    var htmlBody =
      '<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1e293b;border:1px solid #e5e2d9;border-radius:12px;overflow:hidden;">' +
        '<div style="background:linear-gradient(90deg,#b45309,#0f766e);padding:20px 24px;color:#ffffff;">' +
          '<div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;opacity:0.9;">Tantra Utsav 2026-27</div>' +
          '<h2 style="margin:6px 0 0;font-size:20px;">Timeverse Hackathon 2026 - Registration Received</h2>' +
        '</div>' +
        '<div style="padding:24px;">' +
          '<p style="margin-top:0;">Hello <strong>' + escapeHtml(teamLeaderName) + '</strong>,</p>' +
          '<p>Thank you for registering! Your payment screenshot has been uploaded and is currently <strong>Pending Admin Verification</strong>.</p>' +
          '<table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">' +
            '<tr><td style="padding:8px;border-bottom:1px solid #e5e2d9;font-weight:bold;">Registration ID</td><td style="padding:8px;border-bottom:1px solid #e5e2d9;">' + escapeHtml(registrationId) + '</td></tr>' +
            '<tr><td style="padding:8px;border-bottom:1px solid #e5e2d9;font-weight:bold;">Team Name</td><td style="padding:8px;border-bottom:1px solid #e5e2d9;">' + escapeHtml(teamName) + '</td></tr>' +
            '<tr><td style="padding:8px;border-bottom:1px solid #e5e2d9;font-weight:bold;">Team Lead</td><td style="padding:8px;border-bottom:1px solid #e5e2d9;">' + escapeHtml(teamLeaderName) + '</td></tr>' +
            '<tr><td style="padding:8px;border-bottom:1px solid #e5e2d9;font-weight:bold;">Email</td><td style="padding:8px;border-bottom:1px solid #e5e2d9;">' + escapeHtml(email) + '</td></tr>' +
            '<tr><td style="padding:8px;border-bottom:1px solid #e5e2d9;font-weight:bold;">Mobile Number</td><td style="padding:8px;border-bottom:1px solid #e5e2d9;">' + escapeHtml(mobileNumber) + '</td></tr>' +
            '<tr><td style="padding:8px;border-bottom:1px solid #e5e2d9;font-weight:bold;">College / University</td><td style="padding:8px;border-bottom:1px solid #e5e2d9;">' + escapeHtml(collegeName) + '</td></tr>' +
            '<tr><td style="padding:8px;border-bottom:1px solid #e5e2d9;font-weight:bold;">Team Size</td><td style="padding:8px;border-bottom:1px solid #e5e2d9;">' + escapeHtml(numberOfMembers) + ' Members</td></tr>' +
            '<tr><td style="padding:8px;border-bottom:1px solid #e5e2d9;font-weight:bold;">Member Names</td><td style="padding:8px;border-bottom:1px solid #e5e2d9;">' + escapeHtml(memberNames) + '</td></tr>' +
            '<tr><td style="padding:8px;border-bottom:1px solid #e5e2d9;font-weight:bold;">Fee Amount</td><td style="padding:8px;border-bottom:1px solid #e5e2d9;">Rs. ' + escapeHtml(feeAmount) + ' (Rs. 100 / person)</td></tr>' +
            '<tr><td style="padding:8px;font-weight:bold;">Payment Status</td><td style="padding:8px;color:#b45309;font-weight:bold;">Pending Admin Verification</td></tr>' +
          '</table>' +
          '<p style="margin-bottom:16px;">Join the official WhatsApp group for updates and Round 1 PPT submission details:</p>' +
          '<a href="https://chat.whatsapp.com/CrIOaciIDD9DcQdzLD6b3x" style="display:inline-block;background:#0f766e;color:#ffffff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:bold;">Join Official WhatsApp Group</a>' +
          '<p style="margin-top:22px;font-size:12px;color:#64748b;">Sent from tantrautsav26@gmail.com &bull; Timeverse Hackathon 2026</p>' +
        '</div>' +
      '</div>';

    GmailApp.sendEmail(email, subject, plainBody, {
      name: "Timeverse Hackathon 2026",
      replyTo: "tantrautsav26@gmail.com",
      htmlBody: htmlBody
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
