// CAPTCHA display + refresh button (same markup/classes as the old pages).
// It only shows what the parent gives it; the parent's useCaptcha() owns the code.
export default function Captcha({ id, code, shaking, onRefresh }) {
  return (
    <div className="captcha-box">
      <span className={"captcha-display" + (shaking ? " shake" : "")} id={id}>{code}</span>
      <button type="button" className="captcha-refresh" id={id + "-refresh"} aria-label="Refresh CAPTCHA" title="Refresh CAPTCHA" onClick={onRefresh}>⟳</button>
    </div>
  );
}
