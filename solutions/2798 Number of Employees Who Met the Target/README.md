# [2798. 满足目标工作时长的员工数目 (Number of Employees Who Met the Target)](https://leetcode.cn/problems/number-of-employees-who-met-the-target/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-employees-who-met-the-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-employees-who-met-the-target/description/) | 源码：[JavaScript](./2798%20Number%20of%20Employees%20Who%20Met%20the%20Target.js) · [Go](./2798%20Number%20of%20Employees%20Who%20Met%20the%20Target.go) · [Rust](./2798%20Number%20of%20Employees%20Who%20Met%20the%20Target.rs)

## 题目描述

<p>公司里共有 <code>n</code> 名员工，按从 <code>0</code> 到 <code>n - 1</code> 编号。每个员工 <code>i</code> 已经在公司工作了 <code>hours[i]</code> 小时。</p>

<p>公司要求每位员工工作&nbsp;<strong>至少</strong> <code>target</code> 小时。</p>

<p>给你一个下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的非负整数数组 <code>hours</code> 和一个非负整数 <code>target</code> 。</p>

<p>请你用整数表示并返回工作至少 <code>target</code> 小时的员工数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>hours = [0,1,2,3,4], target = 2
<strong>输出：</strong>3
<strong>解释：</strong>公司要求每位员工工作至少 2 小时。
- 员工 0 工作 0 小时，不满足要求。
- 员工 1 工作 1 小时，不满足要求。
- 员工 2 工作 2 小时，满足要求。
- 员工 3 工作 3 小时，满足要求。
- 员工 4 工作 4 小时，满足要求。
共有 3 位满足要求的员工。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>hours = [5,1,4,2,2], target = 6
<strong>输出：</strong>0
<strong>解释：</strong>公司要求每位员工工作至少 6 小时。
共有 0 位满足要求的员工。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == hours.length &lt;= 50</code></li>
	<li><code>0 &lt;=&nbsp;hours[i], target &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历计数

> **思考**
>
> 统计工作时长不小于 $\textit{target}$ 的员工数。一次线性扫描即可，无需排序或额外结构。
>
> 对 $\textit{hours}$ 中每个值判断 $x\ge \textit{target}$ 并求和。

我们可以遍历数组 $\textit{hours}$，对于每个员工，如果其工作时长 $x$ 大于等于 $\textit{target}$，则将计数器 $\textit{ans}$ 加一。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{hours}$ 的长度。

## Solution Explanation (English)

### Solution 1: Iteration and Counting

> **Thinking**
>
> Count employees whose hours are at least $\textit{target}$. One linear scan is enough; no sort or extra structure is required.
>
> Sum the predicate $x\ge \textit{target}$ over $\textit{hours}$.

We can iterate through the array $\textit{hours}$. For each employee, if their working hours $x$ is greater than or equal to $\textit{target}$, then we increment the counter $\textit{ans}$ by one.

After the iteration, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{hours}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入工时数组 hours 与目标 target"]) --> A["初始化计数器 ans = 0，遍历每个工时 x"]
    A --> B{"x ≥ target?"}
    B -->|"是"| C["计数器 ans += 1"]
    B -->|"否"| D{"是否遍历完所有员工?"}
    C --> D
    D -->|"否"| A
    D -->|"是"| Z(["返回达标员工数目 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2798 Number of Employees Who Met the Target.js](./2798%20Number%20of%20Employees%20Who%20Met%20the%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-employees-who-met-the-target/description/
 */

/**
 * @param {number[]} hours
 * @param {number} target
 * @return {number}
 */
function numberOfEmployeesWhoMetTarget(hours, target) {
    return hours.filter((x)=>x >= target).length;
}
```

### Go

> 源码：[2798 Number of Employees Who Met the Target.go](./2798%20Number%20of%20Employees%20Who%20Met%20the%20Target.go)

```go
// @desc see:https://leetcode.com/problems/number-of-employees-who-met-the-target/description/

func numberOfEmployeesWhoMetTarget(hours []int, target int) (ans int) {
	for _, x := range hours {
		if x >= target {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2798 Number of Employees Who Met the Target.rs](./2798%20Number%20of%20Employees%20Who%20Met%20the%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-employees-who-met-the-target/description/

impl Solution {
    pub fn number_of_employees_who_met_target(hours: Vec<i32>, target: i32) -> i32 {
        hours.iter().filter(|&x| *x >= target).count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2798](https://leetcode.cn/problems/number-of-employees-who-met-the-target/description/) · [LeetCode #2798](https://leetcode.com/problems/number-of-employees-who-met-the-target/description/)。
