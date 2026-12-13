# [59. 螺旋矩阵 II (Spiral Matrix II)](https://leetcode.cn/problems/spiral-matrix-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/spiral-matrix-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/spiral-matrix-ii/description/) | 源码：[JavaScript](./59%20Spiral%20Matrix%20II.js) · [Go](./59%20Spiral%20Matrix%20II.go) · [Rust](./59%20Spiral%20Matrix%20II.rs)

## 题目描述

<p>给你一个正整数 <code>n</code> ，生成一个包含 <code>1</code> 到 <code>n<sup>2</sup></code> 所有元素，且元素按顺时针顺序螺旋排列的 <code>n x n</code> 正方形矩阵 <code>matrix</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/spiraln.jpg" style="width: 242px; height: 242px;" />
<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>[[1,2,3],[8,9,4],[7,6,5]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>[[1]]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 20</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 与螺旋读取相对，本题要把 $1$ 到 $n^2$ 按同样顺序填入方阵。若按层填充、每层四条边分别赋值再收缩边界， $n \le 20$ 可以通过，但边界同样容易写错。
>
> 沿当前方向前进，下一步越界或已填则右转。空白格子为 $0$，已填非零，因此不必另开访问数组。
>
> 用方向数组循环四种走法，依次填入即可。

我们可以直接模拟螺旋矩阵的生成过程。

定义一个二维数组 $\textit{ans}$，用于存储螺旋矩阵。用 $i$ 和 $j$ 分别表示当前位置的行号和列号，用 $k$ 表示当前的方向编号， $\textit{dirs}$ 表示方向编号与方向的对应关系。

从 $1$ 开始，依次填入矩阵中的每个位置。每次填入一个位置后，计算下一个位置的行号和列号，如果下一个位置不在矩阵中或者已经被填过，则改变方向，再计算下一个位置的行号和列号。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是矩阵的边长。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The first idea is to fill by layers: four edges per layer, then shrink. $n \le 20$ would pass, with the same boundary bugs.
>
> The waste is hand-managing four edges. As in spiral read: keep the direction, turn right when the next cell is out of bounds or already filled. Empty cells are $0$, filled cells are nonzero, so no extra $\textit{vis}$.
>
> So cycle directions and write $1$ through $n^2$.

We can directly simulate the process of generating the spiral matrix.

Define a 2D array $\textit{ans}$ to store the spiral matrix. Use $i$ and $j$ to represent the current row and column indices, and use $k$ to represent the current direction index. $\textit{dirs}$ represents the mapping between direction indices and directions.

Starting from $1$, fill each position in the matrix sequentially. After filling a position, calculate the row and column indices of the next position. If the next position is out of bounds or has already been filled, change the direction and then calculate the row and column indices of the next position.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the side length of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["创建 n×n 零矩阵, val = 1, 设四边界"]
    A --> B{"top ≤ bottom 且 left ≤ right?"}
    B -->|"否"| Z(["返回生成矩阵"])
    B -->|"是"| C["顶行从左至右填数后 top++"]
    C --> D["右列从上至下填数后 right--"]
    D --> E["底行从右至左、左列从下至上填数并收缩边界"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[59 Spiral Matrix II.js](./59%20Spiral%20Matrix%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/spiral-matrix-ii/description/
 */

/**
 * @param {number} n
 * @return {number[][]}
 */
var generateMatrix = function (n) {
  const matrix = Array.from({ length: n }, () => new Array(n).fill(0));
  let top = 0, bottom = n - 1, left = 0, right = n - 1, value = 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) matrix[top][c] = value++;
    top++;
    for (let r = top; r <= bottom; r++) matrix[r][right] = value++;
    right--;
    for (let c = right; c >= left && top <= bottom; c--) matrix[bottom][c] = value++;
    bottom--;
    for (let r = bottom; r >= top && left <= right; r--) matrix[r][left] = value++;
    left++;
  }
  return matrix;
};
```

### Go

> 源码：[59 Spiral Matrix II.go](./59%20Spiral%20Matrix%20II.go)

```go
// @desc see:https://leetcode.com/problems/spiral-matrix-ii/description/

func generateMatrix(n int) [][]int {
	ans := make([][]int, n)
	for i := range ans {
		ans[i] = make([]int, n)
	}
	dirs := [5]int{0, 1, 0, -1, 0}
	i, j, k := 0, 0, 0
	for v := 1; v <= n*n; v++ {
		ans[i][j] = v
		x, y := i+dirs[k], j+dirs[k+1]
		if x < 0 || x >= n || y < 0 || y >= n || ans[x][y] != 0 {
			k = (k + 1) % 4
		}
		i += dirs[k]
		j += dirs[k+1]
	}
	return ans
}
```

### Rust

> 源码：[59 Spiral Matrix II.rs](./59%20Spiral%20Matrix%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/spiral-matrix-ii/description/

impl Solution {
    pub fn generate_matrix(n: i32) -> Vec<Vec<i32>> {
        let mut ans = vec![vec![0; n as usize]; n as usize];
        let dirs = [0, 1, 0, -1, 0];
        let (mut i, mut j, mut k) = (0, 0, 0);
        for v in 1..=n * n {
            ans[i as usize][j as usize] = v;
            let (x, y) = (i + dirs[k], j + dirs[k + 1]);
            if x < 0 || x >= n || y < 0 || y >= n || ans[x as usize][y as usize] != 0 {
                k = (k + 1) % 4;
            }
            i += dirs[k];
            j += dirs[k + 1];
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #59](https://leetcode.cn/problems/spiral-matrix-ii/description/) · [LeetCode #59](https://leetcode.com/problems/spiral-matrix-ii/description/)。
