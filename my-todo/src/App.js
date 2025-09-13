import { useState, useEffect } from "react";
import axios from "axios";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  // Fetch todos when app loads
  useEffect(() => {
    axios.get("http://localhost:5000/todos")
      .then(res => setTodos(res.data))
      .catch(err => console.error(err));
  }, []);

  // Add new todo
  const addTodo = (task) => {
    axios.post("http://localhost:5000/todos", { text: task })
      .then(res => setTodos([...todos, res.data]))
      .catch(err => console.error(err));
  };

  // Toggle complete
  const toggleTodo = (id) => {
    axios.put(`http://localhost:5000/todos/${id}`)
      .then(res => {
        setTodos(todos.map(todo =>
          todo._id === id ? res.data : todo
        ));
      })
      .catch(err => console.error(err));
  };

  // Delete todo
  const deleteTodo = (id) => {
    axios.delete(`http://localhost:5000/todos/${id}`)
      .then(() => {
        setTodos(todos.filter(todo => todo._id !== id));
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="app">
      <h1>📝 Todo List</h1>
      <TodoInput addTodo={addTodo} />
      <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
    </div>
  );
}

export default App;
