# [2590. 设计一个待办事项清单 (Design a Todo List) 🔒](https://leetcode.cn/problems/design-a-todo-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/design-a-todo-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-a-todo-list/description/) | 源码：[JavaScript](./2590%20Design%20a%20Todo%20List.js) · [Go](./2590%20Design%20a%20Todo%20List.go) · [Rust](./2590%20Design%20a%20Todo%20List.rs)

## 题目描述

<p>设计一个待办事项清单，用户可以添加 <strong>任务</strong> ，标记任务为 <strong>完成状态</strong> ，或获取待办任务列表。用户还可以为任务添加 <strong>标签</strong> ，并可以按照特定标签筛选任务。</p>

<p>实现 <code>TodoList</code> 类：</p>

<ul>
	<li><code>TodoList()</code> 初始化对象。</li>
	<li><code>int addTask(int userId, String taskDescription, int dueDate, List&lt;String&gt; tags)</code> 为用户 ID 为 <code>userId</code> 的用户添加一个任务，该任务的到期日期为 <code>dueDate</code>&nbsp;，附带了一个标签列表 <code>tags</code>&nbsp;。返回值为任务的 ID 。该 ID 从 <code>1</code> 开始，<strong>依次</strong> 递增。即，第一个任务的ID应为 <code>1</code> ，第二个任务的 ID 应为 <code>2</code> ，以此类推。</li>
	<li><code>List&lt;String&gt; getAllTasks(int userId)</code> 返回未标记为完成状态的 ID 为 <code>userId</code> 的用户的所有任务列表，按照到期日期排序。如果用户没有未完成的任务，则应返回一个空列表。</li>
	<li><code>List&lt;String&gt; getTasksForTag(int userId, String tag)</code> 返回 ID 为 <code>userId</code> 的用户未标记为完成状态且具有 <code>tag</code> 标签之一的所有任务列表，按照到期日期排序。如果不存在此类任务，则返回一个空列表。</li>
	<li><code>void completeTask(int userId, int taskId)</code> 仅在任务存在且 ID 为 <code>userId</code> 的用户拥有此任务且它是未完成状态时，将 ID 为 <code>taskId</code> 的任务标记为已完成状态。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>

<pre>
<strong>输入</strong>
["TodoList", "addTask", "addTask", "getAllTasks", "getAllTasks", "addTask", "getTasksForTag", "completeTask", "completeTask", "getTasksForTag", "getAllTasks"]
[[], [1, "Task1", 50, []], [1, "Task2", 100, ["P1"]], [1], [5], [1, "Task3", 30, ["P1"]], [1, "P1"], [5, 1], [1, 2], [1, "P1"], [1]]
<strong>输出</strong>
[null, 1, 2, ["Task1", "Task2"], [], 3, ["Task3", "Task2"], null, null, ["Task3"], ["Task3", "Task1"]]

<strong>解释</strong>
TodoList todoList = new TodoList(); 
todoList.addTask(1, "Task1", 50, []); // 返回1。为ID为1的用户添加一个新任务。 
todoList.addTask(1, "Task2", 100, ["P1"]); // 返回2。为ID为1的用户添加另一个任务，并给它添加标签“P1”。 
todoList.getAllTasks(1); // 返回["Task1", "Task2"]。用户1目前有两个未完成的任务。 
todoList.getAllTasks(5); // 返回[]。用户5目前没有任务。 
todoList.addTask(1, "Task3", 30, ["P1"]); // 返回3。为ID为1的用户添加另一个任务，并给它添加标签“P1”。 
todoList.getTasksForTag(1, "P1"); // 返回["Task3", "Task2"]。返回ID为1的用户未完成的带有“P1”标签的任务。 
todoList.completeTask(5, 1); // 不做任何操作，因为任务1不属于用户5。 
todoList.completeTask(1, 2); // 将任务2标记为已完成。 
todoList.getTasksForTag(1, "P1"); // 返回["Task3"]。返回ID为1的用户未完成的带有“P1”标签的任务。 
                                  // 注意，现在不包括 “Task2” ，因为它已经被标记为已完成。 
todoList.getAllTasks(1); // 返回["Task3", "Task1"]。用户1现在有两个未完成的任务。

</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= userId, taskId, dueDate &lt;= 100</code></li>
	<li><code>0 &lt;= tags.length &lt;= 100</code></li>
	<li><code>1 &lt;= taskDescription.length &lt;= 50</code></li>
	<li><code>1 &lt;= tags[i].length, tag.length &lt;= 20</code></li>
	<li>所有的&nbsp;<code>dueDate</code> 值都是唯一的。</li>
	<li>所有字符串都由小写和大写英文字母和数字组成。</li>
	<li>每个方法最多被调用 <code>100</code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 有序集合

> **思考**
>
> 待办需按用户隔离，未完成任务按截止日期升序返回，并支持按标签过滤与按编号完成。操作次数有限，线性扫描完成亦可。
>
> 用哈希表映射到每个用户的有序集合，元素为 $(\textit{due},\textit{desc},\textit{tags},id,\textit{done})$，插入按截止日期有序。查询时跳过已完成项；完成则按 $id$ 找到后打标。

我们使用哈希表 $\textit{tasks}$ 记录每个用户的任务集合，其中键为用户 ID，值为一个有序集合，按照任务的截止日期排序。另外用一个变量 $i$ 记录当前任务的 ID。

调用 $\textit{addTask}$ 方法时，我们将任务添加到对应用户的任务集合中，返回任务 ID。此操作的时间复杂度为 $O(\log n)$。

调用 $\textit{getAllTasks}$ 方法时，我们遍历对应用户的任务集合，将未完成的任务的描述添加到结果列表中，返回结果列表。此操作的时间复杂度为 $O(n)$。

调用 $\textit{getTasksForTag}$ 方法时，我们遍历对应用户的任务集合，将未完成的任务的描述添加到结果列表中，返回结果列表。此操作的时间复杂度为 $O(n)$。

调用 $\textit{completeTask}$ 方法时，我们遍历对应用户的任务集合，将任务 ID 为 $\textit{taskId}$ 的任务标记为已完成。此操作的时间复杂度为 $O(n)$。

空间复杂度 $O(n)$。其中 $n$ 为所有任务的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorted Set

> **Thinking**
>
> Tasks are per user, unfinished ones must be listed by due date, and we must filter by tag and complete by id. The operation limit allows a linear scan to complete a task.
>
> A hash map stores a sorted list per user of $(\textit{due},\textit{desc},\textit{tags},id,\textit{done})$. Insertions stay ordered by due date. Queries skip completed items; completion marks the matching id.

We use a hash table $\textit{tasks}$ to record the set of tasks for each user, where the key is the user ID and the value is a sorted set sorted by the deadline of the task. In addition, we use a variable $i$ to record the current task ID.

When calling the $\textit{addTask}$ method, we add the task to the task set of the corresponding user and return the task ID. The time complexity of this operation is $O(\log n)$.

When calling the $\textit{getAllTasks}$ method, we traverse the task set of the corresponding user and add the description of the unfinished task to the result list, and then return the result list. The time complexity of this operation is $O(n)$.

When calling the $\textit{getTasksForTag}$ method, we traverse the task set of the corresponding user and add the description of the unfinished task to the result list, and then return the result list. The time complexity of this operation is $O(n)$.

When calling the $\textit{completeTask}$ method, we traverse the task set of the corresponding user and mark the task whose task ID is $\textit{taskId}$ as completed. The time complexity of this operation is $O(n)$.

The space complexity is $O(n)$, where $n$ is the number of all tasks.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化自增 ID、用户任务表与全局任务表"]) --> A{"接收待办事项清单操作?"}
    A -->|"addTask"| B["生成递增 ID 并按截止日期插入用户集合"]
    A -->|"getAllTasks"| C["过滤该用户未完成任务并按截止日升序返回"]
    A -->|"getTasksForTag"| D["筛选未完成且包含指定标签的任务描述"]
    A -->|"completeTask"| E["核对用户归属后将任务标记为已完成"]
    B --> Z(["返回新增任务 ID 或任务描述列表"])
    C --> Z
    D --> Z
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2590 Design a Todo List.js](./2590%20Design%20a%20Todo%20List.js)

```javascript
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
```

### Go

> 源码：[2590 Design a Todo List.go](./2590%20Design%20a%20Todo%20List.go)

```go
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
```

### Rust

> 源码：[2590 Design a Todo List.rs](./2590%20Design%20a%20Todo%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/design-a-todo-list/description/

use std::collections::{HashMap, HashSet};

#[derive(Clone)]
struct Task {
    task_id: i32,
    description: String,
    tags: HashSet<String>,
    due_date: i32,
}

struct TodoList {
    /// The global task id
    id: i32,
    /// The mapping from `user_id` to `task`
    user_map: HashMap<i32, Vec<Task>>,
}

impl TodoList {
    fn new() -> Self {
        Self {
            id: 1,
            user_map: HashMap::new(),
        }
    }

    fn add_task(
        &mut self,
        user_id: i32,
        task_description: String,
        due_date: i32,
        tags: Vec<String>,
    ) -> i32 {
        if self.user_map.contains_key(&user_id) {
            // Just add the task
            self.user_map.get_mut(&user_id).unwrap().push(Task {
                task_id: self.id,
                description: task_description,
                tags: tags.into_iter().collect::<HashSet<String>>(),
                due_date,
            });
            // Increase the global id
            self.id += 1;
            return self.id - 1;
        }
        // Otherwise, create a new user
        self.user_map.insert(
            user_id,
            vec![Task {
                task_id: self.id,
                description: task_description,
                tags: tags.into_iter().collect::<HashSet<String>>(),
                due_date,
            }],
        );
        self.id += 1;
        self.id - 1
    }

    fn get_all_tasks(&self, user_id: i32) -> Vec<String> {
        if !self.user_map.contains_key(&user_id) || self.user_map.get(&user_id).unwrap().is_empty()
        {
            return vec![];
        }
        // Get the task vector
        let mut ret_vec = (*self.user_map.get(&user_id).unwrap()).clone();
        // Sort by due date
        ret_vec.sort_by(|lhs, rhs| lhs.due_date.cmp(&rhs.due_date));
        // Return the description vector
        ret_vec.into_iter().map(|x| x.description).collect()
    }

    fn get_tasks_for_tag(&self, user_id: i32, tag: String) -> Vec<String> {
        if !self.user_map.contains_key(&user_id) || self.user_map.get(&user_id).unwrap().is_empty()
        {
            return vec![];
        }
        // Get the task vector
        let mut ret_vec = (*self.user_map.get(&user_id).unwrap()).clone();
        // Sort by due date
        ret_vec.sort_by(|lhs, rhs| lhs.due_date.cmp(&rhs.due_date));
        // Return the description vector
        ret_vec
            .into_iter()
            .filter(|x| x.tags.contains(&tag))
            .map(|x| x.description)
            .collect()
    }

    fn complete_task(&mut self, user_id: i32, task_id: i32) {
        if !self.user_map.contains_key(&user_id) || self.user_map.get(&user_id).unwrap().is_empty()
        {
            return;
        }
        self.user_map
            .get_mut(&user_id)
            .unwrap()
            .retain(|x| (*x).task_id != task_id);
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2590](https://leetcode.cn/problems/design-a-todo-list/description/) · [LeetCode #2590](https://leetcode.com/problems/design-a-todo-list/description/)。
