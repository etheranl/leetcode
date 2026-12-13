# [2406. 将区间分为最少组数 (Divide Intervals Into Minimum Number of Groups)](https://leetcode.cn/problems/divide-intervals-into-minimum-number-of-groups/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`前缀和`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-intervals-into-minimum-number-of-groups/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/description/) | 源码：[JavaScript](./2406%20Divide%20Intervals%20Into%20Minimum%20Number%20of%20Groups.js) · [Go](./2406%20Divide%20Intervals%20Into%20Minimum%20Number%20of%20Groups.go) · [Rust](./2406%20Divide%20Intervals%20Into%20Minimum%20Number%20of%20Groups.rs)

## 题目描述

<p>给你一个二维整数数组&nbsp;<code>intervals</code>&nbsp;，其中&nbsp;<code>intervals[i] = [left<sub>i</sub>, right<sub>i</sub>]</code>&nbsp;表示 <strong>闭</strong>&nbsp;区间&nbsp;<code>[left<sub>i</sub>, right<sub>i</sub>]</code>&nbsp;。</p>

<p>你需要将&nbsp;<code>intervals</code> 划分为一个或者多个区间&nbsp;<strong>组</strong>&nbsp;，每个区间 <b>只</b>&nbsp;属于一个组，且同一个组中任意两个区间 <strong>不相交</strong>&nbsp;。</p>

<p>请你返回 <strong>最少</strong>&nbsp;需要划分成多少个组。</p>

<p>如果两个区间覆盖的范围有重叠（即至少有一个公共数字），那么我们称这两个区间是 <strong>相交</strong>&nbsp;的。比方说区间&nbsp;<code>[1, 5]</code> 和&nbsp;<code>[5, 8]</code>&nbsp;相交。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>intervals = [[5,10],[6,8],[1,5],[2,3],[1,10]]
<b>输出：</b>3
<b>解释：</b>我们可以将区间划分为如下的区间组：
- 第 1 组：[1, 5] ，[6, 8] 。
- 第 2 组：[2, 3] ，[5, 10] 。
- 第 3 组：[1, 10] 。
可以证明无法将区间划分为少于 3 个组。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>intervals = [[1,3],[5,6],[8,10],[11,13]]
<b>输出：</b>1
<b>解释：</b>所有区间互不相交，所以我们可以把它们全部放在一个组内。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= intervals.length &lt;= 10<sup>5</sup></code></li>
	<li><code>intervals[i].length == 2</code></li>
	<li><code>1 &lt;= left<sub>i</sub> &lt;= right<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（小根堆）

> **思考**
>
> $n \le 10^5$，若对每个区间扫描已有组，最坏平方级。一组内区间不能相交，故组数等于同一时刻重叠数的最大值。按左端排序后，一个区间能加入某组当且仅当该组当前最右端点小于其左端。
>
> 用小根堆维护各组右端：能接到堆顶则弹出再压入新右端，否则新开一组。堆的大小即为最少组数。

我们先将区间按左端点排序，用小根堆维护每组的最右端点（堆顶是所有组的最右端点的最小值）。

接下来，我们遍历每个区间：

- 若当前区间左端点大于堆顶元素，说明当前区间可以加入到堆顶元素所在的组中，我们直接弹出堆顶元素，然后将当前区间的右端点放入堆中；
- 否则，说明当前没有组能容纳当前区间，那么我们就新建一个组，将当前区间的右端点放入堆中。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{intervals}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Min Heap)

> **Thinking**
>
> Scanning existing groups per interval is quadratic at $n\le 10^5$. Groups cannot contain overlaps, so the answer is the maximum concurrent overlap. After sorting by left endpoint, an interval joins a group iff that group's current right end is strictly left of it.
>
> A min-heap of group right ends decides reuse: pop the heap top when it can take the new interval, otherwise open a new group. The heap size is the minimum number of groups.

First, we sort the intervals by their left endpoints. We use a min heap to maintain the rightmost endpoint of each group (the top of the heap is the minimum of the rightmost endpoints of all groups).

Next, we traverse each interval:

- If the left endpoint of the current interval is greater than the top element of the heap, it means the current interval can be added to the group where the top element of the heap is located. We directly pop the top element of the heap, and then put the right endpoint of the current interval into the heap.
- Otherwise, it means there is currently no group that can accommodate the current interval, so we create a new group and put the right endpoint of the current interval into the heap.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{intervals}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间数组 intervals"]) --> A["将区间按左端点升序排序"]
    A --> B["初始化小根堆 pq 维护每组当前最右端点"]
    B --> C["顺序遍历区间 [left, right]"]
    C --> D{"堆非空且 left 大于堆顶最右端点?"}
    D -->|"是"| E["复用该组，弹出原堆顶"]
    D -->|"否"| F["发生重叠，需新开一组"]
    E --> G["将新右端点 right 压入小根堆 pq"]
    F --> G
    G --> Z(["返回堆大小 pq.size 即最少组数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2406 Divide Intervals Into Minimum Number of Groups.js](./2406%20Divide%20Intervals%20Into%20Minimum%20Number%20of%20Groups.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number}
 */
var minGroups = function(intervals) {
  const events = [];
  for (const [start, end] of intervals) {
    events.push([start, 1]);
    events.push([end + 1, -1]);
  }

  events.sort((a, b) => a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);

  let activeIntervals = 0;
  let result = 0;
  for (const [time, change] of events) {
    activeIntervals += change;
    result = Math.max(result, activeIntervals);
  }

  return result;
};
```

### Go

> 源码：[2406 Divide Intervals Into Minimum Number of Groups.go](./2406%20Divide%20Intervals%20Into%20Minimum%20Number%20of%20Groups.go)

```go
// @desc see:https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/description/

func minGroups(intervals [][]int) int {
	sort.Slice(intervals, func(i, j int) bool { return intervals[i][0] < intervals[j][0] })
	q := hp{}
	for _, e := range intervals {
		if q.Len() > 0 && q.IntSlice[0] < e[0] {
			heap.Pop(&q)
		}
		heap.Push(&q, e[1])
	}
	return q.Len()
}

type hp struct{ sort.IntSlice }

func (h *hp) Push(v any) { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
```

### Rust

> 源码：[2406 Divide Intervals Into Minimum Number of Groups.rs](./2406%20Divide%20Intervals%20Into%20Minimum%20Number%20of%20Groups.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/description/

impl Solution {
    pub fn min_groups(intervals: Vec<Vec<i32>>) -> i32 {
        let mut intervals = intervals
            .into_iter()
            .flat_map(|interval| {
                let [left, right] = interval.try_into().ok().unwrap();

                [(left.cast_unsigned()) << 2, ((right.cast_unsigned()) << 2) | 2]
            })
            .collect::<Box<_>>();

        intervals.sort_unstable();

        let mut max_overlapped = 0;
        let mut overlapped = 0;

        for position in &*intervals {
            overlapped += 1;
            overlapped -= position & 2;
            max_overlapped = u32::max(max_overlapped, overlapped);
        }

        max_overlapped as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2406](https://leetcode.cn/problems/divide-intervals-into-minimum-number-of-groups/description/) · [LeetCode #2406](https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/description/)。
