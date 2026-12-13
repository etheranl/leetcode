# [2533. 好二进制字符串的数量 (Number of Good Binary Strings) 🔒](https://leetcode.cn/problems/number-of-good-binary-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-good-binary-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-good-binary-strings/description/) | 源码：[JavaScript](./2533%20Number%20of%20Good%20Binary%20Strings.js) · [Go](./2533%20Number%20of%20Good%20Binary%20Strings.go) · [Rust](./2533%20Number%20of%20Good%20Binary%20Strings.rs)

## 题目描述

<p><span style="">给你四个整数 </span><code>minLength</code>、<code>maxLength</code>、<code>oneGroup</code><span style=""> 和 </span><code>zeroGroup</code><span style=""> 。</span></p>

<p><strong>好 </strong>二进制字符串满足下述条件：</p>

<ul>
	<li>字符串的长度在 <code>[minLength, maxLength]</code> 之间。</li>
	<li>每块连续 <code>1</code> 的个数是 <code>oneGroup</code> 的整数倍
	<ul>
		<li>例如在二进制字符串 <code>00<em><strong>11</strong></em>0<em><strong>1111</strong></em>00</code> 中，每块连续 <code>1</code> 的个数分别是<code>[2,4]</code> 。</li>
	</ul>
	</li>
	<li>每块连续 <code>0</code> 的个数是 <code>zeroGroup</code> 的整数倍
	<ul>
		<li>例如在二进制字符串 <code><em><strong>00</strong></em>11<em><strong>0</strong></em>1111<em><strong>00</strong></em></code> 中，每块连续 <code>0</code> 的个数分别是 <code>[2,1,2]</code> 。</li>
	</ul>
	</li>
</ul>

<p>请返回 <strong>好</strong> 二进制字符串的个数。答案可能很大<strong>，</strong>请返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后的结果。</p>

<p><strong>注意：</strong><code>0</code> 可以被认为是所有数字的倍数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>minLength = 2, maxLength = 3, oneGroup = 1, zeroGroup = 2
<strong>输出：</strong>5
<strong>解释：</strong>在本示例中有 5 个好二进制字符串: "00", "11", "001", "100", 和 "111" 。
可以证明只有 5 个好二进制字符串满足所有的条件。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>minLength = 4, maxLength = 4, oneGroup = 4, zeroGroup = 3
<strong>输出：</strong>1
<strong>解释：</strong>在本示例中有 1 个好二进制字符串: "1111" 。
可以证明只有 1 个好字符串满足所有的条件。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= minLength &lt;= maxLength &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= oneGroup, zeroGroup &lt;= maxLength</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 好串由长度为 $\textit{oneGroup}$ 的全 $1$ 段与长度为 $\textit{zeroGroup}$ 的全 $0$ 段拼接而成，总长落在 $[\textit{minLength},\textit{maxLength}]$。段的拼接顺序任意，枚举切分方式数量过大。
>
> 令 $f[i]$ 为长度为 $i$ 的好串个数。最后一段只能是一组 $1$ 或一组 $0$，故 $f[i]=f[i-\textit{oneGroup}]+f[i-\textit{zeroGroup}]$（下标合法时）， $f[0]=1$。答案为 $f[\textit{minLength}]$ 到 $f[\textit{maxLength}]$ 之和。

我们定义 $f[i]$ 表示长度为 $i$ 的字符串中满足条件的个数。状态转移方程为：

$$
f[i] = \begin{cases}
1 & i = 0 \\
f[i - \textit{oneGroup}] + f[i - \textit{zeroGroup}] & i \geq 1
\end{cases}
$$

最终答案为 $f[\textit{minLength}] + f[\textit{minLength} + 1] + \cdots + f[\textit{maxLength}]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n=\textit{maxLength}$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A good string is a concatenation of blocks of $\textit{oneGroup}$ ones and $\textit{zeroGroup}$ zeros, with total length in $[\textit{minLength},\textit{maxLength}]$. Enumerating concatenations is too large.
>
> Let $f[i]$ be the number of good strings of length $i$. The last block is either a one-block or a zero-block, so $f[i]=f[i-\textit{oneGroup}]+f[i-\textit{zeroGroup}]$ when those indices exist, with $f[0]=1$. Sum $f$ from $\textit{minLength}$ through $\textit{maxLength}$.

We define $f[i]$ as the number of strings of length $i$ that meet the condition. The state transition equation is:

$$
f[i] = \begin{cases}
1 & i = 0 \\
f[i - \textit{oneGroup}] + f[i - \textit{zeroGroup}] & i \geq 1
\end{cases}
$$

The final answer is $f[\textit{minLength}] + f[\textit{minLength} + 1] + \cdots + f[\textit{maxLength}]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n=\textit{maxLength}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度范围与 oneGroup、zeroGroup"]) --> A["初始化 dp[0] = 1，数组长 maxLength + 1"]
    A --> B["从小到大枚举长度 i = 1 至 maxLength"]
    B --> C{"i ≥ oneGroup?"}
    C -->|"是"| D["dp[i] 累加 dp[i - oneGroup] 并取模"]
    C -->|"否"| E{"i ≥ zeroGroup?"}
    D --> E
    E -->|"是"| F["dp[i] 累加 dp[i - zeroGroup] 并取模"]
    E -->|"否"| B
    F --> Z(["累加 [minLength, maxLength] 区间 dp 和返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2533 Number of Good Binary Strings.js](./2533%20Number%20of%20Good%20Binary%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-good-binary-strings/description/
 */

function goodBinaryStrings(minLength, maxLength, oneGroup, zeroGroup) {
    const mod = 10 ** 9 + 7;
    const f = Array(maxLength + 1).fill(0);
    f[0] = 1;
    for(let i = 1; i <= maxLength; ++i){
        if (i >= oneGroup) {
            f[i] += f[i - oneGroup];
        }
        if (i >= zeroGroup) {
            f[i] += f[i - zeroGroup];
        }
        f[i] %= mod;
    }
    return f.slice(minLength).reduce((a, b)=>a + b, 0) % mod;
}
```

### Go

> 源码：[2533 Number of Good Binary Strings.go](./2533%20Number%20of%20Good%20Binary%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/number-of-good-binary-strings/description/

func goodBinaryStrings(minLength int, maxLength int, oneGroup int, zeroGroup int) (ans int) {
	const mod int = 1e9 + 7
	f := make([]int, maxLength+1)
	f[0] = 1
	for i := 1; i <= maxLength; i++ {
		if i-oneGroup >= 0 {
			f[i] += f[i-oneGroup]
		}
		if i-zeroGroup >= 0 {
			f[i] += f[i-zeroGroup]
		}
		f[i] %= mod
	}
	for _, v := range f[minLength:] {
		ans = (ans + v) % mod
	}
	return
}
```

### Rust

> 源码：[2533 Number of Good Binary Strings.rs](./2533%20Number%20of%20Good%20Binary%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-good-binary-strings/description/

impl Solution {
    pub fn good_binary_strings(
        min_length: i32,
        max_length: i32,
        one_group: i32,
        zero_group: i32,
    ) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let min_len = min_length as usize;
        let max_len = max_length as usize;
        let one_g = one_group as usize;
        let zero_g = zero_group as usize;
        let mut f = vec![0i64; max_len + 1];
        f[0] = 1;
        for i in 1..=max_len {
            if i >= one_g {
                f[i] += f[i - one_g];
            }
            if i >= zero_g {
                f[i] += f[i - zero_g];
            }
            f[i] %= MOD;
        }
        let mut ans = 0i64;
        for &v in &f[min_len..] {
            ans = (ans + v) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2533](https://leetcode.cn/problems/number-of-good-binary-strings/description/) · [LeetCode #2533](https://leetcode.com/problems/number-of-good-binary-strings/description/)。
