# [809. 情感丰富的文字 (Expressive Words)](https://leetcode.cn/problems/expressive-words/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/expressive-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/expressive-words/description/) | 源码：[JavaScript](./809%20Expressive%20Words.js) · [Go](./809%20Expressive%20Words.go) · [Rust](./809%20Expressive%20Words.rs)

## 题目描述

<p>有时候人们会用重复写一些字母来表示额外的感受，比如 <code>"hello" -&gt; "heeellooo"</code>, <code>"hi" -&gt; "hiii"</code>。我们将相邻字母都相同的一串字符定义为相同字母组，例如："h", "eee", "ll", "ooo"。</p>

<p>对于一个给定的字符串 S ，如果另一个单词能够通过将一些字母组扩张从而使其和 S 相同，我们将这个单词定义为可扩张的（stretchy）。扩张操作定义如下：选择一个字母组（包含字母&nbsp;<code>c</code>&nbsp;），然后往其中添加相同的字母&nbsp;<code>c</code>&nbsp;使其长度达到 3 或以上。</p>

<p>例如，以&nbsp;"hello" 为例，我们可以对字母组&nbsp;"o" 扩张得到 "hellooo"，但是无法以同样的方法得到 "helloo" 因为字母组 "oo" 长度小于&nbsp;3。此外，我们可以进行另一种扩张 "ll" -&gt; "lllll" 以获得&nbsp;"helllllooo"。如果&nbsp;<code>s = "helllllooo"</code>，那么查询词&nbsp;"hello" 是可扩张的，因为可以对它执行这两种扩张操作使得&nbsp;<code>query = "hello" -&gt; "hellooo" -&gt;&nbsp;"helllllooo" = s</code>。</p>

<p>输入一组查询单词，输出其中可扩张的单词数量。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong> 
s = "heeellooo"
words = ["hello", "hi", "helo"]
<strong>输出：</strong>1
<strong>解释</strong>：
我们能通过扩张 "hello" 的 "e" 和 "o" 来得到 "heeellooo"。
我们不能通过扩张 "helo" 来得到 "heeellooo" 因为 "ll" 的长度小于 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 100</code></li>
	<li><font color="#c7254e" face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size: 12.6px; background-color: rgb(249, 242, 244);">s</span></font> 和所有在&nbsp;<code>words</code>&nbsp;中的单词都只由小写字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历计数 + 双指针

> **思考**
>
> 伸展要求查询串的连续段只能拉长、且拉长后该段长度至少为 $3$，不能改字母或缩短。 $s$ 与单词都很短，对每个单词做一次双指针对齐即可。
>
> 同步扫描两串的连续段，字母必须相同；若原段更长，或目标段短于 $3$ 却与原段长度不等，则不能伸展。两串同时扫完才算匹配。

我们可以遍历数组 $\textit{words}$，对于数组中的每个单词 $t$，判断 $t$ 是否可以通过扩张得到 $s$，如果可以，那么答案加一。

因此，问题的关键在于判断单词 $t$ 是否可以通过扩张得到 $s$。这里我们通过一个 $\textit{check}(s, t)$ 函数来判断。函数的具体实现逻辑如下：

首先判断 $s$ 和 $t$ 的长度关系，如果 $t$ 的长度大于 $s$，直接返回 $\textit{false}$；否则，我们用双指针 $i$ 和 $j$ 分别指向 $s$ 和 $t$，初始时 $i$ 和 $j$ 的值均为 $0$。

如果 $i$ 和 $j$ 指向的字符不同，那么 $t$ 无法通过扩张得到 $s$，直接返回 $\textit{false}$；否则，我们需要判断 $i$ 指向的字符的连续出现次数 $c_1$ 和 $j$ 指向的字符的连续出现次数 $c_2$ 的关系。如果 $c_1 \lt c_2$ 或者 $c_1 \lt 3$ 并且 $c_1 \neq c_2$，那么 $t$ 无法通过扩张得到 $s$，直接返回 $\textit{false}$；否则，将 $i$ 和 $j$ 分别右移 $c_1$ 和 $c_2$ 次。继续判断。

如果 $i$ 和 $j$ 都到达了字符串的末尾，那么 $t$ 可以通过扩张得到 $s$，返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(nm + \sum_{i=0}^{m-1} w_i)$。其中 $n$ 和 $m$ 分别为字符串 $s$ 和数组 $\textit{words}$ 的长度，而 $w_i$ 为数组 $\textit{words}$ 中第 $i$ 个单词的长度。

## Solution Explanation (English)

### Solution 1: Traversal Counting + Two Pointers

> **Thinking**
>
> Stretching may only lengthen a run, and a lengthened run must have length at least $3$; letters cannot change. Both $s$ and the query words are short, so one two-pointer scan per word is enough.
>
> Align consecutive runs: letters must match, and a longer target run, or a run shorter than $3$ that is not equal, is illegal. Both strings must be consumed together.

We can traverse the array $\textit{words}$, and for each word $t$ in the array, check if $t$ can be expanded to obtain $s$. If it can, increment the answer by one.

Therefore, the key problem is to determine if the word $t$ can be expanded to obtain $s$. We use a function $\textit{check}(s, t)$ to determine this. The implementation logic of the function is as follows:

First, check the length relationship between $s$ and $t$. If the length of $t$ is greater than $s$, return $\textit{false}$ directly. Otherwise, use two pointers $i$ and $j$ to point to $s$ and $t$, respectively, both initially set to $0$.

If the characters pointed to by $i$ and $j$ are different, then $t$ cannot be expanded to obtain $s$, and we return $\textit{false}$. Otherwise, we need to check the relationship between the consecutive occurrence counts of the characters pointed to by $i$ and $j$, denoted as $c_1$ and $c_2$. If $c_1 \lt c_2$ or $c_1 \lt 3$ and $c_1 \neq c_2$, then $t$ cannot be expanded to obtain $s$, and we return $\textit{false}$. Otherwise, move $i$ and $j$ to the right by $c_1$ and $c_2$ times, respectively, and continue checking.

If both $i$ and $j$ reach the end of the strings, then $t$ can be expanded to obtain $s$, and we return $\textit{true}$. Otherwise, we return $\textit{false}$.

The time complexity is $O(nm + \sum_{i=0}^{m-1} w_i)$, where $n$ and $m$ are the lengths of the string $s$ and the array $\textit{words}$, respectively, and $w_i$ is the length of the $i$-th word in the array $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入主串 s 与单词表 words"]) --> A["枚举 word，双指针同步扫 s 与 word 的连续段"]
    A --> B{"当前连续段字母相同?"}
    B -->|"否"| C["该词无法扩张成 s"]
    B -->|"是"| D["统计两段长度 lenS 与 lenW"]
    D --> E{"lenS ≥ lenW 且 (lenS == lenW 或 lenS ≥ 3)?"}
    E -->|"否"| C
    E -->|"是"| F{"两串同时扫描到末尾?"}
    F -->|"否"| A
    F -->|"是"| G["可扩张单词计数 ans + 1"]
    C --> Z(["遍历完 words 后返回 ans"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[809 Expressive Words.js](./809%20Expressive%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/expressive-words/description/
 */

/**
 * @param {string} s
 * @param {string[]} words
 * @return {number}
 */
var expressiveWords = function(s, words) {
  let result = 0;

  for (const word of words) {
    if (verify(s, word)) {
      result++;
    }
  }

  return result;
};

function verify(s, word) {
  let i = 0;
  let j = 0;

  while (i < s.length && j < word.length) {
    if (s[i] !== word[j]) return false;

    const char = s[i];
    let sCount = 0;

    while (i < s.length && s[i] === char) {
      sCount++;
      i++;
    }

    let wordCount = 0;

    while (j < word.length && word[j] === char) {
      wordCount++;
      j++;
    }

    if (wordCount > sCount) return false;
    if (sCount > wordCount && sCount < 3) return false;
  }

  return i === s.length && j === word.length;
}
```

### Go

> 源码：[809 Expressive Words.go](./809%20Expressive%20Words.go)

```go
// @desc see:https://leetcode.com/problems/expressive-words/description/

func expressiveWords(s string, words []string) (ans int) {
	check := func(s, t string) bool {
		m, n := len(s), len(t)
		if n > m {
			return false
		}
		i, j := 0, 0
		for i < m && j < n {
			if s[i] != t[j] {
				return false
			}
			k := i
			for k < m && s[k] == s[i] {
				k++
			}
			c1 := k - i
			i, k = k, j
			for k < n && t[k] == t[j] {
				k++
			}
			c2 := k - j
			j = k
			if c1 < c2 || (c1 != c2 && c1 < 3) {
				return false
			}
		}
		return i == m && j == n
	}
	for _, t := range words {
		if check(s, t) {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[809 Expressive Words.rs](./809%20Expressive%20Words.rs)

```rust
// @desc see:https://leetcode.com/problems/expressive-words/description/

use std::{iter, mem};

impl Solution {
    fn iter_groups(s: &[u8]) -> impl Iterator<Item = (u8, u8)> + '_ {
        let mut base_iter = s.iter();
        let mut prev = *base_iter.next().unwrap();
        let mut length = 1;

        iter::from_fn(move || {
            if length == 0 {
                None
            } else {
                loop {
                    if let Some(&c) = base_iter.next() {
                        if c == prev {
                            length += 1;
                        } else {
                            return Some((mem::replace(&mut prev, c), mem::replace(&mut length, 1)));
                        }
                    } else {
                        return Some((prev, mem::replace(&mut length, 0)));
                    }
                }
            }
        })
    }

    pub fn expressive_words(s: String, words: Vec<String>) -> i32 {
        let s_groups = Self::iter_groups(s.as_bytes()).collect::<Vec<_>>();
        let mut result = 0;

        for word in &words {
            let mut base_iter = s_groups.iter();
            let mut word_iter = Self::iter_groups(word.as_bytes());

            loop {
                match (base_iter.next(), word_iter.next()) {
                    (None, None) => {
                        result += 1;

                        break;
                    }
                    (None, Some(_)) | (Some(_), None) => break,
                    (Some(&(base_letter, base_count)), Some((word_letter, word_count))) => {
                        if base_letter != word_letter {
                            break;
                        }

                        if base_count < 3 {
                            if base_count != word_count {
                                break;
                            }
                        } else if base_count < word_count {
                            break;
                        }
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
- 题目来源：[力扣中文 #809](https://leetcode.cn/problems/expressive-words/description/) · [LeetCode #809](https://leetcode.com/problems/expressive-words/description/)。
