# [1160. 拼写单词 (Find Words That Can Be Formed by Characters)](https://leetcode.cn/problems/find-words-that-can-be-formed-by-characters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/find-words-that-can-be-formed-by-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/description/) | 源码：[JavaScript](./1160%20Find%20Words%20That%20Can%20Be%20Formed%20by%20Characters.js) · [Go](./1160%20Find%20Words%20That%20Can%20Be%20Formed%20by%20Characters.go) · [Rust](./1160%20Find%20Words%20That%20Can%20Be%20Formed%20by%20Characters.rs)

## 题目描述

<p>给定一个字符串数组&nbsp;<code>words</code>&nbsp;和一个字符串 <code>chars</code>。</p>

<p>如果字符串可以由 <code>chars</code> 中的字符组成（每个字符在 <strong>每个</strong>&nbsp;<code>words</code> 中只能使用一次），则认为它是好的。</p>

<p>返回&nbsp;<code>words</code>&nbsp;中所有好的字符串的长度之和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["cat","bt","hat","tree"], chars = "atach"
<strong>输出：</strong>6
<strong>解释： </strong>
可以形成字符串 "cat" 和 "hat"，所以答案是 3 + 3 = 6。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["hello","world","leetcode"], chars = "welldonehoneyr"
<strong>输出：</strong>10
<strong>解释：</strong>
可以形成字符串 "hello" 和 "world"，所以答案是 5 + 5 = 10。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length, chars.length&nbsp;&lt;= 100</code></li>
	<li><code>words[i]</code>&nbsp;和&nbsp;<code>chars</code> 中都仅包含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 单词能否由 $\textit{chars}$ 拼出，取决于每种字母的用量不超过库存。对每个单词再扫描 $\textit{chars}$ 会重复计数。先统计 $\textit{chars}$ 的频次，再对每个词做频次比较：任一字母超出则不可用，否则把词长累加。字母表大小为常数，比较为线性。

我们可以用一个长度为 $26$ 的数组 $\textit{cnt}$ 统计字符串 $\textit{chars}$ 中每个字母出现的次数。

然后遍历字符串数组 $\textit{words}$，对于每个字符串 $w$，我们用一个长度为 $26$ 的数组 $wc$ 统计字符串 $w$ 中每个字母出现的次数，如果对于每个字母 $c$， $wc[c] \leq \textit{cnt}[c]$，那么我们就可以用 $\textit{chars}$ 中的字母拼写出字符串 $w$，否则我们无法拼写出字符串 $w$。如果可以拼写出字符串 $w$，那么我们就将字符串 $w$ 的长度加到答案中。

遍历结束后，即可得到答案。

时间复杂度 $O(L)$，空间复杂度 $O(C)$。其中 $L$ 为题目中所有字符串的长度之和；而 $C$ 为字符集的大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> A word is formable iff no letter exceeds the supply in $\textit{chars}$. Recounting $\textit{chars}$ for every word repeats work. Count $\textit{chars}$ once, then compare each word's frequencies: reject if any letter overflows, otherwise add the word length. The alphabet is constant, so each comparison is linear in the word.

We can use an array $\textit{cnt}$ of length $26$ to count the occurrence of each letter in the string $\textit{chars}$.

Then we traverse the string array $\textit{words}$. For each string $w$, we use an array $wc$ of length $26$ to count the occurrence of each letter in the string $w$. If for each letter $c$, $wc[c] \leq \textit{cnt}[c]$, then we can spell the string $w$ with the letters in $\textit{chars}$, otherwise we cannot spell the string $w$. If we can spell the string $w$, then we add the length of the string $w$ to the answer.

After the traversal, we can get the answer.

The time complexity is $O(L)$, and the space complexity is $O(C)$, where $L$ is the sum of the lengths of all strings in the problem, and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词列表 words 与字符表 chars"]) --> A["统计 chars 中各字母库存频次 cnt"]
    A --> B["遍历每个单词 w 统计其所需字母频次 wc"]
    B --> C{"w 所有字母频次均 ≤ cnt?"}
    C -->|"是"| D["答案累加 w.length"]
    C -->|"否"| E["跳过该单词"]
    D --> F{"还有下一个单词?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回可拼出单词总长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1160 Find Words That Can Be Formed by Characters.js](./1160%20Find%20Words%20That%20Can%20Be%20Formed%20by%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/description/
 */

/**
 * @param {string[]} words
 * @param {string} chars
 * @return {number}
 */
function countCharacters(words, chars) {
    const idx = (c)=>c.charCodeAt(0) - 'a'.charCodeAt(0);
    const cnt = new Array(26).fill(0);
    for (const c of chars){
        cnt[idx(c)]++;
    }
    let ans = 0;
    for (const w of words){
        const wc = new Array(26).fill(0);
        let ok = true;
        for (const c of w){
            if (++wc[idx(c)] > cnt[idx(c)]) {
                ok = false;
                break;
            }
        }
        if (ok) {
            ans += w.length;
        }
    }
    return ans;
}
```

### Go

> 源码：[1160 Find Words That Can Be Formed by Characters.go](./1160%20Find%20Words%20That%20Can%20Be%20Formed%20by%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/description/

func countCharacters(words []string, chars string) (ans int) {
	cnt := [26]int{}
	for _, c := range chars {
		cnt[c-'a']++
	}
	for _, w := range words {
		wc := [26]int{}
		ok := true
		for _, c := range w {
			c -= 'a'
			wc[c]++
			if wc[c] > cnt[c] {
				ok = false
				break
			}
		}
		if ok {
			ans += len(w)
		}
	}
	return
}
```

### Rust

> 源码：[1160 Find Words That Can Be Formed by Characters.rs](./1160%20Find%20Words%20That%20Can%20Be%20Formed%20by%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/description/

impl Solution {
    fn count_chars(s: &str) -> [u16; 26] {
        let mut result = [0; 26];

        for c in s.bytes() {
            result[usize::from(c) - usize::from(b'a')] += 1;
        }

        result
    }

    pub fn count_characters(words: Vec<String>, chars: String) -> i32 {
        let chars = Self::count_chars(&chars);
        let mut result = 0;

        'outer: for word in &words {
            let mut available = chars;

            for c in word.bytes() {
                let count = &mut available[usize::from(c) - usize::from(b'a')];

                if *count == 0 {
                    continue 'outer;
                }

                *count -= 1;
            }

            result += word.len();
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1160](https://leetcode.cn/problems/find-words-that-can-be-formed-by-characters/description/) · [LeetCode #1160](https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/description/)。
