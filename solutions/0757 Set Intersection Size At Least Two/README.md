# [757. 设置交集大小至少为2 (Set Intersection Size At Least Two)](https://leetcode.cn/problems/set-intersection-size-at-least-two/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/set-intersection-size-at-least-two/description/) · [LeetCode 英文题面](https://leetcode.com/problems/set-intersection-size-at-least-two/description/) | 源码：[JavaScript](./757%20Set%20Intersection%20Size%20At%20Least%20Two.js) · [Go](./757%20Set%20Intersection%20Size%20At%20Least%20Two.go) · [Rust](./757%20Set%20Intersection%20Size%20At%20Least%20Two.rs)

## 题目描述

<p>给你一个二维整数数组 <code>intervals</code> ，其中 <code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 表示从 <code>start<sub>i</sub></code> 到 <code>end<sub>i</sub></code> 的所有整数，包括 <code>start<sub>i</sub></code> 和 <code>end<sub>i</sub></code> 。</p>

<p><strong>包含集合</strong> 是一个名为 <code>nums</code> 的数组，并满足 <code>intervals</code> 中的每个区间都 <strong>至少</strong> 有 <strong>两个</strong> 整数在 <code>nums</code> 中。</p>

<ul>
	<li>例如，如果 <code>intervals = [[1,3], [3,7], [8,9]]</code> ，那么 <code>[1,2,4,7,8,9]</code> 和 <code>[2,3,4,8,9]</code> 都符合 <strong>包含集合</strong> 的定义。</li>
</ul>

<p>返回包含集合可能的最小大小。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[1,3],[3,7],[8,9]]
<strong>输出：</strong>5
<strong>解释：</strong>nums = [2, 3, 4, 8, 9].
可以证明不存在元素数量为 4 的包含集合。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[1,3],[1,4],[2,5],[3,5]]
<strong>输出：</strong>3
<strong>解释：</strong>nums = [2, 3, 4].
可以证明不存在元素数量为 2 的包含集合。 
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[1,2],[2,3],[2,4],[4,5]]
<strong>输出：</strong>5
<strong>解释：</strong>nums = [1, 2, 3, 4, 5].
可以证明不存在元素数量为 4 的包含集合。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= intervals.length &lt;= 3000</code></li>
	<li><code>intervals[i].length == 2</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt; end<sub>i</sub> &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 选尽量少的点，使每个区间至少盖住两个。区间 $3000$ 个，枚举子集不可行。应让点尽量靠右，以便被后续区间复用。
>
> 按右端升序、同右端按左端降序排序后，先处理更「紧」的区间。维护已放置的最后两点 $s<e$。
>
> 区间已含两点则跳过；只含 $e$ 则在右端补 $b$；两点都不含则放 $b-1$ 与 $b$。这样每步补点最少且最靠右。

我们希望在数轴上选出尽可能少的整数点，使得每个区间都至少包含两个点。一个经典而有效的策略是按照区间的右端点进行排序，并尽量让已选取的点位于区间的右侧，以便这些点能覆盖更多后续区间。

首先将所有区间按照如下规则排序：

1. 按右端点从小到大；
2. 若右端点相同，按左端点从大到小。

这样排序的原因是：右端点越小的区间“可操作空间”越少，应优先满足；当右端点相同时，左端点更大的区间更窄，更应优先被处理。

随后，我们使用两个变量 $s$ 和 $e$ 分别记录当前所有已处理区间所共同拥有的 **倒数第二个点** 和 **最后一个点**。初始时 $s = e = -1$，表示还没有放置任何点。

接下来依次处理排序后的区间 $[a, b]$，根据它与 $\{s, e\}$ 的关系分三种情况讨论：

1. **若 $a \leq s$**：
   当前区间已包含 $s$ 和 $e$ 两个点，无需额外放点。

2. **若 $s < a \leq e$**：
   当前区间只包含一个点（即 $e$），还需要补一个点。为了让新点对后续区间最有帮助，我们选择在区间最右侧的点 $b$。此时更新 $\textit{ans} = \textit{ans} + 1$，并将新的两点设为 $\{e, b\}$。

3. **若 $a > e$**：
   当前区间完全不包含已有的两个点，需要补两个点。最优选择是在区间最右侧放置 $\{b - 1, b\}$。此时更新 $\textit{ans} = \textit{ans} + 2$，并将新的两点设为 $\{b - 1, b\}$。

最终返回总共放置的点数 $\textit{ans}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为区间的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> Pick as few points as possible so every interval contains at least two. $3000$ intervals rule out subsets. Points should sit as far right as possible to be reused.
>
> Sort by end, then by start descending, so tighter intervals come first. Keep the last two placed points $s<e$.
>
> Skip if both lie in the interval; if only $e$ does, add $b$; if neither does, add $b-1$ and $b$. Each step adds the fewest, rightmost points.

We want to select as few integer points as possible on the number line such that each interval contains at least two points. A classic and effective strategy is to sort intervals by their right endpoints and try to place selected points towards the right side of intervals, so that these points can cover more subsequent intervals.

First, sort all intervals by the following rules:

1. Sort by right endpoint in ascending order;
2. If right endpoints are equal, sort by left endpoint in descending order.

The reason for this sorting is: intervals with smaller right endpoints have less "operational space" and should be satisfied first; when right endpoints are equal, intervals with larger left endpoints are narrower and should be prioritized.

Next, we use two variables $s$ and $e$ to record the **second-to-last point** and **last point** that are common to all currently processed intervals. Initially, $s = e = -1$, indicating that no points have been placed yet.

Then we process the sorted intervals $[a, b]$ one by one, and discuss three cases based on their relationship with $\{s, e\}$:

1. **If $a \leq s$**:
   The current interval already contains both points $s$ and $e$, so no additional points are needed.

2. **If $s < a \leq e$**:
   The current interval only contains one point (i.e., $e$), and needs one more point. To make the new point most helpful for subsequent intervals, we choose the rightmost point $b$ in the interval. Update $\textit{ans} = \textit{ans} + 1$, and set the new two points to $\{e, b\}$.

3. **If $a > e$**:
   The current interval does not contain either of the existing two points, so two points need to be added. The optimal choice is to place $\{b - 1, b\}$ at the rightmost side of the interval. Update $\textit{ans} = \textit{ans} + 2$, and set the new two points to $\{b - 1, b\}$.

Finally, return the total number of points placed, $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of intervals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间列表 intervals"]) --> A["按右端点升序、同右端按左端点降序排序"]
    A --> B["维护已选最右两点 s 小于 e，遍历区间 [a, b]"]
    B --> C{"a ≤ s 已含两点?"}
    C -->|"是"| D["跳过当前区间"]
    C -->|"否"| E{"a 大于 e 全无交集?"}
    E -->|"是"| F["在右端选 b-1 与 b，答案加 2"]
    E -->|"否"| G["仅含 e，在右端补选 b 并置 s = e, e = b"]
    D --> Z(["返回总选点数 ans"])
    F --> Z
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[757 Set Intersection Size At Least Two.js](./757%20Set%20Intersection%20Size%20At%20Least%20Two.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/set-intersection-size-at-least-two/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number}
 */
function intersectionSizeTwo(intervals) {
    intervals.sort((a, b)=>a[1] !== b[1] ? a[1] - b[1] : b[0] - a[0]);
    let s = -1;
    let e = -1;
    let ans = 0;
    for (const [a, b] of intervals){
        if (a <= s) {
            continue;
        }
        if (a > e) {
            ans += 2;
            s = b - 1;
            e = b;
        } else {
            ans += 1;
            s = e;
            e = b;
        }
    }
    return ans;
}
```

### Go

> 源码：[757 Set Intersection Size At Least Two.go](./757%20Set%20Intersection%20Size%20At%20Least%20Two.go)

```go
// @desc see:https://leetcode.com/problems/set-intersection-size-at-least-two/description/

func intersectionSizeTwo(intervals [][]int) int {
	sort.Slice(intervals, func(i, j int) bool {
		a, b := intervals[i], intervals[j]
		if a[1] == b[1] {
			return a[0] > b[0]
		}
		return a[1] < b[1]
	})
	ans := 0
	s, e := -1, -1
	for _, v := range intervals {
		a, b := v[0], v[1]
		if a <= s {
			continue
		}
		if a > e {
			ans += 2
			s, e = b-1, b
		} else {
			ans += 1
			s, e = e, b
		}
	}
	return ans
}
```

### Rust

> 源码：[757 Set Intersection Size At Least Two.rs](./757%20Set%20Intersection%20Size%20At%20Least%20Two.rs)

```rust
// @desc see:https://leetcode.com/problems/set-intersection-size-at-least-two/description/

use std::cmp::Reverse;

impl Solution {
    pub fn intersection_size_two(intervals: Vec<Vec<i32>>) -> i32 {
        let mut intervals = intervals
            .into_iter()
            .map(|interval| <(_, _)>::from(<[_; 2]>::try_from(interval).ok().unwrap()))
            .collect::<Vec<_>>();

        intervals.sort_unstable_by_key(|&(left, right)| (right, Reverse(left)));

        let mut result = 0;
        let mut prev_1 = i32::MIN;
        let mut prev_2 = i32::MIN;

        for (left, right) in intervals {
            if left > prev_2 {
                result += 2;
                prev_1 = right - 1;
                prev_2 = right;
            } else if left > prev_1 {
                result += 1;
                prev_1 = prev_2;
                prev_2 = right;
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
- 题目来源：[力扣中文 #757](https://leetcode.cn/problems/set-intersection-size-at-least-two/description/) · [LeetCode #757](https://leetcode.com/problems/set-intersection-size-at-least-two/description/)。
