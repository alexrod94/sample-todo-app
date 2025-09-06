import axios from "axios";
import { useState } from "react";

function CreateTodo({ addTodo }) {
  const [title, setTitle] = useState("");

  const createTodo = (e) => {
    e.preventDefault();
    axios
      .post("https://jsonplaceholder.typicode.com/todos", {
        title: title,
        completed: false,
      })
      .then((res) => {
        addTodo(res.data);
        setTitle("");
      })
      .catch((error) => console.log(error));
  };

  return (
    <form onSubmit={(e) => createTodo(e)}>
      <label htmlFor="title"></label>
      <input
        className="border border-gray-300 rounded"
        type="text"
        name="title"
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="bg-black text-white rounded p-1" type="submit">
        Add new task
      </button>
    </form>
  );
}

export default CreateTodo;
