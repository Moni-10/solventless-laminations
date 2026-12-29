/* Sends the website enquiries from your Gmail. Paste this at script.google.com; see DEPLOYMENT.md, "Enquiry e-mail".
   Do not put this file on the website. */
const TO = 'info@mohindraroto.com,second@example.com,second@example.com';
const KEY = 'PUT-YOUR-OWN-KEY-HERE';   // same as MMW_GOOGLE_RELAY_SECRET in mail-config.php

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.key !== KEY) return answer({ ok: false, error: 'key' });
    MailApp.sendEmail({ to: TO, subject: d.subject, body: d.text, htmlBody: d.html, name: d.name, replyTo: d.replyTo });
    return answer({ ok: true });
  } catch (err) {
    return answer({ ok: false, error: String(err) });
  }
}
function answer(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
/* Run this once by hand: Google asks for permission, then a test mail goes to all addresses. */
function testMail() {
  MailApp.sendEmail({ to: TO, subject: 'Test - solventlesslaminationmachines.com', body: 'The enquiry mail works.', name: 'Enquiry - solventlesslaminationmachines.com' });
}
