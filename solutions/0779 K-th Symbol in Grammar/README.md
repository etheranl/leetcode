# [779. 第K个语法符号 (K-th Symbol in Grammar)](https://leetcode.cn/problems/k-th-symbol-in-grammar/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/k-th-symbol-in-grammar/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-th-symbol-in-grammar/description/) | 源码：[JavaScript](./779%20K-th%20Symbol%20in%20Grammar.js) · [Go](./779%20K-th%20Symbol%20in%20Grammar.go) · [Rust](./779%20K-th%20Symbol%20in%20Grammar.rs)

## 题目描述

<p>我们构建了一个包含 <code>n</code> 行(&nbsp;<strong>索引从 1&nbsp; 开始&nbsp;</strong>)的表。首先在第一行我们写上一个 <code>0</code>。接下来的每一行，将前一行中的<code>0</code>替换为<code>01</code>，<code>1</code>替换为<code>10</code>。</p>

<ul>
	<li>例如，对于 <code>n = 3</code> ，第 <code>1</code> 行是 <code>0</code> ，第 <code>2</code> 行是 <code>01</code> ，第3行是 <code>0110</code> 。</li>
</ul>

<p>给定行数&nbsp;<code>n</code>&nbsp;和序数 <code>k</code>，返回第 <code>n</code> 行中第 <code>k</code>&nbsp;个字符。（&nbsp;<code>k</code>&nbsp;<strong>从索引 1 开始</strong>）</p>

<p><br />
<strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> n = 1, k = 1
<strong>输出:</strong> 0
<strong>解释: </strong>第一行：<u>0</u>
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> n = 2, k = 1
<strong>输出:</strong> 0
<strong>解释:</strong> 
第一行: 0 
第二行: <u>0</u>1
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> n = 2, k = 2
<strong>输出:</strong> 1
<strong>解释:</strong>
第一行: 0
第二行: 0<u>1</u>
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 30</code></li>
	<li><code>1 &lt;= k &lt;= 2<sup>n - 1</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 第 $n$ 行由上一行每位变成 $01$ 或 $10$ 得到，求第 $k$ 位。行长 $2^{n-1}$，不能生成整行。
>
> 前半与上一行相同，后半是上一行的翻转。按 $k$ 落在哪一半递归到 $n-1$，后半再异或 $1$。

我们先来看一下前几行的规律：

```
n = 1: 0
n = 2: 0 1
n = 3: 0 1 1 0
n = 4: 0 1 1 0 1 0 0 1
n = 5: 0 1 1 0 1 0 0 1 1 0 0 1 0 1 1 0
...
```

可以发现，每一行的前半部分和上一行完全一致，后半部分是上一行的反转。注意，这里的“反转”指的是 $0$ 变 $1$, $1$ 变 $0$。

如果 $k$ 在前半部分，那么第 $k$ 个字符就是上一行的第 $k$ 个字符，直接递归 $\textit{kthGrammar}(n - 1, k)$ 即可。

如果 $k$ 在后半部分，那么第 $k$ 个字符就是上一行的第 $k - 2^{n - 2}$ 个字符的反转，即 $\textit{kthGrammar}(n - 1, k - 2^{n - 2}) \oplus 1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Row $n$ replaces $0\to 01$ and $1\to 10$. We cannot build the $2^{n-1}$ bits.
>
> The first half copies row $n-1$; the second is that row flipped. Recurse on the half that contains $k$, xor $1$ in the second half.

Let's first observe the pattern of the first few rows:

```
n = 1: 0
n = 2: 0 1
n = 3: 0 1 1 0
n = 4: 0 1 1 0 1 0 0 1
n = 5: 0 1 1 0 1 0 0 1 1 0 0 1 0 1 1 0
...
```

We can see that the first half of each row is exactly the same as the previous row, and the second half is the inversion of the previous row. Note that "inversion" here means changing $0$ to $1$ and $1$ to $0$.

If $k$ is in the first half, then the $k$-th character is the same as the $k$-th character of the previous row, so we can directly recurse with $\textit{kthGrammar}(n - 1, k)$.

If $k$ is in the second half, then the $k$-th character is the inversion of the $(k - 2^{n - 2})$-th character of the previous row, i.e., $\textit{kthGrammar}(n - 1, k - 2^{n - 2}) \oplus 1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入行号 n 与位置 k"]) --> A{"n 等于 1?"}
    A -->|"是"| Z1(["返回 0"])
    A -->|"否"| B["计算前半行长 half = 2^(n-2)"]
    B --> C{"k ≤ half?"}
    C -->|"是"| Z2(["递归返回 kthGrammar(n-1, k)"])
    C -->|"否"| Z3(["返回 kthGrammar(n-1, k - half) ⊕ 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[779 K-th Symbol in Grammar.js](./779%20K-th%20Symbol%20in%20Grammar.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-th-symbol-in-grammar/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function kthGrammar(n, k) {
    if (n == 1) {
        return 0;
    }
    if (k <= 1 << n - 2) {
        return kthGrammar(n - 1, k);
    }
    return kthGrammar(n - 1, k - (1 << n - 2)) ^ 1;
}
```

### Go

> 源码：[779 K-th Symbol in Grammar.go](./779%20K-th%20Symbol%20in%20Grammar.go)

```go
// @desc see:https://leetcode.com/problems/k-th-symbol-in-grammar/description/

func kthGrammar(n int, k int) int {
	if n == 1 {
		return 0
	}
	if k <= (1 << (n - 2)) {
		return kthGrammar(n-1, k)
	}
	return kthGrammar(n-1, k-(1<<(n-2))) ^ 1
}
```

### Rust

> 源码：[779 K-th Symbol in Grammar.rs](./779%20K-th%20Symbol%20in%20Grammar.rs)

```rust
// @desc see:https://leetcode.com/problems/k-th-symbol-in-grammar/description/

impl Solution {
    pub fn kth_grammar(n: i32, k: i32) -> i32 {
        let _ = n;

        ((k - 1).count_ones() & 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #779](https://leetcode.cn/problems/k-th-symbol-in-grammar/description/) · [LeetCode #779](https://leetcode.com/problems/k-th-symbol-in-grammar/description/)。
