# [120. 三角形最小路径和 (Triangle)](https://leetcode.cn/problems/triangle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/triangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/triangle/description/) | 源码：[JavaScript](./120%20Triangle.js) · [Go](./120%20Triangle.go) · [Rust](./120%20Triangle.rs)

## 题目描述

<p>给定一个三角形 <code>triangle</code> ，找出自顶向下的最小路径和。</p>

<p>每一步只能移动到下一行中相邻的结点上。<strong>相邻的结点 </strong>在这里指的是 <strong>下标</strong> 与 <strong>上一层结点下标</strong> 相同或者等于 <strong>上一层结点下标 + 1</strong> 的两个结点。也就是说，如果正位于当前行的下标 <code>i</code> ，那么下一步可以移动到下一行的下标 <code>i</code> 或 <code>i + 1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]
<strong>输出：</strong>11
<strong>解释：</strong>如下面简图所示：
   <strong>2</strong>
  <strong>3</strong> 4
 6 <strong>5</strong> 7
4 <strong>1</strong> 8 3
自顶向下的最小路径和为 11（即，2 + 3 + 5 + 1 = 11）。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>triangle = [[-10]]
<strong>输出：</strong>-10
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= triangle.length <= 200</code></li>
	<li><code>triangle[0].length == 1</code></li>
	<li><code>triangle[i].length == triangle[i - 1].length + 1</code></li>
	<li><code>-10<sup>4</sup> <= triangle[i][j] <= 10<sup>4</sup></code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong></p>

<ul>
	<li>你可以只使用 <code>O(n)</code> 的额外空间（<code>n</code> 为三角形的总行数）来解决这个问题吗？</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 自顶向下每步只能走到下一行相邻位置，枚举路径的数量随行数指数增长。行数不大，但重叠子问题很多：从某格出发的最小路径只依赖它下方两个格子。
>
> 自底向上定义 $f[i][j]$ 为从该格走到最后一行的最小和，每个格子取下方左右的较小值再加自身，顶点 $f[0][0]$ 即答案。

我们定义 $f[i][j]$ 表示从三角形底部走到位置 $(i, j)$ 的最小路径和。这里的位置 $(i, j)$ 指的是三角形中第 $i$ 行第 $j$ 列（均从 $0$ 开始编号）的位置。那么我们有如下的状态转移方程：

$$
f[i][j] = \min(f[i + 1][j], f[i + 1][j + 1]) + \textit{triangle}[i][j]
$$

答案即为 $f[0][0]$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each step may only move to an adjacent cell on the next row; enumerating paths grows exponentially with the number of rows. Subproblems overlap: the best path from a cell depends only on the two cells below.
>
> Define $f[i][j]$ bottom-up as the min path from that cell to the last row. Each cell takes the min of the two below plus itself; $f[0][0]$ is the answer.

We define $f[i][j]$ as the minimum path sum from the bottom of the triangle to position $(i, j)$. Here, position $(i, j)$ refers to the position in row $i$ and column $j$ of the triangle (both indexed from $0$). We have the following state transition equation:

$$
f[i][j] = \min(f[i + 1][j], f[i + 1][j + 1]) + \textit{triangle}[i][j]
$$

The answer is $f[0][0]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三角形数组 triangle"]) --> A["用最后一行初始化一维数组 dp"]
    A --> B{"自底向上遍历行 i 从 n-2 到 0"}
    B -->|"完成"| Z(["返回顶点最小和 dp[0]"])
    B -->|"继续"| C["遍历列 j 从 0 到 i"]
    C --> D["转移 dp[j] = triangle[i][j] + min(dp[j], dp[j+1])"]
    D --> C
    C -->|"本行完成"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[120 Triangle.js](./120%20Triangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/triangle/description/
 */

/**
 * @param {number[][]} triangle
 * @return {number}
 */
var minimumTotal = function (triangle) {
  const dp = triangle[triangle.length - 1].slice();
  for (let i = triangle.length - 2; i >= 0; i--) {
    for (let j = 0; j <= i; j++) dp[j] = triangle[i][j] + Math.min(dp[j], dp[j + 1]);
  }
  return dp[0];
};
```

### Go

> 源码：[120 Triangle.go](./120%20Triangle.go)

```go
// @desc see:https://leetcode.com/problems/triangle/description/

func minimumTotal(triangle [][]int) int {
	n := len(triangle)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	for i := n - 1; i >= 0; i-- {
		for j := 0; j <= i; j++ {
			f[i][j] = min(f[i+1][j], f[i+1][j+1]) + triangle[i][j]
		}
	}
	return f[0][0]
}
```

### Rust

> 源码：[120 Triangle.rs](./120%20Triangle.rs)

```rust
// @desc see:https://leetcode.com/problems/triangle/description/

impl Solution {
    pub fn minimum_total(triangle: Vec<Vec<i32>>) -> i32 {
        let n = triangle.len();
        let mut f = vec![vec![0; n + 1]; n + 1];
        for i in (0..n).rev() {
            for j in 0..=i {
                f[i][j] = f[i + 1][j].min(f[i + 1][j + 1]) + triangle[i][j];
            }
        }
        f[0][0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #120](https://leetcode.cn/problems/triangle/description/) · [LeetCode #120](https://leetcode.com/problems/triangle/description/)。
