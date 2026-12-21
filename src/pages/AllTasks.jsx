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
  const normalizedQuery = searchQuery.trim().toLowerCase();

const displayedTasks = tasks.filter((task) => {

  const title = (task.title || '').toLowerCase();
  const description = (task.description || '').toLowerCase();

  // Search by title or description
  const matchesSearch =
    title.includes(normalizedQuery) ||
    description.includes(normalizedQuery);

  // Filter by category
  const matchesCategory =
    selectedCategory === 'All' ||
    task.category === selectedCategory;

  // Both conditions must match
  return matchesSearch && matchesCategory;
});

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

      <TaskList
  tasks={displayedTasks}
  emptyMessage="No tasks match your search or category. Try another keyword or choose All Categories."
/>
    </div>
  );
}

export default AllTasks;
