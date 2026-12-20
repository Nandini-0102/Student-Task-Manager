import { useState } from 'react';
import { Search } from 'lucide-react';
import TaskList from '../components/TaskList';
import { TASK_CATEGORIES } from '../data/sampleTasks';
import { getTasks } from '../services/taskStorage';

function AllTasks() {
  const tasks = getTasks();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // TODO: Implement search filtering by task title/description using searchQuery
  // TODO: Implement category filtering using selectedCategory
  // TODO: Add proper empty state UI when search/filter returns no matching tasks
  const displayedTasks = tasks;

  return (
    <div className="page-container">
      <h1>All Tasks</h1>
      <p className="page-subtitle">Browse all assignments, exams, projects, and personal tasks.</p>

      <div className="filters-bar">
        <div className="filter-control">
          <label htmlFor="task-search">
            <Search size={14} /> Search
          </label>
          <input
            id="task-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or description (TODO)"
          />
        </div>

        <div className="filter-control">
          <label htmlFor="category-filter">Category</label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories (TODO)</option>
            {TASK_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <TaskList tasks={displayedTasks} />
    </div>
  );
}

export default AllTasks;
