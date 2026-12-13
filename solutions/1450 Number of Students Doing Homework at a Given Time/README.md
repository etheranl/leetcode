# [1450. 在既定时间做作业的学生人数 (Number of Students Doing Homework at a Given Time)](https://leetcode.cn/problems/number-of-students-doing-homework-at-a-given-time/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-students-doing-homework-at-a-given-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/description/) | 源码：[JavaScript](./1450%20Number%20of%20Students%20Doing%20Homework%20at%20a%20Given%20Time.js) · [Go](./1450%20Number%20of%20Students%20Doing%20Homework%20at%20a%20Given%20Time.go) · [Rust](./1450%20Number%20of%20Students%20Doing%20Homework%20at%20a%20Given%20Time.rs)

## 题目描述

<p>给你两个整数数组 <code>startTime</code>（开始时间）和 <code>endTime</code>（结束时间），并指定一个整数 <code>queryTime</code> 作为查询时间。</p>

<p>已知，第 <code>i</code> 名学生在 <code>startTime[i]</code> 时开始写作业并于 <code>endTime[i]</code> 时完成作业。</p>

<p>请返回在查询时间 <code>queryTime</code> 时正在做作业的学生人数。形式上，返回能够使 <code>queryTime</code> 处于区间 <code>[startTime[i], endTime[i]]</code>（含）的学生人数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>startTime = [1,2,3], endTime = [3,2,7], queryTime = 4
<strong>输出：</strong>1
<strong>解释：</strong>一共有 3 名学生。
第一名学生在时间 1 开始写作业，并于时间 3 完成作业，在时间 4 没有处于做作业的状态。
第二名学生在时间 2 开始写作业，并于时间 2 完成作业，在时间 4 没有处于做作业的状态。
第三名学生在时间 3 开始写作业，预计于时间 7 完成作业，这是是唯一一名在时间 4 时正在做作业的学生。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>startTime = [4], endTime = [4], queryTime = 4
<strong>输出：</strong>1
<strong>解释：</strong>在查询时间只有一名学生在做作业。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>startTime = [4], endTime = [4], queryTime = 5
<strong>输出：</strong>0
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>startTime = [1,1,1,1], endTime = [1,3,2,4], queryTime = 7
<strong>输出：</strong>0
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>startTime = [9,8,7,6,5,4,3,2,1], endTime = [10,10,10,10,10,10,10,10,10], queryTime = 5
<strong>输出：</strong>5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>startTime.length == endTime.length</code></li>
	<li><code>1 &lt;= startTime.length &lt;= 100</code></li>
	<li><code>1 &lt;= startTime[i] &lt;= endTime[i] &lt;= 1000</code></li>
	<li><code>1 &lt;=&nbsp;queryTime &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：直接遍历

> **思考**
>
> $n\le 100$，对每个学生判断 $\textit{queryTime}$ 是否落在 $[\textit{start},\textit{end}]$ 内并计数。

我们可以直接遍历两个数组，对于每个学生，判断 $\textit{queryTime}$ 是否在他们的作业时间区间内，若是，答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为学生数量。

## Solution Explanation (English)

### Solution 1: Direct Traversal

> **Thinking**
>
> $n\le 100$. Count students whose interval contains $\textit{queryTime}$.

We can directly traverse the two arrays. For each student, we check if $\textit{queryTime}$ is within their homework time interval. If it is, we increment the answer by one.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of students.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 startTime、endTime 与 queryTime"]) --> A["初始化在做作业人数 ans = 0"]
    A --> B["顺序遍历每位学生下标 i = 0 到 n - 1"]
    B --> C{"startTime[i] ≤ queryTime ≤ endTime[i]?"}
    C -->|"是"| D["计数器 ans 加 1"]
    C -->|"否"| E["跳过该学生"]
    D --> F{"是否遍历完所有学生?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回统计结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1450 Number of Students Doing Homework at a Given Time.js](./1450%20Number%20of%20Students%20Doing%20Homework%20at%20a%20Given%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/description/
 */

/**
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @param {number} queryTime
 * @return {number}
 */
function busyStudent(startTime, endTime, queryTime) {
    const n = startTime.length;
    let ans = 0;
    for(let i = 0; i < n; i++){
        if (startTime[i] <= queryTime && queryTime <= endTime[i]) {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[1450 Number of Students Doing Homework at a Given Time.go](./1450%20Number%20of%20Students%20Doing%20Homework%20at%20a%20Given%20Time.go)

```go
// @desc see:https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/description/

func busyStudent(startTime []int, endTime []int, queryTime int) (ans int) {
	for i, x := range startTime {
		if x <= queryTime && queryTime <= endTime[i] {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1450 Number of Students Doing Homework at a Given Time.rs](./1450%20Number%20of%20Students%20Doing%20Homework%20at%20a%20Given%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/description/

impl Solution {
    pub fn busy_student(start_time: Vec<i32>, end_time: Vec<i32>, query_time: i32) -> i32 {
        let mut ans = 0;
        for i in 0..start_time.len() {
            if start_time[i] <= query_time && end_time[i] >= query_time {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1450](https://leetcode.cn/problems/number-of-students-doing-homework-at-a-given-time/description/) · [LeetCode #1450](https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/description/)。
