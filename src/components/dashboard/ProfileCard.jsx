// "Your Profile" card + the Edit Profile form (was renderProfile + setupProfileEditing).
// The parent (DashboardPage) owns "editing" so the GitHub card's
// "Add GitHub Username" button can open this form too.
import { useState, useEffect, useRef } from "react";
import { GITHUB_USERNAME_PATTERN } from "../../utils/github.js";

// The edit form. It is only MOUNTED while editing, so useState can fill it
// straight from the account each time it opens (like the old Edit click),
// with no extra effect needed.
function EditProfileForm({ account, onCancel, onSave, focusGithubTick }) {
  const [form, setForm] = useState(() => ({
    college: account.college || "",
    course: account.course || "",
    gradYear: account.gradYear || "2026",
    githubUsername: account.githubUsername || "",
  }));
  const [githubError, setGithubError] = useState("");
  // Ref to the GitHub input (replaces the old getElementById("edit-github")).
  const githubInputRef = useRef(null);

  // "Add GitHub Username" asked for focus (tick > 0): scroll to the field and
  // focus it. Runs after render, so the form is already visible.
  useEffect(() => {
    if (focusGithubTick > 0 && githubInputRef.current) {
      githubInputRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      githubInputRef.current.focus({ preventScroll: true });
    }
  }, [focusGithubTick]);

  // One change handler for every field, using the input's name.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value })); // spread: copy, then change one field
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Optional field: empty is fine, but anything typed must look
    // like a real GitHub username before we send it to the API.
    const githubUsername = form.githubUsername.trim();
    setGithubError("");
    if (githubUsername && !GITHUB_USERNAME_PATTERN.test(githubUsername)) {
      setGithubError("Use letters, numbers or single hyphens (max 39 characters).");
      return;
    }
    onSave({
      college: form.college.trim(),
      course: form.course.trim(),
      gradYear: form.gradYear,
      githubUsername,
    });
  };

  return (
    <form id="edit-profile-form" className="edit-profile-form show" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="edit-college">College</label>
        <input type="text" id="edit-college" name="college" value={form.college} onChange={handleChange} />
      </div>
      <div className="form-group">
        <label htmlFor="edit-course">Course</label>
        <input type="text" id="edit-course" name="course" value={form.course} onChange={handleChange} />
      </div>
      <div className="form-group">
        <label htmlFor="edit-year">Graduation Year</label>
        <select id="edit-year" name="gradYear" value={form.gradYear} onChange={handleChange}>
          <option value="2026">2026</option>
          <option value="2027">2027</option>
          <option value="2028">2028</option>
          <option value="2029">2029</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="edit-github">GitHub username <span className="label-optional">(optional)</span></label>
        <input type="text" id="edit-github" name="githubUsername" placeholder="e.g. octocat" autoComplete="off" spellCheck="false" maxLength={39}
          ref={githubInputRef} value={form.githubUsername} onChange={handleChange} className={githubError ? "invalid" : ""} />
        <p className={"error-msg" + (githubError ? " show" : "")} id="edit-github-error">{githubError}</p>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-sm">Save</button>
        <button type="button" className="btn btn-outline btn-sm" id="cancel-edit-btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default function ProfileCard({ account, editing, onEdit, onCancel, onSave, focusGithubTick }) {
  // [label, id, value] for the read-only view.
  const rows = [
    ["Name", "profile-name", account.fullName],
    ["Email", "profile-email", account.email],
    ["Phone", "profile-phone", account.phone],
    ["College", "profile-college", account.college],
    ["Course", "profile-course", account.course],
    ["Grad. Year", "profile-year", account.gradYear],
    ["GitHub", "profile-github", account.githubUsername || "—"],
  ];

  return (
    <div className="dash-panel profile-card">
      <h3>Your Profile</h3>

      {/* "profile-view" class added so the existing .profile-view.hide CSS rule applies */}
      <div id="profile-view" className={"profile-view" + (editing ? " hide" : "")}>
        {rows.map(([label, id, value]) => (
          <div className="profile-row" key={id}><span>{label}</span><span id={id}>{value}</span></div>
        ))}
        <button className="btn btn-outline btn-sm btn-block" id="edit-profile-btn" style={{ marginTop: "18px" }} onClick={onEdit}>Edit Profile</button>
      </div>

      {editing && (
        <EditProfileForm account={account} onCancel={onCancel} onSave={onSave} focusGithubTick={focusGithubTick} />
      )}
    </div>
  );
}
