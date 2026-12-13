# [3813. 元音辅音得分 (Vowel-Consonant Score)](https://leetcode.cn/problems/vowel-consonant-score/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/vowel-consonant-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/vowel-consonant-score/description/) | 源码：[JavaScript](./3813%20Vowel-Consonant%20Score.js) · [Go](./3813%20Vowel-Consonant%20Score.go) · [Rust](./3813%20Vowel-Consonant%20Score.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，由小写英文字母、空格和数字组成。</p>

<p>令 <code>v</code> 表示 <code>s</code> 中元音字母的数量，<code>c</code> 表示辅音字母的数量。</p>

<p>元音字母是 <code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code> 和 <code>'u'</code>，而英文字母表中除元音外的其他字母均视为辅音字母。</p>

<p>字符串 <code>s</code> 的<strong>&nbsp;得分&nbsp;</strong>定义如下：</p>

<ul>
	<li>如果 <code>c &gt; 0</code>，则 <code>score&nbsp;= floor(v / c)</code>，其中 <code>floor</code> 表示<strong>&nbsp;向下取整&nbsp;</strong>到最接近的整数。</li>
	<li>否则，如果 <code>c = 0</code>，则 <code>score&nbsp;= 0</code>。</li>
</ul>

<p>返回一个整数，表示字符串的得分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "cooear"</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>字符串 <code>s = "cooear"</code> 包含 <code>v = 4</code> 个元音字母 <code>('o', 'o', 'e', 'a')</code> 和 <code>c = 2</code> 个辅音字母 <code>('c', 'r')</code>。</p>

<p>得分为 <code>floor(v / c) = floor(4 / 2) = 2</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "axeyizou"</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<p>字符串 <code>s = "axeyizou"</code> 包含 <code>v = 5</code> 个元音字母 <code>('a', 'e', 'i', 'o', 'u')</code> 和 <code>c = 3</code> 个辅音字母 <code>('x', 'y', 'z')</code>。</p>

<p>得分为 <code>floor(v / c) = floor(5 / 3) = 1</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "au 123"</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p>字符串 <code>s = "au 123"</code> 不包含辅音字母 <code>(c = 0)</code>，因此得分为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由小写英文字母、空格和数字组成。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 得分只取决于元音个数 $v$ 与辅音个数 $c$，与字符位置无关。 $|s| \le 100$，一次扫描足够。
>
> 空格与数字既非元音也非辅音，不可计入 $c$。
>
> 为此只对字母计数：先把字母记入 $c$，若属于 $\texttt{aeiou}$ 再记入 $v$，最后从 $c$ 中减去 $v$ 得到真正的辅音数。
>
> $c=0$ 时规定得分为 $0$，否则为 $\lfloor v/c \rfloor$。

我们遍历字符串，统计元音字母和辅音字母的数量，分别记为 $v$ 和 $c$。最后根据题意计算得分即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> The score depends only on vowel count $v$ and consonant count $c$, not on positions. $|s| \le 100$ allows a single scan.
>
> Spaces and digits are neither vowels nor consonants and must not enter $c$.
>
> We count letters only: increment $c$ for each letter, increment $v$ if it is in $\texttt{aeiou}$, then subtract $v$ from $c$ to obtain true consonants.
>
> The score is $0$ when $c=0$, otherwise $\lfloor v/c \rfloor$.

We iterate through the string to count the number of vowels and consonants, denoted as $v$ and $c$, respectively. Finally, we calculate the score based on the problem description.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化元音数 v = 0 与字母数 c = 0"]
    A --> B["遍历字符，遇到英文字母时 c 加一"]
    B --> C{"当前字母属于元音 aeiou?"}
    C -->|"是"| D["v 加一"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| E["计算真正辅音数 c = c - v"]
    E --> Z(["若 c 为 0 返回 0 否则返回 floor(v / c)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3813 Vowel-Consonant Score.js](./3813%20Vowel-Consonant%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/vowel-consonant-score/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function vowelConsonantScore(s) {
    let [v, c] = [
        0,
        0
    ];
    for (const ch of s){
        if (/[a-zA-Z]/.test(ch)) {
            c++;
            if ('aeiou'.includes(ch)) {
                v++;
            }
        }
    }
    c -= v;
    return c === 0 ? 0 : Math.floor(v / c);
}
```

### Go

> 源码：[3813 Vowel-Consonant Score.go](./3813%20Vowel-Consonant%20Score.go)

```go
// @desc see:https://leetcode.com/problems/vowel-consonant-score/description/

func vowelConsonantScore(s string) int {
	v, c := 0, 0
	for _, ch := range s {
		if unicode.IsLetter(ch) {
			c++
			if strings.ContainsRune("aeiou", ch) {
				v++
			}
		}
	}
	c -= v
	if c == 0 {
		return 0
	}
	return v / c
}
```

### Rust

> 源码：[3813 Vowel-Consonant Score.rs](./3813%20Vowel-Consonant%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/vowel-consonant-score/description/

impl Solution {
    pub fn vowel_consonant_score(s: String) -> i32 {
        let mut vowels = 0_u32;
        let mut consonants = 0_u32;

        for c in s.into_bytes() {
            if c.is_ascii_lowercase() {
                if matches!(c, b'a' | b'e' | b'i' | b'o' | b'u') {
                    vowels += 1;
                } else {
                    consonants += 1;
                }
            }
        }

        vowels.checked_div(consonants).unwrap_or(0).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3813](https://leetcode.cn/problems/vowel-consonant-score/description/) · [LeetCode #3813](https://leetcode.com/problems/vowel-consonant-score/description/)。
