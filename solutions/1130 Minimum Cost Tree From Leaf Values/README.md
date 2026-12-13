# [1130. 叶值的最小代价生成树 (Minimum Cost Tree From Leaf Values)](https://leetcode.cn/problems/minimum-cost-tree-from-leaf-values/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`动态规划`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-tree-from-leaf-values/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/description/) | 源码：[JavaScript](./1130%20Minimum%20Cost%20Tree%20From%20Leaf%20Values.js) · [Go](./1130%20Minimum%20Cost%20Tree%20From%20Leaf%20Values.go) · [Rust](./1130%20Minimum%20Cost%20Tree%20From%20Leaf%20Values.rs)

## 题目描述

<p>给你一个正整数数组&nbsp;<code>arr</code>，考虑所有满足以下条件的二叉树：</p>

<ul>
	<li>每个节点都有 <code>0</code> 个或是 <code>2</code> 个子节点。</li>
	<li>数组&nbsp;<code>arr</code>&nbsp;中的值与树的中序遍历中每个叶节点的值一一对应。</li>
	<li>每个非叶节点的值等于其左子树和右子树中叶节点的最大值的乘积。</li>
</ul>

<p>在所有这样的二叉树中，返回每个非叶节点的值的最小可能总和。这个和的值是一个&nbsp;32 位整数。</p>

<p>如果一个节点有 0 个子节点，那么该节点为叶节点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/tree1.jpg" style="width: 500px; height: 169px;" />
<pre>
<strong>输入：</strong>arr = [6,2,4]
<strong>输出：</strong>32
<strong>解释：</strong>有两种可能的树，第一种的非叶节点的总和为 36 ，第二种非叶节点的总和为 32 。 
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/tree2.jpg" style="width: 224px; height: 145px;" />
<pre>
<strong>输入：</strong>arr = [4,11]
<strong>输出：</strong>44
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= arr.length &lt;= 40</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 15</code></li>
	<li>答案保证是一个 32 位带符号整数，即小于&nbsp;<code>2<sup>31</sup></code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 中序叶序列固定，树形由切分位置决定。枚举所有切分的递归若不记忆会重复计算同一区间。
>
> $\textit{dfs}(i,j)$ 返回区间 $[i,j]$ 的最小非叶代价与叶最大值；枚举切点 $k$，左右代价加上两侧叶最大值之积。区间数 $O(n^2)$、切点 $O(n)$，记忆化后为 $O(n^3)$。

根据题目描述，数组 $\textit{arr}$ 中的值与树的中序遍历中每个叶节点的值一一对应，我们可以将数组划分为左右两个非空子数组，分别对应树的左右子树，递归地求解每个子树的所有非叶节点的值的最小可能总和。

我们设计一个函数 $\textit{dfs}(i, j)$，表示数组 $\textit{arr}$ 中下标范围 $[i, j]$ 内的所有非叶节点的值的最小可能总和，那么答案就是 $\textit{dfs}(0, n - 1)$，其中 $n$ 为数组 $\textit{arr}$ 的长度。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

- 如果 $i = j$，说明数组 $\textit{arr}[i..j]$ 中只有一个元素，没有非叶节点，因此 $\textit{dfs}(i, j) = 0$。
- 否则，我们枚举 $k \in [i, j - 1]$，将数组 $\textit{arr}$ 划分为两个子数组 $\textit{arr}[i \cdots k]$ 和 $\textit{arr}[k + 1 \cdots j]$，对于每个 $k$，我们递归计算 $\textit{dfs}(i, k)$ 和 $\textit{dfs}(k + 1, j)$，其中 $\textit{dfs}(i, k)$ 表示数组 $\textit{arr}$ 中下标范围 $[i, k]$ 内的所有非叶节点的值的最小可能总和，而 $\textit{dfs}(k + 1, j)$ 表示数组 $\textit{arr}$ 中下标范围 $[k + 1, j]$ 内的所有非叶节点的值的最小可能总和，那么 $\textit{dfs}(i, j) = \min_{i \leq k < j} \{\textit{dfs}(i, k) + \textit{dfs}(k + 1, j) + \max_{i \leq t \leq k} \{\textit{arr}[t]\} \max_{k < t \leq j} \{\textit{arr}[t]\}\}$。

综上所述，我们可以得到：

$$
\textit{dfs}(i, j) = \begin{cases}
0, & \text{if } i = j \\
\min_{i \leq k < j} \{\textit{dfs}(i, k) + \textit{dfs}(k + 1, j) + \max_{i \leq t \leq k} \{\textit{arr}[t]\} \max_{k < t \leq j} \{\textit{arr}[t]\}\}, & \text{if } i < j
\end{cases}
$$

上述递归过程中，我们可以使用记忆化搜索的方法，避免重复计算。另外，我们还可以使用数组 $g$ 记录数组 $\textit{arr}$ 中下标范围 $[i, j]$ 内的所有叶节点的最大值，那么 $\textit{dfs}(i, j)$ 的计算过程可以优化为：

$$
\textit{dfs}(i, j) = \begin{cases}
0, & \text{if } i = j \\
\min_{i \leq k < j} \{\textit{dfs}(i, k) + \textit{dfs}(k + 1, j) + g[i][k] \cdot g[k + 1][j]\}, & \text{if } i < j
\end{cases}
$$

最后，我们返回 $\textit{dfs}(0, n - 1)$ 即可。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> The inorder leaves are fixed; the tree is determined by split positions. Recursing over all splits without memoization recomputes the same interval many times.
>
> $\textit{dfs}(i,j)$ returns the minimum non-leaf cost and the max leaf on $[i,j]$. Try each split $k$ and add the product of the two leaf maxima. $O(n^2)$ intervals times $O(n)$ splits is $O(n^3)$ with memoization.

According to the problem description, the values in the array $\textit{arr}$ correspond one-to-one with the values in the inorder traversal of each leaf node of the tree. We can divide the array into two non-empty sub-arrays, corresponding to the left and right subtrees of the tree, and recursively solve for the minimum possible sum of all non-leaf node values in each subtree.

We design a function $\textit{dfs}(i, j)$, which represents the minimum possible sum of all non-leaf node values in the index range $[i, j]$ of the array $\textit{arr}$. The answer is $\textit{dfs}(0, n - 1)$, where $n$ is the length of the array $\textit{arr}$.

The calculation process of the function $\textit{dfs}(i, j)$ is as follows:

- If $i = j$, it means that there is only one element in the array $\textit{arr}[i..j]$, and there are no non-leaf nodes, so $\textit{dfs}(i, j) = 0$.
- Otherwise, we enumerate $k \in [i, j - 1]$, divide the array $\textit{arr}$ into two sub-arrays $\textit{arr}[i..k]$ and $\textit{arr}[k + 1..j]$. For each $k$, we recursively calculate $\textit{dfs}(i, k)$ and $\textit{dfs}(k + 1, j)$. Here, $\textit{dfs}(i, k)$ represents the minimum possible sum of all non-leaf node values in the index range $[i, k]$ of the array $\textit{arr}$, and $\textit{dfs}(k + 1, j)$ represents the minimum possible sum of all non-leaf node values in the index range $[k + 1, j]$ of the array $\textit{arr}$. So $\textit{dfs}(i, j) = \min_{i \leq k < j} \{\textit{dfs}(i, k) + \textit{dfs}(k + 1, j) + \max_{i \leq t \leq k} \{\textit{arr}[t]\} \max_{k < t \leq j} \{\textit{arr}[t]\}\}$.

In summary, we can get:

$$
\textit{dfs}(i, j) = \begin{cases}
0, & \text{if } i = j \\
\min_{i \leq k < j} \{\textit{dfs}(i, k) + \textit{dfs}(k + 1, j) + \max_{i \leq t \leq k} \{\textit{arr}[t]\} \max_{k < t \leq j} \{\textit{arr}[t]\}\}, & \text{if } i < j
\end{cases}
$$

In the above recursive process, we can use the method of memoization search to avoid repeated calculations. Additionally, we can use an array $g$ to record the maximum value of all leaf nodes in the index range $[i, j]$ of the array $\textit{arr}$. This allows us to optimize the calculation process of $\textit{dfs}(i, j)$:

$$
\textit{dfs}(i, j) = \begin{cases}
0, & \text{if } i = j \\
\min_{i \leq k < j} \{\textit{dfs}(i, k) + \textit{dfs}(k + 1, j) + g[i][k] \cdot g[k + 1][j]\}, & \text{if } i < j
\end{cases}
$$

Finally, we return $\textit{dfs}(0, n - 1)$.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入叶节点中序数组 arr"]) --> A["预处理区间 [i, j] 最大叶值 g[i][j]"]
    A --> B["按区间长度从短到长枚举 [i, j]"]
    B --> C["枚举分割点 k 划分左右子树 [i,k] 与 [k+1,j]"]
    C --> D["计算代价 f[i][k] + f[k+1][j] + g[i][k]×g[k+1][j]"]
    D --> E["取所有分割点最小代价更新 f[i][j]"]
    E --> Z(["返回 f[0][n-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1130 Minimum Cost Tree From Leaf Values.js](./1130%20Minimum%20Cost%20Tree%20From%20Leaf%20Values.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function mctFromLeafValues(arr) {
    const n = arr.length;
    const f = new Array(n).fill(0).map(()=>new Array(n).fill(0));
    const g = new Array(n).fill(0).map(()=>new Array(n).fill(0));
    for(let i = n - 1; i >= 0; --i){
        g[i][i] = arr[i];
        for(let j = i + 1; j < n; ++j){
            g[i][j] = Math.max(g[i][j - 1], arr[j]);
        }
    }
    const dfs = (i, j)=>{
        if (i === j) {
            return 0;
        }
        if (f[i][j] > 0) {
            return f[i][j];
        }
        let ans = 1 << 30;
        for(let k = i; k < j; ++k){
            ans = Math.min(ans, dfs(i, k) + dfs(k + 1, j) + g[i][k] * g[k + 1][j]);
        }
        return f[i][j] = ans;
    };
    return dfs(0, n - 1);
}
```

### Go

> 源码：[1130 Minimum Cost Tree From Leaf Values.go](./1130%20Minimum%20Cost%20Tree%20From%20Leaf%20Values.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/description/

func mctFromLeafValues(arr []int) int {
	n := len(arr)
	f := make([][]int, n)
	g := make([][]int, n)
	for i := range g {
		f[i] = make([]int, n)
		g[i] = make([]int, n)
		g[i][i] = arr[i]
		for j := i + 1; j < n; j++ {
			g[i][j] = max(g[i][j-1], arr[j])
		}
	}
	var dfs func(int, int) int
	dfs = func(i, j int) int {
		if i == j {
			return 0
		}
		if f[i][j] > 0 {
			return f[i][j]
		}
		f[i][j] = 1 << 30
		for k := i; k < j; k++ {
			f[i][j] = min(f[i][j], dfs(i, k)+dfs(k+1, j)+g[i][k]*g[k+1][j])
		}
		return f[i][j]
	}
	return dfs(0, n-1)
}
```

### Rust

> 源码：[1130 Minimum Cost Tree From Leaf Values.rs](./1130%20Minimum%20Cost%20Tree%20From%20Leaf%20Values.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/description/

// See <https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/discuss/339959/One-Pass-O(N)-Time-and-Space>.

impl Solution {
    pub fn mct_from_leaf_values(arr: Vec<i32>) -> i32 {
        let mut stack = Vec::new();
        let mut middle = i32::MAX;
        let mut result = 0;

        for right in arr {
            if middle <= right {
                loop {
                    let left = stack.pop().unwrap();

                    if left <= right {
                        result += middle * left;
                        middle = left;
                    } else {
                        result += middle * right;
                        middle = left;

                        break;
                    }
                }
            }

            stack.push(middle);
            middle = right;
        }

        while stack.len() > 1 {
            let left = stack.pop().unwrap();

            result += middle * left;
            middle = left;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1130](https://leetcode.cn/problems/minimum-cost-tree-from-leaf-values/description/) · [LeetCode #1130](https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/description/)。
