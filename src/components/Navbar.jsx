
import { NavLink, Link } from 'react-router-dom';

import {
  BookOpen,
  CheckSquare,
  Info,
  LayoutDashboard,
  ListTodo,
  PlusCircle
} from 'lucide-react';

function Navbar() {
  return (
    <header className="navbar">

      <div className="navbar-brand">
        <BookOpen size={22} />

        <Link to="/" className="brand-link">
          Student Task Manager
        </Link>
      </div>

      <nav className="navbar-links">

        <NavLink to="/" end
          className={({ isActive }) =>
            isActive ? 'active' : ''
          }>
          <LayoutDashboard size={16} />
          Dashboard
        </NavLink>

        <NavLink to="/tasks"
          className={({ isActive }) =>
            isActive ? 'active' : ''
          }>
          <ListTodo size={16} />
          All Tasks
        </NavLink>

        <NavLink to="/add-task"
          className={({ isActive }) =>
            isActive ? 'active' : ''
          }>
          <PlusCircle size={16} />
          Add Task
        </NavLink>

        <NavLink to="/completed"
          className={({ isActive }) =>
            isActive ? 'active' : ''
          }>
          <CheckSquare size={16} />
          Completed
        </NavLink>

        <NavLink to="/about"
          className={({ isActive }) =>
            isActive ? 'active' : ''
          }>
          <Info size={16} />
          About
        </NavLink>

      </nav>

    </header>
  );
}

export default Navbar;
