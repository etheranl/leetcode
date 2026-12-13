# [1653. 使字符串平衡的最少删除次数 (Minimum Deletions to Make String Balanced)](https://leetcode.cn/problems/minimum-deletions-to-make-string-balanced/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-deletions-to-make-string-balanced/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/description/) | 源码：[JavaScript](./1653%20Minimum%20Deletions%20to%20Make%20String%20Balanced.js) · [Go](./1653%20Minimum%20Deletions%20to%20Make%20String%20Balanced.go) · [Rust](./1653%20Minimum%20Deletions%20to%20Make%20String%20Balanced.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，它仅包含字符&nbsp;<code>'a'</code> 和&nbsp;<code>'b'</code>​​​​ 。</p>

<p>你可以删除&nbsp;<code>s</code>&nbsp;中任意数目的字符，使得&nbsp;<code>s</code> <strong>平衡</strong>&nbsp;。当不存在下标对&nbsp;<code>(i,j)</code>&nbsp;满足&nbsp;<code>i &lt; j</code> ，且&nbsp;<code>s[i] = 'b'</code> 的同时&nbsp;<code>s[j]= 'a'</code> ，此时认为 <code>s</code> 是 <strong>平衡 </strong>的。</p>

<p>请你返回使 <code>s</code>&nbsp;<strong>平衡</strong>&nbsp;的 <strong>最少</strong>&nbsp;删除次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "aababbab"
<b>输出：</b>2
<b>解释：</b>你可以选择以下任意一种方案：
下标从 0 开始，删除第 2 和第 6 个字符（"aa<strong>b</strong>abb<strong>a</strong>b" -&gt; "aaabbb"），
下标从 0 开始，删除第 3 和第 6 个字符（"aab<strong>a</strong>bb<strong>a</strong>b" -&gt; "aabbbb"）。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "bbaaaaabb"
<b>输出：</b>2
<b>解释：</b>唯一的最优解是删除最前面两个字符。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code>&nbsp;要么是&nbsp;<code>'a'</code> 要么是&nbsp;<code>'b'</code>​<strong>&nbsp;</strong>。​</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 平衡串是若干 `a` 后接若干 `b`。 $n$ 达 $10^5$，不能枚举所有删除方案。从前到后决策时，已出现的 `b` 个数决定「删当前 `a`」还是「删掉这些 `b`」。
>
> $f[i]$ 为前 $i$ 个字符变平衡的最少删除：遇 `b` 则 $f[i]=f[i-1]$ 并累加 $b$；遇 `a` 则 $f[i]=\min(f[i-1]+1,b)$。

我们定义 $f[i]$ 表示前 $i$ 个字符中，删除最少的字符数，使得字符串平衡。初始时 $f[0]=0$。答案为 $f[n]$。

我们遍历字符串 $s$，维护变量 $b$，表示当前遍历到的位置之前的字符中，字符 $b$ 的个数。

- 如果当前字符为 `'b'`，此时不影响前 $i$ 个字符的平衡性，因此 $f[i]=f[i-1]$，然后我们更新 $b \leftarrow b+1$。
- 如果当前字符为 `'a'`，此时我们可以选择删除当前字符，那么有 $f[i]=f[i-1]+1$；也可以选择删除之前的字符 $b$，那么有 $f[i]=b$。因此我们取两者的最小值，即 $f[i]=\min(f[i-1]+1,b)$。

综上，我们可以得到状态转移方程：

$$
f[i]=\begin{cases}
f[i-1], & s[i-1]='b'\\
\min(f[i-1]+1,b), & s[i-1]='a'
\end{cases}
$$

最终答案为 $f[n]$。

我们注意到，状态转移方程中只与前一个状态以及变量 $b$ 有关，因此我们可以仅用一个答案变量 $\textit{ans}$ 维护当前的 $f[i]$，并不需要开辟数组 $f$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A balanced string is some `a`s followed by some `b`s. $n$ can be $10^5$, so we cannot try every deletion set. After a prefix, the number of `b`s seen is the cost of deleting them versus deleting the current `a`.
>
> $f[i]$ is the min deletions to balance the first $i$ characters: on `b` keep $f[i-1]$ and increment $b$; on `a` take $\min(f[i-1]+1,b)$.

We define $f[i]$ as the minimum number of characters to be deleted in the first $i$ characters to make the string balanced. Initially, $f[0]=0$. The answer is $f[n]$.

We traverse the string $s$, maintaining a variable $b$, which represents the number of character 'b' in the characters before the current position.

- If the current character is 'b', it does not affect the balance of the first $i$ characters, so $f[i]=f[i-1]$, then we update $b \leftarrow b+1$.
- If the current character is 'a', we can choose to delete the current character, so $f[i]=f[i-1]+1$; or we can choose to delete the previous character 'b', so $f[i]=b$. Therefore, we take the minimum of the two, that is, $f[i]=\min(f[i-1]+1,b)$.

In summary, we can get the state transition equation:

$$
f[i]=\begin{cases}
f[i-1], & s[i-1]='b'\\
\min(f[i-1]+1,b), & s[i-1]='a'
\end{cases}
$$

The final answer is $f[n]$.

We notice that the state transition equation is only related to the previous state and the variable $b$, so we can just use an answer variable $\textit{ans}$ to maintain the current $f[i]$, and there is no need to allocate an array $f$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入只含 a 与 b 的串 s"]) --> A["初始化最小删除 f = 0, 已见 b 数 b = 0"]
    A --> B["从左向右扫描字符 c"]
    B --> C{"c 是 b 还是 a?"}
    C -->|"b"| D["保持 f 不变, b 加 1"]
    C -->|"a"| E["转移 f = min(f + 1, b)"]
    D --> F{"串扫描结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最少删除次数 f"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1653 Minimum Deletions to Make String Balanced.js](./1653%20Minimum%20Deletions%20to%20Make%20String%20Balanced.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minimumDeletions = function (s) {
    const n = s.length;
    const f = new Array(n + 1).fill(0);
    let b = 0;
    for (let i = 1; i <= n; ++i) {
        if (s[i - 1] === 'b') {
            f[i] = f[i - 1];
            ++b;
        } else {
            f[i] = Math.min(f[i - 1] + 1, b);
        }
    }
    return f[n];
};
```

### Go

> 源码：[1653 Minimum Deletions to Make String Balanced.go](./1653%20Minimum%20Deletions%20to%20Make%20String%20Balanced.go)

```go
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/description/

func minimumDeletions(s string) int {
	n := len(s)
	f := make([]int, n+1)
	b := 0
	for i, c := range s {
		i++
		if c == 'b' {
			f[i] = f[i-1]
			b++
		} else {
			f[i] = min(f[i-1]+1, b)
		}
	}
	return f[n]
}
```

### Rust

> 源码：[1653 Minimum Deletions to Make String Balanced.rs](./1653%20Minimum%20Deletions%20to%20Make%20String%20Balanced.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/description/

impl Solution {
    pub fn minimum_deletions(s: String) -> i32 {
        let mut min_deletions_a = 0_u32;
        let mut min_deletions_b = 0_u32;

        for c in s.bytes() {
            if c == b'a' {
                min_deletions_b += 1;
            } else {
                min_deletions_b = min_deletions_b.min(min_deletions_a);
                min_deletions_a += 1;
            }
        }

        min_deletions_a.min(min_deletions_b) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1653](https://leetcode.cn/problems/minimum-deletions-to-make-string-balanced/description/) · [LeetCode #1653](https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/description/)。
