# [2432. 处理用时最长的那个任务的员工 (The Employee That Worked on the Longest Task)](https://leetcode.cn/problems/the-employee-that-worked-on-the-longest-task/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/the-employee-that-worked-on-the-longest-task/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-employee-that-worked-on-the-longest-task/description/) | 源码：[JavaScript](./2432%20The%20Employee%20That%20Worked%20on%20the%20Longest%20Task.js) · [Go](./2432%20The%20Employee%20That%20Worked%20on%20the%20Longest%20Task.go) · [Rust](./2432%20The%20Employee%20That%20Worked%20on%20the%20Longest%20Task.rs)

## 题目描述

<p>共有 <code>n</code> 位员工，每位员工都有一个从 <code>0</code> 到 <code>n - 1</code> 的唯一 id 。</p>

<p>给你一个二维整数数组 <code>logs</code> ，其中 <code>logs[i] = [id<sub>i</sub>, leaveTime<sub>i</sub>]</code> ：</p>

<ul>
	<li><code>id<sub>i</sub></code> 是处理第 <code>i</code> 个任务的员工的 id ，且</li>
	<li><code>leaveTime<sub>i</sub></code> 是员工完成第 <code>i</code> 个任务的时刻。所有 <code>leaveTime<sub>i</sub></code> 的值都是 <strong>唯一</strong> 的。</li>
</ul>

<p>注意，第 <code>i</code> 个任务在第 <code>(i - 1)</code> 个任务结束后立即开始，且第 <code>0</code> 个任务从时刻 <code>0</code> 开始。</p>

<p>返回处理用时最长的那个任务的员工的 id 。如果存在两个或多个员工同时满足，则返回几人中 <strong>最小</strong> 的 id 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 10, logs = [[0,3],[2,5],[0,9],[1,15]]
<strong>输出：</strong>1
<strong>解释：</strong>
任务 0 于时刻 0 开始，且在时刻 3 结束，共计 3 个单位时间。
任务 1 于时刻 3 开始，且在时刻 5 结束，共计 2 个单位时间。
任务 2 于时刻 5 开始，且在时刻 9 结束，共计 4 个单位时间。
任务 3 于时刻 9 开始，且在时刻 15 结束，共计 6 个单位时间。
时间最长的任务是任务 3 ，而 id 为 1 的员工是处理此任务的员工，所以返回 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 26, logs = [[1,1],[3,7],[2,12],[7,17]]
<strong>输出：</strong>3
<strong>解释：</strong>
任务 0 于时刻 0 开始，且在时刻 1 结束，共计 1 个单位时间。
任务 1 于时刻 1 开始，且在时刻 7 结束，共计 6 个单位时间。
任务 2 于时刻 7 开始，且在时刻 12 结束，共计 5 个单位时间。
任务 3 于时刻 12 开始，且在时刻 17 结束，共计 5 个单位时间。
时间最长的任务是任务 1 ，而 id 为 3 的员工是处理此任务的员工，所以返回 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 2, logs = [[0,10],[1,20]]
<strong>输出：</strong>0
<strong>解释：</strong>
任务 0 于时刻 0 开始，且在时刻 10 结束，共计 10 个单位时间。
任务 1 于时刻 10 开始，且在时刻 20 结束，共计 10 个单位时间。
时间最长的任务是任务 0 和 1 ，处理这两个任务的员工的 id 分别是 0 和 1 ，所以返回最小的 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 500</code></li>
	<li><code>1 &lt;= logs.length &lt;= 500</code></li>
	<li><code>logs[i].length == 2</code></li>
	<li><code>0 &lt;= id<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>1 &lt;= leaveTime<sub>i</sub> &lt;= 500</code></li>
	<li><code>id<sub>i</sub> != id<sub>i + 1</sub></code></li>
	<li><code>leaveTime<sub>i</sub></code> 按严格递增顺序排列</li>
</ul>

## 解题思路（中文）

### 方法一：直接遍历

> **思考**
>
> $\textit{logs}$ 按离开时间严格递增，第 $i$ 个任务的耗时即 $\textit{leaveTime}_i$ 减去上一任务离开时间。长度至多 $500$，一遍扫描即可同时维护最长耗时与对应最小 $id$。

我们用变量 $\textit{last}$ 记录上一个任务的结束时间，用变量 $mx$ 记录最长的工作时间，用变量 $\textit{ans}$ 记录工作时间最长且 $id$ 最小的员工。初始时，三个变量均为 $0$。

接下来，遍历数组 $\textit{logs}$，对于每个员工，我们将员工完成任务的时间减去上一个任务的结束时间，即可得到该员工的工作时间 $t$。如果 $mx$ 小于 $t$，或者 $mx$ 等于 $t$ 且该员工的 $id$ 小于 $\textit{ans}$，则更新 $mx$ 和 $\textit{ans}$。然后我们将 $\textit{last}$ 更新为上一个任务的结束时间加上 $t$。继续遍历，直到遍历完整个数组。

最后返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{logs}$ 的长度。

## Solution Explanation (English)

### Solution 1: Direct Traversal

> **Thinking**
>
> $\textit{logs}$ is strictly increasing by leave time, so the $i$-th task lasts $\textit{leaveTime}_i$ minus the previous leave. At most $500$ entries, one pass tracks the longest duration and the smallest id.

We use a variable $\textit{last}$ to record the end time of the last task, a variable $mx$ to record the longest working time, and a variable $\textit{ans}$ to record the employee with the longest working time and the smallest $id$. Initially, all three variables are $0$.

Next, we traverse the array $\textit{logs}$. For each employee, we subtract the end time of the last task from the time the employee completes the task to get the working time $t$ of this employee. If $mx$ is less than $t$, or $mx$ equals $t$ and the $id$ of this employee is less than $\textit{ans}$, then we update $mx$ and $\textit{ans}$. Then we update $\textit{last}$ to be the end time of the last task plus $t$. Continue to traverse until the entire array is traversed.

Finally, return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{logs}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入任务日志 logs"]) --> A["初始化 last = 0、最大耗时 mx = 0、答案 ans = 0"]
    A --> B["顺序遍历每条记录 [uid, leaveTime]"]
    B --> C["计算耗时 t = leaveTime - last，更新 last = leaveTime"]
    C --> D{"t 大于 mx，或 t == mx 且 uid 小于 ans?"}
    D -->|"是"| E["更新最长耗时 mx = t 与最小员工编号 ans = uid"]
    D -->|"否"| F["保持原最优记录"]
    E --> Z(["遍历结束，返回员工编号 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2432 The Employee That Worked on the Longest Task.js](./2432%20The%20Employee%20That%20Worked%20on%20the%20Longest%20Task.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-employee-that-worked-on-the-longest-task/description/
 */

/**
 * @param {number} n
 * @param {number[][]} logs
 * @return {number}
 */
function hardestWorker(n, logs) {
    let [ans, mx, last] = [
        0,
        0,
        0
    ];
    for (let [uid, t] of logs){
        t -= last;
        if (mx < t || mx == t && ans > uid) {
            ans = uid;
            mx = t;
        }
        last += t;
    }
    return ans;
}
```

### Go

> 源码：[2432 The Employee That Worked on the Longest Task.go](./2432%20The%20Employee%20That%20Worked%20on%20the%20Longest%20Task.go)

```go
// @desc see:https://leetcode.com/problems/the-employee-that-worked-on-the-longest-task/description/

func hardestWorker(n int, logs [][]int) (ans int) {
	var mx, last int
	for _, log := range logs {
		uid, t := log[0], log[1]
		t -= last
		if mx < t || (mx == t && uid < ans) {
			mx = t
			ans = uid
		}
		last += t
	}
	return
}
```

### Rust

> 源码：[2432 The Employee That Worked on the Longest Task.rs](./2432%20The%20Employee%20That%20Worked%20on%20the%20Longest%20Task.rs)

```rust
// @desc see:https://leetcode.com/problems/the-employee-that-worked-on-the-longest-task/description/

impl Solution {
    pub fn hardest_worker(n: i32, logs: Vec<Vec<i32>>) -> i32 {
        let mut res = 0;
        let mut max = 0;
        let mut pre = 0;
        for log in logs.iter() {
            let t = log[1] - pre;
            if t > max || (t == max && res > log[0]) {
                res = log[0];
                max = t;
            }
            pre = log[1];
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2432](https://leetcode.cn/problems/the-employee-that-worked-on-the-longest-task/description/) · [LeetCode #2432](https://leetcode.com/problems/the-employee-that-worked-on-the-longest-task/description/)。
