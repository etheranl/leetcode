# [3001. 捕获黑皇后需要的最少移动次数 (Minimum Moves to Capture The Queen)](https://leetcode.cn/problems/minimum-moves-to-capture-the-queen/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-capture-the-queen/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-capture-the-queen/description/) | 源码：[JavaScript](./3001%20Minimum%20Moves%20to%20Capture%20The%20Queen.js) · [Go](./3001%20Minimum%20Moves%20to%20Capture%20The%20Queen.go) · [Rust](./3001%20Minimum%20Moves%20to%20Capture%20The%20Queen.rs)

## 题目描述

<p>现有一个下标从 <strong>1</strong> 开始的 <code>8 x 8</code> 棋盘，上面有 <code>3</code> 枚棋子。</p>

<p>给你 <code>6</code> 个整数 <code>a</code> 、<code>b</code> 、<code>c</code> 、<code>d</code> 、<code>e</code> 和 <code>f</code> ，其中：</p>

<ul>
	<li><code>(a, b)</code> 表示白色车的位置。</li>
	<li><code>(c, d)</code> 表示白色象的位置。</li>
	<li><code>(e, f)</code> 表示黑皇后的位置。</li>
</ul>

<p>假定你只能移动白色棋子，返回捕获黑皇后所需的<strong>最少</strong>移动次数。</p>

<p><strong>请注意</strong>：</p>

<ul>
	<li>车可以向垂直或水平方向移动任意数量的格子，但不能跳过其他棋子。</li>
	<li>象可以沿对角线方向移动任意数量的格子，但不能跳过其他棋子。</li>
	<li>如果车或象能移向皇后所在的格子，则认为它们可以捕获皇后。</li>
	<li>皇后不能移动。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/ex1.png" style="width: 600px; height: 600px; padding: 10px; background: #fff; border-radius: .5rem;" />
<pre>
<strong>输入：</strong>a = 1, b = 1, c = 8, d = 8, e = 2, f = 3
<strong>输出：</strong>2
<strong>解释：</strong>将白色车先移动到 (1, 3) ，然后移动到 (2, 3) 来捕获黑皇后，共需移动 2 次。
由于起始时没有任何棋子正在攻击黑皇后，要想捕获黑皇后，移动次数不可能少于 2 次。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/ex2.png" style="width: 600px; height: 600px;padding: 10px; background: #fff; border-radius: .5rem;" />
<pre>
<strong>输入：</strong>a = 5, b = 3, c = 3, d = 4, e = 5, f = 2
<strong>输出：</strong>1
<strong>解释：</strong>可以通过以下任一方式移动 1 次捕获黑皇后：
- 将白色车移动到 (5, 2) 。
- 将白色象移动到 (5, 2) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a, b, c, d, e, f &lt;= 8</code></li>
	<li>两枚棋子不会同时出现在同一个格子上。</li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 棋盘仅 $8 \times 8$，枚举车、象的走法并模拟阻挡在常数时间内可行。车与象各自最多走一步即可到达任意与自己共线的格子，因此答案至多为 $2$。
>
> 真正需要判定的是「一步能否直接吃到皇后」。车同行列、象同对角线时，只要中间没有另一枚己方棋子挡住，一步即可。
>
> 代码用乘积 $(d-b)(d-f)>0$ 等判断挡子是否落在开区间外侧。四类共线均不成立时，车绕行两步总能吃到皇后。

根据题意，我们可以将捕获黑皇后的情况分为以下几种：

1. 白色车和黑皇后在同一行，且中间没有其他棋子，此时只需要移动白色车 $1$ 一次；
1. 白色车和黑皇后在同一列，且中间没有其他棋子，此时只需要移动白色车 $1$ 一次；
1. 白色象和黑皇后在对角线 `\` 上，且中间没有其他棋子，此时只需要移动白色象 $1$ 一次；
1. 白色象和黑皇后在对角线 `/` 上，且中间没有其他棋子，此时只需要移动白色象 $1$ 一次；
1. 其他情况，只需要移动两次。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> The board is $8 \times 8$, so simulating rook and bishop paths is constant time. Each piece can reach any aligned square in at most one move, so the answer is at most $2$.
>
> The only one-move cases are a clear rook file/rank or a clear bishop diagonal to the queen.
>
> Products such as $(d-b)(d-f)>0$ test that the blocking piece lies outside the open segment. If none of the four alignments is free, the rook captures in two moves.

According to the problem description, we can categorize the scenarios for capturing the black queen as follows:

1. The white rook and the black queen are in the same row with no other pieces in between. In this case, the white rook only needs to move once.
2. The white rook and the black queen are in the same column with no other pieces in between. In this case, the white rook only needs to move once.
3. The white bishop and the black queen are on the same diagonal `\` with no other pieces in between. In this case, the white bishop only needs to move once.
4. The white bishop and the black queen are on the same diagonal `/` with no other pieces in between. In this case, the white bishop only needs to move once.
5. In other cases, only two moves are needed.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入白车(a,b)、白象(c,d)、黑后(e,f)"]) --> A{"车与后同行/列且中间无象阻挡?"}
    A -->|"是"| B(["返回 1 步"])
    A -->|"否"| C{"象与后同对角线且中间无车阻挡?"}
    C -->|"是"| B
    C -->|"否"| Z(["车绕行两步可达，返回 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3001 Minimum Moves to Capture The Queen.js](./3001%20Minimum%20Moves%20to%20Capture%20The%20Queen.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-capture-the-queen/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @param {number} d
 * @param {number} e
 * @param {number} f
 * @return {number}
 */
function minMovesToCaptureTheQueen(a, b, c, d, e, f) {
    if (a === e && (c !== a || (d - b) * (d - f) > 0)) {
        return 1;
    }
    if (b === f && (d !== b || (c - a) * (c - e) > 0)) {
        return 1;
    }
    if (c - e === d - f && (a - e !== b - f || (a - c) * (a - e) > 0)) {
        return 1;
    }
    if (c - e === f - d && (a - e !== f - b || (a - c) * (a - e) > 0)) {
        return 1;
    }
    return 2;
}
```

### Go

> 源码：[3001 Minimum Moves to Capture The Queen.go](./3001%20Minimum%20Moves%20to%20Capture%20The%20Queen.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-capture-the-queen/description/

func minMovesToCaptureTheQueen(a int, b int, c int, d int, e int, f int) int {
	if a == e && (c != a || (d-b)*(d-f) > 0) {
		return 1
	}
	if b == f && (d != b || (c-a)*(c-e) > 0) {
		return 1
	}
	if c-e == d-f && (a-e != b-f || (a-c)*(a-e) > 0) {
		return 1
	}
	if c-e == f-d && (a-e != f-b || (a-c)*(a-e) > 0) {
		return 1
	}
	return 2
}
```

### Rust

> 源码：[3001 Minimum Moves to Capture The Queen.rs](./3001%20Minimum%20Moves%20to%20Capture%20The%20Queen.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-capture-the-queen/description/

impl Solution {
    pub fn min_moves_to_capture_the_queen(a: i32, b: i32, c: i32, d: i32, e: i32, f: i32) -> i32 {
        if a == e && (c != a || (d - b) * (d - f) > 0) {
            return 1;
        }
        if b == f && (d != b || (c - a) * (c - e) > 0) {
            return 1;
        }
        if c - e == d - f && (a - e != b - f || (a - c) * (a - e) > 0) {
            return 1;
        }
        if c - e == f - d && (a - e != f - b || (a - c) * (a - e) > 0) {
            return 1;
        }
        return 2;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3001](https://leetcode.cn/problems/minimum-moves-to-capture-the-queen/description/) · [LeetCode #3001](https://leetcode.com/problems/minimum-moves-to-capture-the-queen/description/)。
