import React, { useState } from 'react';
import './TodoList.css';



const LOCAL_STORAGE_KEY = 'react-todo-list-tasks';


const TodoList = ({ todos, setTodos }) => {
  const addTodo = (text, deadline) => {
    if (text.trim() !== '') {
      const newTodo = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        deadline: deadline || ''
      };
      setTodos([...todos, newTodo]);
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="todo-list">
      <h1>Todo List</h1>
      <AddTodoForm onAddTodo={addTodo} />
      <ul>
        {todos.map(todo => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <span
              className={`todo-text ${todo.completed ? 'completed' : ''}`}
              onClick={() => toggleTodo(todo.id)}
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                cursor: 'pointer'
              }}
            >
              {todo.text}
              {todo.deadline && (
                <span style={{
                  display: 'block',
                  fontSize: '0.9em',
                  color: '#888',
                  marginTop: 4
                }}>
                  Deadline: {todo.deadline}
                </span>
              )}
            </span>
            <button className="delete-button" onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const AddTodoForm = ({ onAddTodo }) => {
  const [inputValue, setInputValue] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTodo(inputValue, deadline);
    setInputValue('');
    setDeadline('');
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Add a new todo"
      />
      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        style={{ minWidth: 120 }}
        placeholder="Deadline"
      />
      <button type="submit">Add Todo</button>
    </form>
  );
};

export default TodoList;
