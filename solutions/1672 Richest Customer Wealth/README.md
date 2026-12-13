# [1672. 最富有客户的资产总量 (Richest Customer Wealth)](https://leetcode.cn/problems/richest-customer-wealth/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/richest-customer-wealth/description/) · [LeetCode 英文题面](https://leetcode.com/problems/richest-customer-wealth/description/) | 源码：[JavaScript](./1672%20Richest%20Customer%20Wealth.js) · [Go](./1672%20Richest%20Customer%20Wealth.go) · [Rust](./1672%20Richest%20Customer%20Wealth.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的整数网格 <code>accounts</code> ，其中 <code>accounts[i][j]</code> 是第 <code>i​​​​​<sup>​​​​​​</sup>​</code> 位客户在第 <code>j</code> 家银行托管的资产数量。返回最富有客户所拥有的 <strong>资产总量</strong> 。</p>

<p>客户的 <strong>资产总量</strong> 就是他们在各家银行托管的资产数量之和。最富有客户就是 <strong>资产总量</strong> 最大的客户。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>accounts = [[1,2,3],[3,2,1]]
<strong>输出：</strong>6
<strong>解释：</strong>
<code>第 1 位客户的资产总量 = 1 + 2 + 3 = 6
第 2 位客户的资产总量 = 3 + 2 + 1 = 6
</code>两位客户都是最富有的，资产总量都是 6 ，所以返回 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>accounts = [[1,5],[7,3],[3,5]]
<strong>输出：</strong>10
<strong>解释：</strong>
<code>第 1 位客户的资产总量</code> = 6
<code>第 2 位客户的资产总量</code> = 10 
<code>第 3 位客户的资产总量</code> = 8
第 2 位客户是最富有的，资产总量是 10</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>accounts = [[2,8,7],[7,1,3],[1,9,5]]
<strong>输出：</strong>17
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == accounts.length</code></li>
	<li><code>n == accounts[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>1 &lt;= accounts[i][j] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：求和

> **思考**
>
> 财富是一行之和，矩阵不超过 $50\times 50$，对每行求和再取最大。

我们遍历 `accounts`，求出每一行的和的最大值即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Summation

> **Thinking**
>
> Wealth is a row sum. The matrix is at most $50\times 50$, so sum each row and take the maximum.

We traverse `accounts` and find the maximum sum of each row.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns in the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维资产矩阵 accounts"]) --> A["初始化最大资产 ans = 0"]
    A --> B["遍历每位客户对应的行向量"]
    B --> C["对该行所有银行存款求和 rowSum"]
    C --> D["更新 ans = max(ans, rowSum)"]
    D --> E{"所有客户遍历完毕?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最富有客户资产 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1672 Richest Customer Wealth.js](./1672%20Richest%20Customer%20Wealth.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/richest-customer-wealth/description/
 */

/**
 * @param {number[][]} accounts
 * @return {number}
 */
function maximumWealth(accounts) {
    return accounts.reduce((r, v)=>Math.max(r, v.reduce((r, v)=>r + v)), 0);
}
```

### Go

> 源码：[1672 Richest Customer Wealth.go](./1672%20Richest%20Customer%20Wealth.go)

```go
// @desc see:https://leetcode.com/problems/richest-customer-wealth/description/

func maximumWealth(accounts [][]int) int {
	ans := 0
	for _, e := range accounts {
		s := 0
		for _, v := range e {
			s += v
		}
		if ans < s {
			ans = s
		}
	}
	return ans
}
```

### Rust

> 源码：[1672 Richest Customer Wealth.rs](./1672%20Richest%20Customer%20Wealth.rs)

```rust
// @desc see:https://leetcode.com/problems/richest-customer-wealth/description/

impl Solution {
    pub fn maximum_wealth(accounts: Vec<Vec<i32>>) -> i32 {
        accounts.iter().map(|v| v.iter().sum()).max().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1672](https://leetcode.cn/problems/richest-customer-wealth/description/) · [LeetCode #1672](https://leetcode.com/problems/richest-customer-wealth/description/)。
