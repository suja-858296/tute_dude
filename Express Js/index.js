const express = require('express');
const app = express();
const PORT = 8081;
app.use(express.json());

const toDoList = ["Sujauddin","Student","webDevelopment"]

app.get('/', (req, res) => {
  res.send(toDoList)
})

app.post('/add', (req, res) => {
  const newItem = req.body.item;
  toDoList.push(newItem);
  res.send(`Added ${newItem} to the to-do list.`);
});

app.put('/update/:index', (req, res) => {
  const index = req.params.index;
  const updatedItem = req.body.item;
  if (index >= 0 && index < toDoList.length) {
    toDoList[index] = updatedItem;
    res.send(`Updated item at index ${index} to ${updatedItem}.`);
  } else {
    res.status(404).send('Item not found.');
  }
});

app.delete('/delete/:index', (req, res) => {
  const index = req.params.index;
  if (index >= 0 && index < toDoList.length) {
    const deletedItem = toDoList.splice(index, 1);
    res.send(`Deleted item: ${deletedItem}`);
  } else {
    res.status(404).send('Item not found.');
  }
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});