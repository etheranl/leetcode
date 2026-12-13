# [759. 员工空闲时间 (Employee Free Time) 🔒](https://leetcode.cn/problems/employee-free-time/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`、`扫描线`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/employee-free-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/employee-free-time/description/) | 源码：[JavaScript](./759%20Employee%20Free%20Time.js) · [Go](./759%20Employee%20Free%20Time.go) · [Rust](./759%20Employee%20Free%20Time.rs)

## 题目描述

<p>给定员工的 <code>schedule</code> 列表，表示每个员工的工作时间。</p>

<p>每个员工都有一个非重叠的时间段&nbsp; <code>Intervals</code> 列表，这些时间段已经排好序。</p>

<p>返回表示 <em>所有 </em>员工的 <strong>共同，正数长度的空闲时间 </strong>的有限时间段的列表，同样需要排好序。</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>schedule = [[[1,2],[5,6]],[[1,3]],[[4,10]]]
<strong>输出：</strong>[[3,4]]
<strong>解释：</strong>
共有 3 个员工，并且所有共同的
空间时间段是 [-inf, 1], [3, 4], [10, inf]。
我们去除所有包含 inf 的时间段，因为它们不是有限的时间段。
</pre>

<p>&nbsp;</p>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>schedule = [[[1,3],[6,7]],[[2,4]],[[2,5],[9,12]]]
<strong>输出：</strong>[[5,6],[7,9]]
</pre>

<p>&nbsp;</p>

<p>（尽管我们用 <code>[x, y]</code> 的形式表示 <code>Intervals</code> ，内部的对象是 <code>Intervals</code> 而不是列表或数组。例如，<code>schedule[0][0].start = 1, schedule[0][0].end = 2</code>，并且 <code>schedule[0][0][0]</code>&nbsp;是未定义的）</p>

<p>而且，答案中不包含 [5, 5] ，因为长度为 0。</p>

<p>&nbsp;</p>

<p><strong>注：</strong></p>

<ol>
	<li><code>schedule</code> 和&nbsp;<code>schedule[i]</code>&nbsp;为长度范围在&nbsp;<code>[1, 50]</code>的列表。</li>
	<li><code>0 &lt;= schedule[i].start &lt; schedule[i].end &lt;= 10^8</code>。</li>
</ol>

<p><strong>注：</strong>输入类型于&nbsp;2019 年&nbsp;4 月 15 日 改变。请重置为默认代码的定义以获取新方法。</p>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：区间合并

> **思考**
>
> 求所有员工都空闲的交集空隙。每人的区间已各自有序，但跨人之后整体并不有序。人数与区间总数有限，全部摊平再处理即可。
>
> 全体都忙的时段是所有忙区间的并。并集之间的空隙即所有人都空闲的时间。
>
> 按起点排序后做一次区间合并，再取相邻合并段之间 $[a.\textit{end},b.\textit{start})$。

我们可以将所有员工的工作时间区间合并成一个列表，然后对该列表进行排序并合并重叠的区间。最后，遍历合并后的区间列表，找出相邻区间之间的空闲时间段。

时间复杂度 $O(mn \log(mn))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为员工数量和每个员工的工作时间区间数量。

## Solution Explanation (English)

### Solution 1: Interval Merging

> **Thinking**
>
> Find gaps when every employee is free. Each person's intervals are sorted, but the global list is not.
>
> The times when someone is busy are the union of all intervals; gaps of that union are common free time.
>
> Sort by start, merge overlaps, and emit $[a.\textit{end}, b.\textit{start})$ between consecutive merged intervals.

We can merge all employees' working time intervals into a single list, then sort and merge the overlapping intervals. Finally, we traverse the merged interval list to find the free time periods between adjacent intervals.

The time complexity is $O(mn \log(mn))$, and the space complexity is $O(mn)$, where $m$ is the number of employees and $n$ is the number of working intervals per employee.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入各员工工作区间 schedule"]) --> A["摊平所有员工的工作区间并按起点升序排序"]
    A --> B["线性扫描合并所有重叠的忙碌区间"]
    B --> C["遍历合并后相邻两段计算中间空隙 [prev.end, cur.start]"]
    C --> Z(["返回所有共同空闲区间"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[759 Employee Free Time.js](./759%20Employee%20Free%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/employee-free-time/description/
 */

function employeeFreeTime(schedule) {
    const intervals = [];
    for (const e of schedule){
        intervals.push(...e);
    }
    intervals.sort((a, b)=>a.start === b.start ? a.end - b.end : a.start - b.start);
    const merged = [
        intervals[0]
    ];
    for(let i = 1; i < intervals.length; ++i){
        const last = merged[merged.length - 1];
        const cur = intervals[i];
        if (last.end < cur.start) {
            merged.push(cur);
        } else {
            last.end = Math.max(last.end, cur.end);
        }
    }
    const ans = [];
    for(let i = 1; i < merged.length; ++i){
        const a = merged[i - 1];
        const b = merged[i];
        ans.push(new Interval(a.end, b.start));
    }
    return ans;
}
```

### Go

> 源码：[759 Employee Free Time.go](./759%20Employee%20Free%20Time.go)

```go
// @desc see:https://leetcode.com/problems/employee-free-time/description/

/**
 * Definition for an Interval.
 * type Interval struct {
 *     Start int
 *     End   int
 * }
 */

func employeeFreeTime(schedule [][]*Interval) []*Interval {
	var intervals []*Interval
	for _, e := range schedule {
		intervals = append(intervals, e...)
	}

	sort.Slice(intervals, func(i, j int) bool {
		if intervals[i].Start == intervals[j].Start {
			return intervals[i].End < intervals[j].End
		}
		return intervals[i].Start < intervals[j].Start
	})

	merged := []*Interval{intervals[0]}
	for _, cur := range intervals[1:] {
		last := merged[len(merged)-1]
		if last.End < cur.Start {
			merged = append(merged, cur)
		} else if cur.End > last.End {
			last.End = cur.End
		}
	}

	var ans []*Interval
	for i := 1; i < len(merged); i++ {
		a, b := merged[i-1], merged[i]
		ans = append(ans, &Interval{Start: a.End, End: b.Start})
	}

	return ans
}
```

### Rust

> 源码：[759 Employee Free Time.rs](./759%20Employee%20Free%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/employee-free-time/description/

#[derive(PartialEq, Eq, Clone, Debug)]
pub struct Interval {
    pub start: i32,
    pub end: i32,
}

impl Interval {
    #[inline]
    pub fn new(start: i32, end: i32) -> Self {
        Interval { start, end }
    }
}

impl Solution {
    pub fn employee_free_time(schedule: Vec<Vec<Interval>>) -> Vec<Interval> {
        let mut intervals: Vec<Interval> = schedule.into_iter().flatten().collect();
        if intervals.is_empty() {
            return Vec::new();
        }
        intervals.sort_unstable_by_key(|iv| (iv.start, iv.end));

        let mut merged = Vec::with_capacity(intervals.len());
        merged.push(intervals[0].clone());
        for cur in intervals.into_iter().skip(1) {
            let last = merged.last_mut().unwrap();
            if last.end < cur.start {
                merged.push(cur);
            } else if cur.end > last.end {
                last.end = cur.end;
            }
        }

        merged
            .windows(2)
            .map(|w| Interval::new(w[0].end, w[1].start))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #759](https://leetcode.cn/problems/employee-free-time/description/) · [LeetCode #759](https://leetcode.com/problems/employee-free-time/description/)。
