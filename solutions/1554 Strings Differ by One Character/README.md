# [1554. 只有一个不同字符的字符串 (Strings Differ by One Character) 🔒](https://leetcode.cn/problems/strings-differ-by-one-character/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/strings-differ-by-one-character/description/) · [LeetCode 英文题面](https://leetcode.com/problems/strings-differ-by-one-character/description/) | 源码：[JavaScript](./1554%20Strings%20Differ%20by%20One%20Character.js) · [Go](./1554%20Strings%20Differ%20by%20One%20Character.go) · [Rust](./1554%20Strings%20Differ%20by%20One%20Character.rs)

## 题目描述

<p>给定一个字符串列表&nbsp;<code>dict</code> ，其中所有字符串的长度都相同。</p>

<p>当存在两个字符串在相同索引处只有一个字符不同时，返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>dict = ["abcd","acbd", "aacd"]
<strong>输出：</strong>true
<strong>解释：</strong>字符串 "a<strong>b</strong>cd" 和 "a<strong>a</strong>cd" 只在索引 1 处有一个不同的字符。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>dict = ["ab","cd","yz"]
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>dict = ["abcd","cccc","abyd","abab"]
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>dict</code>&nbsp;中的字符数小于或等于&nbsp;<code>10<sup>5</sup></code>&nbsp;。</li>
	<li><code>dict[i].length == dict[j].length</code></li>
	<li><code>dict[i]</code>&nbsp;是互不相同的。</li>
	<li><code>dict[i]</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 判断是否存在恰好相差一位的两个词。词数与长度之积不超过 $10^5$，两两比较每位是平方级。
>
> 把每个词的每一位依次换成通配符，得到「忽略该位」的模式。若某模式已在集合中出现，则存在另一词与当前词只在该位不同。哈希集合保证均摊常数查询。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Decide whether two words differ in exactly one position. The total number of characters is at most $10^5$, so pairwise scans are quadratic.
>
> Replace each index of a word by a wildcard to form a pattern that ignores that position. If the pattern is already in a set, another word differs from this one only there. A hash set makes the lookup expected constant time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 dict"]) --> A["枚举忽略位置 pos = 0..m-1，新建集合 patterns"]
    A --> B["遍历每个词 word，将 pos 位替换为 '*' 得模式串"]
    B --> C{"patterns 中已包含该模式串?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| E["将该模式串加入 patterns"]
    E -->|"下一个词"| B
    B -->|"本轮 pos 结束，换下一位"| A
    A -->|"全部位枚举完"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1554 Strings Differ by One Character.js](./1554%20Strings%20Differ%20by%20One%20Character.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/strings-differ-by-one-character/description/
 */

/**
 * @param {string[]} dict
 * @return {boolean}
 */
var differByOne = function(dict) {
  const m = dict[0].length;

  for (let pos = 0; pos < m; pos++) {
    const patterns = new Set();

    for (const word of dict) {
      const pattern = word.slice(0, pos) + '*' + word.slice(pos + 1);

      if (patterns.has(pattern)) {
        return true;
      }

      patterns.add(pattern);
    }
  }

  return false;
};
```

### Go

> 源码：[1554 Strings Differ by One Character.go](./1554%20Strings%20Differ%20by%20One%20Character.go)

```go
// @desc see:https://leetcode.com/problems/strings-differ-by-one-character/description/

func differByOne(dict []string) bool {
	s := make(map[string]bool)
	for _, word := range dict {
		for i := range word {
			t := word[:i] + "*" + word[i+1:]
			if s[t] {
				return true
			}
			s[t] = true
		}
	}
	return false
}
```

### Rust

> 源码：[1554 Strings Differ by One Character.rs](./1554%20Strings%20Differ%20by%20One%20Character.rs)

```rust
// @desc see:https://leetcode.com/problems/strings-differ-by-one-character/description/

use std::collections::HashSet;

impl Solution {
    pub fn differ_by_one(dict: Vec<String>) -> bool {
        let n = dict.len();
        let m = dict[0].len();
        for j in 0..m {
            let mut hs: HashSet<String> = HashSet::new();
            for i in 0..n {
                let left = &dict[i][..j];
                let right = &dict[i][j + 1..];
                if !hs.insert(format!("{}{}", left, right)) {
                    return true;
                }
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1554](https://leetcode.cn/problems/strings-differ-by-one-character/description/) · [LeetCode #1554](https://leetcode.com/problems/strings-differ-by-one-character/description/)。
