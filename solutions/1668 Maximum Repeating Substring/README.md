# [1668. 最大重复子字符串 (Maximum Repeating Substring)](https://leetcode.cn/problems/maximum-repeating-substring/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-repeating-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-repeating-substring/description/) | 源码：[JavaScript](./1668%20Maximum%20Repeating%20Substring.js) · [Go](./1668%20Maximum%20Repeating%20Substring.go) · [Rust](./1668%20Maximum%20Repeating%20Substring.rs)

## 题目描述

<p>给你一个字符串 <code>sequence</code> ，如果字符串 <code>word</code> 连续重复 <code>k</code> 次形成的字符串是 <code>sequence</code> 的一个子字符串，那么单词 <code>word</code> 的 <strong>重复值为 <code>k</code></strong><strong> </strong>。单词 <code>word</code> 的 <strong>最</strong><strong>大重复值</strong> 是单词 <code>word</code> 在 <code>sequence</code> 中最大的重复值。如果 <code>word</code> 不是 <code>sequence</code> 的子串，那么重复值 <code>k</code> 为 <code>0</code> 。</p>

<p>给你一个字符串 <code>sequence</code> 和 <code>word</code> ，请你返回 <strong>最大重复值 <code>k</code> </strong>。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>sequence = "ababc", word = "ab"
<b>输出：</b>2
<strong>解释：</strong>"abab" 是 "<strong>abab</strong>c" 的子字符串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>sequence = "ababc", word = "ba"
<b>输出：</b>1
<strong>解释：</strong>"ba" 是 "a<strong>ba</strong>bc" 的子字符串，但 "baba" 不是 "ababc" 的子字符串。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>sequence = "ababc", word = "ac"
<b>输出：</b>0
<strong>解释：</strong>"ac" 不是 "ababc" 的子字符串。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= sequence.length <= 100</code></li>
	<li><code>1 <= word.length <= 100</code></li>
	<li><code>sequence</code> 和 <code>word</code> 都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：直接枚举

> **思考**
>
> 求 $\textit{word}$ 连续重复能作为 $\textit{sequence}$ 子串的最大次数。两串长度不超过 $100$，从 $n/\lvert \textit{word} \rvert$ 向下枚举 $k$，第一次 $\textit{word}*k$ 出现即为答案。

注意到字符串长度不超过 $100$，我们直接从大到小枚举 $\textit{word}$ 的重复次数 $k$，判断 $\textit{word}$ 重复该次数后是否是 $\textit{sequence}$ 的子串，是则直接返回当前的重复次数 $k$。

时间复杂度 $O(n^2)$。其中 $n$ 为 $\textit{sequence}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want the largest $k$ such that $\textit{word}$ repeated $k$ times is a substring of $\textit{sequence}$. Lengths are at most $100$, so try $k$ from $n/\lvert \textit{word} \rvert$ downward; the first $\textit{word}*k$ that occurs is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入串 sequence 与子串 word"]) --> A["计算最大可能重复数 k = floor(n / m)"]
    A --> B{"k 大于 0?"}
    B -->|"否"| C(["返回 0"])
    B -->|"是"| D{"sequence 是否包含 word 重复 k 次的子串?"}
    D -->|"是"| Z(["立即返回最大重复次数 k"])
    D -->|"否"| E["k 减 1 继续检查"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1668 Maximum Repeating Substring.js](./1668%20Maximum%20Repeating%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-repeating-substring/description/
 */

/**
 * @param {string} sequence
 * @param {string} word
 * @return {number}
 */
function maxRepeating(sequence, word) {
    let n = sequence.length;
    let m = word.length;
    for(let k = Math.floor(n / m); k > 0; k--){
        if (sequence.includes(word.repeat(k))) {
            return k;
        }
    }
    return 0;
}
```

### Go

> 源码：[1668 Maximum Repeating Substring.go](./1668%20Maximum%20Repeating%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/maximum-repeating-substring/description/

func maxRepeating(sequence string, word string) int {
	for k := len(sequence) / len(word); k > 0; k-- {
		if strings.Contains(sequence, strings.Repeat(word, k)) {
			return k
		}
	}
	return 0
}
```

### Rust

> 源码：[1668 Maximum Repeating Substring.rs](./1668%20Maximum%20Repeating%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-repeating-substring/description/

impl Solution {
    pub fn max_repeating(sequence: String, word: String) -> i32 {
        let n = sequence.len();
        let m = word.len();
        if n < m {
            return 0;
        }
        let mut dp = vec![0; n - m + 1];
        for i in 0..=n - m {
            let s = &sequence[i..i + m];
            if s == word {
                dp[i] = (if (i as i32) - (m as i32) < 0 {
                    0
                } else {
                    dp[i - m]
                }) + 1;
            }
        }
        *dp.iter().max().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1668](https://leetcode.cn/problems/maximum-repeating-substring/description/) · [LeetCode #1668](https://leetcode.com/problems/maximum-repeating-substring/description/)。
