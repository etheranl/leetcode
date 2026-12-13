# [2849. 判断能否在给定时间到达单元格 (Determine if a Cell Is Reachable at a Given Time)](https://leetcode.cn/problems/determine-if-a-cell-is-reachable-at-a-given-time/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/determine-if-a-cell-is-reachable-at-a-given-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/determine-if-a-cell-is-reachable-at-a-given-time/description/) | 源码：[JavaScript](./2849%20Determine%20if%20a%20Cell%20Is%20Reachable%20at%20a%20Given%20Time.js) · [Go](./2849%20Determine%20if%20a%20Cell%20Is%20Reachable%20at%20a%20Given%20Time.go) · [Rust](./2849%20Determine%20if%20a%20Cell%20Is%20Reachable%20at%20a%20Given%20Time.rs)

## 题目描述

<p>给你四个整数 <code>sx</code>、<code>sy</code>、<code>fx</code>、<code>fy</code>&nbsp; 以及一个 <strong>非负整数</strong> <code>t</code> 。</p>

<p>在一个无限的二维网格中，你从单元格 <code>(sx, sy)</code> 开始出发。每一秒，你 <strong>必须</strong> 移动到任一与之前所处单元格相邻的单元格中。</p>

<p>如果你能在 <strong>恰好 </strong><code>t</code><strong> 秒</strong> 后到达单元格<em> </em><code>(fx, fy)</code> ，返回 <code>true</code> ；否则，返回&nbsp; <code>false</code> 。</p>

<p>单元格的 <strong>相邻单元格</strong> 是指该单元格周围与其至少共享一个角的 8 个单元格。你可以多次访问同一个单元格。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/example2.svg" style="width: 443px; height: 243px;" />
<pre>
<strong>输入：</strong>sx = 2, sy = 4, fx = 7, fy = 7, t = 6
<strong>输出：</strong>true
<strong>解释：</strong>从单元格 (2, 4) 开始出发，穿过上图标注的单元格，可以在恰好 6 秒后到达单元格 (7, 7) 。 
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/example1.svg" style="width: 383px; height: 202px;" />
<pre>
<strong>输入：</strong>sx = 3, sy = 1, fx = 7, fy = 3, t = 3
<strong>输出：</strong>false
<strong>解释：</strong>从单元格 (3, 1) 开始出发，穿过上图标注的单元格，至少需要 4 秒后到达单元格 (7, 3) 。 因此，无法在 3 秒后到达单元格 (7, 3) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= sx, sy, fx, fy &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= t &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：分情况讨论

> **思考**
>
> 每秒可走相邻八个方向，最短时间是切比雪夫距离 $\max(|dx|,|dy|)$。起点与终点重合时， $t=1$ 会走出再无法在下一秒回到原处（除非再花时间），故仅当 $t\ne 1$ 可达；其余情形只要 $t$ 不小于该距离即可，多出的时间可在附近迂回。

如果起点和终点相同，那么只有当 $t \neq 1$ 时，才能在给定时间到达终点。

否则，我们可以计算出起点和终点的横纵坐标之差，然后取最大值，如果最大值小于等于给定时间，那么就可以在给定时间到达终点。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Case Discussion

> **Thinking**
>
> An eight-direction step makes the shortest time the Chebyshev distance $\max(|dx|,|dy|)$. If start equals finish, $t=1$ leaves the cell and cannot return in that single move, so only $t\ne 1$ works; otherwise any $t$ at least that distance is enough, with extra time spent wandering.

If the starting point and the destination are the same, then we can only reach the destination within the given time if $t \neq 1$.

Otherwise, we can calculate the difference in the x and y coordinates between the starting point and the destination, and then take the maximum value. If the maximum value is less than or equal to the given time, then we can reach the destination within the given time.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起点 (sx, sy)、终点 (fx, fy) 与时间 t"]) --> A{"起点与终点重合?"}
    A -->|"是"| B(["仅当 t ≠ 1 时返回 true"])
    A -->|"否"| C["计算横纵坐标差 dx = abs(sx-fx), dy = abs(sy-fy)"]
    C --> D["求切比雪夫最短距离 max(dx, dy)"]
    D --> Z(["判断 max(dx, dy) ≤ t 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2849 Determine if a Cell Is Reachable at a Given Time.js](./2849%20Determine%20if%20a%20Cell%20Is%20Reachable%20at%20a%20Given%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/determine-if-a-cell-is-reachable-at-a-given-time/description/
 */

/**
 * @param {number} sx
 * @param {number} sy
 * @param {number} fx
 * @param {number} fy
 * @param {number} t
 * @return {boolean}
 */
function isReachableAtTime(sx, sy, fx, fy, t) {
    if (sx === fx && sy === fy) {
        return t !== 1;
    }
    const dx = Math.abs(sx - fx);
    const dy = Math.abs(sy - fy);
    return Math.max(dx, dy) <= t;
}
```

### Go

> 源码：[2849 Determine if a Cell Is Reachable at a Given Time.go](./2849%20Determine%20if%20a%20Cell%20Is%20Reachable%20at%20a%20Given%20Time.go)

```go
// @desc see:https://leetcode.com/problems/determine-if-a-cell-is-reachable-at-a-given-time/description/

func isReachableAtTime(sx int, sy int, fx int, fy int, t int) bool {
	if sx == fx && sy == fy {
		return t != 1
	}
	dx := abs(sx - fx)
	dy := abs(sy - fy)
	return max(dx, dy) <= t
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2849 Determine if a Cell Is Reachable at a Given Time.rs](./2849%20Determine%20if%20a%20Cell%20Is%20Reachable%20at%20a%20Given%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/determine-if-a-cell-is-reachable-at-a-given-time/description/

impl Solution {
    pub fn is_reachable_at_time(sx: i32, sy: i32, fx: i32, fy: i32, t: i32) -> bool {
        let (sx, sy, fx, fy, t) = (
            sx.cast_unsigned(),
            sy.cast_unsigned(),
            fx.cast_unsigned(),
            fy.cast_unsigned(),
            t.cast_unsigned(),
        );

        let distance = sx.abs_diff(fx).max(sy.abs_diff(fy));

        if distance == 0 { t != 1 } else { t >= distance }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2849](https://leetcode.cn/problems/determine-if-a-cell-is-reachable-at-a-given-time/description/) · [LeetCode #2849](https://leetcode.com/problems/determine-if-a-cell-is-reachable-at-a-given-time/description/)。
