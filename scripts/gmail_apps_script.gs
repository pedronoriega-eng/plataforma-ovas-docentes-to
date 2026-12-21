/**
 * Google Apps Script — Envío automático de Insignia Digital en PDF
 * Desplegar desde la cuenta: pedro.noriega@gmail.com
 *
 * Pasos de publicación (1 sola vez, ~60 segundos):
 * 1. Abre https://script.google.com con la cuenta pedro.noriega@gmail.com.
 * 2. Crea un proyecto nuevo ("Envio Insignias OVA TO") y pega este código.
 * 3. Haz clic en Implementar > Nueva implementación > Aplicación web.
 *    - Ejecutar como: Yo (pedro.noriega@gmail.com)
 *    - Quién tiene acceso: Cualquier usuario
 * 4. Copia la URL terminada en /exec y pégala en GMAIL_WEBAPP_URL dentro de js/badge-pdf.js.
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var to = String(data.to || '').trim();
    if (!to || to.indexOf('@') === -1) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Correo inválido' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var teacherName = String(data.teacherName || 'Docente');
    var teacherDoc = String(data.teacherDoc || '');
    var badgeTitle = String(data.badgeTitle || 'Insignia Digital');
    var moduleSubtitle = String(data.moduleSubtitle || 'Formación Docente');
    var scorePct = Number(data.scorePct || 0);
    var fileName = String(data.fileName || 'Insignia_TO.pdf');
    var pdfBytes = Utilities.base64Decode(data.pdfBase64);
    var pdfBlob = Utilities.newBlob(pdfBytes, 'application/pdf', fileName);

    var subject = 'Insignia Digital Desbloqueada: ' + badgeTitle + ' | Tecnológica del Oriente';
    var body = [
      'Hola, ' + teacherName + ' (Doc. ' + teacherDoc + '):',
      '',
      '¡Felicitaciones! Has culminado satisfactoriamente el módulo "' + moduleSubtitle + '" con un puntaje de ' + scorePct + '% en la evaluación basada en evidencias.',
      '',
      'Adjunto encontrarás tu insignia digital temática "' + badgeTitle + '" en formato PDF, personalizada con tus datos.',
      '',
      'Cordialmente,',
      'Ruta de Formación Docente · Tecnológica del Oriente',
      'Vigilada Mineducación — Resolución 2680 del 5 de Agosto de 1998'
    ].join('\n');

    GmailApp.sendEmail(to, subject, body, {
      name: 'Formación Docente · Tecnológica del Oriente',
      attachments: [pdfBlob]
    });

    return ContentService.createTextOutput(JSON.stringify({ ok: true, sentTo: to }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
