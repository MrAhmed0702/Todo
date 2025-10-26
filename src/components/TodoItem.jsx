import React, { useState } from 'react';

const TodoItem = ({ todo, deleteTodo, editTodo, toggleComplete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newValue, setNewValue] = useState(todo.task);

  return (
    <div className="flex justify-between items-center border border-gray-700 rounded p-2 my-2 w-full max-w-md">
      {isEditing ? (
        <>
          <input
            type="text"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            className="border border-gray-400 rounded px-2 py-1 text-white"
          />
          <button
            onClick={() => {
              editTodo(todo.id, newValue);
              setIsEditing(false);
            }}
            className="bg-green-500 px-3 py-1 rounded ml-2"
          >
            Save
          </button>
        </>
      ) : (
        <>
          <p
            onClick={() => toggleComplete(todo.id)}
            className={todo.completed ? "line-through text-gray-500" : ""}
          >{todo.task}</p>
          <div>
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-500 px-3 py-1 rounded mr-2"
            >
              Edit
            </button>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TodoItem;
