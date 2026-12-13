# [804. 唯一摩尔斯密码词 (Unique Morse Code Words)](https://leetcode.cn/problems/unique-morse-code-words/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-morse-code-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-morse-code-words/description/) | 源码：[JavaScript](./804%20Unique%20Morse%20Code%20Words.js) · [Go](./804%20Unique%20Morse%20Code%20Words.go) · [Rust](./804%20Unique%20Morse%20Code%20Words.rs)

## 题目描述

<p>国际摩尔斯密码定义一种标准编码方式，将每个字母对应于一个由一系列点和短线组成的字符串，&nbsp;比如:</p>

<ul>
	<li><code>'a'</code> 对应 <code>".-"</code> ，</li>
	<li><code>'b'</code> 对应 <code>"-..."</code> ，</li>
	<li><code>'c'</code> 对应 <code>"-.-."</code> ，以此类推。</li>
</ul>

<p>为了方便，所有 <code>26</code> 个英文字母的摩尔斯密码表如下：</p>

<pre>
[".-","-...","-.-.","-..",".","..-.","--.","....","..",".---","-.-",".-..","--","-.","---",".--.","--.-",".-.","...","-","..-","...-",".--","-..-","-.--","--.."]</pre>

<p>给你一个字符串数组 <code>words</code> ，每个单词可以写成每个字母对应摩尔斯密码的组合。</p>

<ul>
	<li>例如，<code>"cab"</code> 可以写成 <code>"-.-..--..."</code> ，(即 <code>"-.-."</code> + <code>".-"</code> + <code>"-..."</code> 字符串的结合)。我们将这样一个连接过程称作 <strong>单词翻译</strong> 。</li>
</ul>

<p>对<strong> </strong><code>words</code> 中所有单词进行单词翻译，返回不同 <strong>单词翻译</strong> 的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> words = ["gin", "zen", "gig", "msg"]
<strong>输出:</strong> 2
<strong>解释: </strong>
各单词翻译如下:
"gin" -&gt; "--...-."
"zen" -&gt; "--...-."
"gig" -&gt; "--...--."
"msg" -&gt; "--...--."

共有 2 种不同翻译, "--...-." 和 "--...--.".
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["a"]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 12</code></li>
	<li><code>words[i]</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 每个单词按字母表映射成摩尔斯串后，需要统计有多少种不同编码。 $\textit{words}$ 至多 $100$ 个、长度不超过 $12$，直接变换即可。
>
> 用集合存放变换结果，最后取集合大小。无需比较原词，编码相同即视为同一种变换。

将 words 所有单词翻译成对应的摩尔斯密码，加入到哈希表中，最后返回哈希表的 size。

时间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each word maps letter-wise to a Morse string; we only need how many distinct encodings appear. With at most $100$ words of length $\le 12$, a direct transform is enough.
>
> Store the encodings in a set and return its size. Words that share an encoding count as one transformation.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words"]) --> A["初始化结果集合 set 与 26 字母摩尔斯表"]
    A --> B["遍历单词并逐字母拼接对应的摩尔斯串"]
    B --> C["将拼接结果加入哈希集合 set 去重"]
    C --> D{"全部单词转换完成?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回不同编码数量 set.size"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[804 Unique Morse Code Words.js](./804%20Unique%20Morse%20Code%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-morse-code-words/description/
 */

const codes = [
    '.-',
    '-...',
    '-.-.',
    '-..',
    '.',
    '..-.',
    '--.',
    '....',
    '..',
    '.---',
    '-.-',
    '.-..',
    '--',
    '-.',
    '---',
    '.--.',
    '--.-',
    '.-.',
    '...',
    '-',
    '..-',
    '...-',
    '.--',
    '-..-',
    '-.--',
    '--..'
];
/**
 * @param {string[]} words
 * @return {number}
 */
function uniqueMorseRepresentations(words) {
    return new Set(words.map((word)=>{
        return word.split('').map((c)=>codes[c.charCodeAt(0) - 'a'.charCodeAt(0)]).join('');
    })).size;
}
```

### Go

> 源码：[804 Unique Morse Code Words.go](./804%20Unique%20Morse%20Code%20Words.go)

```go
// @desc see:https://leetcode.com/problems/unique-morse-code-words/description/

func uniqueMorseRepresentations(words []string) int {
	codes := []string{".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..", "--", "-.",
		"---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."}
	s := make(map[string]bool)
	for _, word := range words {
		t := &strings.Builder{}
		for _, c := range word {
			t.WriteString(codes[c-'a'])
		}
		s[t.String()] = true
	}
	return len(s)
}
```

### Rust

> 源码：[804 Unique Morse Code Words.rs](./804%20Unique%20Morse%20Code%20Words.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-morse-code-words/description/

use std::collections::HashSet;
impl Solution {
    pub fn unique_morse_representations(words: Vec<String>) -> i32 {
        const codes: [&str; 26] = [
            ".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..",
            "--", "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-",
            "-.--", "--..",
        ];
        words
            .iter()
            .map(|word| {
                word.as_bytes()
                    .iter()
                    .map(|v| codes[(v - b'a') as usize])
                    .collect::<String>()
            })
            .collect::<HashSet<String>>()
            .len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #804](https://leetcode.cn/problems/unique-morse-code-words/description/) · [LeetCode #804](https://leetcode.com/problems/unique-morse-code-words/description/)。
