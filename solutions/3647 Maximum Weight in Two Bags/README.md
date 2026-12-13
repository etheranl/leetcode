# [3647. 两个袋子中的最大重量 (Maximum Weight in Two Bags) 🔒](https://leetcode.cn/problems/maximum-weight-in-two-bags/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-weight-in-two-bags/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-weight-in-two-bags/description/) | 源码：[JavaScript](./3647%20Maximum%20Weight%20in%20Two%20Bags.js) · [Go](./3647%20Maximum%20Weight%20in%20Two%20Bags.go) · [Rust](./3647%20Maximum%20Weight%20in%20Two%20Bags.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>weights</code>&nbsp;和两个整数&nbsp;<code>w1</code> 和&nbsp;<code>w2</code>&nbsp;表示两个袋子的 <strong>最大</strong>&nbsp;容量。</p>

<p>每个物品 <strong>最多</strong> 可以放入一个袋子中，使得：</p>

<ul>
	<li>袋子 1 <strong>最多</strong> 总共可以装&nbsp;<code>w1</code>&nbsp;重量。</li>
	<li>袋子 2&nbsp;<strong>最多</strong> 总共可以装&nbsp;<code>w2</code>&nbsp;重量。</li>
</ul>

<p>返回两个袋子可以装入的 <strong>最大</strong> 总重量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>weights = [1,4,3,2], w1 = 5, w2 = 4</span></p>

<p><span class="example-io"><b>输出：</b>9</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>袋子 1：放入&nbsp;<code>weights[2] = 3</code> 和&nbsp;<code>weights[3] = 2</code> 满足&nbsp;<code>3 + 2 = 5 &lt;= w1</code></li>
	<li>袋子 2：放入&nbsp;<code>weights[1] = 4</code> 满足&nbsp;<code>4 &lt;= w2</code></li>
	<li>总重量：<code>5 + 4 = 9</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>weights = [3,6,4,8], w1 = 9, w2 = 7</span></p>

<p><span class="example-io"><b>输出：</b>15</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>袋子 1：放入&nbsp;<code>weights[3] = 8</code> 满足&nbsp;<code>8 &lt;= w1</code></li>
	<li>袋子 2：放入&nbsp;<code>weights[0] = 3</code> 和&nbsp;<code>weights[2] = 4</code> 满足&nbsp;<code>3 + 4 = 7 &lt;= w2</code></li>
	<li>总重量：<code>8 + 7 = 15</code></li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">weights = [5,7], w1 = 2, w2 = 3</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>没有可以放入两个袋子中的重量，所以答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= weights.length &lt;= 100</code></li>
	<li><code>1 &lt;= weights[i] &lt;= 100</code></li>
	<li><code>1 &lt;= w1, w2 &lt;= 300</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每个物品可放入容量 $w_1$ 或 $w_2$ 的袋子，或放弃。这是二维 $0$-$1$ 背包。 $n\le 100$、 $w\le 300$，三维状态可再压成两维。
>
> $f[j][k]$ 表示两袋剩余容量为 $j,k$ 时的最大重量。倒序枚举容量，避免同一物品被使用两次。
>
> 对物品 $x$，尝试 $f[j-x][k]+x$ 与 $f[j][k-x]+x$。答案为 $f[w_1][w_2]$。

我们定义 $f[i][j][k]$ 表示前 $i$ 个物品放入两个袋子中，袋子 1 的最大容量为 $j$，袋子 2 的最大容量为 $k$ 时的最大总重量。初始时 $f[0][j][k] = 0$，表示没有物品可放入袋子中。

状态转移方程为：

$$
f[i][j][k] = \max(f[i-1][j][k], f[i-1][j-w_i][k], f[i-1][j][k-w_i]) \quad (w_i \leq j \text{ or } w_i \leq k)
$$

其中 $w_i$ 表示第 $i$ 个物品的重量。

最终答案为 $f[n][\textit{w1}][\textit{w2}]$，其中 $n$ 为物品数量。

我们注意到状态转移方程中只依赖于前一层的状态，因此可以将三维 DP 数组压缩为二维 DP 数组。在枚举 $j$ 和 $k$ 时，我们采用倒序遍历的方式。

时间复杂度 $O(n \times \textit{w1} \times \textit{w2})$，空间复杂度 $O(\textit{w1} \times \textit{w2})$。其中 $n$ 是数组 $\textit{weights}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each item may go into a bag of capacity $w_1$, a bag of capacity $w_2$, or neither. That is a two-dimensional $0$-$1$ knapsack. $n\le 100$ and $w\le 300$ allow a compressed $f[j][k]$.
>
> $f[j][k]$ is the best total when the residual capacities are $j$ and $k$. Capacities are scanned backwards so an item is used at most once.
>
> For weight $x$, try $f[j-x][k]+x$ and $f[j][k-x]+x$. The answer is $f[w_1][w_2]$.

We define $f[i][j][k]$ to represent the maximum total weight when placing the first $i$ items into two bags, where bag 1 has a maximum capacity of $j$ and bag 2 has a maximum capacity of $k$. Initially, $f[0][j][k] = 0$, indicating that no items can be placed in the bags.

The state transition equation is:

$$
f[i][j][k] = \max(f[i-1][j][k], f[i-1][j-w_i][k], f[i-1][j][k-w_i]) \quad (w_i \leq j \text{ or } w_i \leq k)
$$

where $w_i$ represents the weight of the $i$-th item.

The final answer is $f[n][\textit{w1}][\textit{w2}]$, where $n$ is the number of items.

We notice that the state transition equation only depends on the previous layer's state, so we can compress the three-dimensional DP array into a two-dimensional DP array. When enumerating $j$ and $k$, we use reverse traversal.

The time complexity is $O(n \times \textit{w1} \times \textit{w2})$, and the space complexity is $O(\textit{w1} \times \textit{w2})$, where $n$ is the length of the array $\textit{weights}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 weights, w1, w2"]) --> A["初始化二维背包 f[w1+1][w2+1] = 0"]
    A --> B["遍历每个物品重量 x"]
    B --> C["倒序枚举袋子容量 j ∈ [w1,0], k ∈ [w2,0]"]
    C --> D{"x ≤ j 或 x ≤ k?"}
    D -->|"是"| E["用 f[j-x][k]+x 与 f[j][k-x]+x 更新 f[j][k]"]
    D -->|"否"| F{"所有物品枚举完?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 f[w1][w2]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3647 Maximum Weight in Two Bags.js](./3647%20Maximum%20Weight%20in%20Two%20Bags.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-weight-in-two-bags/description/
 */

function maxWeight(weights, w1, w2) {
    const f = Array.from({
        length: w1 + 1
    }, ()=>Array(w2 + 1).fill(0));
    for (const x of weights){
        for(let j = w1; j >= 0; j--){
            for(let k = w2; k >= 0; k--){
                if (x <= j) {
                    f[j][k] = Math.max(f[j][k], f[j - x][k] + x);
                }
                if (x <= k) {
                    f[j][k] = Math.max(f[j][k], f[j][k - x] + x);
                }
            }
        }
    }
    return f[w1][w2];
}
```

### Go

> 源码：[3647 Maximum Weight in Two Bags.go](./3647%20Maximum%20Weight%20in%20Two%20Bags.go)

```go
// @desc see:https://leetcode.com/problems/maximum-weight-in-two-bags/description/

func maxWeight(weights []int, w1 int, w2 int) int {
	f := make([][]int, w1+1)
	for i := range f {
		f[i] = make([]int, w2+1)
	}
	for _, x := range weights {
		for j := w1; j >= 0; j-- {
			for k := w2; k >= 0; k-- {
				if x <= j {
					f[j][k] = max(f[j][k], f[j-x][k]+x)
				}
				if x <= k {
					f[j][k] = max(f[j][k], f[j][k-x]+x)
				}
			}
		}
	}
	return f[w1][w2]
}
```

### Rust

> 源码：[3647 Maximum Weight in Two Bags.rs](./3647%20Maximum%20Weight%20in%20Two%20Bags.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-weight-in-two-bags/description/

impl Solution {
    pub fn max_weight(weights: Vec<i32>, w1: i32, w2: i32) -> i32 {
        let w1 = w1 as usize;
        let w2 = w2 as usize;
        let mut f = vec![vec![0; w2 + 1]; w1 + 1];
        for &x in &weights {
            let x = x as usize;
            for j in (0..=w1).rev() {
                for k in (0..=w2).rev() {
                    if x <= j {
                        f[j][k] = f[j][k].max(f[j - x][k] + x as i32);
                    }
                    if x <= k {
                        f[j][k] = f[j][k].max(f[j][k - x] + x as i32);
                    }
                }
            }
        }
        f[w1][w2]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3647](https://leetcode.cn/problems/maximum-weight-in-two-bags/description/) · [LeetCode #3647](https://leetcode.com/problems/maximum-weight-in-two-bags/description/)。
