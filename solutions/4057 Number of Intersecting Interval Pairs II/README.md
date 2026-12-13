# [4057. 统计相交区间对 II (Number of Intersecting Interval Pairs II)](https://leetcode.cn/problems/number-of-intersecting-interval-pairs-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-intersecting-interval-pairs-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/description/) | 源码：[JavaScript](./4057%20Number%20of%20Intersecting%20Interval%20Pairs%20II.js) · [Go](./4057%20Number%20of%20Intersecting%20Interval%20Pairs%20II.go) · [Rust](./4057%20Number%20of%20Intersecting%20Interval%20Pairs%20II.rs)

## 题目描述

<p>给你一个包含 <code>n</code> 个元素的二维整数数组 <code>intervals</code>，其中 <code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 表示从 <code>start<sub>i</sub></code> 到 <code>end<sub>i</sub></code> 的<strong>&nbsp;闭区间</strong>。</p>

<p>返回满足 <code>0 &lt;= i &lt; j &lt; n</code>，且 <code>intervals[i]</code> 与 <code>intervals[j]</code> <strong>相交</strong>&nbsp;的下标对 <code>(i, j)</code> 的数量。</p>

<p>如果两个区间至少有一个公共点，则称它们&nbsp;<strong>相交</strong>。仅共享一个端点的情况也视为相交。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">intervals = [[1,2],[2,3],[3,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>共有 2 对相交区间：</p>

<ul>
	<li>区间 <code>[1, 2]</code> 和 <code>[2, 3]</code> 在点 2 处相交。</li>
	<li>区间 <code>[2, 3]</code> 和 <code>[3, 4]</code> 在点 3 处相交。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">intervals = [[1,5],[2,4],[3,6]]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>共有 3 对相交区间：</p>

<ul>
	<li><code>[1, 5]</code> 和 <code>[2, 4]</code> 的交集为 <code>[2, 4]</code>。</li>
	<li><code>[1, 5]</code> 和 <code>[3, 6]</code> 的交集为 <code>[3, 5]</code>。</li>
	<li><code>[2, 4]</code> 和 <code>[3, 6]</code> 的交集为 <code>[3, 4]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">intervals = [[1,2],[3,4],[5,6]]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>不存在相交的区间对。因此，答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == intervals.length &lt;= 10<sup>5</sup></code></li>
	<li><code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 双指针

> **思考**
>
> 题意与上一问相同，但 $n = 10^5$，枚举所有对会超时，必须把判断压到 $O(n \log n)$。
>
> 不相交的充要条件不变。总数减去「一端完全结束在另一端开始之前」的对数，就是相交对。
>
> 排序加双指针仍然够用。区间对数可达 $10^{10}$ 量级，需要 64 位整数。

两个闭区间 $[l_1, r_1]$、 $[l_2, r_2]$ 不相交，当且仅当 $r_1 < l_2$ 或 $r_2 < l_1$。

区间对的总数为 $\frac{n(n-1)}{2}$。我们统计不相交的对数，再从总数中减去。

将所有左端点、右端点分别升序排列。从左到右枚举每个左端点 $s$，用指针 $i$ 维护满足 $\textit{ends}[i] < s$ 的区间个数，这些区间与当前区间不相交，从答案中减去。

每个不相交对恰好被统计一次：右端点更小的那个区间，会在扫描另一个区间的左端点时被计入。答案可能超过 $32$ 位整数范围，需使用 $64$ 位整数。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是区间的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Two Pointers

> **Thinking**
>
> The statement matches the previous problem, but $n = 10^5$, so enumerating every pair times out and the check must drop to $O(n \log n)$.
>
> The disjoint condition is unchanged. Subtracting the pairs where one interval ends before the other starts from the total yields the intersecting pairs.
>
> Sorting plus two pointers is still enough. The number of pairs can reach $10^{10}$, so we need 64-bit integers.

Two closed intervals $[l_1, r_1]$ and $[l_2, r_2]$ are disjoint if and only if $r_1 < l_2$ or $r_2 < l_1$.

The total number of pairs is $\frac{n(n-1)}{2}$. We count the disjoint pairs and subtract them from the total.

Sort all left endpoints and all right endpoints in ascending order. Enumerate each left endpoint $s$ from left to right, and maintain a pointer $i$ for the number of intervals with $\textit{ends}[i] < s$. Those intervals are disjoint from the current one, so we subtract that count from the answer.

Each disjoint pair is counted exactly once: the interval with the smaller right endpoint is charged when we scan the other interval's left endpoint. The answer may exceed the 32-bit integer range, so we use 64-bit integers.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of intervals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大规模区间列表 intervals"]) --> A["分别提取 starts 与 ends 升序排序"]
    A --> B["64 位整数初始化全组合数 ans = n*(n-1)/2"]
    B --> C["顺序扫描 starts 中每个区间起点 start"]
    C --> D["双指针推进 ends[i] 小于 start 统计早于其结束的对"]
    D --> E["从总数 ans 中扣除对应不相交对数"]
    E --> Z(["返回相交区间对总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4057 Number of Intersecting Interval Pairs II.js](./4057%20Number%20of%20Intersecting%20Interval%20Pairs%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number}
 */
function countIntersectingIntervals(intervals) {
    const n = intervals.length;
    const starts = intervals.map(([s])=>s).sort((a, b)=>a - b);
    const ends = intervals.map(([, e])=>e).sort((a, b)=>a - b);
    let ans = n * (n - 1) / 2;
    let i = 0;
    for (const start of starts){
        while(i < n && ends[i] < start){
            i++;
        }
        ans -= i;
    }
    return ans;
}
```

### Go

> 源码：[4057 Number of Intersecting Interval Pairs II.go](./4057%20Number%20of%20Intersecting%20Interval%20Pairs%20II.go)

```go
// @desc see:https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/description/

func countIntersectingIntervals(intervals [][]int) int64 {
	n := len(intervals)
	starts := make([]int, n)
	ends := make([]int, n)
	for i, p := range intervals {
		starts[i] = p[0]
		ends[i] = p[1]
	}
	slices.Sort(starts)
	slices.Sort(ends)
	ans := int64(n) * int64(n-1) / 2
	i := 0
	for _, start := range starts {
		for i < n && ends[i] < start {
			i++
		}
		ans -= int64(i)
	}
	return ans
}
```

### Rust

> 源码：[4057 Number of Intersecting Interval Pairs II.rs](./4057%20Number%20of%20Intersecting%20Interval%20Pairs%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/description/

impl Solution {
    pub fn count_intersecting_intervals(intervals: Vec<Vec<i32>>) -> i64 {
        let mut intervals = intervals
            .into_iter()
            .flat_map(|interval| {
                let [start, end] = interval.try_into().ok().unwrap();

                [start.cast_unsigned() * 2, end.cast_unsigned() * 2 + 1]
            })
            .collect::<Box<_>>();

        intervals.sort_unstable();

        let mut count = 0;
        let mut result = 0;

        for state in intervals {
            if state & 1 == 0 {
                result += count;
                count += 1;
            } else {
                count -= 1;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4057](https://leetcode.cn/problems/number-of-intersecting-interval-pairs-ii/description/) · [LeetCode #4057](https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/description/)。
