
const Task = require('../model/task');
const crypto = require('crypto');

// add task
exports.getAddtask = (req, res) => {
    res.render('user/addTask', {
        title: 'Add Task',
        error: null
    });
}

// save tasks 
exports.postAddTask = (req, res) => {
    // console.log('Task data col form: ', req.body);
    const { task_title, task_desc, team_members, assignment_date } = req.body;
    const tid = crypto.randomUUID();
    const title = task_title;
    const desc = task_desc;
    const members = team_members;
    const assigndate = assignment_date

    const taskData = new Task(tid, title, desc, members, assigndate);
    taskData.saveTask(err => {
        if (err) {
            return res.status(400).render('user/addTask', {
                title: "Add Task",
                formData: req.body
            })
        }

    });
    console.log('task data send to json file');

    res.redirect('/user/view-tasks')

};
// view all tasks
exports.getTasks = (req, res) => {
    Task.fetchTask(tasks => {
        // console.log("Data log on controller: ", tasks);
        res.render('user/viewTask', {
            title: 'All Tasks',
            data: tasks
        })
    })
}
// edit form
exports.getEditTask = (req, res) => {
    // console.log("id from url:", req.params);

    let tid = req.params.task_id

    Task.getTaskById(tid, (err, task) => {
        // console.log('Task to be edit: ',task);

        if (err) {
            res.write("<p>Product not found</p>");
            res.end()
        }
        res.render('user/editTask', {
            title: "Edit Task",
            data: task
        })
    })
}
// edit
exports.postEditTask = (req, res) => {
    const { task_id, task_desc, team_members, completion_date } = req.body;
    Task.editTask(task_id, task_desc, team_members, completion_date, (err) => {
        if (err) {
            // return res.write('<p>error to update</p>')
            console.log(err);
        }
        res.redirect('/user/view-tasks');
    })
}

// delete

exports.postDeleteTask = (req, res) => {
    const tid = req.body.task_id;
    if (!tid) {
        console.log('Task id not found');
    }
    Task.deleteTask(tid, err => {
        if (err) {
            console.log('error to delete');
        }
        res.redirect('/user/view-tasks')
    })
}