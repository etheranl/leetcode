# [4056. 统计相交区间对 I (Number of Intersecting Interval Pairs I)](https://leetcode.cn/problems/number-of-intersecting-interval-pairs-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-intersecting-interval-pairs-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-intersecting-interval-pairs-i/description/) | 源码：[JavaScript](./4056%20Number%20of%20Intersecting%20Interval%20Pairs%20I.js) · [Go](./4056%20Number%20of%20Intersecting%20Interval%20Pairs%20I.go) · [Rust](./4056%20Number%20of%20Intersecting%20Interval%20Pairs%20I.rs)

## 题目描述

<p>给你一个包含 <code>n</code> 个元素的二维整数数组 <code>intervals</code>，其中 <code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 表示从 <code>start<sub>i</sub></code> 到 <code>end<sub>i</sub></code> 的<strong>&nbsp;闭区间</strong>&nbsp;。</p>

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
	<li><code>2 &lt;= intervals.length &lt;= 100</code></li>
	<li><code>intervals[i] == [start<sub>i</sub>, end<sub>i</sub>]</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 双指针

> **思考**
>
> $n \le 100$，枚举全部下标对判断是否相交就能通过。两个闭区间不相交，当且仅当其中一个的右端点严格小于另一个的左端点。
>
> 直接枚举要对每个对写两端判断。从 $\frac{n(n-1)}{2}$ 里减去不相交对更干净：对每个左端点，统计有多少个区间已经在它开始之前结束。
>
> 左右端点分别排序后，指针只向右移动，一次扫描就能得到每个起点对应的不相交个数。

两个闭区间 $[l_1, r_1]$、 $[l_2, r_2]$ 不相交，当且仅当 $r_1 < l_2$ 或 $r_2 < l_1$。

区间对的总数为 $\frac{n(n-1)}{2}$。我们统计不相交的对数，再从总数中减去。

将所有左端点、右端点分别升序排列。从左到右枚举每个左端点 $s$，用指针 $i$ 维护满足 $\textit{ends}[i] < s$ 的区间个数，这些区间与当前区间不相交，从答案中减去。

每个不相交对恰好被统计一次：右端点更小的那个区间，会在扫描另一个区间的左端点时被计入。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是区间的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Two Pointers

> **Thinking**
>
> $n \le 100$, so enumerating every index pair and checking intersection would pass. Two closed intervals are disjoint if and only if one right endpoint is strictly less than the other left endpoint.
>
> Pairwise checks need both sides of that test. It is cleaner to start from $\frac{n(n-1)}{2}$ and subtract the disjoint pairs: for each left endpoint, count how many intervals have already ended before it starts.
>
> After sorting the left and right endpoints separately, a pointer that only moves right counts those finished intervals in one scan.

Two closed intervals $[l_1, r_1]$ and $[l_2, r_2]$ are disjoint if and only if $r_1 < l_2$ or $r_2 < l_1$.

The total number of pairs is $\frac{n(n-1)}{2}$. We count the disjoint pairs and subtract them from the total.

Sort all left endpoints and all right endpoints in ascending order. Enumerate each left endpoint $s$ from left to right, and maintain a pointer $i$ for the number of intervals with $\textit{ends}[i] < s$. Those intervals are disjoint from the current one, so we subtract that count from the answer.

Each disjoint pair is counted exactly once: the interval with the smaller right endpoint is charged when we scan the other interval's left endpoint.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of intervals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间列表 intervals"]) --> A["提取全部左端点 starts 与右端点 ends 各自升序排序"]
    A --> B["初始化总对数 ans = n*(n-1)/2 与指针 i=0"]
    B --> C["遍历每个排序后的起点 start"]
    C --> D{"ends[i] 严格小于 start?"}
    D -->|"是"| E["指针 i 右移一位统计已结束区间"]
    D -->|"否"| F["从 ans 中扣除不相交区间数 i"]
    E --> D
    F --> Z(["返回最终相交区间对数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4056 Number of Intersecting Interval Pairs I.js](./4056%20Number%20of%20Intersecting%20Interval%20Pairs%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-intersecting-interval-pairs-i/description/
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

> 源码：[4056 Number of Intersecting Interval Pairs I.go](./4056%20Number%20of%20Intersecting%20Interval%20Pairs%20I.go)

```go
// @desc see:https://leetcode.com/problems/number-of-intersecting-interval-pairs-i/description/

func countIntersectingIntervals(intervals [][]int) int {
	n := len(intervals)
	starts := make([]int, n)
	ends := make([]int, n)
	for i, p := range intervals {
		starts[i] = p[0]
		ends[i] = p[1]
	}
	slices.Sort(starts)
	slices.Sort(ends)
	ans := n * (n - 1) / 2
	i := 0
	for _, start := range starts {
		for i < n && ends[i] < start {
			i++
		}
		ans -= i
	}
	return ans
}
```

### Rust

> 源码：[4056 Number of Intersecting Interval Pairs I.rs](./4056%20Number%20of%20Intersecting%20Interval%20Pairs%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-intersecting-interval-pairs-i/description/

impl Solution {
    pub fn count_intersecting_intervals(intervals: Vec<Vec<i32>>) -> i32 {
        let mut intervals = intervals
            .into_iter()
            .flat_map(|interval| {
                let [start, end] = interval.try_into().ok().unwrap();

                [start * 2, end * 2 + 1]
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
- 题目来源：[力扣中文 #4056](https://leetcode.cn/problems/number-of-intersecting-interval-pairs-i/description/) · [LeetCode #4056](https://leetcode.com/problems/number-of-intersecting-interval-pairs-i/description/)。
