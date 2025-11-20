const express = require("express");
const app = express();
app.use(express.json());

let todos = [
  { id: 1, task: "Learn Node", done: false }
];


app.get("/todos", (req, res) => {
  res.json(todos);
});

app.post("/todos", (req, res) => {
  const { task } = req.body;
  if (!task) {
    return res.status(400).json({ message: "Task is required" });
  }

  const newTodo = {
    id: todos.length ? todos[todos.length - 1].id + 1 : 1,
    task,
    done: false
  };

  todos.push(newTodo);

  res.status(201).json(newTodo);
});

app.patch("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const todo = todos.find(t => t.id === id);
  if (!todo) {
    return res.status(404).json({ message: "Task not found" });
  }

  todo.done = true;

  res.json({
    message: "Task updated",
    todo
  });
});


app.listen(3000, () => console.log("Server running on port 3000"));
