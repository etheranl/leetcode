# [2223. 构造字符串的总得分和 (Sum of Scores of Built Strings)](https://leetcode.cn/problems/sum-of-scores-of-built-strings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`二分查找`、`字符串匹配`、`后缀数组`、`哈希函数`、`滚动哈希`、`KMP 算法`、`扩展 KMP`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-scores-of-built-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-scores-of-built-strings/description/) | 源码：[JavaScript](./2223%20Sum%20of%20Scores%20of%20Built%20Strings.js) · [Go](./2223%20Sum%20of%20Scores%20of%20Built%20Strings.go) · [Rust](./2223%20Sum%20of%20Scores%20of%20Built%20Strings.rs)

## 题目描述

<p>你需要从空字符串开始&nbsp;<strong>构造</strong> 一个长度为 <code>n</code>&nbsp;的字符串 <code>s</code>&nbsp;，构造的过程为每次给当前字符串 <strong>前面</strong>&nbsp;添加 <strong>一个</strong> 字符。构造过程中得到的所有字符串编号为 <code>1</code>&nbsp;到 <code>n</code>&nbsp;，其中长度为 <code>i</code>&nbsp;的字符串编号为 <code>s<sub>i</sub></code>&nbsp;。</p>

<ul>
	<li>比方说，<code>s = "abaca"</code>&nbsp;，<code>s<sub>1</sub> == "a"</code>&nbsp;，<code>s<sub>2</sub> == "ca"</code>&nbsp;，<code>s<sub>3</sub> == "aca"</code>&nbsp;依次类推。</li>
</ul>

<p><code>s<sub>i</sub></code>&nbsp;的 <strong>得分</strong>&nbsp;为&nbsp;<code>s<sub>i</sub></code> 和&nbsp;<code>s<sub>n</sub></code>&nbsp;的 <strong>最长公共前缀</strong> 的长度（注意&nbsp;<code>s == s<sub>n</sub></code>&nbsp;）。</p>

<p>给你最终的字符串&nbsp;<code>s</code>&nbsp;，请你返回每一个<em>&nbsp;</em><code>s<sub>i</sub></code>&nbsp;的&nbsp;<strong>得分之和</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "babab"
<b>输出：</b>9
<b>解释：</b>
s<sub>1</sub> == "b" ，最长公共前缀是 "b" ，得分为 1 。
s<sub>2</sub> == "ab" ，没有公共前缀，得分为 0 。
s<sub>3</sub> == "bab" ，最长公共前缀为 "bab" ，得分为 3 。
s<sub>4</sub> == "abab" ，没有公共前缀，得分为 0 。
s<sub>5</sub> == "babab" ，最长公共前缀为 "babab" ，得分为 5 。
得分和为 1 + 0 + 3 + 0 + 5 = 9 ，所以我们返回 9 。</pre>

<p><strong>示例 2 ：</strong></p>

<pre>
<b>输入：</b>s = "azbazbzaz"
<b>输出：</b>14
<b>解释：</b>
s<sub>2</sub> == "az" ，最长公共前缀为 "az" ，得分为 2 。
s<sub>6</sub> == "azbzaz" ，最长公共前缀为 "azb" ，得分为 3 。
s<sub>9</sub> == "azbazbzaz" ，最长公共前缀为 "azbazbzaz" ，得分为 9 。
其他 s<sub>i</sub> 得分均为 0 。
得分和为 2 + 3 + 9 = 14 ，所以我们返回 14 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个前缀添加过程得到的 $s_i$ 其实是 $s$ 的长度为 $i$ 的后缀，其得分是该后缀与 $s$ 本身的最长公共前缀。对每个后缀暴力比较是 $O(n^2)$， $n \le 10^5$ 不可接受。
>
> 这些 LCP 正是 Z 函数： $z[i]$ 表示 $s[i:]$ 与 $s$ 的最长公共前缀，再补上 $z[0]=n$。线性求出 Z 数组后求和即可。若用字符串哈希，也可对每个起点二分 LCP，时间 $O(n \log n)$。

对字符串 $s$ 求 Z 函数， $z[i]$ 为 $s[i:]$ 与 $s$ 的最长公共前缀长度。长度为 $i$ 的后缀 $s_i$ 的得分即 $z[n-i]$，整串得分则为 $n$。因此将 Z 数组求和并加上 $n$ 即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each $s_i$ is the length-$i$ suffix of $s$, and its score is the LCP of that suffix with $s$ itself. Comparing every suffix naively is $O(n^2)$ and fails for $n \le 10^5$.
>
> Those LCPs are the Z-array: $z[i]$ is the LCP of $s[i:]$ with $s$, and $z[0]=n$. Summing the Z-array after a linear construction is enough. String hashing plus binary search on each start is an $O(n \log n)$ alternative.

Compute the Z-array of $s$, where $z[i]$ is the LCP of $s[i:]$ with $s$. The score of the length-$i$ suffix $s_i$ is $z[n-i]$, and the whole string scores $n$. Summing the Z-array and adding $n$ is the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化 Z 数组 z 与窗口 [left, right] = [0, 0]"]
    A --> B["枚举下标 i = 1 至 n - 1"]
    B --> C{"i ≤ right?"}
    C -->|"是"| D["利用对称位置复用 z[i] = min(right - i + 1, z[i - left])"]
    C -->|"否"| E["暴力向后匹配扩展 z[i]"]
    D --> E
    E --> F["若 i + z[i] - 1 超出 right 则更新 Z 盒 [left, right]"]
    F --> B
    B -->|"枚举结束"| Z(["返回 n 与 sum(z) 之和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2223 Sum of Scores of Built Strings.js](./2223%20Sum%20of%20Scores%20of%20Built%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-scores-of-built-strings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var sumScores = function(s) {
  const n = s.length;
  const z = new Array(n).fill(0);
  let left = 0;
  let right = 0;

  for (let i = 1; i < n; i++) {
    if (i <= right) {
      z[i] = Math.min(right - i + 1, z[i - left]);
    }
    while (i + z[i] < n && s[z[i]] === s[i + z[i]]) {
      z[i]++;
    }
    if (i + z[i] - 1 > right) {
      left = i;
      right = i + z[i] - 1;
    }
  }

  return z.reduce((sum, val) => sum + val, n);
};
```

### Go

> 源码：[2223 Sum of Scores of Built Strings.go](./2223%20Sum%20of%20Scores%20of%20Built%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-scores-of-built-strings/description/

func sumScores(s string) int64 {
	n := len(s)
	z := make([]int, n)
	for i, l, r := 1, 0, 0; i < n; i++ {
		if i <= r {
			z[i] = min(r-i+1, z[i-l])
		}
		for i+z[i] < n && s[z[i]] == s[i+z[i]] {
			z[i]++
		}
		if i+z[i]-1 > r {
			l, r = i, i+z[i]-1
		}
	}
	ans := int64(n)
	for _, x := range z {
		ans += int64(x)
	}
	return ans
}
```

### Rust

> 源码：[2223 Sum of Scores of Built Strings.rs](./2223%20Sum%20of%20Scores%20of%20Built%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-scores-of-built-strings/description/

impl Solution {
    pub fn sum_scores(s: String) -> i64 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2223](https://leetcode.cn/problems/sum-of-scores-of-built-strings/description/) · [LeetCode #2223](https://leetcode.com/problems/sum-of-scores-of-built-strings/description/)。
