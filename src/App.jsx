import Todos from "./pages/Todos";
import CreateTodo from "./components/CreateTodo";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    getTodos();
  }, []);

  const getTodos = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/todos"
      );
      setTodos(response.data.slice(0, 10));
    } catch (error) {
      console.log(error);
    }
  };

  const addTodo = (data) => {
    setTodos([data, ...todos]);
  };

  const deleteTodo = (id) => {
    axios
      .delete(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then((response) => {
        const newTodos = todos.filter((todo) => todo.id !== id);
        setTodos(newTodos);
      })
      .catch((error) => console.log(error));
  };

  const modifyTodo = async (id, isCompleted) => {
    try {
      const res = await axios.put(
        `https://jsonplaceholder.typicode.com/todos/${id}`,
        {
          completed: !isCompleted,
        }
      );
      const updatedTodos = todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !isCompleted } : todo
      );
      setTodos(updatedTodos);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <CreateTodo addTodo={addTodo} />
      <Todos todos={todos} deleteTodo={deleteTodo} modifyTodo={modifyTodo} />
    </div>
  );
}

export default App;
