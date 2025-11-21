# CLI Task Tracker

A simple CLI app for creating, updating and deleting tasks

## Installation

1. Basic usage

`node task-cli [command] [arg1] [arg2] ...`

2. Adding a task

`node task-cli.js add "Your task here"`

3. Updating a task

`node task-cli.js update [task_id] "Description"`

4. Deleting a task

`node task-cli.js delete [task_id]`

5. Listing tasks with filters

`node task-cli list [all / todo / done / in-progress]`