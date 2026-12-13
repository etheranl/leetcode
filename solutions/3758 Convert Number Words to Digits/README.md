# [3758. 将数字词转换为数字 (Convert Number Words to Digits) 🔒](https://leetcode.cn/problems/convert-number-words-to-digits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-number-words-to-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-number-words-to-digits/description/) | 源码：[JavaScript](./3758%20Convert%20Number%20Words%20to%20Digits.js) · [Go](./3758%20Convert%20Number%20Words%20to%20Digits.go) · [Rust](./3758%20Convert%20Number%20Words%20to%20Digits.rs)

## 题目描述

<p>给定一个由小写英文字母组成的字符串&nbsp;<code>s</code>。<code>s</code> 可能包含表示数字 0 到 9 的 <strong>有效连续</strong> 英文单词，没有空格。</p>

<p>你的任务是 <strong>按顺序</strong> 提取 <strong>每个</strong> 有效的数字词，并将其转换为相应的数字，生成一个数字字符串。</p>

<p>从左往右解析&nbsp;<code>s</code>。在每个位置：</p>

<ul>
	<li>如果当前位置有一个有效的数字单词，将其对应的数字添加到结果中，并将位置向前移动该单词的长度。</li>
	<li>否则，跳过 <strong>恰好</strong> 一个字符，继续解析。</li>
</ul>

<p>返回结果数字字符串。如果没有找到数字单词，返回空字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "onefourthree"</span></p>

<p><span class="example-io"><b>输出：</b>"143"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从左到右解析，提取有效的数字词 "one"，"four"，"three"。</li>
	<li>他们映射到数字 1，4，3。因此，最终结果是&nbsp;<code>"143"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "ninexsix"</span></p>

<p><span class="example-io"><b>输出：</b>"96"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>子字符串&nbsp;<code>"nine"</code>&nbsp;是一个合法的数字词，映射到 9。</li>
	<li>字符&nbsp;<code>"x"</code>&nbsp;没有对应任何有效数字词的前缀，被跳过。</li>
	<li>然后，子字符串&nbsp;<code>"six"</code>&nbsp;是一个有效的数字词并且被映射到 6，所以最后结果是&nbsp;<code>"96"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "zeero"</span></p>

<p><span class="example-io"><b>输出：</b>""</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在从左到右解析过程中，没有任何子串构成有效的数字词。</li>
	<li>所有字符都被跳过，不完整的片段被忽略，因此结果是空字符串。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "tw"</span></p>

<p><span class="example-io"><b>输出：</b>""</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在从左到右解析过程中，没有任何子串构成有效的数字词。</li>
	<li>所有字符都被跳过，不完整的片段被忽略，因此结果是空字符串。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 数字单词只有十个，且长度很短。从左到右贪心：当前位置若能匹配某个单词则写入对应数字并跳过该长度，否则只前进一格。 $n\le 10^5$ 时，对每个位置枚举十个单词即可。

我们首先将数字单词与对应的数字建立映射关系，记录在数组 $d$ 中，其中 $d[i]$ 表示数字 $i$ 对应的单词。

然后我们从左到右遍历字符串 $s$，对于每个位置 $i$，我们依次枚举数字单词 $d[j]$，判断从位置 $i$ 开始的子串是否与 $d[j]$ 匹配。如果匹配成功，则将数字 $j$ 添加到结果中，并将位置 $i$ 向后移动 $|d[j]|$ 个位置。否则，将位置 $i$ 向后移动 1 个位置。

我们重复上述过程，直到遍历完整个字符串 $s$。最后将结果中的数字连接成字符串并返回。

时间复杂度 $O(n|d|)$，空间复杂度 $O(|d|)$。其中 $n$ 是字符串 $s$ 的长度，而 $|d|$ 是数字单词的数量。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> There are only ten number words, all short. Scanning left to right, if the current position matches a word we append its digit and skip that length; otherwise we advance by one. With $n\le 10^5$, trying the ten words at each index is enough.

We first establish a mapping relationship between number words and their corresponding digits, recorded in array $d$, where $d[i]$ represents the word corresponding to digit $i$.

Then we traverse the string $s$ from left to right. For each position $i$, we enumerate the number words $d[j]$ in order and check whether the substring starting from position $i$ matches $d[j]$. If a match is found, we add digit $j$ to the result and move position $i$ forward by $|d[j]|$ positions. Otherwise, we move position $i$ forward by 1 position.

We repeat this process until we have traversed the entire string $s$. Finally, we concatenate the digits in the result into a string and return it.

The time complexity is $O(n|d|)$, and the space complexity is $O(|d|)$, where $n$ is the length of string $s$ and $|d|$ is the number of digit words.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["建立数字 0..9 到英文单词表 d 的映射"]
    A --> B{"指针 i 从左向右扫描 s?"}
    B -->|"是"| C["依次比对 d[0..9] 是否匹配 s 从 i 开始的子串"]
    C --> D{"找到匹配单词 d[j]?"}
    D -->|"是"| E["结果追加数字 j，指针跳过单词长度"]
    E --> B
    D -->|"否"| F["指针 i 前移 1 位"]
    F --> B
    B -->|"否"| Z(["返回转换后的数字串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3758 Convert Number Words to Digits.js](./3758%20Convert%20Number%20Words%20to%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-number-words-to-digits/description/
 */

function convertNumber(s) {
    const d = [
        'zero',
        'one',
        'two',
        'three',
        'four',
        'five',
        'six',
        'seven',
        'eight',
        'nine'
    ];
    const n = s.length;
    const ans = [];
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < d.length; ++j){
            const t = d[j];
            const m = t.length;
            if (i + m <= n && s.substring(i, i + m) === t) {
                ans.push(j.toString());
                i += m - 1;
                break;
            }
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[3758 Convert Number Words to Digits.go](./3758%20Convert%20Number%20Words%20to%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/convert-number-words-to-digits/description/

func convertNumber(s string) string {
	d := []string{"zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"}
	n := len(s)
	var ans strings.Builder
	for i := 0; i < n; i++ {
		for j, t := range d {
			m := len(t)
			if i+m <= n && s[i:i+m] == t {
				ans.WriteString(strconv.Itoa(j))
				i += m - 1
				break
			}
		}
	}
	return ans.String()
}
```

### Rust

> 源码：[3758 Convert Number Words to Digits.rs](./3758%20Convert%20Number%20Words%20to%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-number-words-to-digits/description/

impl Solution {
    pub fn convert_number(s: String) -> String {
        const WORDS: [&[u8]; 10] = [
            b"zero", b"one", b"two", b"three", b"four", b"five", b"six", b"seven", b"eight", b"nine",
        ];
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut ans = String::new();
        let mut i = 0;
        while i < n {
            let mut matched = false;
            for (j, &t) in WORDS.iter().enumerate() {
                if bytes[i..].starts_with(t) {
                    ans.push((b'0' + j as u8) as char);
                    i += t.len();
                    matched = true;
                    break;
                }
            }
            if !matched {
                i += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3758](https://leetcode.cn/problems/convert-number-words-to-digits/description/) · [LeetCode #3758](https://leetcode.com/problems/convert-number-words-to-digits/description/)。
