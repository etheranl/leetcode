# [3893. 最大重叠区间团队规模 (Maximum Team Size with Overlapping Intervals) 🔒](https://leetcode.cn/problems/maximum-team-size-with-overlapping-intervals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-team-size-with-overlapping-intervals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-team-size-with-overlapping-intervals/description/) | 源码：[JavaScript](./3893%20Maximum%20Team%20Size%20with%20Overlapping%20Intervals.js) · [Go](./3893%20Maximum%20Team%20Size%20with%20Overlapping%20Intervals.go) · [Rust](./3893%20Maximum%20Team%20Size%20with%20Overlapping%20Intervals.rs)

## 题目描述

<p data-end="767" data-start="694">给定两个整数数组 <code>startTime</code> 和 <code>endTime</code>，长度为 <code>n</code>。</p>

<ul>
	<li><code>startTime[i]</code> 表示第 <code>i</code>&nbsp;个员工的开始时间。</li>
	<li><code>endTime[i]</code> 表示第 <code>i</code>&nbsp;个员工的结束时间。</li>
</ul>

<p>如果两个员工 <code>i</code> 和 <code>j</code> 的时间区间&nbsp;<strong>有重叠</strong>，则他们可以进行互动。两个区间只要&nbsp;<strong>至少有一个&nbsp;</strong>公共时间点，就认为是重叠的。</p>

<p>如果一个团队中&nbsp;<strong>至少存在一个&nbsp;</strong>员工，可以与团队中的所有其他成员互动，则该团队是&nbsp;<strong>有效的</strong>。</p>

<p>返回一个整数，表示这样的团队的&nbsp;<strong>最大可能规模</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">startTime = [1,2,3], endTime = [4,5,6]</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>i = 0</code>，区间为 <code>[1, 4]</code>。</li>
	<li>它与 <code>i = 1</code> 的区间 <code>[2, 5]</code> 和 <code>i = 2</code> 的区间 <code>[3, 6]</code> 都有重叠。</li>
	<li>因此，索引 0 可以与所有其他索引互动，团队规模为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">startTime = [2,5,8], endTime = [3,7,9]</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>i = 0</code>，区间 <code>[2, 3]</code> 与 <code>[5, 7]</code> 和 <code>[8, 9]</code> 都没有重叠。</li>
	<li>对于 <code>i = 1</code>，区间 <code>[5, 7]</code> 与 <code>[2, 3]</code> 和 <code>[8, 9]</code> 都没有重叠。</li>
	<li>对于 <code>i = 2</code>，区间 <code>[8, 9]</code> 与 <code>[2, 3]</code> 和 <code>[5, 7]</code> 都没有重叠。</li>
	<li>因此，没有任何一个索引可以与其他所有人互动，最大团队规模为 1。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">startTime = [3,4,6], endTime = [8,5,7]</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>i = 0</code>，区间为 <code>[3, 8]</code>。</li>
	<li>它与 <code>i = 1</code> 的区间 <code>[4, 5]</code> 和 <code>i = 2</code> 的区间 <code>[6, 7]</code> 都有重叠。</li>
	<li>因此，索引 0 可以与所有其他索引互动，团队规模为 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == startTime.length == endTime.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= startTime[i] &lt;= endTime[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 有效团队存在一人与其余所有人区间相交。求最大团队规模。 $n \le 10^5$。
>
> 与 $i$ 相交的人构成以 $i$ 为「中心」的团队，规模即与 $i$ 重叠的人数（含自身）。
>
> 将全体左端、右端分别排序。对区间 $[l,r]$，结束早于 $l$ 的人数与开始晚于 $r$ 的人数都可用二分得到，其差为重叠人数。
>
> 对每个员工取最大即可。中心人必存在于最优团队中。

我们首先将每个员工的开始时间和结束时间组合成一个区间 $\textit{intervals}$，并分别对所有员工的开始时间和结束时间进行排序。

对于每个员工 $i$，我们可以使用二分查找来计算出有多少员工的结束时间不早于 $i$ 的开始时间，以及有多少员工的开始时间不晚于 $i$ 的结束时间。两者的差值即为与员工 $i$ 有重叠的员工数量。我们遍历所有员工，计算出与每个员工有重叠的员工数量，并取最大值即为答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是员工的数量。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> A valid team has one member who overlaps every other member. We want the largest such team. $n \le 10^5$.
>
> People who overlap $i$ form a team centered at $i$, whose size is the number of intervals overlapping $i$ (including $i$).
>
> Sort all left and right endpoints. For $[l,r]$, binary search how many end before $l$ and how many start after $r$; the difference is the overlap count.
>
> Take the maximum over employees. An optimal team always has such a center.

We first combine each employee's start and end times into an interval array, $\textit{intervals}$, and sort all start times and end times separately.

For each employee $i$, we use binary search to compute how many employees have end times not earlier than employee $i$'s start time, and how many employees have start times not later than employee $i$'s end time. The difference between these two counts is the number of employees whose intervals overlap with employee $i$. We iterate through all employees, compute the overlap count for each one, and take the maximum as the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of employees.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 startTime 与 endTime"]) --> A["组合区间列表 intervals，并分别对起止数组排序"]
    A --> B["枚举每个中心员工区间 [l, r]"]
    B --> C["二分查找结束早于 l 的人数 cntBefore"]
    C --> D["二分查找开始晚于 r 的人数 cntAfter"]
    D --> E["用 n - cntBefore - cntAfter 更新最大规模 ans"]
    E --> B
    B -->|"枚举结束"| Z(["返回最大重叠团队规模 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3893 Maximum Team Size with Overlapping Intervals.js](./3893%20Maximum%20Team%20Size%20with%20Overlapping%20Intervals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-team-size-with-overlapping-intervals/description/
 */

function maximumTeamSize(startTime, endTime) {
    const n = startTime.length;
    const intervals = Array.from({
        length: n
    }, (_, i)=>[
            startTime[i],
            endTime[i]
        ]);
    startTime.sort((a, b)=>a - b);
    endTime.sort((a, b)=>a - b);
    let ans = 0;
    for (const [l, r] of intervals){
        const i = search(endTime, l - 1);
        const j = search(startTime, r);
        ans = Math.max(ans, j - i);
    }
    return ans;
}
function search(arr, x) {
    let l = 0;
    let r = arr.length;
    while(l < r){
        const mid = l + r >> 1;
        if (arr[mid] > x) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
```

### Go

> 源码：[3893 Maximum Team Size with Overlapping Intervals.go](./3893%20Maximum%20Team%20Size%20with%20Overlapping%20Intervals.go)

```go
// @desc see:https://leetcode.com/problems/maximum-team-size-with-overlapping-intervals/description/

func maximumTeamSize(startTime []int, endTime []int) int {
	n := len(startTime)
	intervals := make([][2]int, n)
	for i := 0; i < n; i++ {
		intervals[i] = [2]int{startTime[i], endTime[i]}
	}

	sort.Ints(startTime)
	sort.Ints(endTime)

	ans := 0
	for _, it := range intervals {
		l, r := it[0], it[1]

		i := sort.Search(len(endTime), func(k int) bool { return endTime[k] > l-1 })
		j := sort.Search(len(startTime), func(k int) bool { return startTime[k] > r })

		ans = max(ans, j-i)
	}

	return ans
}
```

### Rust

> 源码：[3893 Maximum Team Size with Overlapping Intervals.rs](./3893%20Maximum%20Team%20Size%20with%20Overlapping%20Intervals.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-team-size-with-overlapping-intervals/description/

impl Solution {
    pub fn maximum_team_size(mut start_time: Vec<i32>, mut end_time: Vec<i32>) -> i32 {
        let intervals: Vec<(i32, i32)> = start_time
            .iter()
            .copied()
            .zip(end_time.iter().copied())
            .collect();
        start_time.sort_unstable();
        end_time.sort_unstable();

        let mut ans = 0usize;
        for (l, r) in intervals {
            let i = end_time.partition_point(|&x| x < l);
            let j = start_time.partition_point(|&x| x <= r);
            ans = ans.max(j.saturating_sub(i));
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3893](https://leetcode.cn/problems/maximum-team-size-with-overlapping-intervals/description/) · [LeetCode #3893](https://leetcode.com/problems/maximum-team-size-with-overlapping-intervals/description/)。
