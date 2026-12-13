# [2744. 最大字符串配对数目 (Find Maximum Number of String Pairs)](https://leetcode.cn/problems/find-maximum-number-of-string-pairs/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-maximum-number-of-string-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-maximum-number-of-string-pairs/description/) | 源码：[JavaScript](./2744%20Find%20Maximum%20Number%20of%20String%20Pairs.js) · [Go](./2744%20Find%20Maximum%20Number%20of%20String%20Pairs.go) · [Rust](./2744%20Find%20Maximum%20Number%20of%20String%20Pairs.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的数组&nbsp;<code>words</code>&nbsp;，数组中包含 <strong>互不相同</strong>&nbsp;的字符串。</p>

<p>如果字符串&nbsp;<code>words[i]</code>&nbsp;与字符串 <code>words[j]</code>&nbsp;满足以下条件，我们称它们可以匹配：</p>

<ul>
	<li>字符串&nbsp;<code>words[i]</code>&nbsp;等于&nbsp;<code>words[j]</code>&nbsp;的反转字符串。</li>
	<li><code>0 &lt;= i &lt; j &lt; words.length</code></li>
</ul>

<p>请你返回数组 <code>words</code>&nbsp;中的&nbsp;<strong>最大</strong>&nbsp;匹配数目。</p>

<p>注意，每个字符串最多匹配一次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>words = ["cd","ac","dc","ca","zz"]
<b>输出：</b>2
<strong>解释：</strong>在此示例中，我们可以通过以下方式匹配 2 对字符串：
- 我们将第 0 个字符串与第 2 个字符串匹配，因为 word[0] 的反转字符串是 "dc" 并且等于 words[2]。
- 我们将第 1 个字符串与第 3 个字符串匹配，因为 word[1] 的反转字符串是 "ca" 并且等于 words[3]。
可以证明最多匹配数目是 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>words = ["ab","ba","cc"]
<b>输出：</b>1
<b>解释：</b>在此示例中，我们可以通过以下方式匹配 1 对字符串：
- 我们将第 0 个字符串与第 1 个字符串匹配，因为 words[1] 的反转字符串 "ab" 与 words[0] 相等。
可以证明最多匹配数目是 1 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>words = ["aa","ab"]
<b>输出：</b>0
<strong>解释：</strong>这个例子中，无法匹配任何字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 50</code></li>
	<li><code>words[i].length == 2</code></li>
	<li><code>words</code>&nbsp;包含的字符串互不相同。</li>
	<li><code>words[i]</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 两个互为反转且下标不同的字符串可配成一对，每个字符串至多用一次。排序后双指针匹配可行，但字符串长度为 $2$，在线统计更直接。
>
> 从左到右扫描：当前串的反转若已出现则配成一对，再把当前串计入哈希表。因每个串只用一次，计数取到即配对。

我们可以用哈希表 $\textit{cnt}$ 来存储数组 $\textit{words}$ 中每个字符串的反转字符串出现的次数。

遍历数组 $\textit{words}$，对于每个字符串 $w$，我们将其反转字符串 $w$ 的出现次数加到答案中，然后将 $w$ 的出现次数加 $1$。

最后返回答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{words}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Two distinct indices form a pair when the strings are reverses of each other, and each string is used at most once. Sorting then matching works, but the strings have length $2$, so an online count is enough.
>
> Scan left to right: if the reverse of the current word was already seen, form a pair, then increment the word’s count. Each string is used once, so a positive count is a match.

We can use a hash table $\textit{cnt}$ to store the number of occurrences of each reversed string in the array $\textit{words}$.

We iterate through the array $\textit{words}$. For each string $w$, we add the number of occurrences of its reversed string to the answer, then increment the count of $w$ by $1$.

Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两字符数组 words"]) --> A["初始化哈希表 cnt 与计数器 ans = 0"]
    A --> B["遍历单词 w，提取首尾字母构成正序与反转键"]
    B --> C["将反转键在 cnt 中的频次累加到 ans"]
    C --> D["将正序键在 cnt 中的频次加 1"]
    D --> E{"是否遍历完 words?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最大配对数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2744 Find Maximum Number of String Pairs.js](./2744%20Find%20Maximum%20Number%20of%20String%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-maximum-number-of-string-pairs/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
function maximumNumberOfStringPairs(words) {
    const cnt = {};
    let ans = 0;
    for (const w of words){
        const [a, b] = [
            w.charCodeAt(0) - 97,
            w.charCodeAt(w.length - 1) - 97
        ];
        ans += cnt[b << 5 | a] || 0;
        cnt[a << 5 | b] = (cnt[a << 5 | b] || 0) + 1;
    }
    return ans;
}
```

### Go

> 源码：[2744 Find Maximum Number of String Pairs.go](./2744%20Find%20Maximum%20Number%20of%20String%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/find-maximum-number-of-string-pairs/description/

func maximumNumberOfStringPairs(words []string) (ans int) {
	cnt := map[int]int{}
	for _, w := range words {
		a, b := int(w[0]-'a'), int(w[1]-'a')
		ans += cnt[b<<5|a]
		cnt[a<<5|b]++
	}
	return
}
```

### Rust

> 源码：[2744 Find Maximum Number of String Pairs.rs](./2744%20Find%20Maximum%20Number%20of%20String%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/find-maximum-number-of-string-pairs/description/

use std::collections::HashSet;

impl Solution {
    pub fn maximum_number_of_string_pairs(words: Vec<String>) -> i32 {
        let mut reversed = HashSet::new();
        let mut result = 0;

        for word in words {
            let mut word = word.into_bytes();

            if reversed.remove(word.as_slice()) {
                result += 1;
            } else {
                word.reverse();
                reversed.insert(word);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2744](https://leetcode.cn/problems/find-maximum-number-of-string-pairs/description/) · [LeetCode #2744](https://leetcode.com/problems/find-maximum-number-of-string-pairs/description/)。
