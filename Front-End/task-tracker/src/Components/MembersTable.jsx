import React, { useState } from "react";
import "../Styles/Components/MembersTable.css";

const roleGroups = {
  "Normal User": ["Engineer", "Teacher"],
  Admin: ["Senior Teacher", "Senior Engineer"],
  "Super Admin": ["School Deputy", "School Principal"],
};

export default function MembersTable() {
  const [members, setMembers] = useState([
    {
      id: 1,
      name: "Ali Hassan",
      role: "Teacher",
      department: "Science",
      tasks: [
        { title: "Prepare syllabus", status: "In Progress", priority: "High", duedate: "2023-08-20", assignedby: "Admin" },
        { title: "Grade exams", status: "Completed", priority: "Medium", duedate: "2023-08-10", assignedby: "Admin" },
        { title: "Attend meeting", status: "Pending", priority: "Low", duedate: "2023-08-25", assignedby: "Admin" },
      ],
      joinDate: "2023-08-15",
      pfp: "https://via.placeholder.com/40",
    },
    {
      id: 2,
      name: "Sara Ahmed",
      role: "Engineer",
      department: "IT",
      tasks: [
        { title: "Fix bug #231", status: "In Progress", priority: "High", duedate: "2023-08-22", assignedby: "Manager" },
        { title: "Code review", status: "Pending", priority: "Medium", duedate: "2023-08-28", assignedby: "Manager" },
        { title: "Update docs", status: "Completed", priority: "Low", duedate: "2023-08-05", assignedby: "Manager" },
        { title: "Deploy release", status: "Pending", priority: "High", duedate: "2023-08-30", assignedby: "Manager" },
      ],
      joinDate: "2023-06-20",
      pfp: "https://via.placeholder.com/40",
    },
    {
      id: 3,
      name: "Omar Khaled",
      role: "Admin",
      department: "Management",
      tasks: [
        { title: "Organize workshop", status: "Completed", priority: "Medium", duedate: "2023-08-01", assignedby: "CEO" },
        { title: "Prepare report", status: "In Progress", priority: "High", duedate: "2023-08-18", assignedby: "CEO" },
      ],
      joinDate: "2022-12-05",
      pfp: "https://via.placeholder.com/40",
    },
  ]);

  const [editUser, setEditUser] = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);

  // Edit popup dropdown state
  const [selectedGroup, setSelectedGroup] = useState("Normal User");
  const [selectedRole, setSelectedRole] = useState("");

  function openEdit(user) {
    setEditUser(user);
    const group = Object.entries(roleGroups).find(([g, roles]) =>
      roles.includes(user.role)
    );
    if (group) {
      setSelectedGroup(group[0]);
      setSelectedRole(user.role);
    } else {
      setSelectedGroup("Normal User");
      setSelectedRole(roleGroups["Normal User"][0]);
    }
  }

  function closeEdit() {
    setEditUser(null);
  }

  function saveEdit(e) {
    e.preventDefault();
    if (!editUser) return;

    setMembers((prev) =>
      prev.map((m) =>
        m.id === editUser.id ? { ...m, role: selectedRole } : m
      )
    );
    closeEdit();
  }

  function openDelete(user) {
    setDeleteUser(user);
  }

  function closeDelete() {
    setDeleteUser(null);
  }

  function confirmDelete() {
    setMembers((prev) => prev.filter((m) => m.id !== deleteUser.id));
    closeDelete();
  }

  function handleGroupChange(e) {
    const group = e.target.value;
    setSelectedGroup(group);
    setSelectedRole(roleGroups[group][0]);
  }

  function handleRoleChange(e) {
    setSelectedRole(e.target.value);
  }

  return (
    <>
      <div className="members-table-container">
        <table className="members-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Role</th>
              <th>Department</th>
              <th>Tasks</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td className="member-cell">
                  <img src={member.pfp} alt={member.name} className="pfp" />
                  <span>{member.name}</span>
                </td>
                <td>{member.role}</td>
                <td>{member.department}</td>
                <td>{member.tasks.length}</td>
                <td>{member.joinDate}</td>
                <td className="actions-cell">
                  <button
                    className="edit-btn"
                    onClick={() => openEdit(member)}
                    type="button"
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => openDelete(member)}
                    type="button"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit User Popup */}
      {editUser && (
        <div className="modal-backdrop">
          <div
            className="modal white-modal delete-modal"
            style={{ maxWidth: 720, maxHeight: "80vh", overflowY: "auto" }}
          >
            <h3 className="delete-title">Edit User Role</h3>

            <p>
              <b>{editUser.name}</b>
            </p>

            {/* Tasks Table */}
            <div
              style={{
                marginBottom: 20,
                overflowX: "auto",
                border: "1.5px solid #d32f2f",
                borderRadius: 6,
              }}
            >
              <table
                style={{ width: "100%", borderCollapse: "collapse" }}
                className="task-table"
              >
                <thead style={{ backgroundColor: "#fee2e2" }}>
                  <tr>
                    <th style={{ padding: "8px 12px", borderBottom: "1.5px solid #d32f2f" }}>Title</th>
                    <th style={{ padding: "8px 12px", borderBottom: "1.5px solid #d32f2f" }}>Status</th>
                    <th style={{ padding: "8px 12px", borderBottom: "1.5px solid #d32f2f" }}>Priority</th>
                    <th style={{ padding: "8px 12px", borderBottom: "1.5px solid #d32f2f" }}>Due Date</th>
                    <th style={{ padding: "8px 12px", borderBottom: "1.5px solid #d32f2f" }}>Assigned By</th>
                  </tr>
                </thead>
                <tbody>
                  {editUser.tasks.map((task, i) => (
                    <tr
                      key={i}
                      style={{ borderBottom: "1px solid #fca5a5" }}
                    >
                      <td style={{ padding: "8px 12px" }}>{task.title}</td>
                      <td style={{ padding: "8px 12px" }}>
                        <span
                          style={{
                            color: "#b91c1c",
                            fontWeight: "600",
                            textTransform: "capitalize",
                          }}
                        >
                          {task.status}
                        </span>
                      </td>
                      <td style={{ padding: "8px 12px", textTransform: "capitalize" }}>
                        {task.priority}
                      </td>
                      <td style={{ padding: "8px 12px" }}>{task.duedate}</td>
                      <td style={{ padding: "8px 12px" }}>{task.assignedby}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <form onSubmit={saveEdit}>
              <label
                htmlFor="group-select"
                style={{ fontWeight: 600, display: "block", marginBottom: 6 }}
              >
                Role Group
              </label>
              <select
                id="group-select"
                value={selectedGroup}
                onChange={handleGroupChange}
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  marginBottom: 16,
                  borderRadius: 5,
                  border: "1.5px solid #d32f2f",
                  fontSize: "1rem",
                }}
              >
                {Object.keys(roleGroups).map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>

              <label
                htmlFor="role-select"
                style={{ fontWeight: 600, display: "block", marginBottom: 6 }}
              >
                Role
              </label>
              <select
                id="role-select"
                value={selectedRole}
                onChange={handleRoleChange}
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  marginBottom: 20,
                  borderRadius: 5,
                  border: "1.5px solid #d32f2f",
                  fontSize: "1rem",
                }}
              >
                {roleGroups[selectedGroup].map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 12,
                }}
              >
                <button
                  type="submit"
                  className="btn btn-danger"
                  style={{ minWidth: 80 }}
                >
                  Save
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeEdit}
                  style={{ minWidth: 80 }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Popup */}
      {deleteUser && (
        <div className="modal-backdrop">
          <div
            className="modal white-modal delete-modal"
            style={{ maxWidth: 400 }}
          >
            <h3 className="delete-title">Confirm Delete</h3>
            <p>
              Are you sure you want to delete{" "}
              <b>
                {deleteUser.name} ({deleteUser.role})
              </b>
              ? This action cannot be undone.
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 12,
                marginTop: 20,
              }}
            >
              <button
                className="btn btn-danger"
                onClick={confirmDelete}
                style={{ minWidth: 80 }}
              >
                Delete
              </button>
              <button
                className="btn btn-secondary"
                onClick={closeDelete}
                style={{ minWidth: 80 }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
