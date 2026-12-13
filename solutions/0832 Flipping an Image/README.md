# [832. 翻转图像 (Flipping an Image)](https://leetcode.cn/problems/flipping-an-image/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`双指针`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/flipping-an-image/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flipping-an-image/description/) | 源码：[JavaScript](./832%20Flipping%20an%20Image.js) · [Go](./832%20Flipping%20an%20Image.go) · [Rust](./832%20Flipping%20an%20Image.rs)

## 题目描述

<p>给定一个<meta charset="UTF-8" />&nbsp;<code>n x n</code>&nbsp;的二进制矩阵&nbsp;<code>image</code>&nbsp;，先 <strong>水平</strong> 翻转图像，然后&nbsp;<strong>反转&nbsp;</strong>图像并返回&nbsp;<em>结果</em>&nbsp;。</p>

<p><strong>水平</strong>翻转图片就是将图片的每一行都进行翻转，即逆序。</p>

<ul>
	<li>例如，水平翻转&nbsp;<code>[1,1,0]</code>&nbsp;的结果是&nbsp;<code>[0,1,1]</code>。</li>
</ul>

<p><strong>反转</strong>图片的意思是图片中的&nbsp;<code>0</code>&nbsp;全部被&nbsp;<code>1</code>&nbsp;替换，&nbsp;<code>1</code>&nbsp;全部被&nbsp;<code>0</code>&nbsp;替换。</p>

<ul>
	<li>例如，反转&nbsp;<code>[0,1,1]</code>&nbsp;的结果是&nbsp;<code>[1,0,0]</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>image = [[1,1,0],[1,0,1],[0,0,0]]
<strong>输出：</strong>[[1,0,0],[0,1,0],[1,1,1]]
<strong>解释：</strong>首先翻转每一行: [[0,1,1],[1,0,1],[0,0,0]]；
     然后反转图片: [[1,0,0],[0,1,0],[1,1,1]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>image = [[1,1,0,0],[1,0,0,1],[0,1,1,1],[1,0,1,0]]
<strong>输出：</strong>[[1,1,0,0],[0,1,1,0],[0,0,0,1],[1,0,1,0]]
<strong>解释：</strong>首先翻转每一行: [[0,0,1,1],[1,0,0,1],[1,1,1,0],[0,1,0,1]]；
     然后反转图片: [[1,1,0,0],[0,1,1,0],[0,0,0,1],[1,0,1,0]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>n == image.length</code></li>
	<li><code>n == image[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 20</code></li>
	<li><code>images[i][j]</code>&nbsp;==&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>.</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 每行先水平翻转再取反。 $n\le 20$，可在原数组上用首尾双指针同时完成两步。
>
> 若两端相等，翻转后仍相等，取反使它们同时变号；若两端不等，翻转加取反恰好互换，无需改值。中间单独一格只取反。

我们可以遍历矩阵，对于遍历到的每一行 $\textit{row}$，我们使用双指针 $i$ 和 $j$ 分别指向该行的首尾元素，如果 $\textit{row}[i] = \textit{row}[j]$，交换后两者的值仍然保持不变，因此，我们只需要对 $\textit{row}[i]$ 和 $\textit{row}[j]$ 进行异或反转即可，然后将 $i$ 和 $j$ 分别向中间移动一位，直到 $i \geq j$。如果 $\textit{row}[i] \neq \textit{row}[j]$，此时交换后再反转两者的值，仍然保持不变，因此，可以不进行任何操作。

最后，如果 $i = j$，我们直接对 $\textit{row}[i]$ 进行反转即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是矩阵的行数或列数。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Each row is reversed then inverted. $n\le 20$, so two pointers can do both steps in place.
>
> Equal ends stay equal after reverse, so both bits flip. Unequal ends swap under reverse-and-invert, so they need no write. A middle cell is inverted alone.

We can traverse the matrix, and for each row $\textit{row}$, we use two pointers $i$ and $j$ pointing to the first and last elements of the row, respectively. If $\textit{row}[i] = \textit{row}[j]$, swapping them will keep their values unchanged, so we only need to XOR invert $\textit{row}[i]$ and $\textit{row}[j]$, then move $i$ and $j$ one position towards the center until $i \geq j$. If $\textit{row}[i] \neq \textit{row}[j]$, swapping and then inverting their values will also keep them unchanged, so no operation is needed.

Finally, if $i = j$, we directly invert $\textit{row}[i]$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the number of rows or columns in the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二值矩阵 image"]) --> A["逐行遍历矩阵中的每一行 row"]
    A --> B["置首尾双指针 i = 0, j = len - 1"]
    B --> C{"i 小于 j?"}
    C -->|"是"| D{"row[i] 与 row[j] 相等?"}
    D -->|"是"| E["两端同时异或 1 取反，i++, j--"]
    D -->|"否"| F["翻转与取反抵消，直接 i++, j--"]
    E --> C
    F --> C
    C -->|"否"| G["若 i == j 则中心元素异或 1，进入下一行"]
    G --> Z(["返回翻转取反后的 image"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[832 Flipping an Image.js](./832%20Flipping%20an%20Image.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flipping-an-image/description/
 */

/**
 * @param {number[][]} image
 * @return {number[][]}
 */
var flipAndInvertImage = function (image) {
    for (const row of image) {
        let i = 0;
        let j = row.length - 1;
        for (; i < j; ++i, --j) {
            if (row[i] == row[j]) {
                row[i] ^= 1;
                row[j] ^= 1;
            }
        }
        if (i == j) {
            row[i] ^= 1;
        }
    }
    return image;
};
```

### Go

> 源码：[832 Flipping an Image.go](./832%20Flipping%20an%20Image.go)

```go
// @desc see:https://leetcode.com/problems/flipping-an-image/description/

func flipAndInvertImage(image [][]int) [][]int {
	for _, row := range image {
		i, j := 0, len(row)-1
		for ; i < j; i, j = i+1, j-1 {
			if row[i] == row[j] {
				row[i] ^= 1
				row[j] ^= 1
			}
		}
		if i == j {
			row[i] ^= 1
		}
	}
	return image
}
```

### Rust

> 源码：[832 Flipping an Image.rs](./832%20Flipping%20an%20Image.rs)

```rust
// @desc see:https://leetcode.com/problems/flipping-an-image/description/

impl Solution {
    pub fn flip_and_invert_image(a: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut a = a;

        for row in &mut a {
            row.reverse();

            for cell in row {
                *cell = 1 - *cell;
            }
        }

        a
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #832](https://leetcode.cn/problems/flipping-an-image/description/) · [LeetCode #832](https://leetcode.com/problems/flipping-an-image/description/)。
