# [3582. 为视频标题生成标签 (Generate Tag for Video Caption)](https://leetcode.cn/problems/generate-tag-for-video-caption/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/generate-tag-for-video-caption/description/) · [LeetCode 英文题面](https://leetcode.com/problems/generate-tag-for-video-caption/description/) | 源码：[JavaScript](./3582%20Generate%20Tag%20for%20Video%20Caption.js) · [Go](./3582%20Generate%20Tag%20for%20Video%20Caption.go) · [Rust](./3582%20Generate%20Tag%20for%20Video%20Caption.rs)

## 题目描述

<p>给你一个字符串 <code><font face="monospace">caption</font></code>，表示一个视频的标题。</p>

<p>需要按照以下步骤&nbsp;<strong>按顺序&nbsp;</strong>生成一个视频的&nbsp;<strong>有效标签&nbsp;</strong>：</p>

<ol>
	<li>
	<p>将 <strong>所有单词&nbsp;</strong>组合为单个&nbsp;<strong>驼峰命名字符串</strong> ，并在前面加上 <code>'#'</code>。<strong>驼峰命名字符串&nbsp;</strong>指的是除第一个单词外，其余单词的首字母大写，且每个单词的首字母之后的字符必须是小写。</p>
	</li>
	<li>
	<p><b>移除&nbsp;</b>所有不是英文字母的字符，但<strong> 保留&nbsp;</strong>第一个字符 <code>'#'</code>。</p>
	</li>
	<li>
	<p>将结果&nbsp;<strong>截断&nbsp;</strong>为最多 100 个字符。</p>
	</li>
</ol>

<p>对 <code>caption</code> 执行上述操作后，返回生成的&nbsp;<strong>标签&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">caption = "Leetcode daily streak achieved"</span></p>

<p><strong>输出：</strong> <span class="example-io">"#leetcodeDailyStreakAchieved"</span></p>

<p><strong>解释：</strong></p>

<p>除了 <code>"leetcode"</code> 以外的所有单词的首字母需要大写。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">caption = "can I Go There"</span></p>

<p><strong>输出：</strong> <span class="example-io">"#canIGoThere"</span></p>

<p><strong>解释：</strong></p>

<p>除了 <code>"can"</code> 以外的所有单词的首字母需要大写。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">caption = "hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh"</span></p>

<p><strong>输出：</strong> <span class="example-io">"#hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh"</span></p>

<p><strong>解释：</strong></p>

<p>由于第一个单词长度为 101，因此需要从单词末尾截去最后两个字符。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= caption.length &lt;= 150</code></li>
	<li><code>caption</code> 仅由英文字母和 <code>' '</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 标签是 `#` 加驼峰：首词全小写，其后每个词首字母大写，总长至多 $100$。按空白分词后 `capitalize`，再把首词改小写，拼接并截到 $99$ 个字母（加上 `#` 为 $100$）。
>
> 空标题则只有 `#`。一次分词即可。

我们首先将标题字符串分割成单词，然后对每个单词进行处理。第一个单词需要全部小写，后续的单词首字母大写，其余部分小写。接着，我们将所有处理后的单词连接起来，并在前面加上 `#` 符号。最后，如果生成的标签长度超过 100 个字符，则截断为前 100 个字符。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是标题字符串的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The tag is `#` plus camel case: the first word lowercased, later words capitalized, total length at most $100$. Split on whitespace, `capitalize` each word, lower the first, join, and keep $99$ letters after `#`.
>
> An empty caption yields `#` alone. One split is enough.

We first split the title string into words, then process each word. The first word should be all lowercase, while for the subsequent words, the first letter is capitalized and the rest are lowercase. Next, we concatenate all the processed words and add a # symbol at the beginning. Finally, if the generated tag exceeds 100 characters in length, we truncate it to the first 100 characters.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the title string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入标题字符串 caption"]) --> A["去除首尾空白并按空白符拆分为单词列表"]
    A --> B["初始化结果 ans = #"]
    B --> C["遍历单词转小写"]
    C --> D{"是否为第 0 个单词?"}
    D -->|"是"| E["全小写直接拼接到 ans"]
    D -->|"否"| F["首字母转大写后拼接"]
    E --> G["拼接后截断至最多 100 字符"]
    F --> G
    G --> Z(["返回标签字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3582 Generate Tag for Video Caption.js](./3582%20Generate%20Tag%20for%20Video%20Caption.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/generate-tag-for-video-caption/description/
 */

/**
 * @param {string} caption
 * @return {string}
 */
function generateTag(caption) {
    const words = caption.trim().split(/\s+/);
    let ans = '#';
    for(let i = 0; i < words.length; i++){
        const word = words[i].toLowerCase();
        if (i === 0) {
            ans += word;
        } else {
            ans += word.charAt(0).toUpperCase() + word.slice(1);
        }
        if (ans.length >= 100) {
            ans = ans.slice(0, 100);
            break;
        }
    }
    return ans;
}
```

### Go

> 源码：[3582 Generate Tag for Video Caption.go](./3582%20Generate%20Tag%20for%20Video%20Caption.go)

```go
// @desc see:https://leetcode.com/problems/generate-tag-for-video-caption/description/

func generateTag(caption string) string {
	words := strings.Fields(caption)
	var builder strings.Builder
	builder.WriteString("#")

	for i, word := range words {
		word = strings.ToLower(word)
		if i == 0 {
			builder.WriteString(word)
		} else {
			runes := []rune(word)
			if len(runes) > 0 {
				runes[0] = unicode.ToUpper(runes[0])
			}
			builder.WriteString(string(runes))
		}
		if builder.Len() >= 100 {
			break
		}
	}

	ans := builder.String()
	if len(ans) > 100 {
		ans = ans[:100]
	}
	return ans
}
```

### Rust

> 源码：[3582 Generate Tag for Video Caption.rs](./3582%20Generate%20Tag%20for%20Video%20Caption.rs)

```rust
// @desc see:https://leetcode.com/problems/generate-tag-for-video-caption/description/

impl Solution {
    pub fn generate_tag(caption: String) -> String {
        let mut result = caption.into_bytes();
        let mut i = 0;
        let mut retained = 0;
        let mut is_first_word = true;

        'outer: while let Some(&c) = result.get(i) {
            i += 1;

            if c != b' ' {
                result[retained] = if is_first_word {
                    is_first_word = false;

                    c.to_ascii_lowercase()
                } else {
                    c.to_ascii_uppercase()
                };

                retained += 1;

                if retained == 99 {
                    break;
                }

                loop {
                    if let Some(&c) = result.get(i) {
                        i += 1;

                        if c == b' ' {
                            break;
                        }

                        result[retained] = c.to_ascii_lowercase();
                        retained += 1;

                        if retained == 99 {
                            break 'outer;
                        }
                    } else {
                        break 'outer;
                    }
                }
            }
        }

        result.truncate(retained);
        result.insert(0, b'#');

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3582](https://leetcode.cn/problems/generate-tag-for-video-caption/description/) · [LeetCode #3582](https://leetcode.com/problems/generate-tag-for-video-caption/description/)。
