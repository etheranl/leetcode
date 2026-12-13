# [2438. 二的幂数组中查询范围内的乘积 (Range Product Queries of Powers)](https://leetcode.cn/problems/range-product-queries-of-powers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/range-product-queries-of-powers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/range-product-queries-of-powers/description/) | 源码：[JavaScript](./2438%20Range%20Product%20Queries%20of%20Powers.js) · [Go](./2438%20Range%20Product%20Queries%20of%20Powers.go) · [Rust](./2438%20Range%20Product%20Queries%20of%20Powers.rs)

## 题目描述

<p>给你一个正整数&nbsp;<code>n</code>&nbsp;，你需要找到一个下标从&nbsp;<strong>0</strong>&nbsp;开始的数组&nbsp;<code>powers</code>&nbsp;，它包含 <strong>最少</strong>&nbsp;数目的 <code>2</code>&nbsp;的幂，且它们的和为&nbsp;<code>n</code>&nbsp;。<code>powers</code>&nbsp;数组是&nbsp;<strong>非递减</strong>&nbsp;顺序的。根据前面描述，构造&nbsp;<code>powers</code>&nbsp;数组的方法是唯一的。</p>

<p>同时给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>queries</code>&nbsp;，其中&nbsp;<code>queries[i] = [left<sub>i</sub>, right<sub>i</sub>]</code>&nbsp;，其中&nbsp;<code>queries[i]</code>&nbsp;表示请你求出满足&nbsp;<code>left<sub>i</sub> &lt;= j &lt;= right<sub>i</sub></code>&nbsp;的所有&nbsp;<code>powers[j]</code>&nbsp;的乘积。</p>

<p>请你返回一个数组<em>&nbsp;</em><code>answers</code>&nbsp;，长度与<em>&nbsp;</em><code>queries</code>&nbsp;的长度相同，其中<em>&nbsp;</em><code>answers[i]</code>是第<em>&nbsp;</em><code>i</code>&nbsp;个查询的答案。由于查询的结果可能非常大，请你将每个&nbsp;<code>answers[i]</code>&nbsp;都对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>n = 15, queries = [[0,1],[2,2],[0,3]]
<b>输出：</b>[2,4,64]
<strong>解释：</strong>
对于 n = 15 ，得到 powers = [1,2,4,8] 。没法得到元素数目更少的数组。
第 1 个查询的答案：powers[0] * powers[1] = 1 * 2 = 2 。
第 2 个查询的答案：powers[2] = 4 。
第 3 个查询的答案：powers[0] * powers[1] * powers[2] * powers[3] = 1 * 2 * 4 * 8 = 64 。
每个答案对 10<sup>9</sup> + 7 取余得到的结果都相同，所以返回 [2,4,64] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 2, queries = [[0,0]]
<b>输出：</b>[2]
<strong>解释：</strong>
对于 n = 2, powers = [2] 。
唯一一个查询的答案是 powers[0] = 2 。答案对 10<sup>9</sup> + 7 取余后结果相同，所以返回 [2] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt; powers.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算 + 模拟

> **思考**
>
> $n$ 分解为升序的 $2$ 的幂，即其二进制中的各个置位。 $n \le 10^9$，用 $n\mathbin{\&}-n$ 反复取最低位即可得到 $\textit{powers}$，长度不超过 $30$。
>
> 询问至多 $10^5$、区间长度至多 $30$，对每个 $[l,r]$ 直接连乘取模即可，不必前缀积。

我们可以使用位运算（Lowbit）来得到 $\textit{powers}$ 数组，然后通过模拟的方式求出每个查询的答案。

首先，对于给定的正整数 $n$，我们通过 $n \& -n$ 可以快速得到二进制表示中最低位的 $1$ 对应的数值，也就是当前数的最小 $2$ 的幂因子。对 $n$ 反复执行这个操作并减去该值，就能依次得到所有置位的 $2$ 的幂，形成 $\textit{powers}$ 数组。这个数组是递增的，且长度等于 $n$ 的二进制表示中 $1$ 的个数。

接下来，我们需要处理每个查询。对于当前查询 $(l, r)$，我们需要计算

$$
\textit{answers}[i] = \prod_{j=l}^{r} \textit{powers}[j]
$$

其中 $\textit{answers}[i]$ 是第 $i$ 个查询的答案。由于查询的结果可能非常大，我们需要对每个答案取模 $10^9 + 7$。

时间复杂度 $O(m \log n)$，空间复杂度 $O(\log n)$。其中 $m$ 为数组 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Bit Manipulation + Simulation

> **Thinking**
>
> $n$ as a sum of increasing powers of two is exactly its set bits. With $n\le 10^9$, repeatedly take $n\mathbin{\&}-n$ to build $\textit{powers}$, of length at most $30$.
>
> There are $\le 10^5$ queries and each range has length $\le 30$, so multiply the slice modulo $10^9+7$. Prefix products are unnecessary.

We can use bit manipulation (lowbit) to obtain the $\textit{powers}$ array, and then use simulation to find the answer for each query.

First, for a given positive integer $n$, we can quickly obtain the value corresponding to the lowest bit $1$ in the binary representation through $n \& -n$, which is the minimum power of $2$ factor of the current number. By repeatedly performing this operation on $n$ and subtracting this value, we can sequentially obtain all the powers of $2$ corresponding to the set bits, forming the $\textit{powers}$ array. This array is in increasing order, and its length equals the number of $1$s in the binary representation of $n$.

Next, we need to process each query. For the current query $(l, r)$, we need to calculate

$$
\textit{answers}[i] = \prod_{j=l}^{r} \textit{powers}[j]
$$

where $\textit{answers}[i]$ is the answer to the $i$-th query. Since the query results can be very large, we need to take modulo $10^9 + 7$ for each answer.

The time complexity is $O(m \log n)$, and the space complexity is $O(\log n)$, where $m$ is the length of the array $\textit{queries}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n 与查询区间 queries"]) --> A["用 x = n AND (-n) 反复提取最低置位存入 powers"]
    A --> B["遍历每个查询 [l, r]，初始化乘积 x = 1"]
    B --> C["循环累乘 powers[l..r] 并对 1e9 + 7 取模"]
    C --> D["将结果加入答案数组 ans"]
    D --> E{"所有查询是否处理完毕?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回乘积数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2438 Range Product Queries of Powers.js](./2438%20Range%20Product%20Queries%20of%20Powers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/range-product-queries-of-powers/description/
 */

/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
function productQueries(n, queries) {
    const powers = [];
    while(n > 0){
        const x = n & -n;
        powers.push(x);
        n -= x;
    }
    const mod = 1_000_000_007;
    const ans = [];
    for (const [l, r] of queries){
        let x = 1;
        for(let j = l; j <= r; j++){
            x = x * powers[j] % mod;
        }
        ans.push(x);
    }
    return ans;
}
```

### Go

> 源码：[2438 Range Product Queries of Powers.go](./2438%20Range%20Product%20Queries%20of%20Powers.go)

```go
// @desc see:https://leetcode.com/problems/range-product-queries-of-powers/description/

func productQueries(n int, queries [][]int) []int {
	var powers []int
	for n > 0 {
		x := n & -n
		powers = append(powers, x)
		n -= x
	}
	const mod = 1_000_000_007
	ans := make([]int, 0, len(queries))
	for _, q := range queries {
		l, r := q[0], q[1]
		x := 1
		for j := l; j <= r; j++ {
			x = x * powers[j] % mod
		}
		ans = append(ans, x)
	}
	return ans
}
```

### Rust

> 源码：[2438 Range Product Queries of Powers.rs](./2438%20Range%20Product%20Queries%20of%20Powers.rs)

```rust
// @desc see:https://leetcode.com/problems/range-product-queries-of-powers/description/

impl Solution {
    pub fn product_queries(mut n: i32, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut powers = Vec::new();
        while n > 0 {
            let x = n & -n;
            powers.push(x);
            n -= x;
        }
        let modulo = 1_000_000_007;
        let mut ans = Vec::with_capacity(queries.len());
        for q in queries {
            let l = q[0] as usize;
            let r = q[1] as usize;
            let mut x: i64 = 1;
            for j in l..=r {
                x = x * powers[j] as i64 % modulo;
            }
            ans.push(x as i32);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2438](https://leetcode.cn/problems/range-product-queries-of-powers/description/) · [LeetCode #2438](https://leetcode.com/problems/range-product-queries-of-powers/description/)。
