# [3408. 设计任务管理器 (Design Task Manager)](https://leetcode.cn/problems/design-task-manager/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-task-manager/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-task-manager/description/) | 源码：[JavaScript](./3408%20Design%20Task%20Manager.js) · [Go](./3408%20Design%20Task%20Manager.go) · [Rust](./3408%20Design%20Task%20Manager.rs)

## 题目描述

<p>一个任务管理器系统可以让用户管理他们的任务，每个任务有一个优先级。这个系统需要高效地处理添加、修改、执行和删除任务的操作。</p>

<p>请你设计一个&nbsp;<code>TaskManager</code>&nbsp;类：</p>

<ul>
	<li>
	<p><code>TaskManager(vector&lt;vector&lt;int&gt;&gt;&amp; tasks)</code>&nbsp;初始化任务管理器，初始化的数组格式为&nbsp;<code>[userId, taskId, priority]</code>&nbsp;，表示给 <code>userId</code>&nbsp;添加一个优先级为 <code>priority</code>&nbsp;的任务 <code>taskId</code>&nbsp;。</p>
	</li>
	<li>
	<p><code>void add(int userId, int taskId, int priority)</code>&nbsp;表示给用户 <code>userId</code>&nbsp;添加一个优先级为 <code>priority</code>&nbsp;的任务 <code>taskId</code>&nbsp;，输入 <strong>保证&nbsp;</strong><code>taskId</code>&nbsp;不在系统中。</p>
	</li>
	<li>
	<p><code>void edit(int taskId, int newPriority)</code>&nbsp;更新已经存在的任务&nbsp;<code>taskId</code>&nbsp;的优先级为&nbsp;<code>newPriority</code>&nbsp;。输入 <strong>保证</strong>&nbsp;<code>taskId</code>&nbsp;存在于系统中。</p>
	</li>
	<li>
	<p><code>void rmv(int taskId)</code>&nbsp;从系统中删除任务&nbsp;<code>taskId</code>&nbsp;。输入 <strong>保证</strong>&nbsp;<code>taskId</code>&nbsp;存在于系统中。</p>
	</li>
	<li>
	<p><code>int execTop()</code>&nbsp;执行所有用户的任务中优先级 <strong>最高</strong>&nbsp;的任务，如果有多个任务优先级相同且都为 <strong>最高</strong>&nbsp;，执行&nbsp;<code>taskId</code>&nbsp;最大的一个任务。执行完任务后，<code>taskId</code><strong>&nbsp;</strong>从系统中 <strong>删除</strong>&nbsp;。同时请你返回这个任务所属的用户&nbsp;<code>userId</code>&nbsp;。如果不存在任何任务，返回&nbsp;-1 。</p>
	</li>
</ul>

<p><strong>注意</strong> ，一个用户可能被安排多个任务。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["TaskManager", "add", "edit", "execTop", "rmv", "add", "execTop"]<br />
[[[[1, 101, 10], [2, 102, 20], [3, 103, 15]]], [4, 104, 5], [102, 8], [], [101], [5, 105, 15], []]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, null, null, 3, null, null, 5] </span></p>

<p><strong>解释：</strong></p>
TaskManager taskManager = new TaskManager([[1, 101, 10], [2, 102, 20], [3, 103, 15]]); // 分别给用户 1 ，2 和 3 初始化一个任务。<br />
taskManager.add(4, 104, 5); // 给用户 4 添加优先级为 5 的任务 104 。<br />
taskManager.edit(102, 8); // 更新任务 102 的优先级为 8 。<br />
taskManager.execTop(); // 返回 3 。执行用户 3 的任务 103 。<br />
taskManager.rmv(101); // 将系统中的任务 101 删除。<br />
taskManager.add(5, 105, 15); // 给用户 5 添加优先级为 15 的任务 105 。<br />
taskManager.execTop(); // 返回 5 。执行用户 5 的任务 105 。</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= tasks.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= userId &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= taskId &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= priority &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= newPriority &lt;= 10<sup>9</sup></code></li>
	<li><code>add</code>&nbsp;，<code>edit</code>&nbsp;，<code>rmv</code>&nbsp;和&nbsp;<code>execTop</code>&nbsp;的总操作次数 <strong>加起来</strong>&nbsp;不超过&nbsp;<code>2 * 10<sup>5</sup></code> 次。</li>
	<li>输入保证&nbsp;<code>taskId</code> 是合法的。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 有序集合

> **思考**
>
> 操作次数达 $2\times 10^5$，需要按优先级与任务编号取最大者，同时按 $\textit{taskId}$ 修改或删除。若每次 $\textit{execTop}$ 都扫描全部任务，无法满足时限。
>
> 哈希表能 $O(1)$ 找到任务的用户与优先级，但不能单独给出全局最值；堆或有序集合能维护最值，但修改时必须能定位旧元组。
>
> 因此用哈希表 $d$ 存 $\textit{taskId}\mapsto(\textit{userId},\textit{priority})$，用有序集合存 $(-\textit{priority},-\textit{taskId})$，使高优先级、大编号排在最前。增删改都先改表再同步集合， $\textit{execTop}$ 弹出集合首元即可。

我们用一个哈希表 $d$ 来存储任务信息，键为任务 ID，值为一个二元组 $(\textit{userId}, \textit{priority})$，表示该任务所属的用户 ID 以及任务的优先级。

我们用一个有序集合 $st$ 来存储当前系统中的所有任务，元素为一个二元组 $(-\textit{priority}, -\textit{taskId})$，表示任务的优先级和任务 ID 的相反数。我们将优先级和任务 ID 取相反数是为了让优先级最高且任务 ID 最大的任务在有序集合中排在最前面。

对于每个操作，我们可以按如下方式进行处理：

- **初始化**：对于每个任务 $(\textit{userId}, \textit{taskId}, \textit{priority})$，我们将其添加到哈希表 $d$ 和有序集合 $st$ 中。
- **添加任务**：将任务 $(\textit{userId}, \textit{taskId}, \textit{priority})$ 添加到哈希表 $d$ 和有序集合 $st$ 中。
- **编辑任务**：从哈希表 $d$ 中获取任务 ID 对应的用户 ID 和旧优先级，然后从有序集合 $st$ 中删除旧的任务信息，再将新的任务信息添加到哈希表 $d$ 和有序集合 $st$ 中。
- **删除任务**：从哈希表 $d$ 中获取任务 ID 对应的优先级，然后从有序集合 $st$ 中删除任务信息，并从哈希表 $d$ 中删除任务。
- **执行最高优先级任务**：如果有序集合 $st$ 为空，返回 -1。否则，从有序集合 $st$ 中取出第一个元素，获取任务 ID，然后从哈希表 $d$ 中获取对应的用户 ID，并将任务从哈希表 $d$ 和有序集合 $st$ 中删除，最后返回用户 ID。

时间复杂度方面，初始化操作需要 $O(n \log n)$ 的时间，其中 $n$ 是初始任务的数量。每个添加、编辑、删除和执行操作都需要 $O(\log m)$ 的时间，其中 $m$ 是当前系统中的任务数量。由于总操作次数不超过 $2 \times 10^5$，因此整体时间复杂度是可接受的。空间复杂度 $O(n + m)$，用于存储哈希表和有序集合。

## Solution Explanation (English)

### Solution 1: Hash Map + Ordered Set

> **Thinking**
>
> Up to $2\times 10^5$ operations require fetching the highest-priority (then highest-id) task and editing or deleting by $\textit{taskId}$. Scanning every task on $\textit{execTop}$ is too slow.
>
> A hash map finds a task's user and priority in $O(1)$ but not the global maximum. A heap or ordered set keeps the maximum, but edits must locate the old tuple.
>
> We store $\textit{taskId}\mapsto(\textit{userId},\textit{priority})$ in a hash map $d$, and $(-\textit{priority},-\textit{taskId})$ in an ordered set so the best task sits at the front. Each update touches both structures; $\textit{execTop}$ pops the first set element.

We use a hash map $d$ to store task information, where the key is the task ID and the value is a tuple $(\textit{userId}, \textit{priority})$ representing the user ID and the priority of the task.

We use an ordered set $st$ to store all tasks currently in the system, where each element is a tuple $(-\textit{priority}, -\textit{taskId})$ representing the negative priority and negative task ID. We use negative values so that the task with the highest priority and largest task ID appears first in the ordered set.

For each operation, we can process as follows:

- **Initialization**: For each task $(\textit{userId}, \textit{taskId}, \textit{priority})$, add it to the hash map $d$ and the ordered set $st$.
- **Add Task**: Add the task $(\textit{userId}, \textit{taskId}, \textit{priority})$ to the hash map $d$ and the ordered set $st$.
- **Edit Task**: Retrieve the user ID and old priority for the given task ID from the hash map $d$, remove the old task information from the ordered set $st$, then add the new task information to both the hash map and the ordered set.
- **Remove Task**: Retrieve the priority for the given task ID from the hash map $d$, remove the task information from the ordered set $st$, and delete the task from the hash map.
- **Execute Top Priority Task**: If the ordered set $st$ is empty, return -1. Otherwise, take the first element from the ordered set, get the task ID, retrieve the corresponding user ID from the hash map, and remove the task from both the hash map and the ordered set. Finally, return the user ID.

For time complexity, initialization requires $O(n \log n)$ time, where $n$ is the number of initial tasks. Each add, edit, remove, and execute operation requires $O(\log m)$ time, where $m$ is the current number of tasks in the system. Since the total number of operations does not exceed $2 \times 10^5$, the overall time complexity is acceptable. The space complexity is $O(n + m)$ for storing the hash map and ordered set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化任务映射 d 与最大堆 pq"]) --> A{"执行哪类接口操作?"}
    A -->|"add / edit"| B["更新映射 d[taskId] 并将新元组入堆 pq"]
    A -->|"rmv"| C["从映射 d 中直接删除 taskId"]
    A -->|"execTop"| D{"堆顶任务与映射 d 中记录一致?"}
    D -->|"否"| E["弹出堆顶过期条目继续循环"]
    E --> D
    D -->|"是"| F(["删除该任务并返回对应 userId，堆空返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3408 Design Task Manager.js](./3408%20Design%20Task%20Manager.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-task-manager/description/
 */

/**
 * @param {number[][]} tasks
 */
class TaskManager {
    d;
    pq;
    constructor(tasks){
        this.d = new Map();
        this.pq = new _PQ((a, b)=>{
            if (a[0] === b[0]) {
                return b[1] - a[1];
            }
            return b[0] - a[0];
        });
        for (const task of tasks){
            this.add(task[0], task[1], task[2]);
        }
    }
    add(userId, taskId, priority) {
        this.d.set(taskId, [
            userId,
            priority
        ]);
        this.pq.enqueue([
            priority,
            taskId
        ]);
    }
    edit(taskId, newPriority) {
        const e = this.d.get(taskId);
        if (!e) return;
        const userId = e[0];
        this.d.set(taskId, [
            userId,
            newPriority
        ]);
        this.pq.enqueue([
            newPriority,
            taskId
        ]);
    }
    rmv(taskId) {
        this.d.delete(taskId);
    }
    execTop() {
        while(!this.pq.isEmpty()){
            const [priority, taskId] = this.pq.dequeue();
            const e = this.d.get(taskId);
            if (e && e[1] === priority) {
                this.d.delete(taskId);
                return e[0];
            }
        }
        return -1;
    }
}

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
```

### Go

> 源码：[3408 Design Task Manager.go](./3408%20Design%20Task%20Manager.go)

```go
// @desc see:https://leetcode.com/problems/design-task-manager/description/

type TaskManager struct {
	d  map[int][2]int
	st *redblacktree.Tree[int, int]
}

func encode(priority, taskId int) int {
	return (priority << 32) | taskId
}

func comparator(a, b int) int {
	if a > b {
		return -1
	} else if a < b {
		return 1
	}
	return 0
}

func Constructor(tasks [][]int) TaskManager {
	tm := TaskManager{
		d:  make(map[int][2]int),
		st: redblacktree.NewWith[int, int](comparator),
	}
	for _, task := range tasks {
		tm.Add(task[0], task[1], task[2])
	}
	return tm
}

func (this *TaskManager) Add(userId int, taskId int, priority int) {
	this.d[taskId] = [2]int{userId, priority}
	this.st.Put(encode(priority, taskId), taskId)
}

func (this *TaskManager) Edit(taskId int, newPriority int) {
	if e, ok := this.d[taskId]; ok {
		priority := e[1]
		this.st.Remove(encode(priority, taskId))
		this.d[taskId] = [2]int{e[0], newPriority}
		this.st.Put(encode(newPriority, taskId), taskId)
	}
}

func (this *TaskManager) Rmv(taskId int) {
	if e, ok := this.d[taskId]; ok {
		priority := e[1]
		delete(this.d, taskId)
		this.st.Remove(encode(priority, taskId))
	}
}

func (this *TaskManager) ExecTop() int {
	if this.st.Empty() {
		return -1
	}
	it := this.st.Iterator()
	it.Next()
	taskId := it.Value()
	if e, ok := this.d[taskId]; ok {
		delete(this.d, taskId)
		this.st.Remove(it.Key())
		return e[0]
	}
	return -1
}

/**
 * Your TaskManager object will be instantiated and called as such:
 * obj := Constructor(tasks);
 * obj.Add(userId,taskId,priority);
 * obj.Edit(taskId,newPriority);
 * obj.Rmv(taskId);
 * param_4 := obj.ExecTop();
 */
```

### Rust

> 源码：[3408 Design Task Manager.rs](./3408%20Design%20Task%20Manager.rs)

```rust
// @desc see:https://leetcode.com/problems/design-task-manager/description/

use std::collections::{BTreeSet, HashMap};

struct TaskManager {
    tasks: HashMap<i32, (i32, i32)>,
    ordered: BTreeSet<(i32, i32)>,
}

impl TaskManager {
    fn new(tasks: Vec<Vec<i32>>) -> Self {
        let mut tm = Self {
            tasks: HashMap::new(),
            ordered: BTreeSet::new(),
        };
        for task in tasks {
            tm.add(task[0], task[1], task[2]);
        }
        tm
    }

    fn add(&mut self, user_id: i32, task_id: i32, priority: i32) {
        self.tasks.insert(task_id, (user_id, priority));
        self.ordered.insert((priority, task_id));
    }

    fn edit(&mut self, task_id: i32, new_priority: i32) {
        if let Some(&(user_id, old_priority)) = self.tasks.get(&task_id) {
            self.ordered.remove(&(old_priority, task_id));
            self.tasks.insert(task_id, (user_id, new_priority));
            self.ordered.insert((new_priority, task_id));
        }
    }

    fn rmv(&mut self, task_id: i32) {
        if let Some((_, priority)) = self.tasks.remove(&task_id) {
            self.ordered.remove(&(priority, task_id));
        }
    }

    fn exec_top(&mut self) -> i32 {
        if let Some((_, task_id)) = self.ordered.pop_last() {
            if let Some((user_id, _)) = self.tasks.remove(&task_id) {
                return user_id;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3408](https://leetcode.cn/problems/design-task-manager/description/) · [LeetCode #3408](https://leetcode.com/problems/design-task-manager/description/)。
