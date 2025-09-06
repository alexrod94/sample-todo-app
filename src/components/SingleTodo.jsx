import React from "react";

function Todo({ todo, deleteTodo, modifyTodo }) {
  return (
    <div className="border rounded border-gray-300 p-2 m-2 flex flex-row items-center justify-between">
      <h3>{todo.title}</h3>
      {todo.completed ? (
        <span
          className="bg-green-400 text-white rounded p-1"
          onClick={() => modifyTodo(todo.id, todo.completed)}
        >
          Completed
        </span>
      ) : (
        <span
          className="bg-red-400 text-white rounded p-1"
          onClick={() => modifyTodo(todo.id, todo.completed)}
        >
          Pending
        </span>
      )}
      <p className="text-red-400 underline" onClick={() => deleteTodo(todo.id)}>
        Delete Task
      </p>
    </div>
  );
}

export default Todo;
