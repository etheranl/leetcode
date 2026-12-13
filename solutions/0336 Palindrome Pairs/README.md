# [336. 回文对 (Palindrome Pairs)](https://leetcode.cn/problems/palindrome-pairs/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`哈希表`、`字符串`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/palindrome-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindrome-pairs/description/) | 源码：[JavaScript](./336%20Palindrome%20Pairs.js) · [Go](./336%20Palindrome%20Pairs.go) · [Rust](./336%20Palindrome%20Pairs.rs)

## 题目描述

<p>给定一个由唯一字符串构成的 <strong>0 索引&nbsp;</strong>数组 <code>words</code>&nbsp;。</p>

<p><strong>回文对</strong> 是一对整数 <code>(i, j)</code> ，满足以下条件：</p>

<ul>
	<li><code>0 &lt;= i, j &lt; words.length</code>，</li>
	<li><code>i != j</code> ，并且</li>
	<li><code>words[i] + words[j]</code>（两个字符串的连接）是一个<span data-keyword="palindrome-string">回文串</span>。</li>
</ul>

<p>返回一个数组，它包含&nbsp;<code>words</code> 中所有满足 <strong>回文对</strong> 条件的字符串。</p>

<p>你必须设计一个时间复杂度为 <code>O(sum of words[i].length)</code> 的算法。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["abcd","dcba","lls","s","sssll"]
<strong>输出：</strong>[[0,1],[1,0],[3,2],[2,4]] 
<strong>解释：</strong>可拼接成的回文串为 <code>["dcbaabcd","abcddcba","slls","llssssll"]</code>
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["bat","tab","cat"]
<strong>输出：</strong>[[0,1],[1,0]] 
<strong>解释：</strong>可拼接成的回文串为 <code>["battab","tabbat"]</code></pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["a",""]
<strong>输出：</strong>[[0,1],[1,0]]
</pre>

&nbsp;

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 5000</code></li>
	<li><code>0 &lt;= words[i].length &lt;= 300</code></li>
	<li><code>words[i]</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 两词拼接为回文。若枚举所有有序对再检测，词数与长度乘积过大。把一词切开，若一侧已是回文，则另一侧的逆串若在词表中即可配对。
>
> 哈希表记下每个词的下标。对 $w$ 的每个切点，前缀为回文则找后缀逆，后缀为回文则找前缀逆；切点 $j=0$ 只计一侧以免空串重复。代码按切点同时检查两侧。

用哈希表记下每个单词的下标。枚举单词 $w$ 的切分位置 $j$，记前缀 $a=w[:j]$、后缀 $b=w[j:]$。

- 若后缀 $b$ 是回文，且前缀 $a$ 的逆序串在哈希表中，则该逆序串接在 $w$ 左侧后构成回文。
- 若 $j>0$ 且前缀 $a$ 是回文，且后缀 $b$ 的逆序串在哈希表中，则该逆序串接在 $w$ 右侧后构成回文。 $j=0$ 时前缀为空，不再从这一侧配对，避免空串被重复统计。

时间复杂度 $O(\sum |w_i|^2)$，空间复杂度 $O(\sum |w_i|)$。

## Solution Explanation (English)

### Solution 1: Hash Map

> **Thinking**
>
> Two words should concatenate to a palindrome. Testing every ordered pair is too slow. Split a word: if one side is already a palindrome, the reverse of the other side, if present, completes a pair.
>
> Index every word in a hash map. For each cut of $w$, a palindromic prefix looks up the reversed suffix, and a palindromic suffix looks up the reversed prefix. The empty cut is used on only one side. The code checks both sides at every cut.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words"]) --> A["将所有单词的反转串及下标存入哈希表 index"]
    A --> B["枚举单词 w 的每个切分点 j 得前缀与后缀"]
    B --> C{"后缀是回文 且 前缀在 index 中?"}
    C -->|"是"| D["记录右侧可拼成的回文下标对"]
    B --> E{"前缀是回文 且 后缀在 index 中?"}
    E -->|"是"| F["记录左侧可拼成的回文下标对 (防重)"]
    D --> Z(["去重返回所有合法下标对"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[336 Palindrome Pairs.js](./336%20Palindrome%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindrome-pairs/description/
 */

/**
 * @param {string[]} words
 * @return {number[][]}
 */
var palindromePairs = function (words) {
  const index = new Map();
  words.forEach((word, i) => index.set(word.split('').reverse().join(''), i));
  const isPal = (word, l, r) => {
    while (l < r) if (word[l++] !== word[r--]) return false;
    return true;
  };
  const result = [];
  words.forEach((word, i) => {
    for (let cut = 0; cut <= word.length; cut++) {
      if (isPal(word, 0, cut - 1)) {
        const j = index.get(word.slice(cut));
        if (j !== undefined && j !== i) result.push([j, i]);
      }
      if (cut < word.length && isPal(word, cut, word.length - 1)) {
        const j = index.get(word.slice(0, cut));
        if (j !== undefined && j !== i) result.push([i, j]);
      }
    }
  });
  return result;
};
```

### Go

> 源码：[336 Palindrome Pairs.go](./336%20Palindrome%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/palindrome-pairs/description/

func palindromePairs(words []string) [][]int {
	d := map[string]int{}
	for i, w := range words {
		d[w] = i
	}
	var ans [][]int
	for i, w := range words {
		for j := 0; j <= len(w); j++ {
			a, b := w[:j], w[j:]
			ra, rb := reverse(a), reverse(b)
			if k, ok := d[ra]; ok && k != i && b == rb {
				ans = append(ans, []int{i, k})
			}
			if j > 0 {
				if k, ok := d[rb]; ok && k != i && a == ra {
					ans = append(ans, []int{k, i})
				}
			}
		}
	}
	return ans
}

func reverse(s string) string {
	b := []byte(s)
	for i, j := 0, len(b)-1; i < j; i, j = i+1, j-1 {
		b[i], b[j] = b[j], b[i]
	}
	return string(b)
}
```

### Rust

> 源码：[336 Palindrome Pairs.rs](./336%20Palindrome%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/palindrome-pairs/description/

use std::collections::BTreeMap;

impl Solution {
    fn is_palindrome(s: &[u8]) -> bool {
        let mut iter = s.iter();

        while let Some(lhs) = iter.next() {
            if let Some(rhs) = iter.next_back() {
                if lhs != rhs {
                    return false;
                }
            } else {
                break;
            }
        }

        true
    }

    pub fn palindrome_pairs(words: Vec<String>) -> Vec<Vec<i32>> {
        let word_map = words.iter().map(String::as_bytes).zip(0..).collect::<BTreeMap<_, _>>();
        let mut result = Vec::new();

        for (i, reversed_word) in (0..).zip(words.iter().map(|word| word.bytes().rev().collect::<Box<_>>())) {
            if let Some(&j) = word_map.get(reversed_word.as_ref())
                && j > i
            {
                result.push(vec![i, j]);
                result.push(vec![j, i]);
            }

            for length in 0..reversed_word.len() {
                let (left, right) = reversed_word.split_at(reversed_word.len() - length);

                if Self::is_palindrome(left)
                    && let Some(&j) = word_map.get(right)
                {
                    result.push(vec![i, j]);
                }

                let (left, right) = reversed_word.split_at(length);

                if Self::is_palindrome(right)
                    && let Some(&j) = word_map.get(left)
                {
                    result.push(vec![j, i]);
                }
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
- 题目来源：[力扣中文 #336](https://leetcode.cn/problems/palindrome-pairs/description/) · [LeetCode #336](https://leetcode.com/problems/palindrome-pairs/description/)。
