const fontStack = `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

type Line = { type: "title" | "text" | "divider"; content: string };

/**
 * Escapes user-supplied content before interpolating it into the HTML
 * template: without this, the `name` or `message` field of the form could
 * inject markup into an e-mail sent from our address.
 */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderShell(from: string, subject: string, lines: Line[]): string {
  const rows = lines
    .map((line) => {
      const safe = escapeHtml(line.content);
      switch (line.type) {
        case "title":
          return `<h2 style="margin:0 0 16px;font-size:18px;font-weight:700;color:#e2e8f0;">${safe}</h2>`;
        case "text":
          return `<p style="margin:0 0 6px;color:#cbd5e1;white-space:pre-wrap;">${safe}</p>`;
        case "divider":
          return `<hr style="border:none;border-top:1px solid #334155;margin:16px 0;" />`;
        default:
          return "";
      }
    })
    .join("");

  return `
    <div style="background-color:#0f172a;border:1px solid #1e293b;border-radius:10px;max-width:560px;margin:0 auto;padding:24px;font-family:${fontStack};font-size:13px;line-height:1.6;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
        <span style="width:10px;height:10px;border-radius:50%;background:#ef4444;display:inline-block;"></span>
        <span style="width:10px;height:10px;border-radius:50%;background:#eab308;display:inline-block;"></span>
        <span style="width:10px;height:10px;border-radius:50%;background:#22c55e;display:inline-block;"></span>
        <span style="margin-left:8px;color:#64748b;font-size:11px;">${escapeHtml(from)} : ${escapeHtml(subject)}</span>
      </div>
      ${rows}
    </div>
  `;
}
