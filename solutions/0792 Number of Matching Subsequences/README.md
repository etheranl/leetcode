# [792. 匹配子序列的单词数 (Number of Matching Subsequences)](https://leetcode.cn/problems/number-of-matching-subsequences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`哈希表`、`字符串`、`二分查找`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-matching-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-matching-subsequences/description/) | 源码：[JavaScript](./792%20Number%20of%20Matching%20Subsequences.js) · [Go](./792%20Number%20of%20Matching%20Subsequences.go) · [Rust](./792%20Number%20of%20Matching%20Subsequences.rs)

## 题目描述

<p>给定字符串 <code>s</code>&nbsp;和字符串数组&nbsp;<code>words</code>, 返回&nbsp;&nbsp;<em><code>words[i]</code>&nbsp;中是<code>s</code>的子序列的单词个数</em>&nbsp;。</p>

<p>字符串的 <strong>子序列</strong> 是从原始字符串中生成的新字符串，可以从中删去一些字符(可以是none)，而不改变其余字符的相对顺序。</p>

<ul>
	<li>例如， <code>“ace”</code> 是 <code>“abcde”</code> 的子序列。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> s = "abcde", words = ["a","bb","acd","ace"]
<strong>输出:</strong> 3
<strong>解释:</strong> 有三个是&nbsp;s 的子序列的单词: "a", "acd", "ace"。
</pre>

<p><strong>Example 2:</strong></p>

<pre>
<strong>输入: </strong>s = "dsahjpjauf", words = ["ahjpjau","ja","ahbwzgqnuk","tnmlanowax"]
<strong>输出:</strong> 2
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= words.length &lt;= 5000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 50</code></li>
	<li><code>words[i]</code>和 <font color="#c7254e" face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size: 12.6px; background-color: rgb(249, 242, 244);">s</span></font>&nbsp;都只由小写字母组成。</li>
</ul>
<span style="display:block"><span style="height:0px"><span style="position:absolute">​​​​</span></span></span>

## 解题思路（中文）

### 方法一：分桶

> **思考**
>
> $s$ 长 $5\times 10^4$，对每个词在 $s$ 上双指针可能反复扫 $s$。把词按「下一个待匹配字母」分到 $26$ 个桶，扫 $s$ 时只推进当前字母的桶。
>
> 词匹配完则计数，否则把剩余后缀丢进新首字母的桶。每个词的每个字符只处理一次。

题目中字符串 $s$ 的数据规模最高达到 $5 \times 10^4$，如果暴力枚举 $\textit{words}$ 中的每个字符串 $w$，判断其是否为 $s$ 的子序列，很有可能会超时。

我们不妨将 $\textit{words}$ 中的所有单词根据首字母来分桶，即：把所有单词按照首字母分到 $26$ 个桶中，每个桶中存储的是所有以该字母开头的所有单词。

比如对于 `words = ["a", "bb", "acd", "ace"]`，我们得到以下的分桶结果：

```text
a: ["a", "acd", "ace"]
b: ["bb"]
```

然后我们从 $s$ 的第一个字符开始遍历，假设当前字符为 `'a'`，我们从 `'a'` 开头的桶中取出所有单词。对于取出的每个单词，如果此时单词长度为 $1$，说明该单词已经匹配完毕，我们将答案加 $1$；否则我们将单词的首字母去掉，然后放入下一个字母开头的桶中，比如对于单词 `"acd"`，去掉首字母 `'a'` 后，我们将其放入 `'c'` 开头的桶中。这一轮结束后，分桶结果变为：

```text
c: ["cd", "ce"]
b: ["bb"]
```

遍历完 $s$ 后，我们就得到了答案。

实际上，每个桶可以只存储单词的下标 $i$ 以及该单词当前匹配到的位置 $j$，这样可以节省空间。

时间复杂度 $O(n + \sum_{i=0}^{m-1} |w_i|)$，空间复杂度 $O(m)$。其中 $n$ 和 $m$ 分别为 $s$ 和 $\textit{words}$ 的长度，而 $|w_i|$ 为 $\textit{words}[i]$ 的长度。

## Solution Explanation (English)

### Solution 1: Bucketing

> **Thinking**
>
> $|s|\le 5\times 10^4$; a pointer scan per word rereads $s$. Bucket words by their next needed letter and, while scanning $s$, advance only that bucket.
>
> A finished word counts; otherwise the remainder goes to the bucket of its new head. Each character of each word is handled once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入串 s 与单词数组 words"]) --> A["按首字母将各单词指针放入 26 个桶"]
    A --> B["从左到右遍历 s 的每个字符 c"]
    B --> C["取出桶 c 中所有待匹配项并清空该桶"]
    C --> D{"指针后移后到达单词末尾?"}
    D -->|"是"| E["匹配成功数 ans + 1"]
    D -->|"否"| F["按新待匹配字符放入对应字母桶"]
    E --> G{"s 扫描完毕?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[792 Number of Matching Subsequences.js](./792%20Number%20of%20Matching%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-matching-subsequences/description/
 */

/**
 * @param {string} s
 * @param {string[]} words
 * @return {number}
 */
var numMatchingSubseq = function(s, words) {
  const charMap = new Map();

  for (let i = 0; i < 26; i++) {
    const char = String.fromCharCode(97 + i);
    charMap.set(char, []);
  }

  for (const word of words) {
    const firstChar = word[0];
    const wordInfo = { word, index: 0 };
    charMap.get(firstChar).push(wordInfo);
  }

  let count = 0;

  for (const char of s) {
    const bucket = charMap.get(char);
    charMap.set(char, []);

    for (const wordInfo of bucket) {
      wordInfo.index++;

      if (wordInfo.index === wordInfo.word.length) {
        count++;
      } else {
        const nextChar = wordInfo.word[wordInfo.index];
        charMap.get(nextChar).push(wordInfo);
      }
    }
  }

  return count;
};
```

### Go

> 源码：[792 Number of Matching Subsequences.go](./792%20Number%20of%20Matching%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/number-of-matching-subsequences/description/

func numMatchingSubseq(s string, words []string) (ans int) {
	d := [26][]string{}
	for _, w := range words {
		d[w[0]-'a'] = append(d[w[0]-'a'], w)
	}
	for _, c := range s {
		q := d[c-'a']
		d[c-'a'] = nil
		for _, t := range q {
			if len(t) == 1 {
				ans++
			} else {
				d[t[1]-'a'] = append(d[t[1]-'a'], t[1:])
			}
		}
	}
	return
}
```

### Rust

> 源码：[792 Number of Matching Subsequences.rs](./792%20Number%20of%20Matching%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-matching-subsequences/description/

use std::collections::VecDeque;

impl Solution {
    pub fn num_matching_subseq(s: String, words: Vec<String>) -> i32 {
        let mut queues = [
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
            VecDeque::new(),
        ];

        for word in &words {
            let mut iter = word.bytes();
            let first = iter.next().unwrap();

            queues[usize::from(first) - usize::from(b'a')].push_back(iter);
        }

        let max_result = words.len() as i32;
        let mut result = 0;

        for c in s.bytes() {
            let queue_index = usize::from(c) - usize::from(b'a');

            for _ in 0..queues[queue_index].len() {
                let mut iter = queues[queue_index].pop_front().unwrap();

                if let Some(first) = iter.next() {
                    queues[usize::from(first) - usize::from(b'a')].push_back(iter);
                } else {
                    result += 1;

                    if result == max_result {
                        return result;
                    }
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
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #792](https://leetcode.cn/problems/number-of-matching-subsequences/description/) · [LeetCode #792](https://leetcode.com/problems/number-of-matching-subsequences/description/)。
