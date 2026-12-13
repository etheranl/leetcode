# [1400. 构造 K 个回文字符串 (Construct K Palindrome Strings)](https://leetcode.cn/problems/construct-k-palindrome-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-k-palindrome-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-k-palindrome-strings/description/) | 源码：[JavaScript](./1400%20Construct%20K%20Palindrome%20Strings.js) · [Go](./1400%20Construct%20K%20Palindrome%20Strings.go) · [Rust](./1400%20Construct%20K%20Palindrome%20Strings.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>&nbsp;和一个整数 <code>k</code>&nbsp;。请你用 <code>s</code>&nbsp;字符串中 <strong>所有字符</strong>&nbsp;构造 <code>k</code>&nbsp;个<strong>非空</strong> <span data-keyword="palindrome-string">回文串</span>&nbsp;。</p>

<p>如果你可以用&nbsp;<code>s</code>&nbsp;中所有字符构造&nbsp;<code>k</code>&nbsp;个回文字符串，那么请你返回 <strong>True</strong>&nbsp;，否则返回&nbsp;<strong>False</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "annabelle", k = 2
<strong>输出：</strong>true
<strong>解释：</strong>可以用 s 中所有字符构造 2 个回文字符串。
一些可行的构造方案包括："anna" + "elble"，"anbna" + "elle"，"anellena" + "b"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "leetcode", k = 3
<strong>输出：</strong>false
<strong>解释：</strong>无法用 s 中所有字符构造 3 个回文串。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "true", k = 4
<strong>输出：</strong>true
<strong>解释：</strong>唯一可行的方案是让 s 中每个字符单独构成一个字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;中所有字符都是小写英文字母。</li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 若枚举将 $s$ 划分成 $k$ 段并逐段验证回文，划分方案数随 $n$ 指数增长。 $n,k\le 10^5$，因此只能依据回文的计数性质直接判定可否构造。
>
> 每个回文串至多有一个出现奇数次的字符作为中心，其余字符必须成对出现。 $k$ 个回文串至多消耗 $k$ 个奇数字符；同时每个回文至少占用一个字符，故 $|s|<k$ 时必然不可行。
>
> 为此先比较长度与 $k$，再用哈希表统计各字符频次，判断奇数频次的个数是否不超过 $k$。偶对可任意拆分到各串中，不必真正构造。

我们先判断字符串 $s$ 的长度是否小于 $k$，如果是，那么一定无法构造出 $k$ 个回文串，可以直接返回 `false`。

否则，我们用一个哈希表或数组 $\textit{cnt}$ 统计字符串 $s$ 中每个字符出现的次数。最后，我们只需要统计 $\textit{cnt}$ 中奇数次数的字符个数 $x$，如果 $x$ 大于 $k$，那么一定无法构造出 $k$ 个回文串，返回 `false`；否则，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 是字符串 $s$ 的长度；而 $C$ 是字符集大小，这里 $C=26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Enumerating partitions of $s$ into $k$ palindromes is exponential. With $n,k\le 10^5$, we can only decide feasibility from counting properties.
>
> A palindrome has at most one odd-count character as its center, so $k$ palindromes absorb at most $k$ odd-count characters. Each palindrome also needs at least one character, so $|s|<k$ is impossible.
>
> Compare the length with $k$, count frequencies, and check that the number of odd counts is at most $k$. Even pairs can be distributed freely; we never build the strings.

First, we check if the length of string $s$ is less than $k$. If it is, we cannot construct $k$ palindrome strings, so we can directly return `false`.

Otherwise, we use a hash table or an array $\textit{cnt}$ to count the occurrences of each character in string $s$. Finally, we only need to count the number of characters $x$ that appear an odd number of times in $\textit{cnt}$. If $x$ is greater than $k$, we cannot construct $k$ palindrome strings, so we return `false`; otherwise, we return `true`.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of string $s$, and $C$ is the size of the character set, here $C=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与整数 k"]) --> A{"s 的长度小于 k?"}
    A -->|"是"| B(["字符不足构造成 k 段, 返回 false"])
    A -->|"否"| C["统计 26 个字母各自出现的频次"]
    C --> D["统计出现奇数次的字符种类数 oddCnt"]
    D --> E{"oddCnt ≤ k?"}
    E -->|"是"| F(["每个奇数字符作回文中心, 返回 true"])
    E -->|"否"| G(["奇数字符过多无法全放进 k 段, 返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1400 Construct K Palindrome Strings.js](./1400%20Construct%20K%20Palindrome%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-k-palindrome-strings/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
function canConstruct(s, k) {
    if (s.length < k) {
        return false;
    }
    const cnt = new Array(26).fill(0);
    for (const c of s){
        ++cnt[c.charCodeAt(0) - 'a'.charCodeAt(0)];
    }
    let x = 0;
    for (const v of cnt){
        x += v & 1;
    }
    return x <= k;
}
```

### Go

> 源码：[1400 Construct K Palindrome Strings.go](./1400%20Construct%20K%20Palindrome%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/construct-k-palindrome-strings/description/

func canConstruct(s string, k int) bool {
	if len(s) < k {
		return false
	}
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	x := 0
	for _, v := range cnt {
		x += v & 1
	}
	return x <= k
}
```

### Rust

> 源码：[1400 Construct K Palindrome Strings.rs](./1400%20Construct%20K%20Palindrome%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-k-palindrome-strings/description/

impl Solution {
    pub fn can_construct(s: String, k: i32) -> bool {
        let n = s.len();
        let k = k as usize;
        let mut counts = [0_u32; 26];

        for c in s.into_bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        let odd = counts.iter().filter(|&&count| count % 2 != 0).count();

        odd <= k && k <= n
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1400](https://leetcode.cn/problems/construct-k-palindrome-strings/description/) · [LeetCode #1400](https://leetcode.com/problems/construct-k-palindrome-strings/description/)。
