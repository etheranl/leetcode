# [3683. 完成一个任务的最早时间 (Earliest Time to Finish One Task)](https://leetcode.cn/problems/earliest-time-to-finish-one-task/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/earliest-time-to-finish-one-task/description/) · [LeetCode 英文题面](https://leetcode.com/problems/earliest-time-to-finish-one-task/description/) | 源码：[JavaScript](./3683%20Earliest%20Time%20to%20Finish%20One%20Task.js) · [Go](./3683%20Earliest%20Time%20to%20Finish%20One%20Task.go) · [Rust](./3683%20Earliest%20Time%20to%20Finish%20One%20Task.rs)

## 题目描述

<p>给你一个二维整数数组 <code>tasks</code>，其中 <code>tasks[i] = [s<sub>i</sub>, t<sub>i</sub>]</code>。</p>

<p>数组中的每个 <code>[s<sub>i</sub>, t<sub>i</sub>]</code> 表示一个任务，该任务的开始时间为 <code>s<sub>i</sub></code>，完成该任务需要 <code>t<sub>i</sub></code> 个时间单位。</p>

<p>返回至少完成一个任务的最早时间。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">tasks = [[1,6],[2,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>第一个任务从时间 <code>t = 1</code> 开始，并在 <code>1 + 6 = 7</code> 时完成。第二个任务在时间 <code>t = 2</code> 开始，并在 <code>2 + 3 = 5</code> 时完成。因此，最早完成的任务在时间 5。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">tasks = [[100,100],[100,100],[100,100]]</span></p>

<p><strong>输出：</strong> <span class="example-io">200</span></p>

<p><strong>解释：</strong></p>

<p>三个任务都在时间 <code>100 + 100 = 200</code> 时完成。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= tasks.length &lt;= 100</code></li>
	<li><code>tasks[i] = [s<sub>i</sub>, t<sub>i</sub>]</code></li>
	<li><code>1 &lt;= s<sub>i</sub>, t<sub>i</sub> &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 只需完成其中一项任务，完成时刻为 $s_i+t_i$。各项独立，取最小即可。
>
> $n\le 100$，一次遍历。无需考虑顺序或并行。

我们遍历 $\textit{tasks}$ 数组，对于每个任务，计算其完成时间 $s_i + t_i$，求出所有任务完成时间的最小值，即为至少完成一个任务的最早时间。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{tasks}$ 数组的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Only one task must finish; its completion time is $s_i+t_i$. Tasks are independent, so the answer is the minimum.
>
> $n\le 100$ is a single pass. Order and parallelism do not arise.

We iterate through the $\textit{tasks}$ array and, for each task, calculate its completion time $s_i + t_i$. The minimum of all task completion times is the earliest time to finish at least one task.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the $\textit{tasks}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入任务列表 tasks"]) --> A["初始化最早完成时间 ans = +∞"]
    A --> B["遍历每个任务 [s, t]"]
    B --> C["计算任务完成时刻 s + t"]
    C --> D["更新 ans = min(ans, s + t)"]
    D --> E{"还有未遍历任务?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回最早完成时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3683 Earliest Time to Finish One Task.js](./3683%20Earliest%20Time%20to%20Finish%20One%20Task.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/earliest-time-to-finish-one-task/description/
 */

/**
 * @param {number[][]} tasks
 * @return {number}
 */
function earliestTime(tasks) {
    return Math.min(...tasks.map((task)=>task[0] + task[1]));
}
```

### Go

> 源码：[3683 Earliest Time to Finish One Task.go](./3683%20Earliest%20Time%20to%20Finish%20One%20Task.go)

```go
// @desc see:https://leetcode.com/problems/earliest-time-to-finish-one-task/description/

func earliestTime(tasks [][]int) int {
	ans := 200
	for _, task := range tasks {
		ans = min(ans, task[0]+task[1])
	}
	return ans
}
```

### Rust

> 源码：[3683 Earliest Time to Finish One Task.rs](./3683%20Earliest%20Time%20to%20Finish%20One%20Task.rs)

```rust
// @desc see:https://leetcode.com/problems/earliest-time-to-finish-one-task/description/

impl Solution {
    pub fn earliest_time(tasks: Vec<Vec<i32>>) -> i32 {
        tasks.iter().map(|task| task.iter().sum()).min().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3683](https://leetcode.cn/problems/earliest-time-to-finish-one-task/description/) · [LeetCode #3683](https://leetcode.com/problems/earliest-time-to-finish-one-task/description/)。
