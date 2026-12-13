# [1545. 找出第 N 个二进制字符串中的第 K 位 (Find Kth Bit in Nth Binary String)](https://leetcode.cn/problems/find-kth-bit-in-nth-binary-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-kth-bit-in-nth-binary-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/description/) | 源码：[JavaScript](./1545%20Find%20Kth%20Bit%20in%20Nth%20Binary%20String.js) · [Go](./1545%20Find%20Kth%20Bit%20in%20Nth%20Binary%20String.go) · [Rust](./1545%20Find%20Kth%20Bit%20in%20Nth%20Binary%20String.rs)

## 题目描述

<p>给你两个正整数 <code>n</code> 和 <code>k</code>，二进制字符串  <code>S<sub>n</sub></code> 的形成规则如下：</p>

<ul>
	<li><code>S<sub>1</sub> = "0"</code></li>
	<li>当 <code>i > 1</code> 时，<code>S<sub>i</sub> = S<sub>i-1</sub> + "1" + reverse(invert(S<sub>i-1</sub>))</code></li>
</ul>

<p>其中 <code>+</code> 表示串联操作，<code>reverse(x)</code> 返回反转 <code>x</code> 后得到的字符串，而 <code>invert(x)</code> 则会翻转 x 中的每一位（0 变为 1，而 1 变为 0）。</p>

<p>例如，符合上述描述的序列的前 4 个字符串依次是：</p>

<ul>
	<li><code>S<sub>1 </sub>= "0"</code></li>
	<li><code>S<sub>2 </sub>= "0<strong>1</strong>1"</code></li>
	<li><code>S<sub>3 </sub>= "011<strong>1</strong>001"</code></li>
	<li><code>S<sub>4</sub> = "0111001<strong>1</strong>0110001"</code></li>
</ul>

<p>请你返回  <code>S<sub>n</sub></code> 的 <strong>第 <code>k</code> 位字符</strong> ，题目数据保证 <code>k</code> 一定在 <code>S<sub>n</sub></code> 长度范围以内。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, k = 1
<strong>输出：</strong>"0"
<strong>解释：</strong>S<sub>3</sub> 为 "<strong>0</strong>111001"，其第 1 位为 "0" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 4, k = 11
<strong>输出：</strong>"1"
<strong>解释：</strong>S<sub>4</sub> 为 "0111001101<strong>1</strong>0001"，其第 11 位为 "1" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 1, k = 1
<strong>输出：</strong>"0"
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>n = 2, k = 3
<strong>输出：</strong>"1"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 20</code></li>
	<li><code>1 <= k <= 2<sup>n</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论 + 递归

> **思考**
>
> $S_n$ 由 $S_{n-1}+$「 $1$」 $+$反转取反的 $S_{n-1}$ 构成，长度 $2^n-1$。 $n\le 20$，整串长达百万，不必真正构造。
>
> 第 $k$ 位若为 $1$ 则必是中点（ $k$ 为 $2$ 的幂）；若在左半，等于 $S_{n-1}$ 的第 $k$ 位；若在右半，等于左半对称位取反。按这三种情况递归，深度为 $n$。

我们可以发现，对于 $S_n$，其前半部分和 $S_{n-1}$ 是一样的，而后半部分是 $S_{n-1}$ 的反转取反。因此我们可以设计一个函数 $\textit{dfs}(n, k)$，表示第 $n$ 个字符串的第 $k$ 位字符。答案即为 $\textit{dfs}(n, k)$。

函数 $\textit{dfs}(n, k)$ 的计算过程如下：

- 如果 $k = 1$，那么答案为 $0$；
- 如果 $k$ 是 $2$ 的幂次方，那么答案为 $1$；
- 如果 $k \times 2 \lt 2^n - 1$，说明 $k$ 在前半部分，答案为 $\textit{dfs}(n - 1, k)$；
- 否则，答案为 $\textit{dfs}(n - 1, 2^n - k) \oplus 1$，其中 $\oplus$ 表示异或运算。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为题目给定的 $n$。

## Solution Explanation (English)

### Solution 1: Case Analysis + Recursion

> **Thinking**
>
> $S_n$ is $S_{n-1}$, then a $1$, then the reversed complement of $S_{n-1}$, with length $2^n-1$. $n\le 20$ makes the full string millions of bits; we should not build it.
>
> Bit $k$ is $1$ when it is the midpoint ($k$ a power of two); it copies $S_{n-1}[k]$ on the left half; on the right half it is the complement of the mirrored left index. Recursing on those three cases has depth $n$.

We can observe that for $S_n$, the first half is the same as $S_{n-1}$, and the second half is the reverse and negation of $S_{n-1}$. Therefore, we can design a function $\textit{dfs}(n, k)$, which represents the $k$-th character of the $n$-th string. The answer is $\textit{dfs}(n, k)$.

The calculation process of the function $\textit{dfs}(n, k)$ is as follows:

- If $k = 1$, then the answer is $0$;
- If $k$ is a power of $2$, then the answer is $1$;
- If $k \times 2 < 2^n - 1$, it means that $k$ is in the first half, and the answer is $\textit{dfs}(n - 1, k)$;
- Otherwise, the answer is $\textit{dfs}(n - 1, 2^n - k) \oplus 1$, where $\oplus$ represents the XOR operation.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the given $n$ in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 k"]) --> A{"k 等于 1?"}
    A -->|"是"| B(["返回 '0'"])
    A -->|"否"| C{"k 为 2 的幂（位于中点）?"}
    C -->|"是"| D(["返回 '1'"])
    C -->|"否"| E{"k 位于左半段?"}
    E -->|"是"| F["递归子问题 dfs(n - 1, k)"]
    E -->|"否"| G["取对称位并反转 dfs(n - 1, 2^n - k) ^ 1"]
    F --> Z(["返回当前位结果"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1545 Find Kth Bit in Nth Binary String.js](./1545%20Find%20Kth%20Bit%20in%20Nth%20Binary%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {character}
 */
var findKthBit = function (n, k) {
    const dfs = function (n, k) {
        if (k === 1) {
            return 0;
        }
        if ((k & (k - 1)) === 0) {
            return 1;
        }
        const m = 1 << n;
        if (k * 2 < m - 1) {
            return dfs(n - 1, k);
        }
        return dfs(n - 1, m - k) ^ 1;
    };
    return dfs(n, k).toString();
};
```

### Go

> 源码：[1545 Find Kth Bit in Nth Binary String.go](./1545%20Find%20Kth%20Bit%20in%20Nth%20Binary%20String.go)

```go
// @desc see:https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/description/

func findKthBit(n int, k int) byte {
	var dfs func(n, k int) int
	dfs = func(n, k int) int {
		if k == 1 {
			return 0
		}
		if k&(k-1) == 0 {
			return 1
		}
		m := 1 << n
		if k*2 < m-1 {
			return dfs(n-1, k)
		}
		return dfs(n-1, m-k) ^ 1
	}
	return byte('0' + dfs(n, k))
}
```

### Rust

> 源码：[1545 Find Kth Bit in Nth Binary String.rs](./1545%20Find%20Kth%20Bit%20in%20Nth%20Binary%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/description/

impl Solution {
    pub fn find_kth_bit(n: i32, k: i32) -> char {
        fn dfs(n: i32, k: i32) -> i32 {
            if k == 1 {
                return 0;
            }
            if (k & (k - 1)) == 0 {
                return 1;
            }
            let m: i32 = 1 << n;
            if k * 2 < m - 1 {
                dfs(n - 1, k)
            } else {
                dfs(n - 1, m - k) ^ 1
            }
        }

        if dfs(n, k) == 0 {
            '0'
        } else {
            '1'
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1545](https://leetcode.cn/problems/find-kth-bit-in-nth-binary-string/description/) · [LeetCode #1545](https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/description/)。
