# [68. 文本左右对齐 (Text Justification)](https://leetcode.cn/problems/text-justification/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/text-justification/description/) · [LeetCode 英文题面](https://leetcode.com/problems/text-justification/description/) | 源码：[JavaScript](./68%20Text%20Justification.js) · [Go](./68%20Text%20Justification.go) · [Rust](./68%20Text%20Justification.rs)

## 题目描述

<p>给定一个单词数组&nbsp;<code>words</code> 和一个长度&nbsp;<code>maxWidth</code>&nbsp;，重新排版单词，使其成为每行恰好有&nbsp;<code>maxWidth</code>&nbsp;个字符，且左右两端对齐的文本。</p>

<p>你应该使用 “<strong>贪心算法</strong>” 来放置给定的单词；也就是说，尽可能多地往每行中放置单词。必要时可用空格&nbsp;<code>' '</code>&nbsp;填充，使得每行恰好有 <em>maxWidth</em>&nbsp;个字符。</p>

<p>要求尽可能均匀分配单词间的空格数量。如果某一行单词间的空格不能均匀分配，则左侧放置的空格数要多于右侧的空格数。</p>

<p>文本的最后一行应为左对齐，且单词之间不插入<strong>额外的</strong>空格。</p>

<p><strong>注意:</strong></p>

<ul>
	<li>单词是指由非空格字符组成的字符序列。</li>
	<li>每个单词的长度大于 0，小于等于&nbsp;<em>maxWidth</em>。</li>
	<li>输入单词数组 <code>words</code>&nbsp;至少包含一个单词。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入: </strong>words = ["This", "is", "an", "example", "of", "text", "justification."], maxWidth = 16
<strong>输出:</strong>
[
&nbsp; &nbsp;"This &nbsp; &nbsp;is &nbsp; &nbsp;an",
&nbsp; &nbsp;"example &nbsp;of text",
&nbsp; &nbsp;"justification. &nbsp;"
]
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong>words = ["What","must","be","acknowledgment","shall","be"], maxWidth = 16
<strong>输出:</strong>
[
&nbsp; "What &nbsp; must &nbsp; be",
&nbsp; "acknowledgment &nbsp;",
&nbsp; "shall be &nbsp; &nbsp; &nbsp; &nbsp;"
]
<strong>解释: </strong>注意最后一行的格式应为 "shall be    " 而不是 "shall     be",
&nbsp;    因为最后一行应为左对齐，而不是左右两端对齐。       
     第二行同样为左对齐，这是因为这行只包含一个单词。
</pre>

<p><strong>示例&nbsp;3:</strong></p>

<pre>
<strong>输入:</strong>words = ["Science","is","what","we","understand","well","enough","to","explain","to","a","computer.","Art","is","everything","else","we","do"]，maxWidth = 20
<strong>输出:</strong>
[
&nbsp; "Science &nbsp;is &nbsp;what we",
  "understand &nbsp; &nbsp; &nbsp;well",
&nbsp; "enough to explain to",
&nbsp; "a &nbsp;computer. &nbsp;Art is",
&nbsp; "everything &nbsp;else &nbsp;we",
&nbsp; "do &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;"
]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 300</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 20</code></li>
	<li><code>words[i]</code>&nbsp;由小写英文字母和符号组成</li>
	<li><code>1 &lt;= maxWidth &lt;= 100</code></li>
	<li><code>words[i].length &lt;= maxWidth</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 题目要求尽可能多地往每一行放置单词，再用空格补齐到 $\textit{maxWidth}$。单词数不超过 $300$、行宽不超过 $100$，从左到右贪心取词即可，不必回溯。
>
> 复杂度并不构成瓶颈，需要仔细处理的是空格分配：最后一行以及只含一个单词的行必须左对齐；其余行应将多余空格尽量均分，不能均分时左侧间隙多放一格。因此先取出本行能放下的单词，再按是否为末行、单词数是否为 $1$ 分成两种排版。

根据题意模拟即可，注意，如果是最后一行，或者这一行只有一个单词，那么要左对齐，否则要均匀分配空格。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 为所有单词的长度之和。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The first idea is to pack as many words as possible into a line, then pad with spaces. There are at most $300$ words and the width is at most $100$, so a linear scan is enough; no backtracking.
>
> The bottleneck is not runtime but the spacing rules: the last line and a one-word line must be left-aligned; every other line must spread extra spaces as evenly as possible, leftover spaces going to the left gaps first.
>
> So we greedily take the words that fit, then branch on “last line / single word” versus even distribution. Process lines from left to right.

We can simulate the process according to the problem's requirements. Note that if it is the last line, or if there is only one word in the line, then we should align to the left. Otherwise, we should distribute the spaces evenly.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the sum of the lengths of all words.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 与行宽 maxWidth"]) --> A["从词 i 贪心向后取词直至再加一词超宽"]
    A --> B{"本行为末行或仅含 1 个单词?"}
    B -->|"是"| C["词间填 1 个空格, 末尾补齐空格左对齐"]
    B -->|"否"| D["多余空格均分到词间隙, 左侧间隙多放 1 格"]
    C --> E["保存本行排版结果并推进下标 i"]
    D --> E
    E -->|"仍有未排版单词"| A
    E -->|"全部排完"| Z(["返回排版结果列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[68 Text Justification.js](./68%20Text%20Justification.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/text-justification/description/
 */

/**
 * @param {string[]} words
 * @param {number} maxWidth
 * @return {string[]}
 */
var fullJustify = function (words, maxWidth) {
  const result = [];
  let i = 0;
  while (i < words.length) {
    let j = i, lineLen = 0;
    while (j < words.length && lineLen + words[j].length + (j - i) <= maxWidth) lineLen += words[j++].length;
    const gaps = j - i - 1;
    let line = '';
    if (j === words.length || gaps === 0) {
      line = words.slice(i, j).join(' ');
      line += ' '.repeat(maxWidth - line.length);
    } else {
      const space = Math.floor((maxWidth - lineLen) / gaps), extra = (maxWidth - lineLen) % gaps;
      for (let k = i; k < j; k++) {
        line += words[k];
        if (k < j - 1) line += ' '.repeat(space + (k - i < extra ? 1 : 0));
      }
    }
    result.push(line);
    i = j;
  }
  return result;
};
```

### Go

> 源码：[68 Text Justification.go](./68%20Text%20Justification.go)

```go
// @desc see:https://leetcode.com/problems/text-justification/description/

func fullJustify(words []string, maxWidth int) (ans []string) {
	for i, n := 0, len(words); i < n; {
		t := []string{words[i]}
		cnt := len(words[i])
		i++
		for i < n && cnt+1+len(words[i]) <= maxWidth {
			cnt += 1 + len(words[i])
			t = append(t, words[i])
			i++
		}
		if i == n || len(t) == 1 {
			left := strings.Join(t, " ")
			right := strings.Repeat(" ", maxWidth-len(left))
			ans = append(ans, left+right)
			continue
		}
		spaceWidth := maxWidth - (cnt - len(t) + 1)
		w := spaceWidth / (len(t) - 1)
		m := spaceWidth % (len(t) - 1)
		row := strings.Builder{}
		for j, s := range t[:len(t)-1] {
			row.WriteString(s)
			row.WriteString(strings.Repeat(" ", w))
			if j < m {
				row.WriteString(" ")
			}
		}
		row.WriteString(t[len(t)-1])
		ans = append(ans, row.String())
	}
	return
}
```

### Rust

> 源码：[68 Text Justification.rs](./68%20Text%20Justification.rs)

```rust
// @desc see:https://leetcode.com/problems/text-justification/description/

use std::iter;

impl Solution {
    pub fn full_justify(words: Vec<String>, max_width: i32) -> Vec<String> {
        let max_width = max_width as usize;
        let mut result = Vec::new();
        let mut word_iter = words.iter().map(String::as_str).enumerate();
        let (mut i, mut first_word) = word_iter.next().unwrap();
        let mut line = first_word.to_string();
        let mut min_line_length = line.len();

        loop {
            if let Some((j, word)) = word_iter.next() {
                let new_min_line_length = min_line_length + 1 + word.len();

                if new_min_line_length <= max_width {
                    min_line_length = new_min_line_length;
                } else {
                    let gaps = j - i - 1;

                    if gaps == 0 {
                        line.extend(iter::repeat_n(' ', max_width - line.len()));
                    } else {
                        let spaces = max_width - min_line_length + gaps;
                        let narrow_gap = spaces / gaps;
                        let wide_gap = narrow_gap + 1;
                        let (words_1, words_2) = words[i + 1..j].split_at(spaces % gaps);

                        for word in words_1 {
                            line.extend(iter::repeat_n(' ', wide_gap));
                            line.push_str(word);
                        }

                        for word in words_2 {
                            line.extend(iter::repeat_n(' ', narrow_gap));
                            line.push_str(word);
                        }
                    }

                    result.push(line);

                    i = j;
                    first_word = word;
                    line = first_word.to_string();
                    min_line_length = line.len();
                }
            } else {
                for word in &words[i + 1..] {
                    line.push(' ');
                    line.push_str(word);
                }

                line.extend(iter::repeat_n(' ', max_width - line.len()));

                result.push(line);

                break;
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
- 题目来源：[力扣中文 #68](https://leetcode.cn/problems/text-justification/description/) · [LeetCode #68](https://leetcode.com/problems/text-justification/description/)。
