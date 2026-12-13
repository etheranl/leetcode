# [2062. 统计字符串中的元音子字符串 (Count Vowel Substrings of a String)](https://leetcode.cn/problems/count-vowel-substrings-of-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-vowel-substrings-of-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-vowel-substrings-of-a-string/description/) | 源码：[JavaScript](./2062%20Count%20Vowel%20Substrings%20of%20a%20String.js) · [Go](./2062%20Count%20Vowel%20Substrings%20of%20a%20String.go) · [Rust](./2062%20Count%20Vowel%20Substrings%20of%20a%20String.rs)

## 题目描述

<p><strong>子字符串</strong> 是字符串中的一个连续（非空）的字符序列。</p>

<p><strong>元音子字符串</strong> 是 <strong>仅</strong> 由元音（<code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code> 和 <code>'u'</code>）组成的一个子字符串，且必须包含 <strong>全部五种</strong> 元音。</p>

<p>给你一个字符串 <code>word</code> ，统计并返回 <code>word</code> 中 <strong>元音子字符串的数目</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word = "aeiouu"
<strong>输出：</strong>2
<strong>解释：</strong>下面列出 word 中的元音子字符串（斜体加粗部分）：
- "<em><strong>aeiou</strong></em>u"
- "<strong><em>aeiouu</em></strong>"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word = "unicornarihan"
<strong>输出：</strong>0
<strong>解释：</strong>word 中不含 5 种元音，所以也不会存在元音子字符串。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>word = "cuaieuouac"
<strong>输出：</strong>7
<strong>解释：</strong>下面列出 word 中的元音子字符串（斜体加粗部分）：
- "c<em><strong>uaieuo</strong></em>uac"
- "c<em><strong>uaieuou</strong></em>ac"
- "c<em><strong>uaieuoua</strong></em>c"
- "cu<em><strong>aieuo</strong></em>uac"
- "cu<em><strong>aieuou</strong></em>ac"
- "cu<em><strong>aieuoua</strong></em>c"
- "cua<em><strong>ieuoua</strong></em>c"</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>word = "bbaeixoubb"
<strong>输出：</strong>0
<strong>解释：</strong>所有包含全部五种元音的子字符串都含有辅音，所以不存在元音子字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 100</code></li>
	<li><code>word</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举 + 哈希表

> **思考**
>
> $n \le 100$，子串 $O(n^2)$ 可全部检查。元音子串须只含元音且五种都出现。固定左端向右扩，遇辅音则该左端结束；越界集合大小为 $5$ 时计一。
>
> 哈希集合维护当前窗口出现过的元音。

我们可以枚举子字符串的左端点 $i$，对于当前左端点，维护一个哈希表，记录当前子字符串中出现的元音字母，然后枚举右端点 $j$，如果当前右端点对应的字母不是元音字母，则跳出循环，否则将当前右端点对应的字母加入哈希表，如果哈希表中的元素个数为 $5$，则说明当前子字符串是一个元音子字符串，将结果加 $1$。

时间复杂度 $O(n^2)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $\textit{word}$ 的长度；而 $C$ 为字符集大小，本题中 $C=5$。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration + Hash Table

> **Thinking**
>
> With $n \le 100$ all $O(n^2)$ substrings are cheap. A vowel substring uses only vowels and all five of them. Fix the left end and grow right; a consonant kills that left end; a set of size $5$ scores one.
>
> A hash set stores vowels seen in the current span.

We can enumerate the left endpoint $i$ of the substring. For the current left endpoint, maintain a hash table to record the vowels that appear in the current substring. Then enumerate the right endpoint $j$. If the character at the current right endpoint is not a vowel, break the loop. Otherwise, add the character at the current right endpoint to the hash table. If the number of elements in the hash table is $5$, it means the current substring is a vowel substring, and increment the result by $1$.

The time complexity is $O(n^2)$, and the space complexity is $O(C)$, where $n$ is the length of the string $\textit{word}$, and $C$ is the size of the character set, which is $5$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A["外层枚举子串左端点 i, 清空元音集合 t"]
    A --> B["内层向右扩展右端点 j"]
    B --> C{"word[j] 为元音字母?"}
    C -->|"否"| A
    C -->|"是"| D["将 word[j] 加入集合 t"]
    D --> E{"集合 t 大小 == 5?"}
    E -->|"是"| F["答案 ans 加 1"]
    E -->|"否"| B
    F --> B
    A -->|"枚举结束"| Z(["返回元音子串数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2062 Count Vowel Substrings of a String.js](./2062%20Count%20Vowel%20Substrings%20of%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-vowel-substrings-of-a-string/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function countVowelSubstrings(word) {
    let ans = 0;
    const n = word.length;
    for(let i = 0; i < n; ++i){
        const t = new Set();
        for(let j = i; j < n; ++j){
            const c = word[j];
            if (!(c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u')) {
                break;
            }
            t.add(c);
            if (t.size === 5) {
                ans++;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2062 Count Vowel Substrings of a String.go](./2062%20Count%20Vowel%20Substrings%20of%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/count-vowel-substrings-of-a-string/description/

func countVowelSubstrings(word string) int {
	ans, n := 0, len(word)
	for i := range word {
		t := map[byte]bool{}
		for j := i; j < n; j++ {
			c := word[j]
			if !(c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
				break
			}
			t[c] = true
			if len(t) == 5 {
				ans++
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2062 Count Vowel Substrings of a String.rs](./2062%20Count%20Vowel%20Substrings%20of%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/count-vowel-substrings-of-a-string/description/

impl Solution {
    pub fn count_vowel_substrings(word: String) -> i32 {
        let word = word.as_bytes();
        let mut iter = word.iter().copied().enumerate();
        let mut result = 0;

        'outer: while let Some((start, c)) = iter.next() {
            let index = match c {
                b'a' => 0,
                b'e' => 1,
                b'i' => 2,
                b'o' => 3,
                b'u' => 4,
                _ => continue,
            };

            let mut counts = [0_u8; 5];

            counts[index] = 1;

            let mut required = 4;

            // Not enough vowels.

            loop {
                if let Some((_, c)) = iter.next() {
                    let index = match c {
                        b'a' => 0,
                        b'e' => 1,
                        b'i' => 2,
                        b'o' => 3,
                        b'u' => 4,
                        _ => continue 'outer,
                    };

                    let count = &mut counts[index];

                    if *count == 0 {
                        required -= 1;
                    }

                    *count += 1;

                    if required == 0 {
                        break;
                    }
                } else {
                    break 'outer;
                }
            }

            // Has enough vowels.

            let mut i = start;

            loop {
                loop {
                    let index = match word[i] {
                        b'a' => 0,
                        b'e' => 1,
                        b'i' => 2,
                        b'o' => 3,
                        _ => 4,
                    };

                    i += 1;

                    let count = &mut counts[index];

                    *count -= 1;

                    if *count == 0 {
                        break;
                    }
                }

                let length = i - start;

                loop {
                    result += length;

                    if let Some((_, c)) = iter.next() {
                        let index = match c {
                            b'a' => 0,
                            b'e' => 1,
                            b'i' => 2,
                            b'o' => 3,
                            b'u' => 4,
                            _ => continue 'outer,
                        };

                        let count = &mut counts[index];

                        *count += 1;

                        if *count == 1 {
                            break;
                        }
                    } else {
                        break 'outer;
                    }
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2062](https://leetcode.cn/problems/count-vowel-substrings-of-a-string/description/) · [LeetCode #2062](https://leetcode.com/problems/count-vowel-substrings-of-a-string/description/)。
