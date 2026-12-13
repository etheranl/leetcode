# [1015. 可被 K 整除的最小整数 (Smallest Integer Divisible by K)](https://leetcode.cn/problems/smallest-integer-divisible-by-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`抽屉原理`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-integer-divisible-by-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-integer-divisible-by-k/description/) | 源码：[JavaScript](./1015%20Smallest%20Integer%20Divisible%20by%20K.js) · [Go](./1015%20Smallest%20Integer%20Divisible%20by%20K.go) · [Rust](./1015%20Smallest%20Integer%20Divisible%20by%20K.rs)

## 题目描述

<p>给定正整数 <code>k</code>&nbsp;，你需要找出可以被 <code>k</code>&nbsp;整除的、仅包含数字 <code><strong>1</strong></code> 的最 <strong>小</strong> 正整数 <code>n</code>&nbsp;的长度。</p>

<p>返回 <code>n</code>&nbsp;的长度。如果不存在这样的 <code>n</code>&nbsp;，就返回-1。</p>

<p><strong>注意：</strong> <code>n</code> 可能不符合 64 位带符号整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>k = 1
<strong>输出：</strong>1
<strong>解释：</strong>最小的答案是 n = 1，其长度为 1。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>k = 2
<strong>输出：</strong>-1
<strong>解释：</strong>不存在可被 2 整除的正整数 n 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>k = 3
<strong>输出：</strong>3
<strong>解释：</strong>最小的答案是 n = 111，其长度为 3。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 构造 $1,11,111,\ldots$ 直到整除 $k$，数值本身会超出整型范围，且 $k\le 10^5$ 时不能无界地加位数。可整除性只依赖对 $k$ 的余数。
>
> $(10n+1)\bmod k$ 由 $n\bmod k$ 决定。余数只有 $k$ 种，若连续 $k$ 次都未出现 $0$，则以后只会在已见余数中循环，不存在这样的数。
>
> 从 $1\bmod k$ 出发迭代至多 $k$ 步，第一次余数为 $0$ 时的步数即位数；否则返回 $-1$。

我们注意到，正整数 $n$ 初始值为 $1$，每次乘以 $10$ 后再加 $1$，即 $n = n \times 10 + 1$，而 $(n \times 10 + 1) \bmod k = ((n \bmod k) \times 10 + 1) \bmod k$，因此我们可以通过计算 $n \bmod k$ 来判断 $n$ 是否能被 $k$ 整除。

我们从 $n = 1$ 开始，每次计算 $n \bmod k$，直到 $n \bmod k = 0$，此时 $n$ 就是我们要求的最小正整数，其长度即为 $n$ 的位数。否则，我们更新 $n = (n \times 10 + 1) \bmod k$。如果循环 $k$ 次后，仍然没有找到 $n \bmod k = 0$，则说明不存在这样的 $n$，返回 $-1$。

时间复杂度 $O(k)$，空间复杂度 $O(1)$。其中 $k$ 为给定的正整数。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Building $1,11,111,\ldots$ until divisibility overflows integers, and $k\le 10^5$ forbids an unbounded search. Divisibility depends only on the remainder modulo $k$.
>
> $(10n+1)\bmod k$ is determined by $n\bmod k$. There are only $k$ remainders; if $0$ never appears within $k$ steps, later values cycle and no such number exists.
>
> Starting from $1\bmod k$ we iterate at most $k$ times. The first zero remainder gives the number of digits; otherwise the answer is $-1$.

We observe that the positive integer $n$ starts with an initial value of $1$, and each time it is multiplied by $10$ and then $1$ is added, i.e., $n = n \times 10 + 1$. Since $(n \times 10 + 1) \bmod k = ((n \bmod k) \times 10 + 1) \bmod k$, we can determine whether $n$ is divisible by $k$ by calculating $n \bmod k$.

We start from $n = 1$ and calculate $n \bmod k$ each time until $n \bmod k = 0$. At this point, $n$ is the smallest positive integer we are looking for, and its length is the number of digits in $n$. Otherwise, we update $n = (n \times 10 + 1) \bmod k$. If after looping $k$ times we still haven't found $n \bmod k = 0$, it means no such $n$ exists, and we return $-1$.

The time complexity is $O(k)$, and the space complexity is $O(1)$, where $k$ is the given positive integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 k"]) --> A["初始化余数 n = 1 % k"]
    A --> B["循环位数 i 从 1 到 k"]
    B --> C{"n 等于 0?"}
    C -->|"是"| D(["返回位数 i"])
    C -->|"否"| E["递推余数 n = (n * 10 + 1) % k"]
    E --> B
    B -->|"k 步未归零"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1015 Smallest Integer Divisible by K.js](./1015%20Smallest%20Integer%20Divisible%20by%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-integer-divisible-by-k/description/
 */

/**
 * @param {number} k
 * @return {number}
 */
function smallestRepunitDivByK(k) {
    let n = 1 % k;
    for(let i = 1; i <= k; ++i){
        if (n === 0) {
            return i;
        }
        n = (n * 10 + 1) % k;
    }
    return -1;
}
```

### Go

> 源码：[1015 Smallest Integer Divisible by K.go](./1015%20Smallest%20Integer%20Divisible%20by%20K.go)

```go
// @desc see:https://leetcode.com/problems/smallest-integer-divisible-by-k/description/

func smallestRepunitDivByK(k int) int {
	n := 1 % k
	for i := 1; i <= k; i++ {
		if n == 0 {
			return i
		}
		n = (n*10 + 1) % k
	}
	return -1
}
```

### Rust

> 源码：[1015 Smallest Integer Divisible by K.rs](./1015%20Smallest%20Integer%20Divisible%20by%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-integer-divisible-by-k/description/

impl Solution {
    pub fn smallest_repunit_div_by_k(k: i32) -> i32 {
        let mut n = 1 % k;
        for i in 1..=k {
            if n == 0 {
                return i;
            }
            n = (n * 10 + 1) % k;
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1015](https://leetcode.cn/problems/smallest-integer-divisible-by-k/description/) · [LeetCode #1015](https://leetcode.com/problems/smallest-integer-divisible-by-k/description/)。
