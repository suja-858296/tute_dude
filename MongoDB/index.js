const path = require('path');
const connectDB = require('./dataBase');
const dotenv = require('dotenv');
const express = require('express');
const { getAllTodos, getSingleTodos, createTodo, deleteTodo, updateTodo } = require('./controllers/toDoListController')


dotenv.config();
connectDB();

const app = express();
PORT = 3000;
app.use(express.json());

app.get('/api/todos', getAllTodos)


app.get('/api/todos/:id', getSingleTodos)// This function is for not in working state.



app.post('/api/todos', createTodo)

app.delete('/api/todos/:id', deleteTodo)

app.put('/api/todos/:id', updateTodo)





app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}); 