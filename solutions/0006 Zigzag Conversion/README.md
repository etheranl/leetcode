# [6. Z 字形变换 (Zigzag Conversion)](https://leetcode.cn/problems/zigzag-conversion/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/zigzag-conversion/description/) · [LeetCode 英文题面](https://leetcode.com/problems/zigzag-conversion/description/) | 源码：[JavaScript](./6%20Zigzag%20Conversion.js) · [Go](./6%20Zigzag%20Conversion.go) · [Rust](./6%20Zigzag%20Conversion.rs)

## 题目描述

<p>将一个给定字符串 <code>s</code> 根据给定的行数 <code>numRows</code> ，以从上往下、从左到右进行 Z 字形排列。</p>

<p>比如输入字符串为 <code>"PAYPALISHIRING"</code> 行数为 <code>3</code> 时，排列如下：</p>

<pre>
P   A   H   N
A P L S I I G
Y   I   R</pre>

<p>之后，你的输出需要从左往右逐行读取，产生出一个新的字符串，比如：<code>"PAHNAPLSIIGYIR"</code>。</p>

<p>请你实现这个将字符串进行指定行数变换的函数：</p>

<pre>
string convert(string s, int numRows);</pre>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "PAYPALISHIRING", numRows = 3
<strong>输出：</strong>"PAHNAPLSIIGYIR"
</pre>

<strong>示例 2：</strong>

<pre>
<strong>输入：</strong>s = "PAYPALISHIRING", numRows = 4
<strong>输出：</strong>"PINALSIGYAHRPI"
<strong>解释：</strong>
P     I    N
A   L S  I G
Y A   H R
P     I
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "A", numRows = 1
<strong>输出：</strong>"A"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 1000</code></li>
	<li><code>s</code> 由英文字母（小写和大写）、<code>','</code> 和 <code>'.'</code> 组成</li>
	<li><code>1 <= numRows <= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 按照 Z 字形将字符填入网格再按行读出，时间与空间均为线性。 $n \le 10^3$ 可以接受，然而网格中多数位置为空，列这一维并不出现在最终输出中。
>
> 决定答案的只有每个字符所在的行，以及同一行内的相对顺序。行号沿 $0,1,\ldots,\textit{numRows}-1$ 往复变化，到达顶端或底端后改变方向。
>
> 为此只需维护 $\textit{numRows}$ 个列表，用方向变量 $k$ 在边界处取反。将 $k$ 的初值设为 $-1$，遇到第一行时立即翻转为向下。当 $\textit{numRows}=1$ 时顶与底重合，应直接返回原串，否则会在同一行上反复转向。

我们用一个二维数组 $g$ 来模拟 Z 字形排列的过程，其中 $g[i][j]$ 表示第 $i$ 行第 $j$ 列的字符。初始时 $i = 0$，另外我们定义一个方向变量 $k$，初始时 $k = -1$，表示向上走。

我们从左到右遍历字符串 $s$，每次遍历到一个字符 $c$，将其追加到 $g[i]$ 中。如果此时 $i = 0$ 或者 $i = \textit{numRows} - 1$，说明当前字符位于 Z 字形排列的拐点，我们将 $k$ 的值反转，即 $k = -k$。接下来，我们将 $i$ 的值更新为 $i + k$，即向上或向下移动一行。继续遍历下一个字符，直到遍历完字符串 $s$，我们返回 $g$ 中所有行拼接后的字符串即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Drawing the 2D grid and reading by row is correct, but most cells are empty. $n \le 10^3$ would pass, yet the unused “column” dimension is wasted.
>
> Only the row of each character, and order within a row, affect the answer. The row index goes $0,1,\ldots,\textit{numRows}-1$ and then back, reversing at the top or bottom.
>
> So we keep $\textit{numRows}$ lists and flip a direction $k$ at the boundaries. $k$ starts at $-1$, so the first row immediately turns it downward. When $\textit{numRows}=1$, top and bottom are the same row; we must return $s$ as is, or the direction would bounce in place.

We use a 2D array $g$ to simulate the process of arranging the string in a zigzag pattern, where $g[i][j]$ represents the character at row $i$ and column $j$. Initially, $i = 0$. We also define a direction variable $k$, initially $k = -1$, which means moving upwards.

We traverse the string $s$ from left to right. For each character $c$, we append it to $g[i]$. If $i = 0$ or $i = \textit{numRows} - 1$, it means the current character is at a turning point in the zigzag pattern, so we reverse the value of $k$, i.e., $k = -k$. Then, we update $i$ to $i + k$, which means moving up or down one row. Continue traversing the next character until the end of the string $s$. Finally, we return the concatenation of all rows in $g$ as the result.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s 与行数 numRows"]) --> A{"numRows = 1 或 ≥ s.length?"}
    A -->|"是"| Z(["直接返回 s"])
    A -->|"否"| B["创建 numRows 个行列表, row = 0, step = 1"]
    B --> C["将当前字符追加到 rows[row]"]
    C --> D{"row 到达首行或末行?"}
    D -->|"是"| E["翻转步进方向 step = -step"]
    D -->|"否"| F["row += step 处理下一字符"]
    E --> F
    F -->|"遍历结束"| G(["按行拼接并返回结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[6 Zigzag Conversion.js](./6%20Zigzag%20Conversion.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/zigzag-conversion/description/
 */

/**
 * @param {string} s
 * @param {number} numRows
 * @return {string}
 */
var convert = function (s, numRows) {
  if (numRows === 1 || numRows >= s.length) return s;
  const rows = Array.from({ length: numRows }, () => []);
  let row = 0, step = 1;
  for (const ch of s) {
    rows[row].push(ch);
    if (row === 0) step = 1;
    else if (row === numRows - 1) step = -1;
    row += step;
  }
  return rows.map((r) => r.join('')).join('');
};
```

### Go

> 源码：[6 Zigzag Conversion.go](./6%20Zigzag%20Conversion.go)

```go
// @desc see:https://leetcode.com/problems/zigzag-conversion/description/

func convert(s string, numRows int) string {
	if numRows == 1 {
		return s
	}
	g := make([][]byte, numRows)
	i, k := 0, -1
	for _, c := range s {
		g[i] = append(g[i], byte(c))
		if i == 0 || i == numRows-1 {
			k = -k
		}
		i += k
	}
	return string(bytes.Join(g, nil))
}
```

### Rust

> 源码：[6 Zigzag Conversion.rs](./6%20Zigzag%20Conversion.rs)

```rust
// @desc see:https://leetcode.com/problems/zigzag-conversion/description/

impl Solution {
    pub fn convert(s: String, num_rows: i32) -> String {
        if num_rows == 1 {
            return s;
        }

        let num_rows = num_rows as usize;
        let mut g = vec![String::new(); num_rows];
        let mut i = 0;
        let mut k = -1;

        for c in s.chars() {
            g[i].push(c);
            if i == 0 || i == num_rows - 1 {
                k = -k;
            }
            i = (i as isize + k) as usize;
        }

        g.concat()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #6](https://leetcode.cn/problems/zigzag-conversion/description/) · [LeetCode #6](https://leetcode.com/problems/zigzag-conversion/description/)。
