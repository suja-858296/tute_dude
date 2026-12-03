const  toDoListModel  = require('../models/toDoListModel');


const getAllTodos = async (req, res) => {
    try {
    const todos = await toDoListModel.find({});

    if (!todos || todos.length === 0) {
       return res.status(404).json({
            success: false,
            message: 'No todos found',
        });
    }

        return res.status(200).json({
            success: true,
            data: todos
        });
     }catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
};
    


const getSingleTodos = async (req, res) => {
    const todo = await toDoListModel.findById(req.params.id);
    if (!todo) {
        return res.status(404).json({
            success: false,
            message: 'Todo not found',
        });
    }
    res.status(200).json({
        success: true,
        data: todo
    });
};

const createTodo = async (req, res) => {
    const newTodo = new toDoListModel({
        title: req.body.title,
        description: req.body.description,
        completed: Boolean(req.body.completed) || false,
    });

    const savedTodo = await newTodo.save();
    res.status(201).json({
        success: true,
        data: savedTodo
    });
};

const deleteTodo = async (req, res) => {
    const todo = await toDoListModel.findByIdAndDelete(req.params.id);
    if (!todo) {
        return res.status(404).json({
            success: false,
            message: 'Todo not found',
        });
    }
    res.status(200).json({
        success: true,
        message: 'Todo deleted successfully',
    });
};

const updateTodo = async (req, res) => {
    const todo = await toDoListModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!todo) {
        return res.status(404).json({
            success: false,
            message: 'Todo not found',
        });
    }
    res.status(200).json({
        success: true,
        data: todo
    });
};


module.exports = {
    getAllTodos,
    getSingleTodos,
    createTodo,
    deleteTodo,
    updateTodo
}


