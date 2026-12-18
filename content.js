(() => {
  const TOAST_ID = "todaywork-snap-toast";

  if (globalThis.__todayworkSnapBound) return;
  globalThis.__todayworkSnapBound = true;

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg?.type !== "STAMP_AND_COPY") return;

    (async () => {
      try {
        const blob = dataUrlToPngBlob(msg.dataUrl);
        const bitmap = await createImageBitmap(blob);

        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(bitmap, 0, 0);
        bitmap.close();

        drawDateBadge(ctx, canvas.width, canvas.height, msg.stamp);

        const stampedBlob = await canvasToPngBlob(canvas);
        const stampedDataUrl = canvas.toDataURL("image/png");

        await writePngToClipboard(stampedBlob);
        showToast(`Збережено й скопійовано (${msg.stamp})`, false);

        sendResponse({ ok: true, stampedDataUrl });
      } catch (err) {
        const error = err instanceof Error ? err.message : String(err);
        showToast("Файл збережено, буфер недоступний", true);
        sendResponse({ ok: false, error });
      }
    })();

    return true;
  });

  function dataUrlToPngBlob(dataUrl) {
    const match = /^data:image\/png;base64,(.+)$/s.exec(dataUrl || "");
    if (!match) throw new Error("Invalid PNG data URL");
    const binary = atob(match[1]);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: "image/png" });
  }

  function canvasToPngBlob(canvas) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("canvas.toBlob returned null"));
      }, "image/png");
    });
  }

  function drawDateBadge(ctx, width, height, stamp) {
    const pad = 12;
    ctx.save();
    ctx.font = "600 16px system-ui, -apple-system, sans-serif";
    const textW = ctx.measureText(stamp).width;
    const boxW = textW + pad * 2;
    const boxH = 34;
    const x = Math.max(12, width - boxW - 16);
    const y = Math.max(12, height - boxH - 16);

    ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
    ctx.fillRect(x, y, boxW, boxH);
    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "middle";
    ctx.fillText(stamp, x + pad, y + boxH / 2);
    ctx.restore();
  }

  async function writePngToClipboard(blob) {
    if (!navigator.clipboard || typeof ClipboardItem !== "function") {
      throw new Error("Clipboard API unavailable");
    }

    let lastError;
    for (let i = 0; i < 5; i += 1) {
      window.focus();
      try {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        return;
      } catch (err) {
        lastError = err;
        await new Promise((r) => setTimeout(r, 60));
      }
    }
    throw lastError;
  }

  function showToast(text, isError) {
    document.getElementById(TOAST_ID)?.remove();
    const el = document.createElement("div");
    el.id = TOAST_ID;
    el.textContent = text;
    Object.assign(el.style, {
      position: "fixed",
      top: "18px",
      right: "18px",
      zIndex: "2147483647",
      padding: "9px 12px",
      borderRadius: "7px",
      background: isError ? "#b42318" : "#171717",
      color: "#fff",
      font: "500 13px/1.35 system-ui, sans-serif",
      boxShadow: "0 6px 20px rgba(0,0,0,0.22)",
      pointerEvents: "none"
    });
    (document.body || document.documentElement).append(el);
    setTimeout(() => el.remove(), 1600);
  }
})();