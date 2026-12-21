/* ============================================================================
   Generador de Insignia Digital Temática en PDF + Envío Automático Gmail
   - Genera una tarjeta PDF de insignia digital temática personalizada con
     nombre completo, documento y correo institucional.
   - Envía automáticamente el PDF adjunto al correo institucional del docente
     vía Google Apps Script Web App desplegado en pedro.noriega@gmail.com.
   ============================================================================ */

(function () {
  // Pega aquí la URL del Web App de Google Apps Script desplegado en pedro.noriega@gmail.com
  // (ver scripts/gmail_apps_script.gs). Mientras esté vacío, permite descarga directa del PDF.
  const GMAIL_WEBAPP_URL = '';
  const SENDER_EMAIL = 'pedro.noriega@gmail.com';

  function base64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function bytesToBase64(bytes) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function strToBytes(str) {
    const out = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) out[i] = str.charCodeAt(i) & 0xff;
    return out;
  }

  function concatUint8(arrays) {
    const total = arrays.reduce((sum, a) => sum + a.length, 0);
    const res = new Uint8Array(total);
    let offset = 0;
    for (const a of arrays) {
      res.set(a, offset);
      offset += a.length;
    }
    return res;
  }

  // Empaqueta un JPEG de alta resolución dentro de un archivo PDF 1.4 estándar
  function buildPdfFromJpeg(jpegBytes, imgW, imgH) {
    // Hoja horizontal compacta de insignia digital (600 x 420 pt)
    const pageW = 600;
    const pageH = 420;
    const chunks = [];
    const offsets = [0];
    let pos = 0;

    function push(bytes) {
      chunks.push(bytes);
      pos += bytes.length;
    }
    function pushStr(s) {
      push(strToBytes(s));
    }

    pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

    // Obj 1: Catalog
    offsets.push(pos);
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    // Obj 2: Pages
    offsets.push(pos);
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    // Obj 3: Page
    offsets.push(pos);
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] ` +
      `/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
    );

    // Obj 4: Image XObject (JPEG)
    offsets.push(pos);
    pushStr(
      `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} ` +
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
    );
    push(jpegBytes);
    pushStr('\nendstream\nendobj\n');

    // Obj 5: Content stream
    const streamCmd = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
    offsets.push(pos);
    pushStr(`5 0 obj\n<< /Length ${streamCmd.length} >>\nstream\n${streamCmd}endstream\nendobj\n`);

    // Xref
    const xrefPos = pos;
    pushStr(`xref\n0 ${offsets.length}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i < offsets.length; i++) {
      pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(
      `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`
    );

    return concatUint8(chunks);
  }

  function svgToImage(svgMarkup) {
    return new Promise((resolve) => {
      const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = String(text || '').split(/\s+/);
    let line = '';
    let curY = y;
    for (let n = 0; n < words.length; n++) {
      const test = line ? `${line} ${words[n]}` : words[n];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, curY);
        line = words[n];
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
    return curY;
  }

  async function generateBadgePdf(badgeDef, teacher, scorePct) {
    const W = 1500;
    const H = 1050;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Fondo limpio marfil
    ctx.fillStyle = '#FAF8F4';
    ctx.fillRect(0, 0, W, H);

    // Marco institucional exterior
    ctx.strokeStyle = '#F39200';
    ctx.lineWidth = 14;
    ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.strokeStyle = '#006837';
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    // Encabezado carbón con acento naranja
    ctx.fillStyle = '#1A1A1B';
    ctx.fillRect(46, 46, W - 92, 165);
    ctx.fillStyle = '#F39200';
    ctx.fillRect(46, 205, W - 92, 8);

    // Textos de encabezado
    ctx.fillStyle = '#F39200';
    ctx.font = 'bold 26px "Segoe UI", Arial, sans-serif';
    ctx.fillText('INSIGNIA DIGITAL TEMÁTICA · FORMACIÓN DOCENTE', 92, 108);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 42px "Segoe UI", Arial, sans-serif';
    ctx.fillText('TECNOLÓGICA DEL ORIENTE', 92, 162);

    ctx.fillStyle = '#A7F3D0';
    ctx.font = '600 21px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('Vigilada Mineducación · Res. 2680 de 1998', W - 92, 148);
    ctx.textAlign = 'left';

    // Panel izquierdo: Medalla SVG
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 3;
    ctx.fillRect(92, 260, 420, 620);
    ctx.strokeRect(92, 260, 420, 620);

    const svgStr = window.TO_BADGES ? window.TO_BADGES.getBadgeSvg(badgeDef.id) : '';
    const medalImg = await svgToImage(svgStr);
    if (medalImg) {
      ctx.drawImage(medalImg, 142, 310, 320, 320);
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#006837';
    ctx.font = 'bold 28px "Segoe UI", Arial, sans-serif';
    wrapCanvasText(ctx, badgeDef.title, 302, 685, 360, 36);

    ctx.fillStyle = '#5C6470';
    ctx.font = '600 20px "Segoe UI", Arial, sans-serif';
    wrapCanvasText(ctx, badgeDef.subtitle, 302, 765, 360, 28);

    // Pill de puntaje
    ctx.fillStyle = '#E9F5EE';
    ctx.fillRect(172, 808, 260, 46);
    ctx.fillStyle = '#006837';
    ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`Puntaje MBE: ${scorePct}%`, 302, 839);
    ctx.textAlign = 'left';

    // Panel derecho: Datos personalizados del docente
    const rx = 560;
    ctx.fillStyle = '#E65100';
    ctx.font = 'bold 24px "Segoe UI", Arial, sans-serif';
    ctx.fillText('OTORGADA AL DOCENTE', rx, 310);

    ctx.fillStyle = '#1A1A1B';
    ctx.font = 'bold 46px "Segoe UI", Arial, sans-serif';
    const afterNameY = wrapCanvasText(ctx, teacher.teacherName || 'Docente TO', rx, 372, 840, 56);

    ctx.fillStyle = '#006837';
    ctx.fillRect(rx, afterNameY + 20, 180, 5);

    const metaY = afterNameY + 70;
    ctx.fillStyle = '#2D3238';
    ctx.font = 'bold 25px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`Documento de identidad: ${teacher.teacherDoc || 'No registrado'}`, rx, metaY);

    ctx.fillStyle = '#4B5563';
    ctx.font = '600 23px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`Correo institucional: ${teacher.teacherEmail || 'No registrado'}`, rx, metaY + 42);

    ctx.fillStyle = '#1A1A1B';
    ctx.font = 'bold 24px "Segoe UI", Arial, sans-serif';
    ctx.fillText('Evidencia de logro:', rx, metaY + 110);

    ctx.fillStyle = '#374151';
    ctx.font = '500 22px "Segoe UI", Arial, sans-serif';
    wrapCanvasText(
      ctx,
      `${badgeDef.description} Recorrido audiovisual interactivo verificado en tiempo real y evaluación basada en evidencias aprobada.`,
      rx,
      metaY + 148,
      830,
      34
    );

    // Pie de página (reconocimiento temático digital)
    const fecha = new Date().toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    ctx.strokeStyle = '#D1D5DB';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(92, 922);
    ctx.lineTo(W - 92, 922);
    ctx.stroke();

    ctx.fillStyle = '#6B7280';
    ctx.font = '600 20px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`Emitida el ${fecha} · Bucaramanga, Colombia`, 92, 962);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#006837';
    ctx.fillText('Insignia digital de progreso formativo', W - 92, 962);
    ctx.textAlign = 'left';

    const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.92);
    const jpegB64 = jpegDataUrl.split(',')[1];
    const jpegBytes = base64ToBytes(jpegB64);
    const pdfBytes = buildPdfFromJpeg(jpegBytes, W, H);
    const pdfBlob = new Blob([pdfBytes], { type: 'application/pdf' });
    const pdfBase64 = bytesToBase64(pdfBytes);

    const safeDoc = String(teacher.teacherDoc || 'docente').replace(/[^a-zA-Z0-9_-]/g, '');
    const safeBadge = String(badgeDef.id || 'insignia').replace(/[^a-zA-Z0-9_-]/g, '');
    const fileName = `Insignia_${safeBadge}_${safeDoc}.pdf`;

    return { pdfBlob, pdfBase64, fileName };
  }

  function triggerDownload(pdfBlob, fileName) {
    const url = URL.createObjectURL(pdfBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function sendBadgeEmail(badgeDef, teacher, scorePct, pdfData) {
    const endpoint = window.TO_MAIL_ENDPOINT || GMAIL_WEBAPP_URL;
    if (!endpoint) {
      return {
        sent: false,
        reason: 'missing_endpoint',
        message: `Insignia PDF lista para ${teacher.teacherEmail}. Para activar el envío automático desde ${SENDER_EMAIL}, despliega scripts/gmail_apps_script.gs y asigna su URL en js/badge-pdf.js.`
      };
    }

    try {
      const payload = {
        to: teacher.teacherEmail,
        from: SENDER_EMAIL,
        teacherName: teacher.teacherName,
        teacherDoc: teacher.teacherDoc,
        badgeTitle: badgeDef.title,
        moduleSubtitle: badgeDef.subtitle,
        scorePct,
        fileName: pdfData.fileName,
        pdfBase64: pdfData.pdfBase64
      };
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return {
        sent: true,
        message: `Insignia en PDF enviada a ${teacher.teacherEmail} desde ${SENDER_EMAIL}.`
      };
    } catch (err) {
      return {
        sent: false,
        reason: 'network_error',
        message: `No fue posible contactar el servicio de correo (${err.message}). Puedes descargar tu insignia en PDF directamente aquí.`
      };
    }
  }

  window.TO_BADGE_PDF = {
    generateBadgePdf,
    triggerDownload,
    sendBadgeEmail,
    SENDER_EMAIL
  };
})();
