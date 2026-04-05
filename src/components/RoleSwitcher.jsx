import { useAppContext } from "../context/useAppContext";

const RoleSwitcher = () => {
  const { role, dispatch } = useAppContext();

  const handleRoleChange = (e) => {
    dispatch({ type: "SET_ROLE", payload: e.target.value });
  };

  return (
    <div className="role-switcher-card">
      <div className="role-switcher-label">
        <span>Role</span>
        <select value={role} onChange={handleRoleChange} className="role-select">
          <option value="viewer">👁️ Viewer</option>
          <option value="admin">🔧 Admin</option>
        </select>
      </div>
      <p className="role-note">
        {role === "admin"
          ? "Admin mode enables adding, editing, and exporting transactions."
          : "Viewer mode shows the dashboard in read-only mode."}
      </p>
    </div>
  );
};

export default RoleSwitcher;

