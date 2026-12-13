// @desc see:https://leetcode.com/problems/design-a-todo-list/description/

import "sort"

type todoTask struct {
	id          int
	description string
	dueDate     int
	tags        map[string]bool
	completed   bool
}

type todoEntry struct {
	userId int
	task   *todoTask
}

type TodoList struct {
	nextTaskId int
	userTasks  map[int][]*todoTask
	allTasks   map[int]todoEntry
}

func Constructor() TodoList {
	return TodoList{
		nextTaskId: 1,
		userTasks:  make(map[int][]*todoTask),
		allTasks:   make(map[int]todoEntry),
	}
}

func (this *TodoList) AddTask(userId int, taskDescription string, dueDate int, tags []string) int {
	taskId := this.nextTaskId
	this.nextTaskId++

	tagSet := make(map[string]bool, len(tags))
	for _, tag := range tags {
		tagSet[tag] = true
	}

	task := &todoTask{
		id:          taskId,
		description: taskDescription,
		dueDate:     dueDate,
		tags:        tagSet,
	}
	this.userTasks[userId] = append(this.userTasks[userId], task)
	this.allTasks[taskId] = todoEntry{userId: userId, task: task}
	return taskId
}

func (this *TodoList) queryTasks(userId int, tag string, filterByTag bool) []string {
	tasks, ok := this.userTasks[userId]
	if !ok {
		return nil
	}

	var matched []*todoTask
	for _, t := range tasks {
		if !t.completed && (!filterByTag || t.tags[tag]) {
			matched = append(matched, t)
		}
	}

	sort.Slice(matched, func(i, j int) bool {
		return matched[i].dueDate < matched[j].dueDate
	})

	res := make([]string, len(matched))
	for i, t := range matched {
		res[i] = t.description
	}
	return res
}

func (this *TodoList) GetAllTasks(userId int) []string {
	return this.queryTasks(userId, "", false)
}

func (this *TodoList) GetTasksForTag(userId int, tag string) []string {
	return this.queryTasks(userId, tag, true)
}

func (this *TodoList) CompleteTask(userId int, taskId int) {
	if entry, ok := this.allTasks[taskId]; ok && entry.userId == userId && !entry.task.completed {
		entry.task.completed = true
	}
}
