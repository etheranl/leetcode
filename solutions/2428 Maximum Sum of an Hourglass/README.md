# [2428. 沙漏的最大总和 (Maximum Sum of an Hourglass)](https://leetcode.cn/problems/maximum-sum-of-an-hourglass/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-of-an-hourglass/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-of-an-hourglass/description/) | 源码：[JavaScript](./2428%20Maximum%20Sum%20of%20an%20Hourglass.js) · [Go](./2428%20Maximum%20Sum%20of%20an%20Hourglass.go) · [Rust](./2428%20Maximum%20Sum%20of%20an%20Hourglass.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的整数矩阵 <code>grid</code> 。</p>

<p>按以下形式将矩阵的一部分定义为一个 <strong>沙漏</strong> ：</p>
<img alt="" src="./images/img.jpg" style="width: 243px; height: 243px;">
<p>返回沙漏中元素的 <strong>最大</strong> 总和。</p>

<p><strong>注意：</strong>沙漏无法旋转且必须整个包含在矩阵中。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1.jpg" style="width: 323px; height: 323px;">
<pre><strong>输入：</strong>grid = [[6,2,1,3],[4,2,1,5],[9,2,8,7],[4,1,2,9]]
<strong>输出：</strong>30
<strong>解释：</strong>上图中的单元格表示元素总和最大的沙漏：6 + 2 + 1 + 2 + 9 + 2 + 8 = 30 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/2.jpg" style="width: 243px; height: 243px;">
<pre><strong>输入：</strong>grid = [[1,2,3],[4,5,6],[7,8,9]]
<strong>输出：</strong>35
<strong>解释：</strong>上图中的单元格表示元素总和最大的沙漏：1 + 2 + 3 + 5 + 7 + 8 + 9 = 35 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>3 &lt;= m, n &lt;= 150</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 沙漏是固定 $3\times 3$ 挖去中间行两端。矩阵至多 $150\times 150$，枚举每个中心 $(i,j)$ 累加七个格子即可，时间 $O(mn)$。

我们观察题目发现，每个沙漏就是一个 $3 \times 3$ 的矩阵挖去中间行的首尾两个元素。因此，我们可以从左上角开始，枚举每个沙漏的中间坐标 $(i, j)$，然后计算沙漏的元素和，取其中的最大值即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> An hourglass is a $3\times 3$ block minus the two side cells of the middle row. The grid is at most $150\times 150$, so enumerate every center $(i,j)$ and sum the seven cells in $O(mn)$.

We observe from the problem statement that each hourglass is a $3 \times 3$ matrix with the first and last elements of the middle row removed. Therefore, we can start from the top left corner, enumerate the middle coordinate $(i, j)$ of each hourglass, then calculate the sum of the elements in the hourglass, and take the maximum value.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m × n 矩阵 grid"]) --> A["初始化最大和 ans = 0"]
    A --> B["枚举沙漏中心 (i, j)，i ∈ [1, m-2]，j ∈ [1, n-2]"]
    B --> C["累加 3 × 3 区域并减去中间左右两格 grid[i][j-1] 与 grid[i][j+1]"]
    C --> D["更新最大值 ans = max(ans, 当前沙漏和)"]
    D --> E{"所有中心点是否枚举完毕?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最大沙漏和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2428 Maximum Sum of an Hourglass.js](./2428%20Maximum%20Sum%20of%20an%20Hourglass.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-an-hourglass/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function maxSum(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let ans = 0;
    for(let i = 1; i < m - 1; ++i){
        for(let j = 1; j < n - 1; ++j){
            let s = -grid[i][j - 1] - grid[i][j + 1];
            for(let x = i - 1; x <= i + 1; ++x){
                for(let y = j - 1; y <= j + 1; ++y){
                    s += grid[x][y];
                }
            }
            ans = Math.max(ans, s);
        }
    }
    return ans;
}
```

### Go

> 源码：[2428 Maximum Sum of an Hourglass.go](./2428%20Maximum%20Sum%20of%20an%20Hourglass.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-of-an-hourglass/description/

func maxSum(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	for i := 1; i < m-1; i++ {
		for j := 1; j < n-1; j++ {
			s := -grid[i][j-1] - grid[i][j+1]
			for x := i - 1; x <= i+1; x++ {
				for y := j - 1; y <= j+1; y++ {
					s += grid[x][y]
				}
			}
			ans = max(ans, s)
		}
	}
	return
}
```

### Rust

> 源码：[2428 Maximum Sum of an Hourglass.rs](./2428%20Maximum%20Sum%20of%20an%20Hourglass.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-of-an-hourglass/description/

impl Solution {
    pub fn max_sum(grid: Vec<Vec<i32>>) -> i32 {
        grid.windows(3).fold(0, |max, rows| {
            let [row_0, row_1, row_2]: &[_; 3] = rows.try_into().ok().unwrap();

            row_0
                .windows(3)
                .zip(row_1.windows(3))
                .zip(row_2.windows(3))
                .fold(max, |max, ((top, middle), bottom)| {
                    let top: &[_; 3] = top.try_into().ok().unwrap();
                    let middle: &[_; 3] = middle.try_into().ok().unwrap();
                    let bottom: &[_; 3] = bottom.try_into().ok().unwrap();

                    u32::max(
                        max,
                        (top.iter().sum::<i32>() + middle[1] + bottom.iter().sum::<i32>()).cast_unsigned(),
                    )
                })
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2428](https://leetcode.cn/problems/maximum-sum-of-an-hourglass/description/) · [LeetCode #2428](https://leetcode.com/problems/maximum-sum-of-an-hourglass/description/)。
