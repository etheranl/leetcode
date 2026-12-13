# [435. 无重叠区间 (Non-overlapping Intervals)](https://leetcode.cn/problems/non-overlapping-intervals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/non-overlapping-intervals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/non-overlapping-intervals/description/) | 源码：[JavaScript](./435%20Non-overlapping%20Intervals.js) · [Go](./435%20Non-overlapping%20Intervals.go) · [Rust](./435%20Non-overlapping%20Intervals.rs)

## 题目描述

<p>给定一个区间的集合&nbsp;<code>intervals</code>&nbsp;，其中 <code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code>&nbsp;。返回 <em>需要移除区间的最小数量，使剩余区间互不重叠&nbsp;</em>。</p>

<p><strong>注意</strong>&nbsp;只在一点上接触的区间是&nbsp;<strong>不重叠的</strong>。例如&nbsp;<code>[1, 2]</code>&nbsp;和&nbsp;<code>[2, 3]</code>&nbsp;是不重叠的。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> intervals = [[1,2],[2,3],[3,4],[1,3]]
<strong>输出:</strong> 1
<strong>解释:</strong> 移除 [1,3] 后，剩下的区间没有重叠。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> intervals = [ [1,2], [1,2], [1,2] ]
<strong>输出:</strong> 2
<strong>解释:</strong> 你需要移除两个 [1,2] 来使剩下的区间没有重叠。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> intervals = [ [1,2], [2,3] ]
<strong>输出:</strong> 0
<strong>解释:</strong> 你不需要移除任何区间，因为它们已经是无重叠的了。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= intervals.length &lt;= 10<sup>5</sup></code></li>
	<li><code>intervals[i].length == 2</code></li>
	<li><code>-5 * 10<sup>4</sup>&nbsp;&lt;= start<sub>i</sub>&nbsp;&lt; end<sub>i</sub>&nbsp;&lt;= 5 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 去掉最少区间使剩下的互不重叠，等价于选出最多互不重叠区间。枚举子集不可行。
>
> 按右端点升序后贪心：能接在上一段后面的就留下。先结束的区间给后面留出更多空间，因此按右端排序。
>
> 答案初值为区间总数，每留下一段减一，即「总数减去最大相容子集」。

我们首先将区间按照右边界升序排序，用一个变量 $\textit{pre}$ 记录上一个区间的右边界，用一个变量 $\textit{ans}$ 记录需要移除的区间数量，初始时 $\textit{ans} = \textit{intervals}.\textit{length}$。

然后遍历区间，对于每一个区间：

- 若当前区间的左边界大于等于 $\textit{pre}$，说明该区间无需移除，直接更新 $\textit{pre}$ 为当前区间的右边界，然后将 $\textit{ans}$ 减一；
- 否则，说明该区间需要移除，不需要更新 $\textit{pre}$ 和 $\textit{ans}$。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为区间的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> Removing the fewest intervals so the rest are disjoint is the same as keeping the largest set of non-overlapping intervals. Subset search is too large.
>
> Sort by right endpoint and keep an interval when it starts at or after the last kept end. The earliest finish leaves the most room, which is why we sort by the right end.
>
> The answer starts at $n$ and decreases once per kept interval: total minus the size of a maximum compatible set.

We first sort the intervals in ascending order by their right boundary. We use a variable $\textit{pre}$ to record the right boundary of the previous interval and a variable $\textit{ans}$ to record the number of intervals that need to be removed. Initially, $\textit{ans} = \textit{intervals}.\textit{length}$.

Then we iterate through the intervals. For each interval:

- If the left boundary of the current interval is greater than or equal to $\textit{pre}$, it means that this interval does not need to be removed. We directly update $\textit{pre}$ to the right boundary of the current interval and decrement $\textit{ans}$ by one;
- Otherwise, it means that this interval needs to be removed, and we do not need to update $\textit{pre}$ and $\textit{ans}$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of intervals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间数组 intervals"]) --> A["按区间右端点升序排序"]
    A --> B["初始化保留计数 kept = 0 与右边界 end = 负无穷"]
    B --> C["遍历每个区间 [start, finish]"]
    C --> D{"start ≥ end?"}
    D -->|"是"| E["kept 加 1 并更新 end = finish"]
    D -->|"否"| F["跳过该重叠区间"]
    E --> C
    F --> C
    C -->|"遍历结束"| Z(["返回需移除数 n - kept"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[435 Non-overlapping Intervals.js](./435%20Non-overlapping%20Intervals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/non-overlapping-intervals/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number}
 */
var eraseOverlapIntervals = function (intervals) {
  intervals.sort((a, b) => a[1] - b[1]);
  let end = -Infinity, kept = 0;
  for (const [start, finish] of intervals) {
    if (start >= end) {
      kept++;
      end = finish;
    }
  }
  return intervals.length - kept;
};
```

### Go

> 源码：[435 Non-overlapping Intervals.go](./435%20Non-overlapping%20Intervals.go)

```go
// @desc see:https://leetcode.com/problems/non-overlapping-intervals/description/

func eraseOverlapIntervals(intervals [][]int) int {
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][1] < intervals[j][1]
	})
	ans := len(intervals)
	pre := math.MinInt32
	for _, e := range intervals {
		l, r := e[0], e[1]
		if pre <= l {
			ans--
			pre = r
		}
	}
	return ans
}
```

### Rust

> 源码：[435 Non-overlapping Intervals.rs](./435%20Non-overlapping%20Intervals.rs)

```rust
// @desc see:https://leetcode.com/problems/non-overlapping-intervals/description/

impl Solution {
    pub fn erase_overlap_intervals(intervals: Vec<Vec<i32>>) -> i32 {
        let mut intervals = intervals;

        intervals.sort_unstable_by_key(|x| x[1]);

        let mut last_finish_time = i32::MIN;

        let k = intervals
            .iter()
            .filter(|x| {
                let r = x[0] >= last_finish_time;

                if r {
                    last_finish_time = x[1];
                }

                r
            })
            .count();

        (intervals.len() - k) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #435](https://leetcode.cn/problems/non-overlapping-intervals/description/) · [LeetCode #435](https://leetcode.com/problems/non-overlapping-intervals/description/)。
