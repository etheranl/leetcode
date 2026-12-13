# [302. 包含全部黑色像素的最小矩形 (Smallest Rectangle Enclosing Black Pixels) 🔒](https://leetcode.cn/problems/smallest-rectangle-enclosing-black-pixels/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`二分查找`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-rectangle-enclosing-black-pixels/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-rectangle-enclosing-black-pixels/description/) | 源码：[JavaScript](./302%20Smallest%20Rectangle%20Enclosing%20Black%20Pixels.js) · [Go](./302%20Smallest%20Rectangle%20Enclosing%20Black%20Pixels.go) · [Rust](./302%20Smallest%20Rectangle%20Enclosing%20Black%20Pixels.rs)

## 题目描述

<p>图片在计算机处理中往往是使用二维矩阵来表示的。</p>

<p>给你一个大小为 <code>m x n</code> 的二进制矩阵&nbsp;<code>image</code> 表示一张黑白图片，<code>0</code>&nbsp;代表白色像素，<code>1</code>&nbsp;代表黑色像素。</p>

<p>黑色像素相互连接，也就是说，图片中只会有一片连在一块儿的黑色像素。像素点是水平或竖直方向连接的。</p>

<p>给你两个整数 <code>x</code> 和 <code>y</code> 表示某一个黑色像素的位置，请你找出包含全部黑色像素的最小矩形（与坐标轴对齐），并返回该矩形的面积。</p>

<p>你必须设计并实现一个时间复杂度低于&nbsp;<code>O(mn)</code> 的算法来解决此问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/pixel-grid.jpg" style="width: 333px; height: 253px;" />
<pre>
<strong>输入：</strong>image = [["0","0","1","0"],["0","1","1","0"],["0","1","0","0"]], x = 0, y = 2
<strong>输出：</strong>6
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>image = [["1"]], x = 0, y = 0
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == image.length</code></li>
	<li><code>n == image[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>image[i][j]</code> 为 <code>'0'</code> 或 <code>'1'</code></li>
	<li><code>1 &lt;= x &lt; m</code></li>
	<li><code>1 &lt;= y &lt; n</code></li>
	<li><code>image[x][y] == '1'</code></li>
	<li><code>image</code> 中的黑色像素仅形成一个 <strong>组件</strong></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 黑色像素构成一个轴对齐矩形，求包围它的最小面积。从给定黑点出发四向搜索或整图扫描均可，但 $m,n$ 较大时线性扫遍所有格子偏慢。
>
> 注意到，某一行（列）是否含黑像素关于行号（列号）呈「先无后有」或「先有后无」的单调性，且已知一点 $(x,y)$ 必在矩形内。为此对上、下、左、右四条边界分别二分：判断中位行/列是否出现 `'1'`，即可把边界收到 $O((m+n) \log(mn))$ 量级，面积为高乘宽。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The black pixels form an axis-aligned rectangle; we need its area. Flood-fill from the given black cell or a full scan works, but a linear pass over every cell is heavy when $m$ and $n$ are large.
>
> Whether a row (column) contains a black pixel is monotone in the row (column) index, and the known cell $(x,y)$ lies inside the rectangle. Binary-search the four borders: test whether the mid row/column contains a `'1'`. The bounds close in $O((m+n) \log(mn))$ time, and the area is height times width.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 image 与黑点 (x, y)"]) --> A["在 [0, x] 二分首个含黑像素行 top"]
    A --> B["在 [x, rows-1] 二分最末含黑像素行 bottom"]
    B --> C["在 [0, y] 二分最左含黑像素列 left"]
    C --> D["在 [y, cols-1] 二分最右含黑像素列 right"]
    D --> Z(["返回 (bottom - top + 1) × (right - left + 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[302 Smallest Rectangle Enclosing Black Pixels.js](./302%20Smallest%20Rectangle%20Enclosing%20Black%20Pixels.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-rectangle-enclosing-black-pixels/description/
 */

/**
 * @param {character[][]} image
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
var minArea = function(image, x, y) {
  const rows = image.length;
  const cols = image[0].length;
  const top = binarySearch(0, x, true, true);
  const bottom = binarySearch(x, rows - 1, true, false);
  const left = binarySearch(0, y, false, true);
  const right = binarySearch(y, cols - 1, false, false);

  return (bottom - top + 1) * (right - left + 1);

  function binarySearch(start, end, isRow, isMin) {
    let result = isMin ? end : start;
    while (start <= end) {
      const mid = Math.floor((start + end) / 2);
      let hasBlack = false;
      for (let i = 0; i < (isRow ? cols : rows); i++) {
        const pixel = isRow ? image[mid][i] : image[i][mid];
        if (pixel === '1') {
          hasBlack = true;
          break;
        }
      }
      if (hasBlack) {
        result = mid;
        if (isMin) {
          end = mid - 1;
        } else {
          start = mid + 1;
        }
      } else {
        if (isMin) {
          start = mid + 1;
        } else {
          end = mid - 1;
        }
      }
    }
    return result;
  }
};
```

### Go

> 源码：[302 Smallest Rectangle Enclosing Black Pixels.go](./302%20Smallest%20Rectangle%20Enclosing%20Black%20Pixels.go)

```go
// @desc see:https://leetcode.com/problems/smallest-rectangle-enclosing-black-pixels/description/

func minArea(image [][]byte, x int, y int) int {
	m, n := len(image), len(image[0])
	left, right := 0, x
	for left < right {
		mid := (left + right) >> 1
		c := 0
		for c < n && image[mid][c] == '0' {
			c++
		}
		if c < n {
			right = mid
		} else {
			left = mid + 1
		}
	}
	u := left
	left, right = x, m-1
	for left < right {
		mid := (left + right + 1) >> 1
		c := 0
		for c < n && image[mid][c] == '0' {
			c++
		}
		if c < n {
			left = mid
		} else {
			right = mid - 1
		}
	}
	d := left
	left, right = 0, y
	for left < right {
		mid := (left + right) >> 1
		r := 0
		for r < m && image[r][mid] == '0' {
			r++
		}
		if r < m {
			right = mid
		} else {
			left = mid + 1
		}
	}
	l := left
	left, right = y, n-1
	for left < right {
		mid := (left + right + 1) >> 1
		r := 0
		for r < m && image[r][mid] == '0' {
			r++
		}
		if r < m {
			left = mid
		} else {
			right = mid - 1
		}
	}
	r := left
	return (d - u + 1) * (r - l + 1)
}
```

### Rust

> 源码：[302 Smallest Rectangle Enclosing Black Pixels.rs](./302%20Smallest%20Rectangle%20Enclosing%20Black%20Pixels.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-rectangle-enclosing-black-pixels/description/

impl Solution {
    pub fn min_area(image: Vec<Vec<char>>, _x: i32, _y: i32) -> i32 {
        let n = image.len();
        let m = image[0].len();
        let mut left = m;
        let mut right = 0;
        let mut top = n;
        let mut bottom = 0;
        for i in 0..n {
            for j in 0..m {
                if image[i][j] == '1' {
                    left = left.min(j);
                    right = right.max(j);
                    top = top.min(i);
                    bottom = bottom.max(i);
                }
            }
        }
        ((right - left + 1) * (bottom - top + 1)) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #302](https://leetcode.cn/problems/smallest-rectangle-enclosing-black-pixels/description/) · [LeetCode #302](https://leetcode.com/problems/smallest-rectangle-enclosing-black-pixels/description/)。
