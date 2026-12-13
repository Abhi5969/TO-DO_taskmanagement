const fs = require('fs');
const path = require('path');

const fileLo = path.join(__dirname, '..', 'data', 'taskData.json');

module.exports = class Task {
    constructor(tid, title, desc, members, assignDate) {
        this.id = tid;
        this.task_title = title;
        this.task_desc = desc;
        this.team_members = members;
        this.assignment_date = assignDate;
        this.completion_date = '';
    }
    saveTask() {
        fs.readFile(fileLo, (err, fileContent) => {
            let task = [];
            try {
                if (!err) {
                    task = JSON.parse(fileContent)
                }
                // console.log('Data to be save proccess: ', task);
                const duplicateName = task.find(task => task.task_title.toLowerCase() === this.task_title.toLowerCase())
                if (duplicateName) {
                    console.log('Error: Duplicate name not allowed');

                }
                else {

                    task.push(this);
                    fs.writeFile(fileLo, JSON.stringify(task), (err) => {
                        if (err) {
                            console.log('Error to write file', err);

                        }
                        console.log('All Done');


                    })
                }

            } catch (error) {
                console.log('Error to save data', error);

            }
        })
    }
    // get all task
    static fetchTask(callback) {
        fs.readFile(fileLo, (err, fileContent) => {
            if (err) {
                callback([])
            }
            try {
                // console.log('fetch data:', JSON.parse(fileContent));
                callback(JSON.parse(fileContent))

            } catch (error) {
                console.log("Error to fetch tasks", error);

                callback([])
            }
        })
    }
    // single task
    static getTaskById(id, callback) {
        fs.readFile(fileLo, (err, fileContent) => {
            if (err) {
                return callback(err, null);
            }
            try {
                const taskArr = JSON.parse(fileContent);
                // console.log("get by id ", taskArr);

                const task = taskArr.find((task) => task.id == id);
                if (!task) {
                    console.log('task Not exists');
                    return callback(null, null)
                }
                callback(null, task)
            } catch (error) {
                callback(error, null)
            }
        })
    }
    // update
    static editTask(id, desc, members, completionDate, callback) {
        fs.readFile(fileLo, (err, fileContent) => {
            if (err) {
                return callback(err)
            }
            try {
                const taskArr = JSON.parse(fileContent);
                // console.log(taskArr);

                const index = taskArr.findIndex((task) => task.id == id);
                // console.log(index);

                if (index == -1) {
                    console.log('task not found');
                    callback(null, false)
                }
                taskArr[index].task_desc = desc;
                taskArr[index].team_members = members;
                taskArr[index].completion_date = completionDate;

                fs.writeFile(fileLo, JSON.stringify(taskArr), (err) => {
                    if (err) {
                        return callback(err)
                    }
                    console.log('Task Updated successfully');
                    callback(null, true)
                })
            } catch (error) {
                callback(error)
            }
        })
    }
    // delete
    static deleteTask(id, callback) {
        fs.readFile(fileLo, (err, fileContent) => {
            if (err) {
                return callback(err)
            }
            try {
                const taskArr = JSON.parse(fileContent);
                const index = taskArr.findIndex((task) => task.id == id)
                if (index == -1) {
                    console.log('task not found');
                    callback(null, false)
                }
                taskArr.splice(index, 1);
                fs.writeFile(fileLo, JSON.stringify(taskArr), (err) => {
                    if(err){
                        console.log('error to delete');
                        callback(err)
                    }
                    callback(null,'Task Deleted')
                })
            } catch (error) {
                return callback(error)
            }
        })
    }
}