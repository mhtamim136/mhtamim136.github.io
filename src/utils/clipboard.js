/**
 * Copies text to the clipboard using the async Clipboard API with a
 * hidden-textarea execCommand fallback for older browsers or restricted contexts.
 * Returns true when the copy succeeded.
 */
export async function copyToClipboard(text) {
  let ok;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy');
      document.body.removeChild(ta);
    } catch {
      ok = false;
    }
  }
  return Boolean(ok);
}
