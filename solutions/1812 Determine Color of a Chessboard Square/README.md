# [1812. 判断国际象棋棋盘中一个格子的颜色 (Determine Color of a Chessboard Square)](https://leetcode.cn/problems/determine-color-of-a-chessboard-square/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/determine-color-of-a-chessboard-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/determine-color-of-a-chessboard-square/description/) | 源码：[JavaScript](./1812%20Determine%20Color%20of%20a%20Chessboard%20Square.js) · [Go](./1812%20Determine%20Color%20of%20a%20Chessboard%20Square.go) · [Rust](./1812%20Determine%20Color%20of%20a%20Chessboard%20Square.rs)

## 题目描述

<p>给你一个坐标 <code>coordinates</code> ，它是一个字符串，表示国际象棋棋盘中一个格子的坐标。下图是国际象棋棋盘示意图。</p>

<p><img alt="" src="./images/chessboard.png" style="width: 400px; height: 396px;" /></p>

<p>如果所给格子的颜色是白色，请你返回 <code>true</code>，如果是黑色，请返回 <code>false</code> 。</p>

<p>给定坐标一定代表国际象棋棋盘上一个存在的格子。坐标第一个字符是字母，第二个字符是数字。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>coordinates = "a1"
<b>输出：</b>false
<b>解释：</b>如上图棋盘所示，"a1" 坐标的格子是黑色的，所以返回 false 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>coordinates = "h3"
<b>输出：</b>true
<b>解释：</b>如上图棋盘所示，"h3" 坐标的格子是白色的，所以返回 true 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>coordinates = "c7"
<b>输出：</b>false
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>coordinates.length == 2</code></li>
	<li><code>'a' <= coordinates[0] <= 'h'</code></li>
	<li><code>'1' <= coordinates[1] <= '8'</code></li>
</ul>

## 解题思路（中文）

### 方法一：找规律

> **思考**
>
> 国际象棋棋盘黑白相间，给定坐标判断是否为白格。若按行画出整盘再查表，对单次查询并无必要。
>
> 相邻格颜色相反，等价于行号与列号之和的奇偶性交替。把字母与数字转成整数后相加，奇则为白、偶则为黑，常数时间即可判定。

观察棋盘我们发现，颜色相同的两个格子 $(x_1, y_1)$ 和 $(x_2, y_2)$ 满足 $x_1 + y_1$ 和 $x_2 + y_2$ 均为奇数或偶数。

因此，我们可以根据 $\textit{coordinates}$ 获取对应的坐标 $(x, y)$，如果 $x + y$ 为奇数，则格子为白色，返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Pattern Recognition

> **Thinking**
>
> Squares alternate in color. Building the whole board for one query is unnecessary.
>
> Adjacent squares have opposite colors, which is exactly the parity of the sum of the file and rank indices. Convert the letter and digit to integers and test whether their sum is odd (white) or even (black).

Observing the chessboard, we find that two squares $(x_1, y_1)$ and $(x_2, y_2)$ with the same color satisfy that both $x_1 + y_1$ and $x_2 + y_2$ are either odd or even.

Therefore, we can get the corresponding coordinates $(x, y)$ from $\textit{coordinates}$. If $x + y$ is odd, the square is white, and we return $\textit{true}$; otherwise, we return $\textit{false}$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入棋盘坐标 coordinates"]) --> A["提取列字符与行字符对应的 ASCII 或数字值"]
    A --> B["计算行列数值之和 sum = x + y"]
    B --> C{"sum % 2 == 1?"}
    C -->|"是"| D(["坐标和为奇数，返回 true (白色)"])
    C -->|"否"| Z(["坐标和为偶数，返回 false (黑色)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1812 Determine Color of a Chessboard Square.js](./1812%20Determine%20Color%20of%20a%20Chessboard%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/determine-color-of-a-chessboard-square/description/
 */

/**
 * @param {string} coordinates
 * @return {boolean}
 */
var squareIsWhite = function (coordinates) {
    return (coordinates[0].charCodeAt() + coordinates[1].charCodeAt()) % 2 == 1;
};
```

### Go

> 源码：[1812 Determine Color of a Chessboard Square.go](./1812%20Determine%20Color%20of%20a%20Chessboard%20Square.go)

```go
// @desc see:https://leetcode.com/problems/determine-color-of-a-chessboard-square/description/

func squareIsWhite(coordinates string) bool {
	return (coordinates[0]+coordinates[1])%2 == 1
}
```

### Rust

> 源码：[1812 Determine Color of a Chessboard Square.rs](./1812%20Determine%20Color%20of%20a%20Chessboard%20Square.rs)

```rust
// @desc see:https://leetcode.com/problems/determine-color-of-a-chessboard-square/description/

impl Solution {
    pub fn square_is_white(coordinates: String) -> bool {
        let s = coordinates.as_bytes();
        ((s[0] + s[1]) & 1) == 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1812](https://leetcode.cn/problems/determine-color-of-a-chessboard-square/description/) · [LeetCode #1812](https://leetcode.com/problems/determine-color-of-a-chessboard-square/description/)。
