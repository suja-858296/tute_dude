const express = require('express');
const app = express();
const PORT = 8081;
app.use(express.json());

const toDoList = [
  {
    "id": 1,
    "task": "Buy groceries",
    "completed": false
  },
  {
    "id": 2,
    "task": "Clean the house",
    "completed": true
  },
  {
    "id": 3,
    "task": "Finish coding project",
    "completed": false
  },
  {
    "id": 4,
    "task": "Read a book",
    "completed": true
  },
  {
    "id": 5,
    "task": "Exercise for 30 minutes",
    "completed": false
  }
];

app.get('/tasks', (req, res) => {
  res.send(toDoList)
})

app.get('/tasks/:id', (req, res) => {
  const task = toDoList.find(t => t.id === parseInt(req.params.id));
  if (task) {
    res.send(task);
  } else {
    res.status(404).send('Task not found.');
  }
});

app.post('/tasks', (req, res) => {
  const newTask = { id: toDoList.length + 1, task: req.body.task, completed: false };
  toDoList.push(newTask);
  res.send(`Added ${newTask.task} to the to-do list.`);
});

app.put('/tasks/:id', (req, res) => {
  const task = toDoList.find(t => t.id === parseInt(req.params.id));
  if (task) {
    task.task = req.body.task || task.task;
    task.completed = req.body.completed !== undefined ? req.body.completed : task.completed;
    res.send(`Updated task with id ${task.id}.`);
  } else {
    res.status(404).send('Task not found.');
  }
});
app.delete('/tasks/:id', (req, res) => {
  const taskIndex = toDoList.findIndex(t => t.id === parseInt(req.params.id));
  if (taskIndex !== -1) {
    const deletedTask = toDoList.splice(taskIndex, 1);
    res.send(`Deleted task with id ${deletedTask[0].id}.`);
  } else {
    res.status(404).send('Task not found.');
  }
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});