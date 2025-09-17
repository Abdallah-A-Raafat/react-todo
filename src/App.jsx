
import React, { useState } from 'react';
import TodoList from './components/TodoList';
import CalendarView from './components/CalendarView';
import NotesDiary from './components/NotesDiary';
import About from './components/About';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [page, setPage] = useState('about');
  // Share todos state between pages
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('react-todo-list-tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  // Keep todos in sync with localStorage and children
  const handleTodosChange = (newTodos) => {
    setTodos(newTodos);
    localStorage.setItem('react-todo-list-tasks', JSON.stringify(newTodos));
  };

  return (
    <div>
      <nav className="app-nav">
        <button
          className={`nav-btn ${page === 'about' ? 'active' : ''}`}
          onClick={() => setPage('about')}
        >
          ABOUT
        </button>
        <button
          className={`nav-btn ${page === 'todo' ? 'active' : ''}`}
          onClick={() => setPage('todo')}
        >
          TODO
        </button>
        <button
          className={`nav-btn ${page === 'calendar' ? 'active' : ''}`}
          onClick={() => setPage('calendar')}
        >
          CALENDAR
        </button>
        <button
          className={`nav-btn ${page === 'notes' ? 'active' : ''}`}
          onClick={() => setPage('notes')}
        >
          NOTES & DIARY
        </button>
      </nav>
      {page === 'about' && <About />}
      {page === 'todo' && <TodoList todos={todos} setTodos={handleTodosChange} />}
      {page === 'calendar' && <CalendarView todos={todos} />}
      {page === 'notes' && <NotesDiary />}
      <Footer />
    </div>
  );
}

export default App;
