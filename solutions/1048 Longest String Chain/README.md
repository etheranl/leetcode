# [1048. 最长字符串链 (Longest String Chain)](https://leetcode.cn/problems/longest-string-chain/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`字符串`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-string-chain/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-string-chain/description/) | 源码：[JavaScript](./1048%20Longest%20String%20Chain.js) · [Go](./1048%20Longest%20String%20Chain.go) · [Rust](./1048%20Longest%20String%20Chain.rs)

## 题目描述

<p>给出一个单词数组&nbsp;<code>words</code>&nbsp;，其中每个单词都由小写英文字母组成。</p>

<p>如果我们可以&nbsp;<strong>不改变其他字符的顺序&nbsp;</strong>，在 <code>word<sub>A</sub></code>&nbsp;的任何地方添加 <strong>恰好一个</strong> 字母使其变成&nbsp;<code>word<sub>B</sub></code>&nbsp;，那么我们认为&nbsp;<code>word<sub>A</sub></code>&nbsp;是&nbsp;<code>word<sub>B</sub></code>&nbsp;的 <strong>前身</strong> 。</p>

<ul>
	<li>例如，<code>"abc"</code>&nbsp;是&nbsp;<code>"abac"</code>&nbsp;的 <strong>前身</strong>&nbsp;，而&nbsp;<code>"cba"</code>&nbsp;不是&nbsp;<code>"bcad"</code>&nbsp;的 <strong>前身</strong></li>
</ul>

<p><strong>词链</strong>是单词&nbsp;<code>[word_1, word_2, ..., word_k]</code>&nbsp;组成的序列，<code>k &gt;= 1</code>，其中&nbsp;<code>word<sub>1</sub></code>&nbsp;是&nbsp;<code>word<sub>2</sub></code>&nbsp;的前身，<code>word<sub>2</sub></code>&nbsp;是&nbsp;<code>word<sub>3</sub></code>&nbsp;的前身，依此类推。一个单词通常是 <code>k == 1</code> 的 <strong>单词链</strong>&nbsp;。</p>

<p>从给定单词列表 <code>words</code> 中选择单词组成词链，返回 词链的&nbsp;<strong>最长可能长度</strong> 。<br />
&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["a","b","ba","bca","bda","bdca"]
<strong>输出：</strong>4
<strong>解释：</strong>最长单词链之一为 ["a","<u>b</u>a","b<u>d</u>a","bd<u>c</u>a"]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>words = ["xbc","pcxbcf","xb","cxbc","pcxbc"]
<b>输出：</b>5
<b>解释：</b>所有的单词都可以放入单词链 ["xb", "xb<u>c</u>", "<u>c</u>xbc", "<u>p</u>cxbc", "pcxbc<u>f</u>"].
</pre>

<p><strong>示例&nbsp;3:</strong></p>

<pre>
<b>输入：</b>words = ["abcd","dbqca"]
<strong>输出：</strong>1
<b>解释：</b>字链["abcd"]是最长的字链之一。
["abcd"，"dbqca"]不是一个有效的单词链，因为字母的顺序被改变了。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 16</code></li>
	<li><code>words[i]</code>&nbsp;仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 词链要求每次只多一个字符， $n\le 1000$、串长 $\le 16$，可按长度排序后做序列 DP。以 $i$ 结尾的最长链，来自某个长度恰少 $1$ 且为前身的 $j$。
>
> 双指针判断 $a$ 能否通过插入一个字符得到 $b$。对每个 $i$ 枚举更短的 $j$，满足前身则用 $f[j]+1$ 更新 $f[i]$。
>
> 答案为 $f$ 的最大值。

我们先将 $\textit{words}$ 按照字符串长度从小到大排序。定义 $f[i]$ 表示以 $\textit{words}[i]$ 结尾的最长词链长度，初始时 $f[i] = 1$。

对于每个 $i$，我们枚举 $j \in [0, i)$。如果 $\textit{words}[j]$ 是 $\textit{words}[i]$ 的前身，则更新 $f[i] = \max(f[i], f[j] + 1)$。判断前身时，两个字符串的长度需相差 $1$，且较短串可由较长串删除恰好一个字符得到。

答案为 $\max(f)$。

时间复杂度 $O(n^2L)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度，而 $L$ 是字符串的最大长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A chain grows by one character. $n\le 1000$ and length $\le 16$ allow DP after sorting by length. The best chain ending at $i$ comes from some predecessor $j$ whose length is one smaller.
>
> Two pointers test whether $a$ becomes $b$ by inserting one letter. Each $i$ tries earlier $j$ and sets $f[i]=\max(f[i],f[j]+1)$ on a hit.
>
> The answer is the maximum of $f$.

First, sort $\textit{words}$ by string length in ascending order. Define $f[i]$ as the length of the longest word chain ending with $\textit{words}[i]$. Initially, $f[i] = 1$.

For each $i$, enumerate $j \in [0, i)$. If $\textit{words}[j]$ is a predecessor of $\textit{words}[i]$, update $f[i] = \max(f[i], f[j] + 1)$. Two strings form a predecessor pair if their lengths differ by $1$ and the shorter one can be obtained by deleting exactly one character from the longer one.

The answer is $\max(f)$.

The time complexity is $O(n^2L)$, and the space complexity is $O(n)$, where $n$ is the length of the array and $L$ is the maximum length of a string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words"]) --> A["按单词长度升序排序并初始化 f[i] = 1"]
    A --> B["枚举当前词 i 与更短前驱 j"]
    B --> C{"双指针校验 words[j] 是否为前身?"}
    C -->|"是"| D["转移 f[i] = max(f[i], f[j] + 1)"]
    C -->|"否"| B
    D --> E["用 f[i] 更新全局最长链长 ans"]
    E --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1048 Longest String Chain.js](./1048%20Longest%20String%20Chain.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-string-chain/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
function longestStrChain(words) {
    const check = (a, b)=>{
        if (a.length + 1 !== b.length) {
            return false;
        }
        let i = 0;
        for (const c of b){
            if (i < a.length && a[i] === c) {
                ++i;
            }
        }
        return i === a.length;
    };
    words.sort((a, b)=>a.length - b.length);
    const n = words.length;
    const f = Array(n).fill(1);
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < i; ++j){
            if (check(words[j], words[i])) {
                f[i] = Math.max(f[i], f[j] + 1);
            }
        }
    }
    return Math.max(...f);
}
```

### Go

> 源码：[1048 Longest String Chain.go](./1048%20Longest%20String%20Chain.go)

```go
// @desc see:https://leetcode.com/problems/longest-string-chain/description/

func longestStrChain(words []string) int {
	sort.Slice(words, func(i, j int) bool { return len(words[i]) < len(words[j]) })
	n := len(words)
	f := make([]int, n)
	ans := 0
	for i := 0; i < n; i++ {
		f[i] = 1
		for j := 0; j < i; j++ {
			if check(words[j], words[i]) {
				f[i] = max(f[i], f[j]+1)
			}
		}
		ans = max(ans, f[i])
	}
	return ans
}

func check(a, b string) bool {
	if len(a)+1 != len(b) {
		return false
	}
	i := 0
	for j := range b {
		if i < len(a) && a[i] == b[j] {
			i++
		}
	}
	return i == len(a)
}
```

### Rust

> 源码：[1048 Longest String Chain.rs](./1048%20Longest%20String%20Chain.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-string-chain/description/

impl Solution {
    pub fn longest_str_chain(mut words: Vec<String>) -> i32 {
        fn check(a: &[u8], b: &[u8]) -> bool {
            if a.len() + 1 != b.len() {
                return false;
            }
            let mut i = 0;
            for &c in b {
                if i < a.len() && a[i] == c {
                    i += 1;
                }
            }
            i == a.len()
        }

        words.sort_unstable_by_key(|w| w.len());
        let n = words.len();
        let mut f = vec![1; n];
        for i in 0..n {
            for j in 0..i {
                if check(words[j].as_bytes(), words[i].as_bytes()) {
                    f[i] = f[i].max(f[j] + 1);
                }
            }
        }
        *f.iter().max().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1048](https://leetcode.cn/problems/longest-string-chain/description/) · [LeetCode #1048](https://leetcode.com/problems/longest-string-chain/description/)。
