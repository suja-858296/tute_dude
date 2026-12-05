const mongoose = require('mongoose');

const toDoListSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: false,
  },
  completed: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true, });

module.exports = mongoose.model('ToDoList', toDoListSchema);
