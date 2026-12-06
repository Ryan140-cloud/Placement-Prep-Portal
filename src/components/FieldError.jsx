// Error text under a field. Keeps the old id ("<fieldId>-error") and
// the "show" class the CSS uses to display it.
export default function FieldError({ id, message }) {
  return <p className={"error-msg" + (message ? " show" : "")} id={id + "-error"}>{message}</p>;
}
