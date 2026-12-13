# [1033. 移动石子直到连续 (Moving Stones Until Consecutive)](https://leetcode.cn/problems/moving-stones-until-consecutive/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`脑筋急转弯`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/moving-stones-until-consecutive/description/) · [LeetCode 英文题面](https://leetcode.com/problems/moving-stones-until-consecutive/description/) | 源码：[JavaScript](./1033%20Moving%20Stones%20Until%20Consecutive.js) · [Go](./1033%20Moving%20Stones%20Until%20Consecutive.go) · [Rust](./1033%20Moving%20Stones%20Until%20Consecutive.rs)

## 题目描述

<p>三枚石子放置在数轴上，位置分别为 <code>a</code>，<code>b</code>，<code>c</code>。</p>

<p>每一回合，你可以从两端之一拿起一枚石子（位置最大或最小），并将其放入两端之间的任一空闲位置。形式上，假设这三枚石子当前分别位于位置 <code>x, y, z</code> 且 <code>x < y < z</code>。那么就可以从位置 <code>x</code> 或者是位置 <code>z</code> 拿起一枚石子，并将该石子移动到某一整数位置 <code>k</code> 处，其中 <code>x < k < z</code> 且 <code>k != y</code>。</p>

<p>当你无法进行任何移动时，即，这些石子的位置连续时，游戏结束。</p>

<p>要使游戏结束，你可以执行的最小和最大移动次数分别是多少？ 以长度为 2 的数组形式返回答案：<code>answer = [minimum_moves, maximum_moves]</code></p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>a = 1, b = 2, c = 5
<strong>输出：</strong>[1, 2]
<strong>解释：</strong>将石子从 5 移动到 4 再移动到 3，或者我们可以直接将石子移动到 3。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>a = 4, b = 3, c = 2
<strong>输出：</strong>[0, 0]
<strong>解释：</strong>我们无法进行任何移动。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 <= a <= 100</code></li>
	<li><code>1 <= b <= 100</code></li>
	<li><code>1 <= c <= 100</code></li>
	<li><code>a != b, b != c, c != a</code></li>
</ol>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 三枚石子位置互异，状态空间虽可搜索，但每一步的最优选择只取决于排序后的间距，不必模拟过程。
>
> 记 $x<y<z$。三点已相邻则无需移动。否则若 $y$ 与某一端间隔不超过 $2$，一次即可填入空隙；其余情况两端各靠一次，最少为 $2$。最多步数是两端逐步向中间空位移动，共 $z-x-2$ 次。
>
> 排序后按上述分类直接给出 $[mi,mx]$。

我们先将 $a, b, c$ 排序，记为 $x, y, z$，即 $x \lt y \lt z$。

接下来分情况讨论：

1. 如果 $z - x \leq 2$，说明 $3$ 个数已经相邻，不用移动，结果为 $[0, 0]$；
1. 否则，如果 $y - x \lt 3$，或者 $z - y \lt 3$，说明有两个数只间隔一个位置，我们只需要把另一个数移动到这两个数的中间，最小移动次数为 $1$；其他情况，最小移动次数为 $2$；
1. 最大移动次数就是两边的数字逐个往中间靠，最多移动 $z - x - 2$ 次。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Three distinct positions can be searched, but the optimum depends only on the sorted gaps, so a simulation is unnecessary.
>
> Let $x<y<z$. Already consecutive stones need no moves. If $y$ is within two of an endpoint, one move fills the gap; otherwise both ends move once and the minimum is $2$. The maximum is sliding endpoints into interior holes, $z-x-2$ times.
>
> After sorting we emit $[mi,mx]$ from this case split.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三枚石子位置 a, b, c"]) --> A["排序得到 x 小于 y 小于 z"]
    A --> B{"z - x ≤ 2?"}
    B -->|"是"| C(["返回 [0, 0]"])
    B -->|"否"| D{"y - x 小于 3 或 z - y 小于 3?"}
    D -->|"是"| E["最小步数 mi = 1"]
    D -->|"否"| F["最小步数 mi = 2"]
    E --> G["最大步数 mx = z - x - 2"]
    F --> G
    G --> Z(["返回 [mi, mx]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1033 Moving Stones Until Consecutive.js](./1033%20Moving%20Stones%20Until%20Consecutive.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/moving-stones-until-consecutive/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number[]}
 */
function numMovesStones(a, b, c) {
    const x = Math.min(a, Math.min(b, c));
    const z = Math.max(a, Math.max(b, c));
    const y = a + b + c - x - z;
    let mi = 0, mx = 0;
    if (z - x > 2) {
        mi = y - x < 3 || z - y < 3 ? 1 : 2;
        mx = z - x - 2;
    }
    return [
        mi,
        mx
    ];
}
```

### Go

> 源码：[1033 Moving Stones Until Consecutive.go](./1033%20Moving%20Stones%20Until%20Consecutive.go)

```go
// @desc see:https://leetcode.com/problems/moving-stones-until-consecutive/description/

func numMovesStones(a int, b int, c int) []int {
	x := min(a, min(b, c))
	z := max(a, max(b, c))
	y := a + b + c - x - z
	mi, mx := 0, 0
	if z-x > 2 {
		mi = 2
		if y-x < 3 || z-y < 3 {
			mi = 1
		}
		mx = z - x - 2
	}
	return []int{mi, mx}
}
```

### Rust

> 源码：[1033 Moving Stones Until Consecutive.rs](./1033%20Moving%20Stones%20Until%20Consecutive.rs)

```rust
// @desc see:https://leetcode.com/problems/moving-stones-until-consecutive/description/

impl Solution {
    pub fn num_moves_stones(a: i32, b: i32, c: i32) -> Vec<i32> {
        let (a, b) = if b < a { (b, a) } else { (a, b) };

        let (a, b, c) = if c < a {
            (c, a, b)
        } else if c < b {
            (a, c, b)
        } else {
            (a, b, c)
        };

        let distance_1 = b - a;
        let distance_2 = c - b;

        let min_moves = match (distance_1, distance_2) {
            (1, 1) => 0,
            (1 | 2, _) | (_, 1 | 2) => 1,
            _ => 2,
        };

        let max_moves = distance_1 + distance_2 - 2;

        vec![min_moves, max_moves]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1033](https://leetcode.cn/problems/moving-stones-until-consecutive/description/) · [LeetCode #1033](https://leetcode.com/problems/moving-stones-until-consecutive/description/)。
