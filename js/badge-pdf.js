/* ============================================================================
   Generador de Insignia Digital Temática en PDF + Envío Automático Gmail
   - Genera una tarjeta PDF de insignia digital temática personalizada con
     nombre completo, documento y correo institucional.
   - Envía automáticamente el PDF adjunto al correo institucional del docente
     vía Google Apps Script Web App desplegado en pedro.noriega@gmail.com.
   ============================================================================ */

(function () {
  // URL oficial del Web App de Google Apps Script desplegado en pedro.noriega@gmail.com
  const GMAIL_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbyYl_pUZ6MyXXD_OthpKgfOFoJd1CmJOZfNU7Ge2nv2LZCswNUw4naLGrvJO_hkcIKOYQ/exec';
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
    // Tarjeta vertical limpia de insignia digital (360 x 528 pt)
    const pageW = 360;
    const pageH = 528;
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

  function loadImageAsset(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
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
    const W = 900;
    const H = 1320;
    const cx = W / 2;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Fondo blanco limpio estilo insignia vertical
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    // Franja superior delgada naranja-verde institucional
    ctx.fillStyle = '#F39200';
    ctx.fillRect(0, 0, W, 16);
    ctx.fillStyle = '#006837';
    ctx.fillRect(0, 16, W, 6);

    // Borde sutil interior
    ctx.strokeStyle = '#E6E9EE';
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 42, W - 56, H - 70);

    // 1. Logo oficial de la Tecnológica del Oriente centrado arriba
    const logoImg = (await loadImageAsset('assets/logo_teo.png')) || (await loadImageAsset('assets/logo_oficial.png'));
    if (logoImg && logoImg.naturalWidth > 0) {
      const maxLogoW = 360;
      const maxLogoH = 125;
      const scale = Math.min(maxLogoW / logoImg.naturalWidth, maxLogoH / logoImg.naturalHeight);
      const lw = Math.round(logoImg.naturalWidth * scale);
      const lh = Math.round(logoImg.naturalHeight * scale);
      ctx.drawImage(logoImg, cx - lw / 2, 74, lw, lh);
    } else {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1A1A1B';
      ctx.font = 'bold 34px "Segoe UI", Arial, sans-serif';
      ctx.fillText('TECNOLÓGICA DEL ORIENTE', cx, 145);
    }

    // Separador sutil
    ctx.strokeStyle = '#F0F2F5';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(140, 226);
    ctx.lineTo(W - 140, 226);
    ctx.stroke();

    // 2. Medalla vectorial SVG grande centrada (estilo Imagen 3)
    const svgStr = window.TO_BADGES ? window.TO_BADGES.getBadgeSvg(badgeDef.id) : '';
    const medalImg = await svgToImage(svgStr);
    if (medalImg) {
      ctx.drawImage(medalImg, cx - 220, 258, 440, 440);
    }

    // 3. Título de la insignia en verde institucional
    ctx.textAlign = 'center';
    ctx.fillStyle = '#006837';
    ctx.font = 'bold 48px "Segoe UI", Arial, sans-serif';
    const afterTitleY = wrapCanvasText(ctx, badgeDef.title, cx, 765, 760, 56);

    // 4. Subtítulo del módulo
    ctx.fillStyle = '#5C6470';
    ctx.font = '600 28px "Segoe UI", Arial, sans-serif';
    const afterSubY = wrapCanvasText(ctx, badgeDef.subtitle, cx, afterTitleY + 54, 740, 36);

    // 5. Pill de puntaje MBE en verde suave
    const pillY = afterSubY + 42;
    const pillW = 370;
    const pillH = 66;
    ctx.fillStyle = '#EAF5EE';
    ctx.fillRect(cx - pillW / 2, pillY, pillW, pillH);
    ctx.fillStyle = '#006837';
    ctx.font = 'bold 31px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`Puntaje MBE: ${scorePct}%`, cx, pillY + 44);

    // 6. Nombre completo del docente (centrado y destacado)
    const nameY = pillY + 132;
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 42px "Segoe UI", Arial, sans-serif';
    const afterNameY = wrapCanvasText(ctx, teacher.teacherName || 'Docente TO', cx, nameY, 760, 52);

    // 7. Número de documento de identidad justo debajo del nombre
    ctx.fillStyle = '#4B5563';
    ctx.font = '600 28px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`C.C. / Doc. ${teacher.teacherDoc || 'No registrado'}`, cx, afterNameY + 46);

    // 8. Pie institucional discreto
    const fecha = new Date().toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '500 21px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`Vigilada Mineducación · Emitida el ${fecha}`, cx, H - 64);
    ctx.textAlign = 'left';

    const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.94);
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
