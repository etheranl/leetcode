# [2262. 字符串的总引力 (Total Appeal of A String)](https://leetcode.cn/problems/total-appeal-of-a-string/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/total-appeal-of-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-appeal-of-a-string/description/) | 源码：[JavaScript](./2262%20Total%20Appeal%20of%20A%20String.js) · [Go](./2262%20Total%20Appeal%20of%20A%20String.go) · [Rust](./2262%20Total%20Appeal%20of%20A%20String.rs)

## 题目描述

<p>字符串的 <strong>引力</strong> 定义为：字符串中 <strong>不同</strong> 字符的数量。</p>

<ul>
	<li>例如，<code>"abbca"</code> 的引力为 <code>3</code> ，因为其中有 <code>3</code> 个不同字符 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code> 。</li>
</ul>

<p>给你一个字符串 <code>s</code> ，返回 <strong>其所有子字符串的总引力</strong> <strong>。</strong></p>

<p><strong>子字符串</strong> 定义为：字符串中的一个连续字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "abbca"
<strong>输出：</strong>28
<strong>解释：</strong>"abbca" 的子字符串有：
- 长度为 1 的子字符串："a"、"b"、"b"、"c"、"a" 的引力分别为 1、1、1、1、1，总和为 5 。
- 长度为 2 的子字符串："ab"、"bb"、"bc"、"ca" 的引力分别为 2、1、2、2 ，总和为 7 。
- 长度为 3 的子字符串："abb"、"bbc"、"bca" 的引力分别为 2、2、3 ，总和为 7 。
- 长度为 4 的子字符串："abbc"、"bbca" 的引力分别为 3、3 ，总和为 6 。
- 长度为 5 的子字符串："abbca" 的引力为 3 ，总和为 3 。
引力总和为 5 + 7 + 7 + 6 + 3 = 28 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "code"
<strong>输出：</strong>20
<strong>解释：</strong>"code" 的子字符串有：
- 长度为 1 的子字符串："c"、"o"、"d"、"e" 的引力分别为 1、1、1、1 ，总和为 4 。
- 长度为 2 的子字符串："co"、"od"、"de" 的引力分别为 2、2、2 ，总和为 6 。
- 长度为 3 的子字符串："cod"、"ode" 的引力分别为 3、3 ，总和为 6 。
- 长度为 4 的子字符串："code" 的引力为 4 ，总和为 4 。
引力总和为 4 + 6 + 6 + 4 = 20 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 子串的引力是其中不同字符的个数，要求和。 $n \le 10^5$，枚举全部子串是平方级。考虑以 $s[i]$ 结尾的子串：新字符 $c$ 会让「上次 $c$ 出现之后」的那些子串各多一个不同字符。
>
> 记下每个字母上次出现位置 $\textit{pos}[c]$（初始 $-1$）。走到 $i$ 时，增量 $t \mathrel{+}= i-\textit{pos}[c]$，再把 $t$ 累入答案。 $t$ 始终等于以当前位置结尾的全部子串引力之和。

我们可以枚举以每个字符 $s[i]$ 结尾的字符串，计算其引力值之和 $t$，最后将所有 $t$ 相加即可。

考虑遍历到 $s[i]$ 时，即把 $s[i]$ 添加到以 $s[i-1]$ 结尾的子字符串的后面，其引力值之和 $t$ 的变化情况：

1. 如果 $s[i]$ 在之前没出现过，那么所有以 $s[i-1]$ 结尾的子字符串的引力值都会增加 $1$，共有 $i$ 个，所以 $t$ 增加 $i$，再加上 $s[i]$ 自身的引力值 $1$，所以 $t$ 一共增加 $i+1$；
1. 如果 $s[i]$ 在之前出现过，不妨记上次出现的位置为 $j$，那么我们向子字符串 $s[0..i-1]$, $[1..i-1]$, $s[2..i-1]$, $\cdots$, $s[j..i-1]$ 后面添加 $s[i]$，这些子字符串的引力值不会发生变化，因为 $s[i]$ 已经在这些子字符串中出现过了；而子字符串 $s[j+1..i-1]$, $s[j+2..i-1]$, $\cdots$, $s[i-1]$ 的引力值都会增加 $1$，共有 $i-j-1$ 个，所以 $t$ 增加 $i-j-1$，再加上 $s[i]$ 自身的引力值 $1$，所以 $t$ 一共增加 $i-j$。

综上，我们可以用一个数组 $\textit{pos}$ 记录每个字符上次出现的位置，初始时所有位置都为 $-1$，

接下来，我们遍历字符串，每一次我们更新以当前字符结尾的子字符串的引力值之和 $t = t + i - \textit{pos}[c]$，其中 $c$ 是当前字符，累加 $t$ 到答案中。然后我们更新 $\textit{pos}[c]$ 为当前位置 $i$。继续遍历直到字符串结束。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度；而 $|\Sigma|$ 是字符集的大小，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A substring's appeal is its number of distinct letters; we want the sum over all substrings. $n \le 10^5$ forbids enumerating them. For suffixes that end at $i$, a new letter $c$ increases appeal of every substring that starts after the previous $c$.
>
> Store the last index $\textit{pos}[c]$ (initially $-1$). At $i$, add $i-\textit{pos}[c]$ into a running $t$, then add $t$ to the answer. $t$ is the total appeal of substrings ending here.

We can enumerate all the substrings that end with each character $s[i]$ and calculate their gravitational value sum $t$. Finally, we add up all the $t$ to get the total gravitational value sum.

When we reach $s[i]$, which is added to the end of the substring that ends with $s[i-1]$, we consider the change of the gravitational value sum $t$:

If $s[i]$ has not appeared before, then the gravitational value of all substrings that end with $s[i-1]$ will increase by $1$, and there are a total of $i$ such substrings. Therefore, $t$ increases by $i$, plus the gravitational value of $s[i]$ itself, which is $1$. Therefore, $t$ increases by a total of $i+1$.

If $s[i]$ has appeared before, let the last appearance position be $j$. Then we add $s[i]$ to the end of the substrings $s[0..i-1]$, $[1..i-1]$, $s[2..i-1]$, $\cdots$, $s[j..i-1]$. The gravitational value of these substrings will not change because $s[i]$ has already appeared in these substrings. The gravitational value of the substrings $s[j+1..i-1]$, $s[j+2..i-1]$, $\cdots$, $s[i-1]$ will increase by $1$, and there are a total of $i-j-1$ such substrings. Therefore, $t$ increases by $i-j-1$, plus the gravitational value of $s[i]$ itself, which is $1$. Therefore, $t$ increases by a total of $i-j$.
Therefore, we can use an array $\textit{pos}$ to record the last appearance position of each character. Initially, all positions are set to $-1$.

Next, we traverse the string, and each time we update the gravitational value sum $t$ of the substring that ends with the current character to $t = t + i - \textit{pos}[c]$, where $c$ is the current character. We add $t$ to the answer. Then we update $\textit{pos}[c]$ to the current position $i$. We continue to traverse until the end of the string.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $|\Sigma|$ is the size of the character set. In this problem, $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化 pos[26] = -1 与当前总引力 t = 0"]
    A --> B["遍历字符 c = s[i]"]
    B --> C["t 加上 i - pos[c]（新增不同字符贡献）"]
    C --> D["将 t 累入总答案 ans 并更新 pos[c] = i"]
    D --> B
    B -->|"遍历结束"| Z(["返回字符串总引力 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2262 Total Appeal of A String.js](./2262%20Total%20Appeal%20of%20A%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-appeal-of-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function appealSum(s) {
    const pos = Array(26).fill(-1);
    const n = s.length;
    let ans = 0;
    let t = 0;
    for(let i = 0; i < n; ++i){
        const c = s.charCodeAt(i) - 97;
        t += i - pos[c];
        ans += t;
        pos[c] = i;
    }
    return ans;
}
```

### Go

> 源码：[2262 Total Appeal of A String.go](./2262%20Total%20Appeal%20of%20A%20String.go)

```go
// @desc see:https://leetcode.com/problems/total-appeal-of-a-string/description/

func appealSum(s string) int64 {
	var ans, t int64
	pos := make([]int, 26)
	for i := range pos {
		pos[i] = -1
	}
	for i, c := range s {
		c -= 'a'
		t += int64(i - pos[c])
		ans += t
		pos[c] = i
	}
	return ans
}
```

### Rust

> 源码：[2262 Total Appeal of A String.rs](./2262%20Total%20Appeal%20of%20A%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/total-appeal-of-a-string/description/

use std::mem;

impl Solution {
    pub fn appeal_sum(s: String) -> i64 {
        let mut prev_indices = [0_u32; 26];
        let mut i = 0;
        let mut result = 0_u64;
        let mut appeal = 0;

        for c in s.into_bytes() {
            i += 1;
            appeal += i - mem::replace(&mut prev_indices[usize::from(c) - usize::from(b'a')], i);
            result += u64::from(appeal);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2262](https://leetcode.cn/problems/total-appeal-of-a-string/description/) · [LeetCode #2262](https://leetcode.com/problems/total-appeal-of-a-string/description/)。
