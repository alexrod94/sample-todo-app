import Todo from "../components/SingleTodo";

function Todos({ todos, deleteTodo, modifyTodo }) {
  return (
    <>
      <h2 className="text-center text-2xl">List of Todos</h2>
      {todos.map((todo) => {
        return (
          <Todo
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            modifyTodo={modifyTodo}
          />
        );
      })}
    </>
  );
}

export default Todos;
