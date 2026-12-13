# [3239. 最少翻转次数使二进制矩阵回文 I (Minimum Number of Flips to Make Binary Grid Palindromic I)](https://leetcode.cn/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/description/) | 源码：[JavaScript](./3239%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20I.js) · [Go](./3239%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20I.go) · [Rust](./3239%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20I.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的二进制矩阵&nbsp;<code>grid</code>&nbsp;。</p>

<p>如果矩阵中一行或者一列从前往后与从后往前读是一样的，那么我们称这一行或者这一列是 <strong>回文</strong> 的。</p>

<p>你可以将 <code>grid</code>&nbsp;中任意格子的值 <strong>翻转</strong>&nbsp;，也就是将格子里的值从 <code>0</code>&nbsp;变成 <code>1</code>&nbsp;，或者从 <code>1</code>&nbsp;变成 <code>0</code>&nbsp;。</p>

<p>请你返回 <strong>最少</strong>&nbsp;翻转次数，使得矩阵 <strong>要么</strong>&nbsp;所有行是 <strong>回文的</strong>&nbsp;，要么所有列是 <strong>回文的</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1,0,0],[0,0,0],[0,0,1]]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p><img alt="" src="./images/screenshot-from-2024-07-08-00-20-10.png" style="width: 420px; height: 108px;" /></p>

<p>将高亮的格子翻转，得到所有行都是回文的。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = </span>[[0,1],[0,1],[0,0]]</p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/screenshot-from-2024-07-08-00-31-23.png" style="width: 300px; height: 100px;" /></p>

<p>将高亮的格子翻转，得到所有列都是回文的。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [[1],[0]]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>所有行已经是回文的。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m * n &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 只能选择「所有行变成回文」或「所有列变成回文」，求最少翻转。 $mn\le 2\times 10^5$，分别统计两种方案的代价再取较小即可。
>
> 一行要回文，成对位置不同则各需一次翻转；列同理。两种计数互不影响，取 $\min$。无需真正改写矩阵。

我们分别计算行和列的翻转次数，记为 $\textit{cnt1}$ 和 $\textit{cnt2}$，最后取二者的最小值即可。

时间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵 $\textit{grid}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We may make every row a palindrome or every column a palindrome, and want the fewer flips. $mn\le 2\times 10^5$, so count both costs and take the min.
>
> A row needs one flip per mismatched pair; columns are analogous. The two counts are independent. The matrix need not be rewritten.

We separately count the number of flips for rows and columns, denoted as $\textit{cnt1}$ and $\textit{cnt2}$, respectively. Finally, we take the minimum of the two.

The time complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix $\textit{grid}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m×n 二进制矩阵 grid"]) --> A["初始化行翻转 cnt1 = 0，列翻转 cnt2 = 0"]
    A --> B["遍历每行左右对称元素，不等则 cnt1 += 1"]
    B --> C["遍历每列上下对称元素，不等则 cnt2 += 1"]
    C --> Z(["返回 min(cnt1, cnt2)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3239 Minimum Number of Flips to Make Binary Grid Palindromic I.js](./3239%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minFlips(grid) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    let [cnt1, cnt2] = [
        0,
        0
    ];
    for (const row of grid){
        for(let j = 0; j < n / 2; ++j){
            if (row[j] !== row[n - 1 - j]) {
                ++cnt1;
            }
        }
    }
    for(let j = 0; j < n; ++j){
        for(let i = 0; i < m / 2; ++i){
            if (grid[i][j] !== grid[m - 1 - i][j]) {
                ++cnt2;
            }
        }
    }
    return Math.min(cnt1, cnt2);
}
```

### Go

> 源码：[3239 Minimum Number of Flips to Make Binary Grid Palindromic I.go](./3239%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/description/

func minFlips(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	cnt1, cnt2 := 0, 0
	for _, row := range grid {
		for j := 0; j < n/2; j++ {
			if row[j] != row[n-j-1] {
				cnt1++
			}
		}
	}
	for j := 0; j < n; j++ {
		for i := 0; i < m/2; i++ {
			if grid[i][j] != grid[m-i-1][j] {
				cnt2++
			}
		}
	}
	return min(cnt1, cnt2)
}
```

### Rust

> 源码：[3239 Minimum Number of Flips to Make Binary Grid Palindromic I.rs](./3239%20Minimum%20Number%20of%20Flips%20to%20Make%20Binary%20Grid%20Palindromic%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/description/

impl Solution {
    pub fn min_flips(grid: Vec<Vec<i32>>) -> i32 {
        let mut flips_1 = 0;

        for row in &grid {
            let (left, right) = row.split_at(row.len() / 2);

            left.iter()
                .zip(right.iter().rev())
                .for_each(|(&x, &y)| flips_1 += u32::from(x != y));
        }

        let mut flips_2 = 0;
        let (top, bottom) = grid.split_at(grid.len() / 2);
        let iter = top.iter().zip(bottom.iter().rev());

        for column in 0..grid.first().map_or(0, Vec::len) {
            iter.clone()
                .for_each(|(x, y)| flips_2 += u32::from(x.get(column) != y.get(column)));
        }

        flips_1.min(flips_2).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3239](https://leetcode.cn/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/description/) · [LeetCode #3239](https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/description/)。
