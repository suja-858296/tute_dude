const path = require('path');
const connectDB = require('./dataBase');
const dotenv = require('dotenv');
const express = require('express');
const cors = require('cors');
const { getAllTodos, getSingleTodos, createTodo, deleteTodo, updateTodo } = require('./controllers/toDoListController')


dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.json());

app.get('/api/todos', getAllTodos)


app.get('/api/todos/:id', getSingleTodos)// This function is for not in working state.



app.post('/api/todos', createTodo)

app.delete('/api/todos/:id', deleteTodo)

app.put('/api/todos/:id', updateTodo)





const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});