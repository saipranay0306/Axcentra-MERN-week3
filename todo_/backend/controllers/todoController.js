const Todo = require('../models/Todo');

exports.getTodos = async (req, res) => {
  const todos = await Todo.find({ user: req.user.id });
  res.json(todos);
};

exports.createTodo = async (req, res) => {
  const newTodo = new Todo({ task: req.body.task, user: req.user.id });
  await newTodo.save();
  res.json(newTodo);
};

exports.deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Todo removed' });
};