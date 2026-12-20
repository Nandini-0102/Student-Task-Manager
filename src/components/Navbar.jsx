import { Link } from 'react-router-dom';
import { BookOpen, CheckSquare, Info, LayoutDashboard, ListTodo, PlusCircle } from 'lucide-react';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <BookOpen size={18} />
        <Link to="/" className="brand-link">
          Student Task Manager
        </Link>
      </div>

      {/* TODO: Improve navigation responsiveness, active route highlighting, and mobile menu layout */}
      <nav className="navbar-links">
        <Link to="/">
          <LayoutDashboard size={15} /> Dashboard
        </Link>
        <Link to="/tasks">
          <ListTodo size={15} /> All Tasks
        </Link>
        <Link to="/add-task">
          <PlusCircle size={15} /> Add Task
        </Link>
        <Link to="/completed">
          <CheckSquare size={15} /> Completed
        </Link>
        <Link to="/about">
          <Info size={15} /> About
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
