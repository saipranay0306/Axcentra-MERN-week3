const Task = require('../models/Task');

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user });
        res.json(tasks);
    } catch (err) { res.status(500).send('Server Error'); }
};

exports.createTask = async (req, res) => {
    try {
        const newTask = new Task({
            title: req.body.title,
            user: req.user,
            image: req.file ? req.file.path : null
        });
        const task = await newTask.save();
        res.json(task);
    } catch (err) { res.status(500).send('Server Error'); }
};

exports.deleteTask = async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Task removed' });
    } catch (err) { res.status(500).send('Server Error'); }
};