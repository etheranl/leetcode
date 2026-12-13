# [3042. 统计前后缀下标对 I (Count Prefix and Suffix Pairs I)](https://leetcode.cn/problems/count-prefix-and-suffix-pairs-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`、`字符串匹配`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/count-prefix-and-suffix-pairs-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-prefix-and-suffix-pairs-i/description/) | 源码：[JavaScript](./3042%20Count%20Prefix%20and%20Suffix%20Pairs%20I.js) · [Go](./3042%20Count%20Prefix%20and%20Suffix%20Pairs%20I.go) · [Rust](./3042%20Count%20Prefix%20and%20Suffix%20Pairs%20I.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串数组 <code>words</code> 。</p>

<p>定义一个 <strong>布尔 </strong>函数 <code>isPrefixAndSuffix</code> ，它接受两个字符串参数 <code>str1</code> 和 <code>str2</code> ：</p>

<ul>
	<li>当 <code>str1</code> 同时是 <code>str2</code> 的前缀（<span data-keyword="string-prefix">prefix</span>）和后缀（<span data-keyword="string-suffix">suffix</span>）时，<code>isPrefixAndSuffix(str1, str2)</code> 返回 <code>true</code>，否则返回 <code>false</code>。</li>
</ul>

<p>例如，<code>isPrefixAndSuffix("aba", "ababa")</code> 返回 <code>true</code>，因为 <code>"aba"</code> 既是 <code>"ababa"</code> 的前缀，也是 <code>"ababa"</code> 的后缀，但是 <code>isPrefixAndSuffix("abc", "abcd")</code> 返回<code> false</code>。</p>

<p>以整数形式，返回满足 <code>i &lt; j</code> 且 <code>isPrefixAndSuffix(words[i], words[j])</code> 为 <code>true</code> 的下标对 <code>(i, j)</code> 的<strong> 数量 </strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["a","aba","ababa","aa"]
<strong>输出：</strong>4
<strong>解释：</strong>在本示例中，计数的下标对包括：
i = 0 且 j = 1 ，因为 isPrefixAndSuffix("a", "aba") 为 true 。
i = 0 且 j = 2 ，因为 isPrefixAndSuffix("a", "ababa") 为 true 。
i = 0 且 j = 3 ，因为 isPrefixAndSuffix("a", "aa") 为 true 。
i = 1 且 j = 2 ，因为 isPrefixAndSuffix("aba", "ababa") 为 true 。
因此，答案是 4 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["pa","papa","ma","mama"]
<strong>输出：</strong>2
<strong>解释：</strong>在本示例中，计数的下标对包括：
i = 0 且 j = 1 ，因为 isPrefixAndSuffix("pa", "papa") 为 true 。
i = 2 且 j = 3 ，因为 isPrefixAndSuffix("ma", "mama") 为 true 。
因此，答案是 2 。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["abab","ab"]
<strong>输出：</strong>0
<strong>解释：</strong>在本示例中，唯一有效的下标对是 i = 0 且 j = 1 ，但是 isPrefixAndSuffix("abab", "ab") 为 false 。
因此，答案是 0 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 50</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10</code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n \le 50$ 且串长不超过 $10$，枚举所有 $i<j$ 并检查 $\textit{words}[i]$ 是否同时为 $\textit{words}[j]$ 的前缀与后缀即可。
>
> 语言库的 $\textit{startswith}/\textit{endswith}$ 已覆盖两次扫描，总代价可接受。

我们可以枚举所有的下标对 $(i, j)$，其中 $i \lt j$，然后判断 `words[i]` 是否是 `words[j]` 的前缀和后缀，若是则计数加一。

时间复杂度 $O(n^2m)$。其中 $n$ 和 $m$ 分别为 $\textit{words}$ 的长度和字符串的最大长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $n \le 50$ and each string has length at most $10$, so every $i<j$ can be tested for being both a prefix and a suffix of $\textit{words}[j]$.
>
> Library $\textit{startswith}/\textit{endswith}$ already walk the two ends, and the cost is acceptable.

We can enumerate all index pairs $(i, j)$, where $i < j$, and then determine whether `words[i]` is a prefix or suffix of `words[j]`. If it is, we increment the count.

The time complexity is $O(n^2m)$, where $n$ and $m$ are the length of $\textit{words}$ and the maximum length of the strings, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["初始化计数 ans = 0"]
    A --> B["双重循环枚举下标对 (i, j), 满足 i 小于 j"]
    B --> C{"words[j] 同时以 words[i] 开头和结尾?"}
    C -->|"是"| D["ans 加 1"]
    C -->|"否"| E["保持 ans 不变"]
    D --> F{"还有未枚举的点对?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3042 Count Prefix and Suffix Pairs I.js](./3042%20Count%20Prefix%20and%20Suffix%20Pairs%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-prefix-and-suffix-pairs-i/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
function countPrefixSuffixPairs(words) {
    let ans = 0;
    for(let i = 0; i < words.length; ++i){
        const s = words[i];
        for (const t of words.slice(i + 1)){
            if (t.startsWith(s) && t.endsWith(s)) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3042 Count Prefix and Suffix Pairs I.go](./3042%20Count%20Prefix%20and%20Suffix%20Pairs%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-prefix-and-suffix-pairs-i/description/

func countPrefixSuffixPairs(words []string) (ans int) {
	for i, s := range words {
		for _, t := range words[i+1:] {
			if strings.HasPrefix(t, s) && strings.HasSuffix(t, s) {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[3042 Count Prefix and Suffix Pairs I.rs](./3042%20Count%20Prefix%20and%20Suffix%20Pairs%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-prefix-and-suffix-pairs-i/description/

impl Solution {
    pub fn count_prefix_suffix_pairs(words: Vec<String>) -> i32 {
        let mut ans = 0;
        for i in 0..words.len() {
            let s = &words[i];
            for t in &words[i + 1..] {
                if t.starts_with(s.as_str()) && t.ends_with(s.as_str()) {
                    ans += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3042](https://leetcode.cn/problems/count-prefix-and-suffix-pairs-i/description/) · [LeetCode #3042](https://leetcode.com/problems/count-prefix-and-suffix-pairs-i/description/)。
