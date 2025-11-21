const fs = require('fs');
const filePath = require('./tasks-path');

const command = process.argv[2];
const args = process.argv.slice(3, process.argv.length);

const tasks = JSON.parse(fs.readFileSync(filePath));

function printTask(task) {
    console.log(`${task.description}\nat ${new Date(task.createdAt).toUTCString()}: ${task.status}\n`);
}

if (command === "add") {
    const task = {
        id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
        description: args[0].trim(),
        status: "todo",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    tasks.push(task);

    fs.writeFileSync(filePath, JSON.stringify(tasks));
    
    console.log(`Task added successfully (ID: #${task.id})`);
}

else if (command === "update") {
    const id = parseInt(args[0]);
    const description = args[1];
    
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        console.error("Task not found");
        return;
    }

    tasks[index].description = description;
    tasks[index].updatedAt = new Date().toISOString();

    fs.writeFileSync(filePath, JSON.stringify(tasks));

    console.log(`Task #${index} was updated`);
}

else if (command === "mark-done") {
    const id = parseInt(args[0]);
    const index = tasks.findIndex(t => t.id === id);

    tasks[index].status = "done";

    fs.writeFileSync(filePath, JSON.stringify(tasks));

    console.log(`Task #${id} has been completed!`);
}

else if (command === "mark-in-progress") {
    const id = parseInt(args[0]);
    const index = tasks.findIndex(t => t.id === id);

    tasks[index].status = "in-progress";

    fs.writeFileSync(filePath, JSON.stringify(tasks));

    console.log(`Task #${id} is now in progress.`);
}

else if (command === "list") {
    if (args[0] === "all") {
        for (task of tasks) {
            printTask(task);
        }
    } else {
        for (task of tasks) {
            if (task.status === args[0]) {
                printTask(task);
            }
        }
    }
}

else if (command === "delete") {
    const id = parseInt(argument);

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            tasks.splice(i, 1);
        }
    }

    fs.writeFileSync(filePath, JSON.stringify(tasks));

    console.log("Task deleted!");
}