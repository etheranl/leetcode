# [139. 单词拆分 (Word Break)](https://leetcode.cn/problems/word-break/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`记忆化`、`数组`、`哈希表`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/word-break/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-break/description/) | 源码：[JavaScript](./139%20Word%20Break.js) · [Go](./139%20Word%20Break.go) · [Rust](./139%20Word%20Break.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个字符串列表 <code>wordDict</code> 作为字典。如果可以利用字典中出现的一个或多个单词拼接出 <code>s</code>&nbsp;则返回 <code>true</code>。</p>

<p><strong>注意：</strong>不要求字典中出现的单词全部都使用，并且字典中的单词可以重复使用。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> s = "leetcode", wordDict = ["leet", "code"]
<strong>输出:</strong> true
<strong>解释:</strong> 返回 true 因为 "leetcode" 可以由 "leet" 和 "code" 拼接成。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入:</strong> s = "applepenapple", wordDict = ["apple", "pen"]
<strong>输出:</strong> true
<strong>解释:</strong> 返回 true 因为 "applepenapple" 可以由 "apple" "pen" "apple" 拼接成。
&nbsp;    注意，你可以重复使用字典中的单词。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入:</strong> s = "catsandog", wordDict = ["cats", "dog", "sand", "and", "cat"]
<strong>输出:</strong> false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 300</code></li>
	<li><code>1 &lt;= wordDict.length &lt;= 1000</code></li>
	<li><code>1 &lt;= wordDict[i].length &lt;= 20</code></li>
	<li><code>s</code> 和 <code>wordDict[i]</code> 仅由小写英文字母组成</li>
	<li><code>wordDict</code> 中的所有字符串 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 动态规划

> **思考**
>
> 判断 $s$ 能否拆成词典中的词。 $|s|\le 300$，回溯所有切分会重复计算同一后缀。 $f[i]$ 表示前缀 $s[0..i)$ 能否拆分：枚举切点 $j$，若 $f[j]$ 为真且 $s[j..i)$ 在词典中则成功。词典放进哈希集合，判断子串是否成词为期望 $O(1)$。

我们定义 $f[i]$ 表示字符串 $s$ 的前 $i$ 个字符能否拆分成 $\textit{wordDict}$ 中的单词，初始时 $f[0]=\textit{true}$，其余为 $\textit{false}$。答案为 $f[n]$。

考虑 $f[i]$，如果存在 $j \in [0, i)$ 使得 $f[j] \land s[j:i] \in \textit{wordDict}$，则 $f[i]=\textit{true}$。为了优化效率，我们可以使用哈希表存储 $\textit{wordDict}$ 中的单词，这样可以快速判断 $s[j:i]$ 是否在 $\textit{wordDict}$ 中。

时间复杂度 $O(n^3)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Can $s$ be segmented into dictionary words? $|s|\le 300$; backtracking repeats the same suffixes. $f[i]$ means the prefix $s[0..i)$ can be split: try a cut $j$ where $f[j]$ is true and $s[j..i)$ is in the dictionary. A hash set makes the membership test expected $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与词典 wordDict"]) --> A["词典入 Set 并置 dp[0] = true"]
    A --> B{"外层枚举前缀长度 i 从 1 至 n"}
    B -->|"完成"| Z(["返回 dp[n]"])
    B -->|"继续"| C["枚举切分点 j 且满足 dp[j] 为 true"]
    C --> D{"子串 s[j..i) 在词典 Set 中?"}
    D -->|"是"| E["置 dp[i] = true 并跳出内层"]
    D -->|"否"| C
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[139 Word Break.js](./139%20Word%20Break.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-break/description/
 */

/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function (s, wordDict) {
  const words = new Set(wordDict);
  const maxLen = Math.max(...wordDict.map((w) => w.length));
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++) {
    for (let j = i - 1; j >= Math.max(0, i - maxLen); j--) {
      if (dp[j] && words.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[s.length];
};
```

### Go

> 源码：[139 Word Break.go](./139%20Word%20Break.go)

```go
// @desc see:https://leetcode.com/problems/word-break/description/

func wordBreak(s string, wordDict []string) bool {
	words := map[string]bool{}
	for _, w := range wordDict {
		words[w] = true
	}
	n := len(s)
	f := make([]bool, n+1)
	f[0] = true
	for i := 1; i <= n; i++ {
		for j := 0; j < i; j++ {
			if f[j] && words[s[j:i]] {
				f[i] = true
				break
			}
		}
	}
	return f[n]
}
```

### Rust

> 源码：[139 Word Break.rs](./139%20Word%20Break.rs)

```rust
// @desc see:https://leetcode.com/problems/word-break/description/

impl Solution {
    pub fn word_break(s: String, word_dict: Vec<String>) -> bool {
        let words: std::collections::HashSet<String> = word_dict.into_iter().collect();
        let mut f = vec![false; s.len() + 1];
        f[0] = true;
        for i in 1..=s.len() {
            for j in 0..i {
                f[i] |= f[j] && words.contains(&s[j..i]);
            }
        }
        f[s.len()]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #139](https://leetcode.cn/problems/word-break/description/) · [LeetCode #139](https://leetcode.com/problems/word-break/description/)。
