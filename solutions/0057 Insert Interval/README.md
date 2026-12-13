# [57. 插入区间 (Insert Interval)](https://leetcode.cn/problems/insert-interval/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/insert-interval/description/) · [LeetCode 英文题面](https://leetcode.com/problems/insert-interval/description/) | 源码：[JavaScript](./57%20Insert%20Interval.js) · [Go](./57%20Insert%20Interval.go) · [Rust](./57%20Insert%20Interval.rs)

## 题目描述

<p>给你一个<strong> 无重叠的</strong><em> ，</em>按照区间起始端点排序的区间列表 <code>intervals</code>，其中&nbsp;<code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个区间的开始和结束，并且&nbsp;<code>intervals</code>&nbsp;按照&nbsp;<code>start<sub>i</sub></code>&nbsp;升序排列。同样给定一个区间&nbsp;<code>newInterval = [start, end]</code>&nbsp;表示另一个区间的开始和结束。</p>

<p>如果两个区间 <strong>至少</strong> 共享一个点，则认为它们是重叠的。</p>

<p>在&nbsp;<code>intervals</code> 中插入区间&nbsp;<code>newInterval</code>，使得&nbsp;<code>intervals</code>&nbsp;依然按照&nbsp;<code>start<sub>i</sub></code>&nbsp;升序排列，且区间之间不重叠（如果有必要的话，可以合并区间）。</p>

<p>返回插入之后的&nbsp;<code>intervals</code>。</p>

<p><strong>注意</strong> 你不需要原地修改&nbsp;<code>intervals</code>。你可以创建一个新数组然后返回它。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[1,3],[6,9]], newInterval = [2,5]
<strong>输出：</strong>[[1,5],[6,9]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]
<strong>输出：</strong>[[1,2],[3,10],[12,16]]
<strong>解释：</strong>这是因为新的区间 <code>[4,8]</code> 与 <code>[3,5],[6,7],[8,10]</code>&nbsp;重叠。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= intervals.length &lt;= 10<sup>4</sup></code></li>
	<li><code>intervals[i].length == 2</code></li>
	<li><code>0 &lt;=&nbsp;start<sub>i</sub> &lt;=&nbsp;end<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>intervals</code> 根据 <code>start<sub>i</sub></code> 按 <strong>升序</strong> 排列</li>
	<li><code>newInterval.length == 2</code></li>
	<li><code>0 &lt;=&nbsp;start &lt;=&nbsp;end &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 区间合并

> **思考**
>
> 原区间已按左端排好且互不重叠。将 $\textit{newInterval}$ 并入列表后，即可当作普通的「合并区间」处理： $n \le 10^4$，排序加一次扫描的 $O(n \log n)$ 可以通过。
>
> 这一写法没有用上「已经有序」的条件，但实现最短，把插入化归为已有过程。

我们可以先将新区间 $\textit{newInterval}$ 加入到区间列表 `intervals` 中，然后按照区间合并的常规方法进行合并。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是区间的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Interval Merging

> **Thinking**
>
> The first idea is to insert $\textit{newInterval}$ into the list and reuse ordinary interval merging. $n \le 10^4$, so an $O(n \log n)$ sort will pass.
>
> The list is already sorted and non-overlapping, but reusing merge-intervals is the least extra code: append, sort, merge. Correct; it just ignores the given order.

We can first add the new interval $\textit{newInterval}$ to the interval list `intervals`, and then merge according to the regular method of interval merging.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of intervals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序区间 intervals 与 newInterval"]) --> A["收集左侧与 newInterval 不重叠的区间"]
    A --> B{"当前区间与 newInterval 重叠?"}
    B -->|"是"| C["合并更新 newInterval 的最小起点与最大终点"]
    C --> B
    B -->|"否"| D["将合并后的 newInterval 写入结果"]
    D --> E["追加右侧剩余全部区间"]
    E --> Z(["返回插入后的区间列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[57 Insert Interval.js](./57%20Insert%20Interval.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/insert-interval/description/
 */

/**
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @return {number[][]}
 */
var insert = function (intervals, newInterval) {
  const result = [];
  let [start, end] = newInterval, i = 0;
  while (i < intervals.length && intervals[i][1] < start) result.push(intervals[i++]);
  while (i < intervals.length && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
  }
  result.push([start, end]);
  while (i < intervals.length) result.push(intervals[i++]);
  return result;
};
```

### Go

> 源码：[57 Insert Interval.go](./57%20Insert%20Interval.go)

```go
// @desc see:https://leetcode.com/problems/insert-interval/description/

func insert(intervals [][]int, newInterval []int) [][]int {
	merge := func(intervals [][]int) (ans [][]int) {
		sort.Slice(intervals, func(i, j int) bool { return intervals[i][0] < intervals[j][0] })
		ans = append(ans, intervals[0])
		for _, e := range intervals[1:] {
			if ans[len(ans)-1][1] < e[0] {
				ans = append(ans, e)
			} else {
				ans[len(ans)-1][1] = max(ans[len(ans)-1][1], e[1])
			}
		}
		return
	}
	intervals = append(intervals, newInterval)
	return merge(intervals)
}
```

### Rust

> 源码：[57 Insert Interval.rs](./57%20Insert%20Interval.rs)

```rust
// @desc see:https://leetcode.com/problems/insert-interval/description/

impl Solution {
    pub fn insert(intervals: Vec<Vec<i32>>, new_interval: Vec<i32>) -> Vec<Vec<i32>> {
        let mut merged_intervals = intervals.clone();
        merged_intervals.push(vec![new_interval[0], new_interval[1]]);
        // sort by elem[0]
        merged_intervals.sort_by_key(|elem| elem[0]);
        // merge interval
        let mut result = vec![];

        for interval in merged_intervals {
            if result.is_empty() {
                result.push(interval);
                continue;
            }

            let last_elem = result.last_mut().unwrap();
            if interval[0] > last_elem[1] {
                result.push(interval);
            } else {
                last_elem[1] = last_elem[1].max(interval[1]);
            }
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #57](https://leetcode.cn/problems/insert-interval/description/) · [LeetCode #57](https://leetcode.com/problems/insert-interval/description/)。
