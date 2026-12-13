# [1310. 子数组异或查询 (XOR Queries of a Subarray)](https://leetcode.cn/problems/xor-queries-of-a-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/xor-queries-of-a-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/xor-queries-of-a-subarray/description/) | 源码：[JavaScript](./1310%20XOR%20Queries%20of%20a%20Subarray.js) · [Go](./1310%20XOR%20Queries%20of%20a%20Subarray.go) · [Rust](./1310%20XOR%20Queries%20of%20a%20Subarray.rs)

## 题目描述

<p>有一个正整数数组 <code>arr</code>，现给你一个对应的查询数组 <code>queries</code>，其中 <code>queries[i] = [L<sub>i, </sub>R<sub>i</sub>]</code>。</p>

<p>对于每个查询 <code>i</code>，请你计算从 <code>L<sub>i</sub></code> 到 <code>R<sub>i</sub></code> 的 <strong>XOR</strong> 值（即 <code>arr[L<sub>i</sub>] <strong>xor</strong> arr[L<sub>i</sub>+1] <strong>xor</strong> ... <strong>xor</strong> arr[R<sub>i</sub>]</code>）作为本次查询的结果。</p>

<p>并返回一个包含给定查询 <code>queries</code> 所有结果的数组。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,3,4,8], queries = [[0,1],[1,2],[0,3],[3,3]]
<strong>输出：</strong>[2,7,14,8] 
<strong>解释：</strong>
数组中元素的二进制表示形式是：
1 = 0001 
3 = 0011 
4 = 0100 
8 = 1000 
查询的 XOR 值为：
[0,1] = 1 xor 3 = 2 
[1,2] = 3 xor 4 = 7 
[0,3] = 1 xor 3 xor 4 xor 8 = 14 
[3,3] = 8
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [4,8,2,10], queries = [[2,3],[1,3],[0,0],[0,3]]
<strong>输出：</strong>[8,0,4,4]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= arr.length <= 3 * 10^4</code></li>
	<li><code>1 <= arr[i] <= 10^9</code></li>
	<li><code>1 <= queries.length <= 3 * 10^4</code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 <= queries[i][0] <= queries[i][1] < arr.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀异或

> **思考**
>
> 每次询问一段异或。若现场从 $l$ 异或到 $r$，在询问数较多时为平方级。异或满足 $x \oplus x = 0$，故前缀异或 $s[i]=\textit{arr}[0]\oplus\cdots\oplus\textit{arr}[i-1]$ 之后，区间 $[l,r]$ 等于 $s[r+1]\oplus s[l]$。先线性建前缀，再对每个询问 $O(1)$ 作答。

我们可以用一个长度为 $n+1$ 的前缀异或数组 $s$ 来存储数组 $\textit{arr}$ 的前缀异或结果，其中 $s[i] = s[i-1] \oplus \textit{arr}[i-1]$，即 $s[i]$ 表示 $\textit{arr}$ 的前 $i$ 个元素的异或结果。

那么对于一个查询 $[l,r]$，我们可以得到：

$$
\begin{aligned}
\textit{arr}[l] \oplus \textit{arr}[l+1] \oplus \cdots \oplus \textit{arr}[r] &= (\textit{arr}[0] \oplus \textit{arr}[1] \oplus \cdots \oplus \textit{arr}[l-1]) \oplus (\textit{arr}[0] \oplus \textit{arr}[1] \oplus \cdots \oplus \textit{arr}[r]) \\
&= s[l] \oplus s[r+1]
\end{aligned}
$$

时间复杂度 $O(n+m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是数组 $\textit{arr}$ 的长度和查询数组 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix XOR

> **Thinking**
>
> Each query asks for a range XOR. XORing from $l$ to $r$ on the fly is quadratic in the number of queries. Because $x \oplus x = 0$, a prefix $s[i]=\textit{arr}[0]\oplus\cdots\oplus\textit{arr}[i-1]$ yields $[l,r]$ as $s[r+1]\oplus s[l]$. One linear build, then $O(1)$ per query.

We can use a prefix XOR array $s$ of length $n+1$ to store the prefix XOR results of the array $\textit{arr}$, where $s[i] = s[i-1] \oplus \textit{arr}[i-1]$. That is, $s[i]$ represents the XOR result of the first $i$ elements of $\textit{arr}$.

For a query $[l, r]$, we can obtain:

$$
\begin{aligned}
\textit{arr}[l] \oplus \textit{arr}[l+1] \oplus \cdots \oplus \textit{arr}[r] &= (\textit{arr}[0] \oplus \textit{arr}[1] \oplus \cdots \oplus \textit{arr}[l-1]) \oplus (\textit{arr}[0] \oplus \textit{arr}[1] \oplus \cdots \oplus \textit{arr}[r]) \\
&= s[l] \oplus s[r+1]
\end{aligned}
$$

The time complexity is $O(n+m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of the array $\textit{arr}$ and the query array $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr 与查询区间 queries"]) --> A["构造长为 n+1 的前缀异或数组 s"]
    A --> B["递推 s[i+1] = s[i] XOR arr[i]"]
    B --> C["遍历每个查询区间 [l, r]"]
    C --> D["O(1) 计算区间异或 s[r+1] XOR s[l]"]
    D --> Z(["收集所有结果并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1310 XOR Queries of a Subarray.js](./1310%20XOR%20Queries%20of%20a%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/xor-queries-of-a-subarray/description/
 */

/**
 * @param {number[]} arr
 * @param {number[][]} queries
 * @return {number[]}
 */
var xorQueries = function (arr, queries) {
    const n = arr.length;
    const s = Array(n + 1).fill(0);
    for (let i = 0; i < n; ++i) {
        s[i + 1] = s[i] ^ arr[i];
    }
    return queries.map(([l, r]) => s[r + 1] ^ s[l]);
};
```

### Go

> 源码：[1310 XOR Queries of a Subarray.go](./1310%20XOR%20Queries%20of%20a%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/xor-queries-of-a-subarray/description/

func xorQueries(arr []int, queries [][]int) (ans []int) {
	n := len(arr)
	s := make([]int, n+1)
	for i, x := range arr {
		s[i+1] = s[i] ^ x
	}
	for _, q := range queries {
		l, r := q[0], q[1]
		ans = append(ans, s[r+1]^s[l])
	}
	return
}
```

### Rust

> 源码：[1310 XOR Queries of a Subarray.rs](./1310%20XOR%20Queries%20of%20a%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/xor-queries-of-a-subarray/description/

impl Solution {
    pub fn xor_queries(arr: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut arr = arr;
        let mut acc = 0;

        for value in &mut arr {
            acc ^= *value;
            *value = acc;
        }

        queries
            .into_iter()
            .map(|query| {
                let [left, right] = query.try_into().ok().unwrap();

                arr[right as usize] ^ arr.get((left as usize).wrapping_sub(1)).copied().unwrap_or(0)
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1310](https://leetcode.cn/problems/xor-queries-of-a-subarray/description/) · [LeetCode #1310](https://leetcode.com/problems/xor-queries-of-a-subarray/description/)。
