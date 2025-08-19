import React, { useState, useEffect } from "react";
import "../Styles/Pages/Members.css";
import { FaUserCircle } from "react-icons/fa";
import { MdGroups, MdOutlineApartment, MdTaskAlt } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import MembersTable from "../Components/MembersTable";
import EditUserPopup from "../Popups/EditUserPopup";
import DeleteConfirmPopup from "../Popups/DeleteConfirmPopup";
import { mockDataService } from "../services/mockDataService";
import { useAuth } from "../contexts/AuthContext";

export default function MembersDashboard() {
  const { user } = useAuth();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");

  // Popup state
  const [editUser, setEditUser] = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);

  // Load members on component mount
  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {
    try {
      setLoading(true);
      const users = await mockDataService.getUsers();
      setMembers(users);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics
  const getStats = () => {
    const total = members.length;
    const teachers = members.filter(m => m.role === 2).length;
    const students = members.filter(m => m.role === 1).length;
    const admins = members.filter(m => m.role === 3).length;
    
    const departments = [...new Set(members.map(m => m.department).filter(Boolean))];
    const avgTasks = members.length > 0 ? 
      Math.round(members.reduce((sum, m) => sum + (m.assignedTasks?.length || 0), 0) / members.length * 10) / 10 : 0;

    return {
      total,
      teachers,
      students,
      admins,
      departments: departments.length,
      avgTasks
    };
  };

  // Filter members based on search and filters
  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === "all" || member.role.toString() === roleFilter;
    const matchesDepartment = departmentFilter === "all" || member.department === departmentFilter;
    
    return matchesSearch && matchesRole && matchesDepartment;
  });

  // Handlers to open/close popups
  function openEditPopup(user) {
    setEditUser(user);
  }

  function closeEditPopup() {
    setEditUser(null);
  }

  function saveUser(updatedData) {
    console.log("Save user", updatedData);
    // TODO: Implement user update logic
    closeEditPopup();
    loadMembers(); // Reload members after update
  }

  function openDeletePopup(user) {
    setDeleteUser(user);
  }

  function closeDeletePopup() {
    setDeleteUser(null);
  }

  function confirmDelete() {
    console.log("Delete user", deleteUser);
    // TODO: Implement user deletion logic
    closeDeletePopup();
    loadMembers(); // Reload members after deletion
  }

  if (loading) {
    return <div className="loading">Loading members...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  const stats = getStats();

  return (
    <div className="members-dashboard">
      <h2 className="page-title">Members Dashboard</h2>

      {/* Stats */}
      <div className="dashboard-cards">
        <div className="card">
          <MdGroups className="card-icon blue" />
          <div>
            <div className="card-title">Total Members</div>
            <div className="card-sub">{stats.total}</div>
            <div className="card-desc">
              {stats.students} students, {stats.teachers} teachers, {stats.admins} admins
            </div>
          </div>
        </div>
        <div className="card">
          <MdOutlineApartment className="card-icon yellow" />
          <div>
            <div className="card-title">Departments</div>
            <div className="card-sub">{stats.departments}</div>
            <div className="card-desc">
              {members.filter(m => m.department).map(m => m.department).slice(0, 2).join(", ")}
              {stats.departments > 2 ? "..." : ""}
            </div>
          </div>
        </div>
        <div className="card">
          <MdTaskAlt className="card-icon green" />
          <div>
            <div className="card-title">Task Distribution</div>
            <div className="card-sub">{stats.avgTasks}</div>
            <div className="card-desc">tasks per member avg</div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="filters-row">
        <div className="search-input">
          <IoMdSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Search members..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="filter-select"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="all">All Roles</option>
          <option value="1">Student</option>
          <option value="2">Teacher</option>
          <option value="3">Administrator</option>
        </select>
        <select 
          className="filter-select"
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="all">All Departments</option>
          {[...new Set(members.map(m => m.department).filter(Boolean))].map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      {/* Members Table */}
      <MembersTable 
        members={filteredMembers}
        onEdit={openEditPopup} 
        onDelete={openDeletePopup} 
      />

      {/* Edit User Popup */}
      {editUser && (
        <EditUserPopup
          user={editUser}
          onClose={closeEditPopup}
          onSave={saveUser}
        />
      )}

      {/* Delete Confirmation Popup */}
      {deleteUser && (
        <DeleteConfirmPopup
          userName={deleteUser.name}
          onClose={closeDeletePopup}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}
