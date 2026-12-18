const DEFAULT_TITLE = chrome.runtime.getManifest().action.default_title;
const ERROR_BADGE_MS = 4000;
const pendingFilenames = new Map();
let clearBadgeTimer = null;

function formatDateNow() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}-${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;
}

function formatStamp(dateNow) {
  // 2026-12-18-20-24-00 -> 2026-12-18 20:24:00
  const parts = dateNow.split("-");
  if (parts.length !== 6) return dateNow;
  return `${parts[0]}-${parts[1]}-${parts[2]} ${parts[3]}:${parts[4]}:${parts[5]}`;
}

async function showError(message) {
  console.warn("[TodayWork Snap] " + message);
  await chrome.action.setBadgeBackgroundColor({ color: "#D93025" });
  await chrome.action.setBadgeText({ text: "!" });
  await chrome.action.setTitle({ title: message });
  clearTimeout(clearBadgeTimer);
  clearBadgeTimer = setTimeout(async () => {
    await chrome.action.setBadgeText({ text: "" });
    await chrome.action.setTitle({ title: DEFAULT_TITLE });
  }, ERROR_BADGE_MS);
}

chrome.downloads.onDeterminingFilename.addListener((item, suggest) => {
  if (item.byExtensionId !== chrome.runtime.id) return;
  const expected = pendingFilenames.get(item.id);
  if (expected) {
    pendingFilenames.delete(item.id);
    suggest({ filename: expected, conflictAction: "uniquify" });
    return;
  }
  suggest({ filename: `todaywork-(${formatDateNow()}).png`, conflictAction: "uniquify" });
});

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab?.id || !tab.windowId) return;

  const dateNow = formatDateNow();
  const stamp = formatStamp(dateNow);
  const filename = `todaywork-(${dateNow}).png`;

  try {
    const rawDataUrl = await chrome.tabs.captureVisibleTab(tab.windowId, { format: "png" });

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"]
    });

    const res = await chrome.tabs.sendMessage(tab.id, {
      type: "STAMP_AND_COPY",
      dataUrl: rawDataUrl,
      stamp
    });

    const finalUrl = res?.ok && res.stampedDataUrl ? res.stampedDataUrl : rawDataUrl;

    await new Promise((resolve, reject) => {
      chrome.downloads.download(
        { url: finalUrl, filename, saveAs: false },
        (downloadId) => {
          const err = chrome.runtime.lastError;
          if (err) {
            reject(new Error(err.message));
            return;
          }
          if (typeof downloadId === "number") {
            pendingFilenames.set(downloadId, filename);
          }
          resolve();
        }
      );
    });

    if (!res?.ok) {
      console.warn("Clipboard warning:", res?.error || "Copy failed");
    }
  } catch (err) {
    await showError(err?.message || String(err));
  }
});