// Cap widget (Formward captcha): serve its helper files from this site instead of
// jsDelivr, so the bot check makes no third-party request. Must load before widget.js.
// Files come from @cap.js/wasm@0.0.8 and pako@2.1.0 (checksums matched jsDelivr's).
// If Formward updates widget.js to a new wasm version, refresh js/cap/ to match.
//
// Skipped when the page is opened from disk (file://): browsers refuse fetch() on
// local files, so the widget keeps its jsDelivr defaults for local previews.
if (location.protocol !== 'file:') {
  window.CAP_CUSTOM_WASM_URL = new URL('js/cap/cap_wasm_bg.wasm', document.baseURI).href;
  window.CAP_CUSTOM_HASHWX_URL = new URL('js/cap/hashwx.wasm', document.baseURI).href;
  window.CAP_PAKO_URL = new URL('js/cap/pako_inflate.min.js', document.baseURI).href;
}
