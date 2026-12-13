# [304. 二维区域和检索 - 矩阵不可变 (Range Sum Query 2D - Immutable)](https://leetcode.cn/problems/range-sum-query-2d-immutable/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/range-sum-query-2d-immutable/description/) · [LeetCode 英文题面](https://leetcode.com/problems/range-sum-query-2d-immutable/description/) | 源码：[JavaScript](./304%20Range%20Sum%20Query%202D%20-%20Immutable.js) · [Go](./304%20Range%20Sum%20Query%202D%20-%20Immutable.go) · [Rust](./304%20Range%20Sum%20Query%202D%20-%20Immutable.rs)

## 题目描述

<p><big><small>给定一个二维矩阵 <code>matrix</code>，</small></big>以下类型的多个请求：</p>

<ul>
	<li><big><small>计算其子矩形范围内元素的总和，该子矩阵的 <strong>左上角</strong> 为 <code>(row1,&nbsp;col1)</code> ，<strong>右下角</strong> 为 <code>(row2,&nbsp;col2)</code> 。</small></big></li>
</ul>

<p>实现 <code>NumMatrix</code> 类：</p>

<ul>
	<li><code>NumMatrix(int[][] matrix)</code>&nbsp;给定整数矩阵 <code>matrix</code> 进行初始化</li>
	<li><code>int sumRegion(int row1, int col1, int row2, int col2)</code>&nbsp;返回<big><small> <strong>左上角</strong></small></big><big><small> <code>(row1,&nbsp;col1)</code>&nbsp;、<strong>右下角</strong>&nbsp;<code>(row2,&nbsp;col2)</code></small></big> 所描述的子矩阵的元素 <strong>总和</strong> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/1626332422-wUpUHT-image.png" style="width: 200px;" /></p>

<pre>
<strong>输入:</strong> 
["NumMatrix","sumRegion","sumRegion","sumRegion"]
[[[[3,0,1,4,2],[5,6,3,2,1],[1,2,0,1,5],[4,1,0,1,7],[1,0,3,0,5]]],[2,1,4,3],[1,1,2,2],[1,2,2,4]]
<strong>输出:</strong> 
[null, 8, 11, 12]

<strong>解释:</strong>
NumMatrix numMatrix = new NumMatrix([[3,0,1,4,2],[5,6,3,2,1],[1,2,0,1,5],[4,1,0,1,7],[1,0,3,0,5]]);
numMatrix.sumRegion(2, 1, 4, 3); // return 8 (红色矩形框的元素总和)
numMatrix.sumRegion(1, 1, 2, 2); // return 11 (绿色矩形框的元素总和)
numMatrix.sumRegion(1, 2, 2, 4); // return 12 (蓝色矩形框的元素总和)
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 &lt;= m,&nbsp;n &lt;=&nbsp;200</code><meta charset="UTF-8" /></li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= matrix[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= row1 &lt;= row2 &lt; m</code></li>
	<li><code>0 &lt;= col1 &lt;= col2 &lt; n</code></li>
	<li><meta charset="UTF-8" />最多调用 <code>10<sup>4</sup></code> 次&nbsp;<code>sumRegion</code> 方法</li>
</ul>

## 解题思路（中文）

### 方法一：二维前缀和

> **思考**
>
> 矩阵只读，需多次求子矩形和。若每次对子矩形现场累加，询问次数一大则无法接受。
>
> 二维前缀和把矩形和化为四点容斥： $s[i+1][j+1]$ 表示左上角到 $(i,j)$ 的和，目标矩形等于右下前缀减去上方与左方、再加回重叠角。初始化 $O(mn)$ 后每次询问 $O(1)$。容斥顺序与代码中加减号一一对应。

我们用 $s[i + 1][j + 1]$ 表示第 $i$ 行第 $j$ 列左上部分所有元素之和，下标 $i$ 和 $j$ 均从 $0$ 开始。可以得到以下前缀和公式：

$$
s[i + 1][j + 1] = s[i + 1][j] + s[i][j + 1] - s[i][j] + \textit{nums}[i][j]
$$

那么分别以 $(x_1, y_1)$ 和 $(x_2, y_2)$ 为左上角和右下角的矩形的元素之和为：

$$
s[x_2 + 1][y_2 + 1] - s[x_2 + 1][y_1] - s[x_1][y_2 + 1] + s[x_1][y_1]
$$

我们在初始化方法中预处理出前缀和数组 $s$，在查询方法中直接返回上述公式的结果即可。

初始化的时间复杂度为 $O(mn)$，查询的时间复杂度为 $O(1)$。空间复杂度为 $O(mn)$。

## Solution Explanation (English)

### Solution 1: Two-dimensional Prefix Sum

> **Thinking**
>
> The matrix is immutable and many sub-rectangle sums are requested. Adding cells on the fly per query does not scale.
>
> A 2D prefix $s[i+1][j+1]$ stores the sum of the rectangle from the origin to $(i,j)$. Inclusion-exclusion then yields any target in four lookups: add the bottom-right prefix, subtract the top and left strips, and add back the overlapping corner. After an $O(mn)$ build each query is $O(1)$.

We use $s[i + 1][j + 1]$ to represent the sum of all elements in the upper left part of the $i$th row and $j$th column, where indices $i$ and $j$ both start from $0$. We can get the following prefix sum formula:

$$
s[i + 1][j + 1] = s[i + 1][j] + s[i][j + 1] - s[i][j] + \textit{nums}[i][j]
$$

Then, the sum of the elements of the rectangle with $(x_1, y_1)$ and $(x_2, y_2)$ as the upper left corner and lower right corner respectively is:

$$
s[x_2 + 1][y_2 + 1] - s[x_2 + 1][y_1] - s[x_1][y_2 + 1] + s[x_1][y_1]
$$

In the initialization method, we preprocess the prefix sum array $s$, and in the query method, we directly return the result of the above formula.

The time complexity for initializing is $O(mn)$, and the time complexity for querying is $O(1)$. The space complexity is $O(mn)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 NumMatrix(matrix)"]) --> A["构造二维前缀和 sums[i+1][j+1] 容斥累加"]
    A --> B(["查询 sumRegion(r1, c1, r2, c2)"])
    B --> C["计算 sums[r2+1][c2+1] - 上方 - 左方 + 左上角"]
    C --> Z(["O(1) 返回子矩形和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[304 Range Sum Query 2D - Immutable.js](./304%20Range%20Sum%20Query%202D%20-%20Immutable.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/range-sum-query-2d-immutable/description/
 */

/**
 * @param {number[][]} matrix
 */
var NumMatrix = function (matrix) {
  const m = matrix.length, n = matrix[0].length;
  this.sums = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) this.sums[i + 1][j + 1] = matrix[i][j] + this.sums[i][j + 1] + this.sums[i + 1][j] - this.sums[i][j];
  }
};

/** 
 * @param {number} row1 
 * @param {number} col1 
 * @param {number} row2 
 * @param {number} col2
 * @return {number}
 */
NumMatrix.prototype.sumRegion = function (row1, col1, row2, col2) {
  const s = this.sums;
  return s[row2 + 1][col2 + 1] - s[row1][col2 + 1] - s[row2 + 1][col1] + s[row1][col1];
};
```

### Go

> 源码：[304 Range Sum Query 2D - Immutable.go](./304%20Range%20Sum%20Query%202D%20-%20Immutable.go)

```go
// @desc see:https://leetcode.com/problems/range-sum-query-2d-immutable/description/

type NumMatrix struct {
	s [][]int
}

func Constructor(matrix [][]int) NumMatrix {
	m, n := len(matrix), len(matrix[0])
	s := make([][]int, m+1)
	for i := range s {
		s[i] = make([]int, n+1)
	}
	for i, row := range matrix {
		for j, v := range row {
			s[i+1][j+1] = s[i+1][j] + s[i][j+1] - s[i][j] + v
		}
	}
	return NumMatrix{s}
}

func (this *NumMatrix) SumRegion(row1 int, col1 int, row2 int, col2 int) int {
	return this.s[row2+1][col2+1] - this.s[row2+1][col1] - this.s[row1][col2+1] + this.s[row1][col1]
}

/**
 * Your NumMatrix object will be instantiated and called as such:
 * obj := Constructor(matrix);
 * param_1 := obj.SumRegion(row1,col1,row2,col2);
 */
```

### Rust

> 源码：[304 Range Sum Query 2D - Immutable.rs](./304%20Range%20Sum%20Query%202D%20-%20Immutable.rs)

```rust
// @desc see:https://leetcode.com/problems/range-sum-query-2d-immutable/description/

/**
 * Your NumMatrix object will be instantiated and called as such:
 * let obj = NumMatrix::new(matrix);
 * let ret_1: i32 = obj.sum_region(row1, col1, row2, col2);
 */

struct NumMatrix {
    // Of size (N + 1) * (M + 1)
    prefix_vec: Vec<Vec<i32>>,
    n: usize,
    m: usize,
    is_initialized: bool,
    ref_vec: Vec<Vec<i32>>,
}

/**
 * `&self` means the method takes an immutable reference.
 * If you need a mutable reference, change it to `&mut self` instead.
 */
impl NumMatrix {
    fn new(matrix: Vec<Vec<i32>>) -> Self {
        NumMatrix {
            prefix_vec: vec![vec![0; matrix[0].len() + 1]; matrix.len() + 1],
            n: matrix.len(),
            m: matrix[0].len(),
            is_initialized: false,
            ref_vec: matrix,
        }
    }

    fn sum_region(&mut self, row1: i32, col1: i32, row2: i32, col2: i32) -> i32 {
        if !self.is_initialized {
            self.initialize_prefix_vec();
        }
        // Since i32 will let `rustc` complain, just make it happy
        let row1: usize = row1 as usize;
        let col1: usize = col1 as usize;
        let row2: usize = row2 as usize;
        let col2: usize = col2 as usize;
        // Return the value in O(1)
        self.prefix_vec[row2 + 1][col2 + 1]
            - self.prefix_vec[row2 + 1][col1]
            - self.prefix_vec[row1][col2 + 1]
            + self.prefix_vec[row1][col1]
    }

    fn initialize_prefix_vec(&mut self) {
        // Initialize the prefix sum vector
        for i in 0..self.n {
            for j in 0..self.m {
                self.prefix_vec[i + 1][j + 1] =
                    self.prefix_vec[i][j + 1] + self.prefix_vec[i + 1][j] - self.prefix_vec[i][j]
                        + self.ref_vec[i][j];
            }
        }
        self.is_initialized = true;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #304](https://leetcode.cn/problems/range-sum-query-2d-immutable/description/) · [LeetCode #304](https://leetcode.com/problems/range-sum-query-2d-immutable/description/)。
