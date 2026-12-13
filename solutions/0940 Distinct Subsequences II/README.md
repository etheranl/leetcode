# [940. 不同的子序列 II (Distinct Subsequences II)](https://leetcode.cn/problems/distinct-subsequences-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/distinct-subsequences-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distinct-subsequences-ii/description/) | 源码：[JavaScript](./940%20Distinct%20Subsequences%20II.js) · [Go](./940%20Distinct%20Subsequences%20II.go) · [Rust](./940%20Distinct%20Subsequences%20II.rs)

## 题目描述

<p>给定一个字符串 <code>s</code>，计算 <code>s</code> 的 <strong>不同非空子序列</strong> 的个数。因为结果可能很大，所以返回答案需要对<strong> </strong><strong><code>10^9 + 7</code> 取余</strong> 。</p>

<p>字符串的 <strong>子序列</strong> 是经由原字符串删除一些（也可能不删除）字符但不改变剩余字符相对位置的一个新字符串。</p>

<ul>
	<li>例如，<code>"ace"</code> 是 <code>"<em><strong>a</strong></em>b<em><strong>c</strong></em>d<em><strong>e</strong></em>"</code> 的一个子序列，但 <code>"aec"</code> 不是。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abc"
<strong>输出：</strong>7
<strong>解释：</strong>7 个不同的子序列分别是 "a", "b", "c", "ab", "ac", "bc", 以及 "abc"。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aba"
<strong>输出：</strong>6
<strong>解释：</strong>6 个不同的子序列分别是 "a", "b", "ab", "ba", "aa" 以及 "aba"。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "aaa"
<strong>输出：</strong>3
<strong>解释：</strong>3 个不同的子序列分别是 "a", "aa" 以及 "aaa"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 2000</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 不同非空子序列的个数， $n\le 2000$，不能枚举子集。以末字符分类： $f[c]$ 表示当前以 $c$ 结尾的不同子序列数。读入 $c$ 时，它可以接在此前任意子序列之后，也可以单独成串，故 $f[c]\leftarrow \sum f+1$，重复字符会覆盖旧的以 $c$ 结尾的集合。

我们定义 $f[i]$ 表示以第 $i$ 个小写字母结尾的不同子序列的个数。初始时 $f$ 中所有元素均为 $0$。

遍历字符串 $s$，对于当前字符 $c$，我们将 $f[c]$ 更新为 $\sum_{i=0}^{25} f[i] + 1$。其中 $\sum_{i=0}^{25} f[i]$ 表示此前已经得到的所有不同子序列的个数，而 $+1$ 表示字符 $c$ 本身也可以作为一个子序列。

最后，答案为 $\sum_{i=0}^{25} f[i]$，对 $10^9 + 7$ 取余。

时间复杂度 $O(n \times C)$，空间复杂度 $O(C)$。其中 $n$ 是字符串 $s$ 的长度，而 $C$ 是字符集的大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Count distinct nonempty subsequences. $n\le 2000$, so listing subsets is impossible. Classify by last letter: $f[c]$ is the number of distinct subsequences now ending with $c$. On reading $c$, it may follow any previous subsequence or stand alone, so $f[c]\leftarrow \sum f+1$; a repeated $c$ overwrites the old family that ended with $c$.

We define $f[i]$ as the number of distinct subsequences ending with the $i$-th lowercase letter. Initially, all elements in $f$ are $0$.

Traverse the string $s$. For the current character $c$, update $f[c]$ to $\sum_{i=0}^{25} f[i] + 1$. Here $\sum_{i=0}^{25} f[i]$ is the number of distinct subsequences obtained so far, and $+1$ means the character $c$ itself can also be a subsequence.

Finally, the answer is $\sum_{i=0}^{25} f[i]$ modulo $10^9 + 7$.

The time complexity is $O(n \times C)$, and the space complexity is $O(C)$, where $n$ is the length of $s$ and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化 f[0..25] 全为 0"]
    A --> B["遍历字符 c, 记字母下标 idx"]
    B --> C["计算当前总和 sum(f) + 1 并取模"]
    C --> D["更新 f[idx] = sum(f) + 1 (覆盖旧结尾)"]
    D --> Z(["遍历结束求和 sum(f) 取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[940 Distinct Subsequences II.js](./940%20Distinct%20Subsequences%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distinct-subsequences-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function distinctSubseqII(s) {
    const mod = 1e9 + 7;
    const f = Array(26).fill(0);
    for (const c of s){
        f[c.charCodeAt(0) - 97] = f.reduce((acc, v)=>(acc + v) % mod, 1);
    }
    return f.reduce((acc, v)=>(acc + v) % mod);
}
```

### Go

> 源码：[940 Distinct Subsequences II.go](./940%20Distinct%20Subsequences%20II.go)

```go
// @desc see:https://leetcode.com/problems/distinct-subsequences-ii/description/

func distinctSubseqII(s string) int {
	const mod int = 1e9 + 7
	f := [26]int{}
	for _, c := range s {
		x := 1
		for _, v := range f {
			x = (x + v) % mod
		}
		f[c-'a'] = x
	}
	ans := 0
	for _, v := range f {
		ans = (ans + v) % mod
	}
	return ans
}
```

### Rust

> 源码：[940 Distinct Subsequences II.rs](./940%20Distinct%20Subsequences%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/distinct-subsequences-ii/description/

impl Solution {
    pub fn distinct_subseq_ii(s: String) -> i32 {
        const MOD: i32 = 1_000_000_007;
        let mut f = [0; 26];
        for u in s.bytes() {
            let mut x = 1;
            for &v in &f {
                x = (x + v) % MOD;
            }
            f[(u - b'a') as usize] = x;
        }
        f.iter().fold(0, |acc, &v| (acc + v) % MOD)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #940](https://leetcode.cn/problems/distinct-subsequences-ii/description/) · [LeetCode #940](https://leetcode.com/problems/distinct-subsequences-ii/description/)。
