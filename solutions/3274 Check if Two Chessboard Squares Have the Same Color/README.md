# [3274. 检查棋盘方格颜色是否相同 (Check if Two Chessboard Squares Have the Same Color)](https://leetcode.cn/problems/check-if-two-chessboard-squares-have-the-same-color/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-two-chessboard-squares-have-the-same-color/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-two-chessboard-squares-have-the-same-color/description/) | 源码：[JavaScript](./3274%20Check%20if%20Two%20Chessboard%20Squares%20Have%20the%20Same%20Color.js) · [Go](./3274%20Check%20if%20Two%20Chessboard%20Squares%20Have%20the%20Same%20Color.go) · [Rust](./3274%20Check%20if%20Two%20Chessboard%20Squares%20Have%20the%20Same%20Color.rs)

## 题目描述

<p>给你两个字符串 <code>coordinate1</code> 和 <code>coordinate2</code>，代表 <code>8 x 8</code> 国际象棋棋盘上的两个方格的坐标。</p>

<p>以下是棋盘的参考图。</p>

<p><img alt="" src="./images/screenshot-2021-02-20-at-22159-pm.png" style="width: 400px; height: 396px;" /></p>

<p>如果这两个方格颜色相同，返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>坐标总是表示有效的棋盘方格。坐标的格式总是先字母（表示列），再数字（表示行）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">coordinate1 = "a1", coordinate2 = "c3"</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>两个方格均为黑色。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">coordinate1 = "a1", coordinate2 = "h3"</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>方格 <code>"a1"</code> 是黑色，而 <code>"h3"</code> 是白色。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>coordinate1.length == coordinate2.length == 2</code></li>
	<li><code>'a' &lt;= coordinate1[0], coordinate2[0] &lt;= 'h'</code></li>
	<li><code>'1' &lt;= coordinate1[1], coordinate2[1] &lt;= '8'</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 棋盘黑白相间，格 $(c,r)$ 的颜色由列号与行号之和的奇偶决定。两格只需比较这个奇偶是否相同。
>
> 列差加行差若为偶数则同色。坐标为两个字符，减法后模 $2$ 即可，常数时间。

我们计算两个坐标的横纵坐标的差值，如果两个坐标的横纵坐标的差值之和为偶数，那么这两个坐标的方格颜色相同，否则不同。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> A chessboard alternates colors; the color of $(c,r)$ is the parity of column plus row. Two squares match iff those parities match.
>
> If the sum of the file difference and the rank difference is even, the colors are the same. Two characters minus, then modulo $2$, in constant time.

We calculate the differences in the x-coordinates and y-coordinates of the two points. If the sum of these differences is even, then the colors of the squares at these two coordinates are the same; otherwise, they are different.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两个棋盘坐标 coordinate1, coordinate2"]) --> A["计算两格列字母 ASCII 差 x 与行数字差 y"]
    A --> B{"(x + y) % 2 == 0?"}
    B -->|"是"| C(["差值和为偶数，同色返回 true"])
    B -->|"否"| Z(["差值和为奇数，异色返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3274 Check if Two Chessboard Squares Have the Same Color.js](./3274%20Check%20if%20Two%20Chessboard%20Squares%20Have%20the%20Same%20Color.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-two-chessboard-squares-have-the-same-color/description/
 */

/**
 * @param {string} coordinate1
 * @param {string} coordinate2
 * @return {boolean}
 */
function checkTwoChessboards(coordinate1, coordinate2) {
    const x = coordinate1.charCodeAt(0) - coordinate2.charCodeAt(0);
    const y = coordinate1.charCodeAt(1) - coordinate2.charCodeAt(1);
    return (x + y) % 2 === 0;
}
```

### Go

> 源码：[3274 Check if Two Chessboard Squares Have the Same Color.go](./3274%20Check%20if%20Two%20Chessboard%20Squares%20Have%20the%20Same%20Color.go)

```go
// @desc see:https://leetcode.com/problems/check-if-two-chessboard-squares-have-the-same-color/description/

func checkTwoChessboards(coordinate1 string, coordinate2 string) bool {
	x := coordinate1[0] - coordinate2[0]
	y := coordinate1[1] - coordinate2[1]
	return (x+y)%2 == 0
}
```

### Rust

> 源码：[3274 Check if Two Chessboard Squares Have the Same Color.rs](./3274%20Check%20if%20Two%20Chessboard%20Squares%20Have%20the%20Same%20Color.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-two-chessboard-squares-have-the-same-color/description/

impl Solution {
    pub fn check_two_chessboards(coordinate1: String, coordinate2: String) -> bool {
        ((coordinate1.bytes().sum::<u8>() ^ coordinate2.bytes().sum::<u8>()) & 1) == 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3274](https://leetcode.cn/problems/check-if-two-chessboard-squares-have-the-same-color/description/) · [LeetCode #3274](https://leetcode.com/problems/check-if-two-chessboard-squares-have-the-same-color/description/)。
