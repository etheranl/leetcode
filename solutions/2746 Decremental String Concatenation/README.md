# [2746. 字符串连接删减字母 (Decremental String Concatenation)](https://leetcode.cn/problems/decremental-string-concatenation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/decremental-string-concatenation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decremental-string-concatenation/description/) | 源码：[JavaScript](./2746%20Decremental%20String%20Concatenation.js) · [Go](./2746%20Decremental%20String%20Concatenation.go) · [Rust](./2746%20Decremental%20String%20Concatenation.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的数组&nbsp;<code>words</code>&nbsp;，它包含 <code>n</code>&nbsp;个字符串。</p>

<p>定义 <strong>连接</strong>&nbsp;操作&nbsp;<code>join(x, y)</code>&nbsp;表示将字符串&nbsp;<code>x</code> 和&nbsp;<code>y</code>&nbsp;连在一起，得到&nbsp;<code>xy</code>&nbsp;。如果&nbsp;<code>x</code>&nbsp;的最后一个字符与&nbsp;<code>y</code>&nbsp;的第一个字符相等，连接后两个字符中的一个会被&nbsp;<strong>删除</strong>&nbsp;。</p>

<p>比方说&nbsp;<code>join("ab", "ba") = "aba"</code>&nbsp;，&nbsp;<code>join("ab", "cde") = "abcde"</code>&nbsp;。</p>

<p>你需要执行&nbsp;<code>n - 1</code>&nbsp;次&nbsp;<strong>连接</strong>&nbsp;操作。令&nbsp;<code>str<sub>0</sub> = words[0]</code>&nbsp;，从&nbsp;<code>i = 1</code> 直到&nbsp;<code>i = n - 1</code>&nbsp;，对于第&nbsp;<code>i</code>&nbsp;个操作，你可以执行以下操作之一：</p>

<ul>
	<li>令&nbsp;<code>str<sub>i</sub> = join(str<sub>i - 1</sub>, words[i])</code></li>
	<li>令&nbsp;<code>str<sub>i</sub> = join(words[i], str<sub>i - 1</sub>)</code></li>
</ul>

<p>你的任务是使&nbsp;<code>str<sub>n - 1</sub></code>&nbsp;的长度<strong>&nbsp;最小&nbsp;</strong>。</p>

<p>请你返回一个整数，表示&nbsp;<code>str<sub>n - 1</sub></code>&nbsp;的最小长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>words = ["aa","ab","bc"]
<b>输出：</b>4
<strong>解释：</strong>这个例子中，我们按以下顺序执行连接操作，得到 <code>str<sub>2</sub></code> 的最小长度：
<code>str<sub>0</sub> = "aa"</code>
<code>str<sub>1</sub> = join(str<sub>0</sub>, "ab") = "aab"
</code><code>str<sub>2</sub> = join(str<sub>1</sub>, "bc") = "aabc"</code> 
<code>str<sub>2</sub></code> 的最小长度为 4 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>words = ["ab","b"]
<b>输出：</b>2
<b>解释：</b>这个例子中，str<sub>0</sub> = "ab"，可以得到两个不同的 str<sub>1</sub>：
join(str<sub>0</sub>, "b") = "ab" 或者 join("b", str<sub>0</sub>) = "bab" 。
第一个字符串 "ab" 的长度最短，所以答案为 2 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>words = ["aaa","c","aba"]
<b>输出：</b>6
<b>解释：</b>这个例子中，我们按以下顺序执行连接操作，得到 <code>str<sub>2</sub>&nbsp;的最小长度：</code>
<code>str<sub>0</sub> = "</code>aaa"
<code>str<sub>1</sub> = join(str<sub>0</sub>, "c") = "aaac"</code>
<code>str<sub>2</sub> = join("aba", str<sub>1</sub>) = "abaaac"</code>
<code>str<sub>2</sub></code> 的最小长度为 6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 50</code></li>
	<li><code>words[i]</code>&nbsp;中只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 按给定顺序把单词接到当前串的左端或右端，相邻端点相同则删一个字符，求最短终长。每步两种选择，深度为 $n\le 1000$，裸搜索不可行。
>
> 终长只依赖已接串的首尾字符。 $\textit{dfs}(i,a,b)$ 表示从第 $i$ 个词起、当前首尾为 $a,b$ 时还需付出的最小长度；接到右侧比较 $s[0]$ 与 $b$，接到左侧比较 $s[-1]$ 与 $a$。记忆化后状态为 $O(26^2 n)$。

我们注意到，字符串连接时，字符串的第一个字符和最后一个字符会影响到连接后字符串的长度。因此，我们设计一个函数 $\textit{dfs}(i, a, b)$，表示从第 $i$ 个字符串开始连接，且此前已经连接的字符串的第一个字符为 $a$，最后一个字符为 $b$ 时，连接后字符串的最小长度。

函数 $\textit{dfs}(i, a, b)$ 的执行过程如下：

- 如果 $i = n$，说明所有字符串已经连接完毕，返回 $0$；
- 否则，我们考虑将第 $i$ 个字符串连接到已经连接的字符串的末尾或者开头，得到连接后字符串的长度 $x$ 和 $y$，则 $\textit{dfs}(i, a, b) = \min(x, y) + |\textit{words}[i]|$。

为了避免重复计算，我们使用记忆化搜索的方法。具体地，我们使用一个三维数组 $f$ 存储所有的 $\textit{dfs}(i, a, b)$ 的返回值。当我们需要计算 $\textit{dfs}(i, a, b)$ 时，如果 $f[i][a][b]$ 已经被计算过，我们直接返回 $f[i][a][b]$；否则我们按照上述的递推关系计算 $\textit{dfs}(i, a, b)$ 的值，并将其存入 $f[i][a][b]$ 中。

在主函数中，我们直接返回 $|\textit{words}[0]| + \textit{dfs}(1, \textit{words}[0][0], \textit{words}[0][|\textit{words}[0]| - 1])$。

时间复杂度 $O(n \times C^2)$，空间复杂度 $O(n \times C^2)$。其中 $C$ 表示字符串的最大长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Words must be prepended or appended in order; equal touching letters collapse into one, and we want the shortest final length. Two choices per word at $n\le 1000$ make a raw search impossible.
>
> The future cost depends only on the current first and last letters. $\textit{dfs}(i,a,b)$ is the extra length from word $i$ with ends $a,b$: append compares $s[0]$ with $b$, prepend compares $s[-1]$ with $a$. Memoization yields $O(26^2 n)$ states.

We notice that when concatenating strings, the first and last characters of the string will affect the length of the concatenated string. Therefore, we design a function $\textit{dfs}(i, a, b)$, which represents the minimum length of the concatenated string starting from the $i$-th string, and the first character of the previously concatenated string is $a$, and the last character is $b$.

The execution process of the function $\textit{dfs}(i, a, b)$ is as follows:

- If $i = n$, it means that all strings have been concatenated, return $0$;
- Otherwise, we consider concatenating the $i$-th string to the end or the beginning of the already concatenated string, and get the lengths $x$ and $y$ of the concatenated string, then $\textit{dfs}(i, a, b) = \min(x, y) + |\textit{words}[i]|$.

To avoid repeated calculations, we use the method of memoization search. Specifically, we use a three-dimensional array $f$ to store all the return values of $\textit{dfs}(i, a, b)$. When we need to calculate $\textit{dfs}(i, a, b)$, if $f[i][a][b]$ has been calculated, we directly return $f[i][a][b]$; otherwise, we calculate the value of $\textit{dfs}(i, a, b)$ according to the above recurrence relation, and store it in $f[i][a][b]$.

In the main function, we directly return $|\textit{words}[0]| + \textit{dfs}(1, \textit{words}[0][0], \textit{words}[0][|\textit{words}[0]| - 1])$.

The time complexity is $O(n \times C^2)$, and the space complexity is $O(n \times C^2)$, where $C$ represents the maximum length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words"]) --> A["定义记忆化 dfs(i, a, b)：第 i 词起首尾为 a, b 的最小增量"]
    A --> B{"i ≥ n?"}
    B -->|"是"| Z1(["返回 0"])
    B -->|"否"| C["尝试右接：若 b == s[0] 则长度少增 1"]
    C --> D["尝试左接：若 a == s[末] 则长度少增 1"]
    D --> E["取两种接法的最小总长并写入缓存 f[i][a][b]"]
    E --> Z2(["返回首词长度 + dfs(1, 首, 尾)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2746 Decremental String Concatenation.js](./2746%20Decremental%20String%20Concatenation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decremental-string-concatenation/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
function minimizeConcatenatedLength(words) {
    const n = words.length;
    const f = Array(n).fill(0).map(()=>Array(26).fill(0).map(()=>Array(26).fill(0)));
    const dfs = (i, a, b)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i][a][b] > 0) {
            return f[i][a][b];
        }
        const s = words[i];
        const m = s.length;
        const x = dfs(i + 1, a, s[m - 1].charCodeAt(0) - 97) - (s[0].charCodeAt(0) - 97 === b ? 1 : 0);
        const y = dfs(i + 1, s[0].charCodeAt(0) - 97, b) - (s[m - 1].charCodeAt(0) - 97 === a ? 1 : 0);
        return f[i][a][b] = Math.min(x + m, y + m);
    };
    return words[0].length + dfs(1, words[0][0].charCodeAt(0) - 97, words[0][words[0].length - 1].charCodeAt(0) - 97);
}
```

### Go

> 源码：[2746 Decremental String Concatenation.go](./2746%20Decremental%20String%20Concatenation.go)

```go
// @desc see:https://leetcode.com/problems/decremental-string-concatenation/description/

func minimizeConcatenatedLength(words []string) int {
	n := len(words)
	f := make([][26][26]int, n)
	var dfs func(i, a, b int) int
	dfs = func(i, a, b int) int {
		if i >= n {
			return 0
		}
		if f[i][a][b] > 0 {
			return f[i][a][b]
		}
		s := words[i]
		m := len(s)
		x := dfs(i+1, a, int(s[m-1]-'a'))
		y := dfs(i+1, int(s[0]-'a'), b)
		if int(s[0]-'a') == b {
			x--
		}
		if int(s[m-1]-'a') == a {
			y--
		}
		f[i][a][b] = m + min(x, y)
		return f[i][a][b]
	}
	return len(words[0]) + dfs(1, int(words[0][0]-'a'), int(words[0][len(words[0])-1]-'a'))
}
```

### Rust

> 源码：[2746 Decremental String Concatenation.rs](./2746%20Decremental%20String%20Concatenation.rs)

```rust
// @desc see:https://leetcode.com/problems/decremental-string-concatenation/description/

impl Solution {
    pub fn minimize_concatenated_length(words: Vec<String>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2746](https://leetcode.cn/problems/decremental-string-concatenation/description/) · [LeetCode #2746](https://leetcode.com/problems/decremental-string-concatenation/description/)。
