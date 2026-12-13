# [1272. 删除区间 (Remove Interval) 🔒](https://leetcode.cn/problems/remove-interval/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-interval/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-interval/description/) | 源码：[JavaScript](./1272%20Remove%20Interval.js) · [Go](./1272%20Remove%20Interval.go) · [Rust](./1272%20Remove%20Interval.rs)

## 题目描述

<p>实数集合可以表示为若干不相交区间的并集，其中每个区间的形式为 <code>[a, b)</code>（左闭右开），表示满足&nbsp;<code>a &lt;= x &lt; b</code> 的所有实数&nbsp; <code>x</code>&nbsp;的集合。如果某个区间&nbsp;<code>[a, b)</code> 中包含实数 <code>x</code> ，则称实数 <code>x</code> 在集合中。</p>

<p>给你一个 <strong>有序的</strong> 不相交区间列表 <code>intervals</code>&nbsp;。<code>intervals</code> 表示一个实数集合，其中每一项 <code>intervals[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 都表示一个区间 <code>[a<sub>i</sub>, b<sub>i</sub>)</code> 。再给你一个要删除的区间 <code>toBeRemoved</code> 。</p>

<p>返回 <em>一组实数，该实数表示<code>intervals</code> 中&nbsp;<strong>删除</strong>&nbsp;了 <code>toBeRemoved</code> 的部分</em>&nbsp;。<em>换句话说，返回实数集合，并满足集合中的每个实数 <code>x</code> 都在&nbsp;<code>intervals</code> 中，但不在 <code>toBeRemoved</code> 中。你的答案应该是一个如上所述的 <strong>有序的</strong> 不相连的间隔列表&nbsp;。</em></p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/removeintervalex1.png" />
<pre>
<strong>输入：</strong>intervals = [[0,2],[3,4],[5,7]], toBeRemoved = [1,6]
<strong>输出：</strong>[[0,1],[6,7]]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/removeintervalex2.png" />
<pre>
<strong>输入：</strong>intervals = [[0,5]], toBeRemoved = [2,3]
<strong>输出：</strong>[[0,2],[3,5]]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[-5,-4],[-3,-2],[1,2],[3,5],[8,9]], toBeRemoved = [-1,4]
<strong>输出：</strong>[[-5,-4],[-3,-2],[4,5],[8,9]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= intervals.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= a<sub>i</sub> &lt; b<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 从已排序且互不重叠的区间中挖掉 $[x,y)$。每个区间与删除段的关系只有相离、被完全覆盖、或被切成左右两段。从左到右分类：不相交则原样保留，相交则可能写下 $[a,x)$ 与 $[y,b)$。线性一遍，无需再排序。

我们记要删除的区间为 $[x, y)$，遍历区间列表，对于每个区间 $[a, b)$，有以下三种情况：

- $a \geq y$ 或 $b \leq x$，表示该区间与要删除的区间没有交集，直接将该区间加入答案；
- $a \lt x$, $b \gt y$，表示该区间与要删除的区间有交集，将该区间分成两个区间加入答案；
- $a \geq x$, $b \leq y$，表示该区间被要删除的区间完全覆盖，不加入答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为区间列表的长度。

## Solution Explanation (English)

### Solution 1: Case Discussion

> **Thinking**
>
> We cut $[x,y)$ out of sorted disjoint intervals. Each interval is disjoint from the cut, fully covered, or split into a left and a right piece. Scanning left to right, we keep a disjoint interval as is and maybe emit $[a,x)$ and $[y,b)$ when they overlap. One linear pass; no extra sort.

We denote the interval to be removed as $[x, y)$. We traverse the interval list, and for each interval $[a, b)$, there are three cases:

- $a \geq y$ or $b \leq x$, which means that this interval does not intersect with the interval to be removed. We directly add this interval to the answer.
- $a \lt x$, $b \gt y$, which means that this interval intersects with the interval to be removed. We split this interval into two intervals and add them to the answer.
- $a \geq x$, $b \leq y$, which means that this interval is completely covered by the interval to be removed. We do not add it to the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the interval list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 intervals 与删除区间 [x, y)"]) --> A["遍历每个区间 [a, b)"]
    A --> B{"b ≤ x 或 a ≥ y?"}
    B -->|"是"| C["无交集, 直接保留 [a, b)"]
    B -->|"否"| D["若 a 小于 x 则保留左段 [a, x)"]
    D --> E["若 b 大于 y 则保留右段 [y, b)"]
    C --> F{"还有下一区间?"}
    E --> F
    F -->|"是"| A
    F -->|"否"| Z(["返回结果列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1272 Remove Interval.js](./1272%20Remove%20Interval.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-interval/description/
 */

/**
 * @param {number[][]} intervals
 * @param {number[]} toBeRemoved
 * @return {number[][]}
 */
var removeInterval = function(intervals, toBeRemoved) {
  const result = [];
  const [removeStart, removeEnd] = toBeRemoved;

  for (const [start, end] of intervals) {
    if (end <= removeStart || start >= removeEnd) {
      result.push([start, end]);
    } else {
      if (start < removeStart) {
        result.push([start, removeStart]);
      }
      if (end > removeEnd) {
        result.push([removeEnd, end]);
      }
    }
  }

  return result;
};
```

### Go

> 源码：[1272 Remove Interval.go](./1272%20Remove%20Interval.go)

```go
// @desc see:https://leetcode.com/problems/remove-interval/description/

func removeInterval(intervals [][]int, toBeRemoved []int) (ans [][]int) {
	x, y := toBeRemoved[0], toBeRemoved[1]
	for _, e := range intervals {
		a, b := e[0], e[1]
		if a >= y || b <= x {
			ans = append(ans, e)
		} else {
			if a < x {
				ans = append(ans, []int{a, x})
			}
			if b > y {
				ans = append(ans, []int{y, b})
			}
		}
	}
	return
}
```

### Rust

> 源码：[1272 Remove Interval.rs](./1272%20Remove%20Interval.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-interval/description/

impl Solution {
    pub fn remove_interval(intervals: Vec<Vec<i32>>, to_be_removed: Vec<i32>) -> Vec<Vec<i32>> {
        let l = to_be_removed[0];
        let r = to_be_removed[1];
        let mut res = vec![];
        for interval in intervals {
            if interval[1] < l || interval[0] > r {
                res.push(interval);
            } else {
                if interval[0] < l {
                    res.push(vec![interval[0], l.min(interval[1])]);
                }
                if interval[1] > r {
                    res.push(vec![r.max(interval[0]), interval[1]]);
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1272](https://leetcode.cn/problems/remove-interval/description/) · [LeetCode #1272](https://leetcode.com/problems/remove-interval/description/)。
