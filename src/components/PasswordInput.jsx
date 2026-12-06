// Password input + Show/Hide button (replaces setupPasswordToggles in auth.js).
// Put it inside <div className="form-group password-field"> like the old markup.
import { useState } from "react";

export default function PasswordInput({ id, name, value, onChange, className }) {
  const [visible, setVisible] = useState(false); // false = dots, true = plain text
  return (
    <>
      <input type={visible ? "text" : "password"} id={id} name={name} value={value} onChange={onChange} className={className} />
      <button type="button" className="toggle-password" onClick={() => setVisible((v) => !v)}>
        {visible ? "Hide" : "Show"}
      </button>
    </>
  );
}
