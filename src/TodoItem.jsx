// src/TodoItem.jsx
import React from 'react';

// The component receives data and functions via the 'props' object
function TodoItem({ todo, onDelete, onToggle }) {
  
  // Note: We use object destructuring { todo, onDelete, onToggle } 
  // to pull the props out of the props object for cleaner code.
  
  return (
    <li key={todo.id}>
      
      {/* Checkbox calls the onToggle function passed from the parent */}
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)} // Pass the item's ID up to the parent
      />
      
      {/* Display text with conditional styling */}
      <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      
      {/* Delete button calls the onDelete function passed from the parent */}
      <button onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </li>
  );
}

export default TodoItem;