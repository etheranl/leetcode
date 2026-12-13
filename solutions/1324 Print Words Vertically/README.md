# [1324. 竖直打印单词 (Print Words Vertically)](https://leetcode.cn/problems/print-words-vertically/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/print-words-vertically/description/) · [LeetCode 英文题面](https://leetcode.com/problems/print-words-vertically/description/) | 源码：[JavaScript](./1324%20Print%20Words%20Vertically.js) · [Go](./1324%20Print%20Words%20Vertically.go) · [Rust](./1324%20Print%20Words%20Vertically.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>。请你按照单词在 <code>s</code> 中的出现顺序将它们全部竖直返回。<br>
单词应该以字符串列表的形式返回，必要时用空格补位，但输出尾部的空格需要删除（不允许尾随空格）。<br>
每个单词只能放在一列上，每一列中也只能有一个单词。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;HOW ARE YOU&quot;
<strong>输出：</strong>[&quot;HAY&quot;,&quot;ORO&quot;,&quot;WEU&quot;]
<strong>解释：</strong>每个单词都应该竖直打印。 
 &quot;HAY&quot;
&nbsp;&quot;ORO&quot;
&nbsp;&quot;WEU&quot;
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;TO BE OR NOT TO BE&quot;
<strong>输出：</strong>[&quot;TBONTB&quot;,&quot;OEROOE&quot;,&quot;   T&quot;]
<strong>解释：</strong>题目允许使用空格补位，但不允许输出末尾出现空格。
&quot;TBONTB&quot;
&quot;OEROOE&quot;
&quot;   T&quot;
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;CONTEST IS COMING&quot;
<strong>输出：</strong>[&quot;CIC&quot;,&quot;OSO&quot;,&quot;N M&quot;,&quot;T I&quot;,&quot;E N&quot;,&quot;S G&quot;,&quot;T&quot;]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 200</code></li>
	<li><code>s</code>&nbsp;仅含大写英文字母。</li>
	<li>题目数据保证两个单词之间只有一个空格。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 按列读取空格分词后的单词，列宽为最长词长，较短词用空格补齐，且每列末尾空格要删掉。先求出最大长度 $n$，再对列号 $j$ 收集各词第 $j$ 个字符（越界则为空格），从末尾弹出空格后拼成一行。

我们先将字符串 $s$ 按空格分割成单词数组 $\textit{words}$，然后遍历单词数组，找出最长的单词长度 $n$。

接下来我们从第 $1$ 到第 $n$ 个字符，分别从单词数组中取出对应的字符，如果当前单词长度不足，则用空格补齐，放到一个字符串 $t$ 中。最后将 $t$ 去掉末尾的空格，加入答案数组中即可。

时间复杂度 $O(m)$，空间复杂度 $O(m)$。其中 $m$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Words are read column-wise after a split; the height is the longest word, shorter words are padded, and trailing spaces on each column are removed. After computing that length $n$, column $j$ gathers the $j$-th character of every word (or a space), then pops trailing spaces before joining.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["按空白字符分割成单词列表 words"]
    A --> B["遍历每个单词的每个字符 (i, j)"]
    B --> C["若第 j 列长度不足 i, 用空格 padStart 补齐"]
    C --> D["将当前字母追加到结果第 j 行"]
    D --> E{"遍历完所有字符?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回竖直单词数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1324 Print Words Vertically.js](./1324%20Print%20Words%20Vertically.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/print-words-vertically/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
var printVertically = function(s) {
  const result = [];
  s.split(/\s+/).forEach((word, i) => word.split('').forEach((letter, j) => {
    result[j] = result[j] || '';
    result[j] += letter.padStart(i - result[j].length + 1, ' ');
  }));
  return result;
};
```

### Go

> 源码：[1324 Print Words Vertically.go](./1324%20Print%20Words%20Vertically.go)

```go
// @desc see:https://leetcode.com/problems/print-words-vertically/description/

func printVertically(s string) (ans []string) {
	words := strings.Split(s, " ")
	n := 0
	for _, w := range words {
		n = max(n, len(w))
	}
	for j := 0; j < n; j++ {
		t := []byte{}
		for _, w := range words {
			if j < len(w) {
				t = append(t, w[j])
			} else {
				t = append(t, ' ')
			}
		}
		for len(t) > 0 && t[len(t)-1] == ' ' {
			t = t[:len(t)-1]
		}
		ans = append(ans, string(t))
	}
	return
}
```

### Rust

> 源码：[1324 Print Words Vertically.rs](./1324%20Print%20Words%20Vertically.rs)

```rust
// @desc see:https://leetcode.com/problems/print-words-vertically/description/

use std::iter;

impl Solution {
    pub fn print_vertically(s: String) -> Vec<String> {
        let mut result = Vec::new();

        for (i, word) in s.split(' ').enumerate() {
            result.extend(iter::repeat_with(String::new).take(word.len().saturating_sub(result.len())));

            for (row, c) in result.iter_mut().zip(word.bytes()) {
                row.extend(iter::repeat_n(' ', i.saturating_sub(row.len())));
                row.push(char::from(c));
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
- 题目来源：[力扣中文 #1324](https://leetcode.cn/problems/print-words-vertically/description/) · [LeetCode #1324](https://leetcode.com/problems/print-words-vertically/description/)。
