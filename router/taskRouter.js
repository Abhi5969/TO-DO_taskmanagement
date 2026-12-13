const express = require('express');
const { getAddtask, postAddTask, getTasks, getEditTask, postEditTask, postDeleteTask } = require('../controller/taskController');

const taskRouter = express.Router();


taskRouter.get('/user/add-task', getAddtask);
taskRouter.post('/user/add-task', postAddTask);
taskRouter.get('/user/view-tasks', getTasks);
taskRouter.get('/user/edit-task/:task_id', getEditTask);
taskRouter.post('/user/edit-task', postEditTask);
taskRouter.post('/user/delete-task', postDeleteTask)

module.exports = taskRouter