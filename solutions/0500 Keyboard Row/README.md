# [500. 键盘行 (Keyboard Row)](https://leetcode.cn/problems/keyboard-row/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/keyboard-row/description/) · [LeetCode 英文题面](https://leetcode.com/problems/keyboard-row/description/) | 源码：[JavaScript](./500%20Keyboard%20Row.js) · [Go](./500%20Keyboard%20Row.go) · [Rust](./500%20Keyboard%20Row.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code> ，只返回可以使用在 <strong>美式键盘</strong> 同一行的字母打印出来的单词。键盘如下图所示。</p>

<p><strong>请注意</strong>，字符串&nbsp;<strong>不区分大小写</strong>，相同字母的大小写形式都被视为在同一行<strong>。</strong></p>

<p><strong>美式键盘</strong> 中：</p>

<ul>
	<li>第一行由字符 <code>"qwertyuiop"</code> 组成。</li>
	<li>第二行由字符 <code>"asdfghjkl"</code> 组成。</li>
	<li>第三行由字符 <code>"zxcvbnm"</code> 组成。</li>
</ul>

<p><img alt="American keyboard" src="./images/keyboard.png" style="width: 100%; max-width: 600px" /></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">words = ["Hello","Alaska","Dad","Peace"]</span></p>

<p><b>输出：</b><span class="example-io">["Alaska","Dad"]</span></p>

<p><strong>解释：</strong></p>

<p>由于不区分大小写，<code>"a"</code> 和&nbsp;<code>"A"</code> 都在美式键盘的第二行。</p>
</div>

<p><strong>示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>words = ["omk"]</span></p>

<p><span class="example-io"><b>输出：</b>[]</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">words = ["adsdf","sfd"]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">["adsdf","sfd"]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 20</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 100</code></li>
	<li><code>words[i]</code> 由英文字母（小写和大写字母）组成</li>
</ul>

## 解题思路（中文）

### 方法一：集合判断

> **思考**
>
> 若逐行扫描每个单词的每个字母，并与三行键盘字符比对，总代价与字母数成正比，在本题规模下可行。反复对同一行做成员判断，会把行内字符集构造多次。
>
> 注意到判定只依赖「字母集合是否落在某一行」，与字母顺序无关。为此把三行做成集合，将单词转成小写后取集合，再判断是否为某一行的子集。一次遍历即可筛出全部合法单词。

把三行键盘分别做成集合。对每个单词，把它的字母集合与三行比较，若是其中某一行的子集，则加入答案。

时间复杂度 $O(L)$，空间复杂度 $O(C)$。其中 $L$ 为所有字符串的长度之和；而 $C$ 为字符集的大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Set Check

> **Thinking**
>
> Checking every letter of every word against the three keyboard rows costs linear time in the total number of letters, which the constraints allow. Rebuilding a row's character set on each query repeats the same work.
>
> The verdict depends only on whether a word's letters lie on a single row, not on their order. Store the three rows as sets, lowercase the word, and test subset. One pass collects every valid word.

Put the three keyboard rows into sets. For each word, if its letter set is a subset of one row, add it to the answer.

The time complexity is $O(L)$, and the space complexity is $O(C)$, where $L$ is the total length of all words and $C$ is the size of the alphabet ($C = 26$ here).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词列表 words"]) --> A["预处理三行键盘字符集合 rows"]
    A --> B["遍历单词并转小写, 查询首字母所在行号 row"]
    B --> C{"单词所有字母均属于该行?"}
    C -->|"是"| D["将该原单词保留加入结果集"]
    C -->|"否"| E["跳过当前单词处理下一项"]
    D --> F(["遍历完成返回符合条件的单词列表"])
    E --> F
```

## 代码实现 / Implementation

### JavaScript

> 源码：[500 Keyboard Row.js](./500%20Keyboard%20Row.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/keyboard-row/description/
 */

/**
 * @param {string[]} words
 * @return {string[]}
 */
var findWords = function (words) {
  const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
  const rowOf = (ch) => rows.findIndex((row) => row.includes(ch));
  return words.filter((word) => {
    const lower = word.toLowerCase(), row = rowOf(lower[0]);
    return [...lower].every((ch) => rowOf(ch) === row);
  });
};
```

### Go

> 源码：[500 Keyboard Row.go](./500%20Keyboard%20Row.go)

```go
// @desc see:https://leetcode.com/problems/keyboard-row/description/

func findWords(words []string) (ans []string) {
	s := "12210111011122000010020202"
	for _, w := range words {
		x := s[unicode.ToLower(rune(w[0]))-'a']
		ok := true
		for _, c := range w[1:] {
			if s[unicode.ToLower(c)-'a'] != x {
				ok = false
				break
			}
		}
		if ok {
			ans = append(ans, w)
		}
	}
	return
}
```

### Rust

> 源码：[500 Keyboard Row.rs](./500%20Keyboard%20Row.rs)

```rust
// @desc see:https://leetcode.com/problems/keyboard-row/description/

impl Solution {
    fn get_row(c: u8) -> u8 {
        match c {
            b'Z' | b'X' | b'C' | b'V' | b'B' | b'N' | b'M' | b'z' | b'x' | b'c' | b'v' | b'b' | b'n' | b'm' => 3,
            b'A' | b'S' | b'D' | b'F' | b'G' | b'H' | b'J' | b'K' | b'L' | b'a' | b's' | b'd' | b'f' | b'g' | b'h'
            | b'j' | b'k' | b'l' => 2,
            _ => 0,
        }
    }

    pub fn find_words(words: Vec<String>) -> Vec<String> {
        let mut words = words;

        words.retain(|word| {
            let (&first, rest) = word.as_bytes().split_first().unwrap();
            let row = Self::get_row(first);

            rest.iter().all(|&c| Self::get_row(c) == row)
        });

        words
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #500](https://leetcode.cn/problems/keyboard-row/description/) · [LeetCode #500](https://leetcode.com/problems/keyboard-row/description/)。
