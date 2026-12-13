# [2129. 将标题首字母大写 (Capitalize the Title)](https://leetcode.cn/problems/capitalize-the-title/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/capitalize-the-title/description/) · [LeetCode 英文题面](https://leetcode.com/problems/capitalize-the-title/description/) | 源码：[JavaScript](./2129%20Capitalize%20the%20Title.js) · [Go](./2129%20Capitalize%20the%20Title.go) · [Rust](./2129%20Capitalize%20the%20Title.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>title</code>&nbsp;，它由单个空格连接一个或多个单词组成，每个单词都只包含英文字母。请你按以下规则将每个单词的首字母 <strong>大写</strong>&nbsp;：</p>

<ul>
	<li>如果单词的长度为&nbsp;<code>1</code>&nbsp;或者&nbsp;<code>2</code>&nbsp;，所有字母变成小写。</li>
	<li>否则，将单词首字母大写，剩余字母变成小写。</li>
</ul>

<p>请你返回 <strong>大写后</strong>&nbsp;的<em>&nbsp;</em><code>title</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre><b>输入：</b>title = "capiTalIze tHe titLe"
<b>输出：</b>"Capitalize The Title"
<strong>解释：</strong>
由于所有单词的长度都至少为 3 ，将每个单词首字母大写，剩余字母变为小写。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>title = "First leTTeR of EACH Word"
<b>输出：</b>"First Letter of Each Word"
<strong>解释：</strong>
单词 "of" 长度为 2 ，所以它保持完全小写。
其他单词长度都至少为 3 ，所以其他单词首字母大写，剩余字母小写。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>title = "i lOve leetcode"
<b>输出：</b>"i Love Leetcode"
<strong>解释：</strong>
单词 "i" 长度为 1 ，所以它保留小写。
其他单词长度都至少为 3 ，所以其他单词首字母大写，剩余字母小写。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= title.length &lt;= 100</code></li>
	<li><code>title</code>&nbsp;由单个空格隔开的单词组成，且不含有任何前导或后缀空格。</li>
	<li>每个单词由大写和小写英文字母组成，且都是 <strong>非空</strong>&nbsp;的。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 按空格分词后，长度小于 $3$ 的单词全小写，其余仅首字母大写。规则对每个单词独立，模拟即可。
>
> 先统一 $\texttt{lower}$，再对长词 $\texttt{capitalize}$，最后用空格拼接。
>
> 复杂度与标题长度成线性。

直接模拟，按空格切分字符串，得到每个单词，再按题目转大小写。最后用空格连接每个单词。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $\textit{title}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> After splitting on spaces, words shorter than $3$ become lowercase and longer words are capitalized. The rule is independent per word, so a direct simulation suffices.
>
> Lowercase every token, capitalize those of length at least $3$, and join with spaces.
>
> The cost is linear in the title length.

Directly simulate the process. Split the string by spaces to get each word, then convert each word to the appropriate case as per the problem statement. Finally, join the words with spaces.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{title}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入标题字符串 title"]) --> A["按空格切分 title 为单词列表"]
    A --> B{"当前单词长度小于 3?"}
    B -->|"是"| C["将整个单词转为小写"]
    B -->|"否"| D["首字母转大写, 其余字母转小写"]
    C --> E["用空格拼接全部处理后的单词"]
    D --> E
    E --> Z(["返回格式化后的标题字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2129 Capitalize the Title.js](./2129%20Capitalize%20the%20Title.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/capitalize-the-title/description/
 */

/**
 * @param {string} title
 * @return {string}
 */
function capitalizeTitle(title) {
    return title.split(' ').map((s)=>s.length < 3 ? s.toLowerCase() : s.slice(0, 1).toUpperCase() + s.slice(1).toLowerCase()).join(' ');
}
```

### Go

> 源码：[2129 Capitalize the Title.go](./2129%20Capitalize%20the%20Title.go)

```go
// @desc see:https://leetcode.com/problems/capitalize-the-title/description/

func capitalizeTitle(title string) string {
	title = strings.ToLower(title)
	words := strings.Split(title, " ")
	for i, s := range words {
		if len(s) > 2 {
			words[i] = strings.Title(s)
		}
	}
	return strings.Join(words, " ")
}
```

### Rust

> 源码：[2129 Capitalize the Title.rs](./2129%20Capitalize%20the%20Title.rs)

```rust
// @desc see:https://leetcode.com/problems/capitalize-the-title/description/

impl Solution {
    pub fn capitalize_title(title: String) -> String {
        let mut title = title.into_bytes();
        let mut iter = title.iter_mut();

        'outer: while let Some(c1) = iter.next() {
            if let Some(c2) = iter.next() {
                if *c2 == b' ' {
                    c1.make_ascii_lowercase();
                } else {
                    c2.make_ascii_lowercase();

                    if let Some(c3) = iter.next() {
                        if *c3 == b' ' {
                            c1.make_ascii_lowercase();
                        } else {
                            c1.make_ascii_uppercase();
                            c3.make_ascii_lowercase();

                            loop {
                                if let Some(c) = iter.next() {
                                    if *c == b' ' {
                                        break;
                                    }

                                    c.make_ascii_lowercase();
                                } else {
                                    break 'outer;
                                }
                            }
                        }
                    } else {
                        c1.make_ascii_lowercase();

                        break;
                    }
                }
            } else {
                c1.make_ascii_lowercase();

                break;
            }
        }

        String::from_utf8(title).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2129](https://leetcode.cn/problems/capitalize-the-title/description/) · [LeetCode #2129](https://leetcode.com/problems/capitalize-the-title/description/)。
