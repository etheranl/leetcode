# [2365. 任务调度器 II (Task Scheduler II)](https://leetcode.cn/problems/task-scheduler-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/task-scheduler-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/task-scheduler-ii/description/) | 源码：[JavaScript](./2365%20Task%20Scheduler%20II.js) · [Go](./2365%20Task%20Scheduler%20II.go) · [Rust](./2365%20Task%20Scheduler%20II.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的正整数数组&nbsp;<code>tasks</code>&nbsp;，表示需要 <strong>按顺序</strong>&nbsp;完成的任务，其中&nbsp;<code>tasks[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;件任务的 <strong>类型</strong>&nbsp;。</p>

<p>同时给你一个正整数&nbsp;<code>space</code>&nbsp;，表示一个任务完成&nbsp;<strong>后</strong>&nbsp;，另一个&nbsp;<strong>相同</strong>&nbsp;类型任务完成前需要间隔的&nbsp;<strong>最少</strong>&nbsp;天数。</p>

<p>在所有任务完成前的每一天，你都必须进行以下两种操作中的一种：</p>

<ul>
	<li>完成&nbsp;<code>tasks</code>&nbsp;中的下一个任务</li>
	<li>休息一天</li>
</ul>

<p>请你返回完成所有任务所需的 <strong>最少</strong>&nbsp;天数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>tasks = [1,2,1,2,3,1], space = 3
<b>输出：</b>9
<strong>解释：</strong>
9 天完成所有任务的一种方法是：
第 1 天：完成任务 0 。
第 2 天：完成任务 1 。
第 3 天：休息。
第 4 天：休息。
第 5 天：完成任务 2 。
第 6 天：完成任务 3 。
第 7 天：休息。
第 8 天：完成任务 4 。
第 9 天：完成任务 5 。
可以证明无法少于 9 天完成所有任务。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>tasks = [5,8,8,5], space = 2
<b>输出：</b>6
<strong>解释：</strong>
6 天完成所有任务的一种方法是：
第 1 天：完成任务 0 。
第 2 天：完成任务 1 。
第 3 天：休息。
第 4 天：休息。
第 5 天：完成任务 2 。
第 6 天：完成任务 3 。
可以证明无法少于 6 天完成所有任务。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= tasks.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= tasks[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= space &lt;= tasks.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 模拟

> **思考**
>
> 相同任务之间至少间隔 $\textit{space}$ 天，任务必须按给定顺序完成。 $n \le 10^5$，不能真的插入空闲日模拟日历。
>
> 哈希表记下每种任务下一次允许执行的日期。当前日加一后与该日期取最大，再把下次允许日写成 $\textit{ans}+\textit{space}+1$。

我们可以用哈希表 $\textit{day}$ 记录每个任务下一次可以被执行的时间，初始时 $\textit{day}$ 中的所有值都为 $0$，用变量 $\textit{ans}$ 记录当前时间。

遍历数组 $\textit{tasks}$，对于每个任务 $\textit{task}$，当前时间 $\textit{ans}$ 加一，表示从上一次执行任务到现在已经过去了一天，如果此时 $\textit{day}[\textit{task}] \gt \textit{ans}$，说明任务 $\textit{task}$ 需要在第 $\textit{day}[\textit{task}]$ 天才能被执行，因此我们更新当前时间 $\textit{ans} = \max(\textit{ans}, \textit{day}[\textit{task}])$。然后更新 $\textit{day}[\textit{task}]$ 的值为 $\textit{ans} + \textit{space} + 1$，表示任务 $\textit{task}$ 下一次可以被执行的时间为 $\textit{ans} + \textit{space} + 1$。

遍历结束后，将 $\textit{ans}$ 返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{tasks}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Simulation

> **Thinking**
>
> Equal tasks need at least $\textit{space}$ days between them and must run in the given order. $n \le 10^5$, so we should not insert idle days on an explicit calendar.
>
> A map stores the next allowed day of each task. Advance one day, take the max with that allowed day, then write the next allowed time as $\textit{ans}+\textit{space}+1$.

We can use a hash table $\textit{day}$ to record the next time each task can be executed. Initially, all values in $\textit{day}$ are $0$. We use a variable $\textit{ans}$ to record the current time.

We iterate through the array $\textit{tasks}$. For each task $\textit{task}$, we increment the current time $\textit{ans}$ by one, indicating that one day has passed since the last task execution. If $\textit{day}[\textit{task}] > \textit{ans}$ at this time, it means that task $\textit{task}$ can only be executed on the $\textit{day}[\textit{task}]$ day. Therefore, we update the current time $\textit{ans} = \max(\textit{ans}, \textit{day}[\textit{task}])$. Then we update the value of $\textit{day}[\textit{task}]$ to $\textit{ans} + \textit{space} + 1$, indicating that the next time task $\textit{task}$ can be executed is at $\textit{ans} + \textit{space} + 1$.

After the iteration, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{tasks}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入任务列表 tasks 与间隔 space"]) --> A["初始化最早可做日期表 day 与当前天数 ans = 0"]
    A --> B["顺序遍历每个任务 task"]
    B --> C["天数加 1, 并取 ans = max(ans, day[task])"]
    C --> D["更新该任务下次允许日 day[task] = ans + space + 1"]
    D -->|"仍有任务"| B
    D -->|"全部完成"| Z(["返回总天数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2365 Task Scheduler II.js](./2365%20Task%20Scheduler%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/task-scheduler-ii/description/
 */

/**
 * @param {number[]} tasks
 * @param {number} space
 * @return {number}
 */
function taskSchedulerII(tasks, space) {
    const day = new Map();
    let ans = 0;
    for (const task of tasks){
        ++ans;
        ans = Math.max(ans, day.get(task) ?? 0);
        day.set(task, ans + space + 1);
    }
    return ans;
}
```

### Go

> 源码：[2365 Task Scheduler II.go](./2365%20Task%20Scheduler%20II.go)

```go
// @desc see:https://leetcode.com/problems/task-scheduler-ii/description/

func taskSchedulerII(tasks []int, space int) (ans int64) {
	day := map[int]int64{}
	for _, task := range tasks {
		ans++
		if ans < day[task] {
			ans = day[task]
		}
		day[task] = ans + int64(space) + 1
	}
	return
}
```

### Rust

> 源码：[2365 Task Scheduler II.rs](./2365%20Task%20Scheduler%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/task-scheduler-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn task_scheduler_ii(tasks: Vec<i32>, space: i32) -> i64 {
        let space = u64::from(space.cast_unsigned() + 1);
        let mut prev_days = HashMap::new();
        let mut time = 0;

        for task in tasks {
            time = *prev_days
                .entry(task)
                .and_modify(|prev_day| *prev_day = time.max(*prev_day + space))
                .or_insert(time)
                + 1;
        }

        time as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2365](https://leetcode.cn/problems/task-scheduler-ii/description/) · [LeetCode #2365](https://leetcode.com/problems/task-scheduler-ii/description/)。
