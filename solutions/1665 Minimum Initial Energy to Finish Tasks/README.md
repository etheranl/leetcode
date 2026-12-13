# [1665. 完成所有任务的最少初始能量 (Minimum Initial Energy to Finish Tasks)](https://leetcode.cn/problems/minimum-initial-energy-to-finish-tasks/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-initial-energy-to-finish-tasks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/description/) | 源码：[JavaScript](./1665%20Minimum%20Initial%20Energy%20to%20Finish%20Tasks.js) · [Go](./1665%20Minimum%20Initial%20Energy%20to%20Finish%20Tasks.go) · [Rust](./1665%20Minimum%20Initial%20Energy%20to%20Finish%20Tasks.rs)

## 题目描述

<p>给你一个任务数组 <code>tasks</code> ，其中 <code>tasks[i] = [actual<sub>i</sub>, minimum<sub>i</sub>]</code> ：</p>

<ul>
	<li><code>actual<sub>i</sub></code> 是完成第 <code>i</code> 个任务 <strong>需要耗费</strong> 的实际能量。</li>
	<li><code>minimum<sub>i</sub></code> 是开始第 <code>i</code> 个任务前需要达到的最低能量。</li>
</ul>

<p>比方说，如果任务为 <code>[10, 12]</code> 且你当前的能量为 <code>11</code> ，那么你不能开始这个任务。如果你当前的能量为 <code>13</code> ，你可以完成这个任务，且完成它后剩余能量为 <code>3</code> 。</p>

<p>你可以按照 <strong>任意顺序</strong> 完成任务。</p>

<p>请你返回完成所有任务的 <strong>最少</strong> 初始能量。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>tasks = [[1,2],[2,4],[4,8]]
<b>输出：</b>8
<strong>解释：</strong>
一开始有 8 能量，我们按照如下顺序完成任务：
    - 完成第 3 个任务，剩余能量为 8 - 4 = 4 。
    - 完成第 2 个任务，剩余能量为 4 - 2 = 2 。
    - 完成第 1 个任务，剩余能量为 2 - 1 = 1 。
注意到尽管我们有能量剩余，但是如果一开始只有 7 能量是不能完成所有任务的，因为我们无法开始第 3 个任务。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>tasks = [[1,3],[2,4],[10,11],[10,12],[8,9]]
<b>输出：</b>32
<strong>解释：</strong>
一开始有 32 能量，我们按照如下顺序完成任务：
    - 完成第 1 个任务，剩余能量为 32 - 1 = 31 。
    - 完成第 2 个任务，剩余能量为 31 - 2 = 29 。
    - 完成第 3 个任务，剩余能量为 29 - 10 = 19 。
    - 完成第 4 个任务，剩余能量为 19 - 10 = 9 。
    - 完成第 5 个任务，剩余能量为 9 - 8 = 1 。</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>tasks = [[1,7],[2,8],[3,9],[4,10],[5,11],[6,12]]
<b>输出：</b>27
<strong>解释：</strong>
一开始有 27 能量，我们按照如下顺序完成任务：
    - 完成第 5 个任务，剩余能量为 27 - 5 = 22 。
    - 完成第 2 个任务，剩余能量为 22 - 2 = 20 。
    - 完成第 3 个任务，剩余能量为 20 - 3 = 17 。
    - 完成第 1 个任务，剩余能量为 17 - 1 = 16 。
    - 完成第 4 个任务，剩余能量为 16 - 4 = 12 。
    - 完成第 6 个任务，剩余能量为 12 - 6 = 6 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= tasks.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= actual<sub>​i</sub> &lt;= minimum<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 自定义排序

> **思考**
>
> 每项任务有实际消耗 $a_i$ 与门槛 $m_i$，顺序可任选，求最小初始能量。 $n$ 达 $10^5$，应确定最优次序再一次扫描。
>
> 完成最后一项时， $E-\sum_{i<n}a_i \ge m_n$，整理后发现应让最后一项的 $m-a$ 尽量小，即按 $a-m$ 升序排列。
>
> 排序后若当前能量不足门槛则补齐，再减去 $a$，累计补齐量即答案。

我们假设任务数为 $n$，初始能量值为 $E$，考虑完成最后一个任务，这需要我们完成前 $n-1$ 个任务后，剩余的能量值不小于完成最后一个任务需要达到的能量值 $m_n$，即：

$$
E-\sum_{i=1}^{n-1} a_i \geq m_n
$$

我们可以将 $m_n$ 表示成 $a_n+(m_n - a_n)$，然后将上面的式子变形，得到：

$$
E-\sum_{i=1}^{n-1} a_i \geq a_n+(m_n - a_n)
$$

整理可得：

$$
E \geq \sum_{i=1}^{n} a_i + (m_n - a_n)
$$

其中 $\sum_{i=1}^{n} a_i$ 是固定不变的，要使得初始值能量值 $E$ 最小，我们需要让 $m_n - a_n$ 最小，即 $a_n-m_n$ 最大。

因此，我们可以将任务按照 $a_i-m_i$ 从小到大排序。然后从前往后遍历任务，对于每个任务，如果当前能量值 $\textit{cur}$ 小于 $m_i$，则需要增加能量值 $m_i - \textit{cur}$，使得当前能量值刚好等于 $m_i$，然后再完成任务，更新 $\textit{cur} = \textit{cur} - a_i$。继续遍历，直到完成所有任务，即可得到初始所需的最少能量值。

时间复杂度 $O(n \log n)$，空间复杂度 $O(1)$。其中 $n$ 为任务数。

## Solution Explanation (English)

### Solution 1: Greedy + Custom Sorting

> **Thinking**
>
> Each task has a spend $a_i$ and a threshold $m_i$; we may choose the order and want the smallest starting energy. $n$ is $10^5$, so we need an optimal order and one scan.
>
> Finishing the last task requires $E-\sum_{i<n}a_i \ge m_n$, which is minimized when that last $m-a$ is smallest — sort by $a-m$ ascending.
>
> After sorting, top up if energy is below the threshold, then subtract $a$. The total top-up is the answer.

Assume the number of tasks is $n$ and the initial energy level is $E$. Consider completing the last task. This requires that after completing the first $n-1$ tasks, the remaining energy level is not less than the energy level required to complete the last task $m_n$, i.e.,

$$
E-\sum_{i=1}^{n-1} a_i \geq m_n
$$

We can express $m_n$ as $a_n+(m_n - a_n)$, and then transform the above formula to get:

$$
E-\sum_{i=1}^{n-1} a_i \geq a_n+(m_n - a_n)
$$

Rearranging, we get:

$$
E \geq \sum_{i=1}^{n} a_i + (m_n - a_n)
$$

Where $\sum_{i=1}^{n} a_i$ is fixed. To minimize the initial energy level $E$, we need to minimize $m_n - a_n$, i.e., maximize $a_n-m_n$.

Therefore, we can sort the tasks in ascending order of $a_i-m_i$. Then we traverse the tasks from front to back. For each task, if the current energy level $\textit{cur}$ is less than $m_i$, we need to increase the energy level by $m_i - \textit{cur}$ to make the current energy level exactly equal to $m_i$. Then we complete the task and update $\textit{cur} = \textit{cur} - a_i$. Continue traversing until all tasks are completed, and we can get the minimum initial energy level required.

The time complexity is $O(n \log n)$, and the space complexity is $O(1)$, where $n$ is the number of tasks.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入任务列表 tasks [消耗 a, 门槛 m]"]) --> A["按 a - m 升序排列所有任务"]
    A --> B["初始化补齐总能量 ans = 0, 当前能量 cur = 0"]
    B --> C["遍历有序任务 [a, m]"]
    C --> D{"cur 小于门槛 m?"}
    D -->|"是"| E["ans 累加差额 m - cur, 置 cur = m"]
    D -->|"否"| F["能量充足无需补充"]
    E --> G["执行任务 cur -= a"]
    F --> G
    G --> Z(["遍历结束返回最少初始能量 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1665 Minimum Initial Energy to Finish Tasks.js](./1665%20Minimum%20Initial%20Energy%20to%20Finish%20Tasks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/description/
 */

/**
 * @param {number[][]} tasks
 * @return {number}
 */
function minimumEffort(tasks) {
    tasks.sort((a, b)=>a[0] - a[1] - (b[0] - b[1]));
    let ans = 0;
    let cur = 0;
    for (const [a, m] of tasks){
        if (cur < m) {
            ans += m - cur;
            cur = m;
        }
        cur -= a;
    }
    return ans;
}
```

### Go

> 源码：[1665 Minimum Initial Energy to Finish Tasks.go](./1665%20Minimum%20Initial%20Energy%20to%20Finish%20Tasks.go)

```go
// @desc see:https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/description/

func minimumEffort(tasks [][]int) (ans int) {
	sort.Slice(tasks, func(i, j int) bool { return tasks[i][0]-tasks[i][1] < tasks[j][0]-tasks[j][1] })
	cur := 0
	for _, task := range tasks {
		a, m := task[0], task[1]
		if cur < m {
			ans += m - cur
			cur = m
		}
		cur -= a
	}
	return
}
```

### Rust

> 源码：[1665 Minimum Initial Energy to Finish Tasks.rs](./1665%20Minimum%20Initial%20Energy%20to%20Finish%20Tasks.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/description/

impl Solution {
    pub fn minimum_effort(tasks: Vec<Vec<i32>>) -> i32 {
        let mut tasks = tasks
            .into_iter()
            .map(|task| <(_, _)>::from(<[_; 2]>::try_from(task).ok().unwrap()))
            .collect::<Box<_>>();

        tasks.sort_unstable_by_key(|(actual, minimum)| actual - minimum);

        let mut energy = 0;
        let mut result = 0;

        for &(actual, minimum) in &*tasks {
            if energy < minimum {
                result += minimum - energy;
                energy = minimum;
            }

            energy -= actual;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1665](https://leetcode.cn/problems/minimum-initial-energy-to-finish-tasks/description/) · [LeetCode #1665](https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/description/)。
