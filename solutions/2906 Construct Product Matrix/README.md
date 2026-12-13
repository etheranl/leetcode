# [2906. 构造乘积矩阵 (Construct Product Matrix)](https://leetcode.cn/problems/construct-product-matrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-product-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-product-matrix/description/) | 源码：[JavaScript](./2906%20Construct%20Product%20Matrix.js) · [Go](./2906%20Construct%20Product%20Matrix.go) · [Rust](./2906%20Construct%20Product%20Matrix.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、大小为 <code>n * m</code> 的二维整数矩阵 <code><font face="monospace">grid</font></code><font face="monospace"> ，定义一个下标从 <strong>0</strong> 开始、大小为 <code>n * m</code> 的的二维矩阵</font> <code>p</code>。如果满足以下条件，则称 <code>p</code> 为 <code>grid</code> 的 <strong>乘积矩阵</strong> ：</p>

<ul>
	<li>对于每个元素 <code>p[i][j]</code> ，它的值等于除了 <code>grid[i][j]</code> 外所有元素的乘积。乘积对 <code>12345</code> 取余数。</li>
</ul>

<p>返回 <code>grid</code> 的乘积矩阵。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,2],[3,4]]
<strong>输出：</strong>[[24,12],[8,6]]
<strong>解释：</strong>p[0][0] = grid[0][1] * grid[1][0] * grid[1][1] = 2 * 3 * 4 = 24
p[0][1] = grid[0][0] * grid[1][0] * grid[1][1] = 1 * 3 * 4 = 12
p[1][0] = grid[0][0] * grid[0][1] * grid[1][1] = 1 * 2 * 4 = 8
p[1][1] = grid[0][0] * grid[0][1] * grid[1][0] = 1 * 2 * 3 = 6
所以答案是 [[24,12],[8,6]] 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[12345],[2],[1]]
<strong>输出：</strong>[[2],[0],[0]]
<strong>解释：</strong>p[0][0] = grid[0][1] * grid[0][2] = 2 * 1 = 2
p[1][0] = grid[0][0] * grid[2][0] = 12345 * 1 = 12345. 12345 % 12345 = 0 ，所以 p[1][0] = 0
p[2][0] = grid[0][0] * grid[1][0] = 12345 * 2 = 24690. 24690 % 12345 = 0 ，所以 p[2][0] = 0
所以答案是 [[2],[0],[0]] 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == grid.length&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m == grid[i].length&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= n * m &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前后缀分解

> **思考**
>
> 每个位置要填「其余元素之积」并对 $12345$ 取模。模数并非质数，不能对 $\textit{grid}[i][j]$ 求逆；若某格为 $12345$ 的倍数，直接相除也会失效。 $n \cdot m \le 10^5$，按行展开后与「除自身以外的乘积」相同。
>
> 先自右下向左上累计后缀乘积 $\textit{suf}$（不含自身）写入 $p$，再自左上向右下用前缀乘积 $\textit{pre}$ 乘入。两次扫描后 $p[i][j]$ 即为两侧之积，全程在模意义下更新。

我们可以预处理出每个元素的后缀乘积（不包含自身），然后再遍历矩阵，计算得到每个元素的前缀乘积（不包含自身），将两者相乘即可得到每个位置的结果。

具体地，我们用 $p[i][j]$ 表示矩阵中第 $i$ 行第 $j$ 列元素的结果，定义一个变量 $\textit{suf}$ 表示当前位置右下方的所有元素的乘积，初始时 $\textit{suf} = 1$。我们从矩阵右下角开始遍历，对于每个位置 $(i, j)$，我们将 $\textit{suf}$ 赋值给 $p[i][j]$，然后更新 $\textit{suf}$ 为 $\textit{suf} \times \textit{grid}[i][j] \bmod 12345$，这样就可以得到每个位置的后缀乘积。

接下来我们从矩阵左上角开始遍历，对于每个位置 $(i, j)$，我们将 $p[i][j]$ 乘上 $\textit{pre}$，再对 $12345$ 取模，然后更新 $\textit{pre}$ 为 $\textit{pre} \times \textit{grid}[i][j] \bmod 12345$，这样就可以得到每个位置的前缀乘积。

遍历结束，返回结果矩阵 $p$ 即可。

时间复杂度 $O(nm)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Prefix and Suffix Decomposition

> **Thinking**
>
> Each cell should store the product of all other entries modulo $12345$. The modulus is not prime, so inverses of $\textit{grid}[i][j]$ are unavailable, and a multiple of $12345$ would break division. With $n \cdot m \le 10^5$, flattening the matrix reduces to a product-except-self.
>
> Sweep from the bottom-right, writing the suffix product $\textit{suf}$ (excluding self) into $p$, then sweep from the top-left and multiply by the prefix $\textit{pre}$. Both updates stay in modular arithmetic.

We can preprocess the suffix product (excluding itself) of each element, and then traverse the matrix to calculate the prefix product (excluding itself) of each element. The product of the two gives us the result for each position.

Specifically, we use $p[i][j]$ to represent the result of the element in the $i$-th row and $j$-th column of the matrix. We define a variable $\textit{suf}$ to represent the product of all elements below and to the right of the current position. Initially, $\textit{suf}$ is set to $1$. We start traversing from the bottom right corner of the matrix. For each position $(i, j)$, we assign $\textit{suf}$ to $p[i][j]$, and then update $\textit{suf}$ to $\textit{suf} \times \textit{grid}[i][j] \bmod 12345$. This way, we can obtain the suffix product of each position.

Next, we start traversing from the top left corner of the matrix. For each position $(i, j)$, we multiply $p[i][j]$ by $\textit{pre}$, take the result modulo $12345$, and then update $\textit{pre}$ to $\textit{pre} \times \textit{grid}[i][j] \bmod 12345$. This way, we can obtain the prefix product of each position.

After the traversal, we return the result matrix $p$.

The time complexity is $O(nm)$, and the space complexity is $O(1)$, where $n$ and $m$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid"]) --> A["初始化同尺寸矩阵 p 与 suf=1"]
    A --> B["从右下向左上逆序遍历矩阵"]
    B --> C["写入后缀乘积 p[i][j]=suf 并累乘模 12345"]
    C --> D["初始化前缀积 pre=1 并正序遍历"]
    D --> E["更新 p[i][j] = p[i][j] * pre % 12345"]
    E --> F["累乘当前格入 pre"]
    F --> Z(["返回乘积矩阵 p"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2906 Construct Product Matrix.js](./2906%20Construct%20Product%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-product-matrix/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
var constructProductMatrix = function (grid) {
    const mod = 12345;
    const [n, m] = [grid.length, grid[0].length];
    const p = Array.from({ length: n }, () => Array.from({ length: m }, () => 0));
    let suf = 1;
    for (let i = n - 1; ~i; --i) {
        for (let j = m - 1; ~j; --j) {
            p[i][j] = suf;
            suf = (suf * grid[i][j]) % mod;
        }
    }
    let pre = 1;
    for (let i = 0; i < n; ++i) {
        for (let j = 0; j < m; ++j) {
            p[i][j] = (p[i][j] * pre) % mod;
            pre = (pre * grid[i][j]) % mod;
        }
    }
    return p;
};
```

### Go

> 源码：[2906 Construct Product Matrix.go](./2906%20Construct%20Product%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/construct-product-matrix/description/

func constructProductMatrix(grid [][]int) [][]int {
	const mod int = 12345
	n, m := len(grid), len(grid[0])
	p := make([][]int, n)
	for i := range p {
		p[i] = make([]int, m)
	}
	suf := 1
	for i := n - 1; i >= 0; i-- {
		for j := m - 1; j >= 0; j-- {
			p[i][j] = suf
			suf = suf * grid[i][j] % mod
		}
	}
	pre := 1
	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			p[i][j] = p[i][j] * pre % mod
			pre = pre * grid[i][j] % mod
		}
	}
	return p
}
```

### Rust

> 源码：[2906 Construct Product Matrix.rs](./2906%20Construct%20Product%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-product-matrix/description/

impl Solution {
    pub fn construct_product_matrix(grid: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let modulo: i32 = 12345;
        let n = grid.len();
        let m = grid[0].len();
        let mut p: Vec<Vec<i32>> = vec![vec![0; m]; n];
        let mut suf = 1;

        for i in (0..n).rev() {
            for j in (0..m).rev() {
                p[i][j] = suf;
                suf = (((suf as i64) * (grid[i][j] as i64)) % (modulo as i64)) as i32;
            }
        }

        let mut pre = 1;

        for i in 0..n {
            for j in 0..m {
                p[i][j] = (((p[i][j] as i64) * (pre as i64)) % (modulo as i64)) as i32;
                pre = (((pre as i64) * (grid[i][j] as i64)) % (modulo as i64)) as i32;
            }
        }

        p
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2906](https://leetcode.cn/problems/construct-product-matrix/description/) · [LeetCode #2906](https://leetcode.com/problems/construct-product-matrix/description/)。
