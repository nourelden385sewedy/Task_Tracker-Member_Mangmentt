import React, { useState } from "react";
import Card from "../Components/Card";
import anion from "../assets/analysis.png";
import clockicon from "../assets/clock.png";
import successicon from "../assets/completed.png";
import dangericon from "../assets/danger.png";
import TaskTable from "../Components/TaskTable";
import CreateTask from "../Popups/CreateTask";
import EditTask from "../Popups/EditTask";
import DeleteConfirmation from "../Popups/DeleteConfirmation";
import "../Styles/Pages/TaskDashboard.css";
import { useAuth } from "../contexts/AuthContext";
import { useTasks } from "../hooks/useTasks";

export default function TaskDashboard() {
  const { user } = useAuth();
  const { 
    tasks, 
    loading, 
    error, 
    filters, 
    updateFilters, 
    getTaskStats,
    createTask,
    updateTask,
    deleteTask 
  } = useTasks(user?.id);

  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [tasksPerPage] = useState(10);

  // Get task statistics
  const stats = getTaskStats();

  // Get available filter options
  const getFilterOptions = () => {
    const statuses = [...new Set(tasks.map(t => t.status))];
    const priorities = [...new Set(tasks.map(t => t.priority))];
    const assignedTo = [...new Set(tasks.map(t => t.assignedTo || t.assignedby).filter(Boolean))];
    
    return { statuses, priorities, assignedTo };
  };

  // Apply filters and pagination
  const getFilteredAndPaginatedTasks = () => {
    let filtered = tasks.filter(task => {
      const matchesSearch = !filters.search || 
        task.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        task.description.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesStatus = filters.status === 'all' || task.status === filters.status;
      const matchesPriority = filters.priority === 'all' || task.priority === filters.priority;
      const matchesAssignedTo = filters.assignedTo === 'all' || 
        (task.assignedTo || task.assignedby) === filters.assignedTo;
      
      let matchesDueDate = true;
      if (filters.dueDate !== 'all') {
        const today = new Date();
        const dueDate = new Date(task.dueDate);
        
        switch (filters.dueDate) {
          case 'overdue':
            matchesDueDate = dueDate < today && task.status !== 'Completed';
            break;
          case 'today':
            matchesDueDate = dueDate.toDateString() === today.toDateString();
            break;
          case 'this-week':
            const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
            matchesDueDate = dueDate <= weekFromNow && dueDate >= today;
            break;
          case 'this-month':
            const monthFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
            matchesDueDate = dueDate <= monthFromNow && dueDate >= today;
            break;
          case 'no-due-date':
            matchesDueDate = !task.dueDate;
            break;
        }
      }
      
      return matchesSearch && matchesStatus && matchesPriority && matchesAssignedTo && matchesDueDate;
    });

    // Apply pagination
    const startIndex = (currentPage - 1) * tasksPerPage;
    const endIndex = startIndex + tasksPerPage;
    const paginatedTasks = filtered.slice(startIndex, endIndex);
    
    return {
      filteredTasks: paginatedTasks,
      totalFiltered: filtered.length,
      totalPages: Math.ceil(filtered.length / tasksPerPage)
    };
  };

  const { filteredTasks, totalFiltered, totalPages } = getFilteredAndPaginatedTasks();

  // Handle filter changes
  const handleSearchChange = (e) => {
    updateFilters({ search: e.target.value });
    setCurrentPage(1); // Reset to first page when search changes
  };

  const handleStatusFilter = (e) => {
    const status = e.target.value === 'All Statuses' ? 'all' : e.target.value;
    updateFilters({ status });
    setCurrentPage(1);
  };

  const handlePriorityFilter = (e) => {
    const priority = e.target.value === 'All Priorities' ? 'all' : e.target.value;
    updateFilters({ priority });
    setCurrentPage(1);
  };

  const handleAssignedToFilter = (e) => {
    const assignedTo = e.target.value === 'All Assignees' ? 'all' : e.target.value;
    updateFilters({ assignedTo });
    setCurrentPage(1);
  };

  const handleDueDateFilter = (e) => {
    const dueDate = e.target.value === 'All Due Dates' ? 'all' : e.target.value;
    updateFilters({ dueDate });
    setCurrentPage(1);
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  // Handle task operations
  const handleEditTask = (task) => {
    setSelectedTask(task);
    setShowEdit(true);
  };

  const handleDeleteTask = (task) => {
    setSelectedTask(task);
    setShowDelete(true);
  };

  const handleCreateTask = async (taskData) => {
    try {
      await createTask(taskData);
      setShowCreate(false);
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      await updateTask(selectedTask.id, taskData);
      setShowEdit(false);
      setSelectedTask(null);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteTask(selectedTask.id);
      setShowDelete(false);
      setSelectedTask(null);
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading tasks...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  const filterOptions = getFilterOptions();

  return (
    <div id="taskDashboardPage">
      <div className="TitleSection">
        <h2 className="DashboardTitle">Task Dashboard</h2>
        <button
          id="btnOpenCreateTask"
          className="CreateNewTaskButton"
          onClick={() => setShowCreate(true)}
        >
          New Task
        </button>
      </div>

      <div className="CardSection">
        <Card 
          imga={anion} 
          slabel="Total Tasks" 
          num={stats.total} 
          note="" 
          bgcolor="#1565c020" 
        />
        <Card 
          imga={successicon} 
          slabel="Completed" 
          num={stats.completed} 
          note={`${stats.completionRate}% of total tasks`} 
          bgcolor="#15c01b20" 
        />
        <Card 
          imga={clockicon} 
          slabel="In Progress" 
          num={stats.inProgress} 
          note={`${stats.notStarted} not started`} 
          bgcolor="#ffff0020" 
        />
        <Card 
          imga={dangericon} 
          slabel="Attention Needed" 
          num={stats.overdue + stats.highPriority} 
          note={`${stats.overdue} overdue, ${stats.highPriority} high priority`} 
          bgcolor="#ff000020" 
        />
      </div>

      <div className="FilterSection">
        <input 
          id="taskSearchInput" 
          className="SearchBar" 
          placeholder="Search Tasks" 
          value={filters.search}
          onChange={handleSearchChange}
        />
        <select 
          id="filterStatus" 
          className="DropDownSelect"
          value={filters.status === 'all' ? 'All Statuses' : filters.status}
          onChange={handleStatusFilter}
        >
          <option>All Statuses</option>
          {filterOptions.statuses.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
        <select 
          id="filterPriority" 
          className="DropDownSelect"
          value={filters.priority === 'all' ? 'All Priorities' : filters.priority}
          onChange={handlePriorityFilter}
        >
          <option>All Priorities</option>
          {filterOptions.priorities.map(priority => (
            <option key={priority} value={priority}>{priority}</option>
          ))}
        </select>
        <select 
          id="filterAssignedTo" 
          className="DropDownSelect"
          value={filters.assignedTo === 'all' ? 'All Assignees' : filters.assignedTo}
          onChange={handleAssignedToFilter}
        >
          <option>All Assignees</option>
          {filterOptions.assignedTo.map(assignee => (
            <option key={assignee} value={assignee}>{assignee}</option>
          ))}
        </select>
        <select 
          id="filterDueDate" 
          className="DropDownSelect"
          value={filters.dueDate === 'all' ? 'All Due Dates' : filters.dueDate}
          onChange={handleDueDateFilter}
        >
          <option>All Due Dates</option>
          <option value="overdue">Overdue</option>
          <option value="today">Due Today</option>
          <option value="this-week">Due This Week</option>
          <option value="this-month">Due This Month</option>
          <option value="no-due-date">No Due Date</option>
        </select>
      </div>

      {/* Filter Info */}
      <div style={{ 
        textAlign: "center", 
        margin: "10px 0", 
        color: "#666", 
        fontSize: "14px" 
      }}>
        Showing {filteredTasks.length} of {totalFiltered} tasks
        {filters.search && ` matching "${filters.search}"`}
      </div>

      <TaskTable
        tasks={filteredTasks}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      {showCreate && (
        <CreateTask 
          onClose={() => setShowCreate(false)} 
          onSubmit={handleCreateTask}
        />
      )}
      
      {showEdit && selectedTask && (
        <EditTask 
          task={selectedTask}
          onClose={() => {
            setShowEdit(false);
            setSelectedTask(null);
          }} 
          onSubmit={handleUpdateTask}
        />
      )}
      
      {showDelete && selectedTask && (
        <DeleteConfirmation 
          task={selectedTask}
          onClose={() => {
            setShowDelete(false);
            setSelectedTask(null);
          }} 
          onConfirm={handleDeleteConfirm}
        />
      )}
    </div>
  );
}
