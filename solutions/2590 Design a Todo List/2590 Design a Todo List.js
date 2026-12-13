/**
 * @desc see:https://leetcode.com/problems/design-a-todo-list/description/
 */

var TodoList = function() {
  this.nextTaskId = 1;
  this.userTasks = new Map();
  this.allTasks = new Map();
};

/**
 * @param {number} userId
 * @param {string} taskDescription
 * @param {number} dueDate
 * @param {string[]} tags
 * @return {number}
 */
TodoList.prototype.addTask = function(userId, taskDescription, dueDate, tags) {
  const taskId = this.nextTaskId++;
  const task = {
    id: taskId,
    description: taskDescription,
    dueDate: dueDate,
    tags: new Set(tags),
    completed: false
  };

  if (!this.userTasks.has(userId)) {
    this.userTasks.set(userId, []);
  }
  this.userTasks.get(userId).push(task);
  this.allTasks.set(taskId, { userId, task });

  return taskId;
};

/**
 * @param {number} userId
 * @return {string[]}
 */
TodoList.prototype.getAllTasks = function(userId) {
  if (!this.userTasks.has(userId)) {
    return [];
  }

  return this.userTasks.get(userId)
    .filter(task => !task.completed)
    .sort((a, b) => a.dueDate - b.dueDate)
    .map(task => task.description);
};

/**
 * @param {number} userId
 * @param {string} tag
 * @return {string[]}
 */
TodoList.prototype.getTasksForTag = function(userId, tag) {
  if (!this.userTasks.has(userId)) {
    return [];
  }

  return this.userTasks.get(userId)
    .filter(task => !task.completed && task.tags.has(tag))
    .sort((a, b) => a.dueDate - b.dueDate)
    .map(task => task.description);
};

/**
 * @param {number} userId
 * @param {number} taskId
 * @return {void}
 */
TodoList.prototype.completeTask = function(userId, taskId) {
  const taskInfo = this.allTasks.get(taskId);
  if (taskInfo && taskInfo.userId === userId && !taskInfo.task.completed) {
    taskInfo.task.completed = true;
  }
};
