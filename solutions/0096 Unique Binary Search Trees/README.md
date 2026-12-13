# [96. 不同的二叉搜索树 (Unique Binary Search Trees)](https://leetcode.cn/problems/unique-binary-search-trees/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`二叉搜索树`、`数学`、`动态规划`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-binary-search-trees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-binary-search-trees/description/) | 源码：[JavaScript](./96%20Unique%20Binary%20Search%20Trees.js) · [Go](./96%20Unique%20Binary%20Search%20Trees.go) · [Rust](./96%20Unique%20Binary%20Search%20Trees.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，求恰由 <code>n</code> 个节点组成且节点值从 <code>1</code> 到 <code>n</code> 互不相同的 <strong>二叉搜索树</strong> 有多少种？返回满足题意的二叉搜索树的种数。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/uniquebstn3.jpg" style="width: 600px; height: 148px;" />
<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>5
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 19</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 上一题要列出所有树，这一题只要个数。结构相同：选定根后，左右子树的形态数相乘，再对根求和。不同之处在于「树的形态」可以换成「节点个数」——任意 $i$ 个连续整数能构成的 BST 数量相同。
>
> 令 $f[i]$ 为 $i$ 个节点的方案数，空树 $f[0] = 1$，按节点数从小到大递推，避免对同一规模重复搜索。

我们定义 $f[i]$ 表示 $[1, i]$ 能产生的二叉搜索树的个数，初始时 $f[0] = 1$，答案为 $f[n]$。

我们可以枚举节点数 $i$，那么左子树节点数 $j \in [0, i - 1]$，右子树节点数 $k = i - j - 1$，左子树节点数和右子树节点数的组合数为 $f[j] \times f[k]$，因此 $f[i] = \sum_{j = 0}^{i - 1} f[j] \times f[i - j - 1]$。

最后返回 $f[n]$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The previous problem lists every tree; here we only need the count. The structure is the same: pick a root, multiply left and right counts, sum over roots. Shapes collapse to “how many nodes”: any $i$ consecutive integers yield the same number of BSTs. Let $f[i]$ be the number of trees with $i$ nodes, $f[0]=1$, and build from small $i$ so each size is computed once.

We define $f[i]$ to represent the number of binary search trees that can be generated from $[1, i]$. Initially, $f[0] = 1$, and the answer is $f[n]$.

We can enumerate the number of nodes $i$, then the number of nodes in the left subtree $j \in [0, i - 1]$, and the number of nodes in the right subtree $k = i - j - 1$. The number of combinations of the number of nodes in the left subtree and the right subtree is $f[j] \times f[k]$, so $f[i] = \sum_{j = 0}^{i - 1} f[j] \times f[i - j - 1]$.

Finally, return $f[n]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n"]) --> A["初始化 dp[0] = 1 其余为 0"]
    A --> B["外层枚举总节点数 i 从 1 到 n"]
    B --> C["内层枚举左子树节点数 j 从 0 到 i-1"]
    C --> D["累加 dp[i] += dp[j] × dp[i - 1 - j]"]
    D --> C
    C -->|"内层结束"| B
    B -->|"外层结束"| Z(["返回 dp[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[96 Unique Binary Search Trees.js](./96%20Unique%20Binary%20Search%20Trees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-binary-search-trees/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var numTrees = function (n) {
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  for (let i = 1; i <= n; i++) for (let j = 0; j < i; j++) dp[i] += dp[j] * dp[i - 1 - j];
  return dp[n];
};
```

### Go

> 源码：[96 Unique Binary Search Trees.go](./96%20Unique%20Binary%20Search%20Trees.go)

```go
// @desc see:https://leetcode.com/problems/unique-binary-search-trees/description/

func numTrees(n int) int {
	f := make([]int, n+1)
	f[0] = 1
	for i := 1; i <= n; i++ {
		for j := 0; j < i; j++ {
			f[i] += f[j] * f[i-j-1]
		}
	}
	return f[n]
}
```

### Rust

> 源码：[96 Unique Binary Search Trees.rs](./96%20Unique%20Binary%20Search%20Trees.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-binary-search-trees/description/

impl Solution {
    pub fn num_trees(n: i32) -> i32 {
        let n = n as usize;
        let mut f = vec![0; n + 1];
        f[0] = 1;
        for i in 1..=n {
            for j in 0..i {
                f[i] += f[j] * f[i - j - 1];
            }
        }
        f[n] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #96](https://leetcode.cn/problems/unique-binary-search-trees/description/) · [LeetCode #96](https://leetcode.com/problems/unique-binary-search-trees/description/)。
