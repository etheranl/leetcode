# [187. 重复的DNA序列 (Repeated DNA Sequences)](https://leetcode.cn/problems/repeated-dna-sequences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`哈希表`、`字符串`、`滑动窗口`、`哈希函数`、`滚动哈希`、`Boyer–Moore 算法`、`扩展 KMP`
>
> [力扣中文题面](https://leetcode.cn/problems/repeated-dna-sequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/repeated-dna-sequences/description/) | 源码：[JavaScript](./187%20Repeated%20DNA%20Sequences.js) · [Go](./187%20Repeated%20DNA%20Sequences.go) · [Rust](./187%20Repeated%20DNA%20Sequences.rs)

## 题目描述

<p><strong>DNA序列</strong>&nbsp;由一系列核苷酸组成，缩写为<meta charset="UTF-8" />&nbsp;<code>'A'</code>,&nbsp;<code>'C'</code>,&nbsp;<code>'G'</code>&nbsp;和<meta charset="UTF-8" />&nbsp;<code>'T'</code>.。</p>

<ul>
	<li>例如，<meta charset="UTF-8" /><code>"ACGAATTCCG"</code>&nbsp;是一个 <strong>DNA序列</strong> 。</li>
</ul>

<p>在研究 <strong>DNA</strong> 时，识别 DNA 中的重复序列非常有用。</p>

<p>给定一个表示 <strong>DNA序列</strong> 的字符串 <code>s</code> ，返回所有在 DNA 分子中出现不止一次的&nbsp;<strong>长度为&nbsp;<code>10</code></strong>&nbsp;的序列(子字符串)。你可以按 <strong>任意顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT"
<strong>输出：</strong>["AAAAACCCCC","CCCCCAAAAA"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "AAAAAAAAAAAAA"
<strong>输出：</strong>["AAAAAAAAAA"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code><code>==</code><code>'A'</code>、<code>'C'</code>、<code>'G'</code>&nbsp;or&nbsp;<code>'T'</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 长度为 $10$ 且出现至少两次的子串。 $n\le 10^5$，枚举全部子串再两两比较不可行。滑过每个 $s[i..i+9]$，哈希表计数，第二次出现时写入答案，之后不再重复加入。

我们定义一个哈希表 $\textit{cnt}$，用于存储所有长度为 $10$ 的子字符串出现的次数。

遍历字符串 $s$ 的所有长度为 $10$ 的子字符串，对于当前子字符串 $t$，我们更新其在哈希表中对应的计数。如果 $t$ 的计数为 $2$，我们就将它加入答案。

遍历结束后，返回答案数组即可。

时间复杂度 $O(10n)$，空间复杂度 $O(10n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Length-$10$ substrings that appear at least twice. $n\le 10^5$, so pairwise comparison of all windows is impossible. Slide $s[i..i+9]$, count in a hash map, and append a string the second time it appears.

We define a hash table $\textit{cnt}$ to store the occurrence count of all substrings of length $10$.

We iterate through all substrings of length $10$ in the string $s$. For the current substring $t$, we update its count in the hash table. If the count of $t$ is $2$, we add it to the answer.

After the iteration, we return the answer array.

The time complexity is $O(10n)$, and the space complexity is $O(10n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 DNA 字符串 s"]) --> A["初始化集合 seen 与 repeated"]
    A --> B["长度 10 滑动窗口提取子串 sub"]
    B --> C{"seen 中是否已包含 sub?"}
    C -->|"是"| D["将 sub 存入去重结果集 repeated"]
    C -->|"否"| E["将 sub 存入 seen 集合"]
    D --> F{"窗口是否滑至末尾?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 repeated 数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[187 Repeated DNA Sequences.js](./187%20Repeated%20DNA%20Sequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/repeated-dna-sequences/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
var findRepeatedDnaSequences = function (s) {
  const seen = new Set(), repeated = new Set();
  for (let i = 0; i + 10 <= s.length; i++) {
    const sub = s.slice(i, i + 10);
    if (seen.has(sub)) repeated.add(sub);
    else seen.add(sub);
  }
  return [...repeated];
};
```

### Go

> 源码：[187 Repeated DNA Sequences.go](./187%20Repeated%20DNA%20Sequences.go)

```go
// @desc see:https://leetcode.com/problems/repeated-dna-sequences/description/

func findRepeatedDnaSequences(s string) (ans []string) {
	cnt := map[string]int{}
	for i := 0; i < len(s)-10+1; i++ {
		t := s[i : i+10]
		cnt[t]++
		if cnt[t] == 2 {
			ans = append(ans, t)
		}
	}
	return
}
```

### Rust

> 源码：[187 Repeated DNA Sequences.rs](./187%20Repeated%20DNA%20Sequences.rs)

```rust
// @desc see:https://leetcode.com/problems/repeated-dna-sequences/description/

use std::collections::HashMap;

impl Solution {
    pub fn find_repeated_dna_sequences(s: String) -> Vec<String> {
        if s.len() < 10 {
            return vec![];
        }
        let mut cnt = HashMap::new();
        let mut ans = Vec::new();
        for i in 0..s.len() - 9 {
            let t = &s[i..i + 10];
            let count = cnt.entry(t).or_insert(0);
            *count += 1;
            if *count == 2 {
                ans.push(t.to_string());
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #187](https://leetcode.cn/problems/repeated-dna-sequences/description/) · [LeetCode #187](https://leetcode.com/problems/repeated-dna-sequences/description/)。
