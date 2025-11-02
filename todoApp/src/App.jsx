import { useState, useEffect } from "react";
import "./compomnents/Todo.css";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [editId, setEditId] = useState("");
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState("light");


  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  function handleAdd() {
    if (!newTodo.trim()) return;

    if (editId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text: newTodo } : todo
        )
      );
      setEditId("");
      setNewTodo("");
    } else {
      setTodos([...todos, { id: Date.now(), text: newTodo }]);
      setNewTodo("");
    }
  }

  function handleDelete(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function handleEdit(id) {
    const todo = todos.find((todo) => todo.id === id);
    setEditId(id);
    setNewTodo(todo.text);
  }

 
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleAdd();
    }
  }

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`todo-container ${theme}`}>
      <div className="theme-toggle">
        <input
          type="checkbox"
          id="checkbox"
          checked={theme === "dark"}
          onChange={() => setTheme(theme === "light" ? "dark" : "light")}
        />
        <label htmlFor="checkbox" className="label small"></label>
      </div>

      <h2 className="logo">
  <img
    src={
      theme === "dark"
        ? "/src/images/edit-3-svgrepo-com (2).svg"  // dark-mode icon
        : "./src/images/edit-3-svgrepo-com.svg"       // light-mode icon
    }
    alt="Todo Logo"
  />
  Todo App
</h2>
    
        
      <div className="input-section">
        <input
          type="text"
          placeholder="Enter todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyDown={handleKeyDown} 
        />
        <button onClick={handleAdd}>{editId ? "Update" : "Add"}</button>
      </div>

      <div className="search-section">
        <input
          type="text"
          placeholder="🔍 Search todos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="todo-list">
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <div key={todo.id} className="todo-item">
              <span>{todo.text}</span>
              <div>
                <button className="edit-btn" onClick={() => handleEdit(todo.id)}>
                  ✏️ Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(todo.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-todos">No todos found.</p>
        )}
      </div>
    </div>
  );
}

export default TodoApp;
