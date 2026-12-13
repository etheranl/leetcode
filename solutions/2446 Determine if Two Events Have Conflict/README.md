# [2446. 判断两个事件是否存在冲突 (Determine if Two Events Have Conflict)](https://leetcode.cn/problems/determine-if-two-events-have-conflict/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/determine-if-two-events-have-conflict/description/) · [LeetCode 英文题面](https://leetcode.com/problems/determine-if-two-events-have-conflict/description/) | 源码：[JavaScript](./2446%20Determine%20if%20Two%20Events%20Have%20Conflict.js) · [Go](./2446%20Determine%20if%20Two%20Events%20Have%20Conflict.go) · [Rust](./2446%20Determine%20if%20Two%20Events%20Have%20Conflict.rs)

## 题目描述

<p>给你两个字符串数组 <code>event1</code> 和&nbsp;<code>event2</code>&nbsp;，表示发生在同一天的两个闭区间时间段事件，其中：</p>

<ul>
	<li><code>event1 = [startTime<sub>1</sub>, endTime<sub>1</sub>]</code> 且</li>
	<li><code>event2 = [startTime<sub>2</sub>, endTime<sub>2</sub>]</code></li>
</ul>

<p>事件的时间为有效的 24 小时制且按&nbsp;<code>HH:MM</code>&nbsp;格式给出。</p>

<p>当两个事件存在某个非空的交集时（即，某些时刻是两个事件都包含的），则认为出现 <strong>冲突</strong>&nbsp;。</p>

<p>如果两个事件之间存在冲突，返回&nbsp;<code>true</code><em>&nbsp;</em>；否则，返回<em>&nbsp;</em><code>false</code> 。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>event1 = ["01:15","02:00"], event2 = ["02:00","03:00"]
<b>输出：</b>true
<b>解释：</b>两个事件在 2:00 出现交集。
</pre>

<p><b>示例 2：</b></p>

<pre>
<b>输入：</b>event1 = ["01:00","02:00"], event2 = ["01:20","03:00"]
<b>输出：</b>true
<b>解释：</b>两个事件的交集从 01:20 开始，到 02:00 结束。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>event1 = ["10:00","11:00"], event2 = ["14:00","15:00"]
<b>输出：</b>false
<b>解释：</b>两个事件不存在交集。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>event1.length == event2.length == 2</code></li>
	<li><code>event1[i].length == event2[i].length == 5</code></li>
	<li><code>startTime<sub>1</sub> &lt;= endTime<sub>1</sub></code></li>
	<li><code>startTime<sub>2</sub> &lt;= endTime<sub>2</sub></code></li>
	<li>所有事件的时间都按照&nbsp;<code>HH:MM</code>&nbsp;格式给出</li>
</ul>

## 解题思路（中文）

### 方法一：字符串比较

> **思考**
>
> 时间格式 $\texttt{HH:MM}$ 可直接按字符串比较。两区间无交当且仅当其一完全在另一之左，即 $\textit{event1}[0]>\textit{event2}[1]$ 或 $\textit{event1}[1]<\textit{event2}[0]$。取反即为冲突。

如果 $\textit{event1}$ 的开始时间大于 $\textit{event2}$ 的结束时间，或者 $\textit{event1}$ 的结束时间小于 $\textit{event2}$ 的开始时间，那么两个事件不会有冲突。否则，两个事件存在冲突。

<img alt="" src="./images/event.png" />

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: String Comparison

> **Thinking**
>
> $\texttt{HH:MM}$ strings compare in chronological order. Two intervals are disjoint iff one is completely left of the other: $\textit{event1}[0]>\textit{event2}[1]$ or $\textit{event1}[1]<\textit{event2}[0]$. The negation is a conflict.

If the start time of $\textit{event1}$ is later than the end time of $\textit{event2}$, or the end time of $\textit{event1}$ is earlier than the start time of $\textit{event2}$, then the two events will not conflict. Otherwise, the two events will conflict.

<img alt="" src="./images/event.png" />

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两个时间区间 event1 与 event2"]) --> A["HH:MM 格式可直接按字符串字典序比较"]
    A --> B{"event1[0] 大于 event2[1] 或 event1[1] 小于 event2[0]?"}
    B -->|"是"| C["两区间完全分离无重合"]
    C --> D(["返回 false（无时间冲突）"])
    B -->|"否"| E(["返回 true（存在时间冲突）"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2446 Determine if Two Events Have Conflict.js](./2446%20Determine%20if%20Two%20Events%20Have%20Conflict.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/determine-if-two-events-have-conflict/description/
 */

/**
 * @param {string[]} event1
 * @param {string[]} event2
 * @return {boolean}
 */
function haveConflict(event1, event2) {
    return !(event1[0] > event2[1] || event1[1] < event2[0]);
}
```

### Go

> 源码：[2446 Determine if Two Events Have Conflict.go](./2446%20Determine%20if%20Two%20Events%20Have%20Conflict.go)

```go
// @desc see:https://leetcode.com/problems/determine-if-two-events-have-conflict/description/

func haveConflict(event1 []string, event2 []string) bool {
	return !(event1[0] > event2[1] || event1[1] < event2[0])
}
```

### Rust

> 源码：[2446 Determine if Two Events Have Conflict.rs](./2446%20Determine%20if%20Two%20Events%20Have%20Conflict.rs)

```rust
// @desc see:https://leetcode.com/problems/determine-if-two-events-have-conflict/description/

impl Solution {
    pub fn have_conflict(event1: Vec<String>, event2: Vec<String>) -> bool {
        !(event1[1] < event2[0] || event1[0] > event2[1])
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2446](https://leetcode.cn/problems/determine-if-two-events-have-conflict/description/) · [LeetCode #2446](https://leetcode.com/problems/determine-if-two-events-have-conflict/description/)。
