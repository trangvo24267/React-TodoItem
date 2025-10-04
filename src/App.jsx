import { useState } from React;
import TodoItem from "./components/TodoItem";

function App() {
    const [todos, setTodos] = useState(["Do a thing", "Do another thing", "Build an app",]);

    function generateTodo(todo, index) {
      return <TodoItem text={todo} key={index} />
    }

    return (
    <>
      <h1>My Todo List</h1>
      {todos.map(generateTodo)} 
    </>
  )
}

export default App
