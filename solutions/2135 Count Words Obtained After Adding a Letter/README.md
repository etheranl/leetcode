# [2135. 统计追加字母可以获得的单词数 (Count Words Obtained After Adding a Letter)](https://leetcode.cn/problems/count-words-obtained-after-adding-a-letter/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-words-obtained-after-adding-a-letter/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/description/) | 源码：[JavaScript](./2135%20Count%20Words%20Obtained%20After%20Adding%20a%20Letter.js) · [Go](./2135%20Count%20Words%20Obtained%20After%20Adding%20a%20Letter.go) · [Rust](./2135%20Count%20Words%20Obtained%20After%20Adding%20a%20Letter.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong> 开始的字符串数组 <code>startWords</code> 和 <code>targetWords</code> 。每个字符串都仅由 <strong>小写英文字母</strong> 组成。</p>

<p>对于 <code>targetWords</code> 中的每个字符串，检查是否能够从 <code>startWords</code> 中选出一个字符串，执行一次 <strong>转换操作</strong>&nbsp;，得到的结果与当前&nbsp;<code>targetWords</code> 字符串相等。</p>

<p><strong>转换操作</strong> 如下面两步所述：</p>

<ol>
	<li><strong>追加</strong> 任何 <strong>不存在</strong> 于当前字符串的任一小写字母到当前字符串的末尾。
    <ul>
    	<li>例如，如果字符串为 <code>"abc"</code> ，那么字母 <code>'d'</code>、<code>'e'</code> 或 <code>'y'</code> 都可以加到该字符串末尾，但 <code>'a'</code> 就不行。如果追加的是 <code>'d'</code> ，那么结果字符串为 <code>"abcd"</code> 。</li>
    </ul>
    </li>
    <li><strong>重排</strong> 新字符串中的字母，可以按 <strong>任意</strong> 顺序重新排布字母。
    <ul>
    	<li>例如，<code>"abcd"</code> 可以重排为 <code>"acbd"</code>、<code>"bacd"</code>、<code>"cbda"</code>，以此类推。注意，它也可以重排为 <code>"abcd"</code> 自身。</li>
    </ul>
    </li>
</ol>

<p>找出 <code>targetWords</code> 中有多少字符串能够由&nbsp;<code>startWords</code> 中的 <strong>任一</strong> 字符串执行上述转换操作获得。返回<em> </em><code>targetWords</code><em> </em>中这类 <strong>字符串的数目</strong> 。</p>

<p><strong>注意：</strong>你仅能验证 <code>targetWords</code> 中的字符串是否可以由 <code>startWords</code> 中的某个字符串经执行操作获得。<code>startWords</code>&nbsp; 中的字符串在这一过程中 <strong>不</strong> 发生实际变更。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>startWords = ["ant","act","tack"], targetWords = ["tack","act","acti"]
<strong>输出：</strong>2
<strong>解释：</strong>
- 为了形成 targetWords[0] = "tack" ，可以选用 startWords[1] = "act" ，追加字母 'k' ，并重排 "actk" 为 "tack" 。
- startWords 中不存在可以用于获得 targetWords[1] = "act" 的字符串。
  注意 "act" 确实存在于 startWords ，但是 <strong>必须</strong> 在重排前给这个字符串追加一个字母。
- 为了形成 targetWords[2] = "acti" ，可以选用 startWords[1] = "act" ，追加字母 'i' ，并重排 "acti" 为 "acti" 自身。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>startWords = ["ab","a"], targetWords = ["abc","abcd"]
<strong>输出：</strong>1
<strong>解释：</strong>
- 为了形成 targetWords[0] = "abc" ，可以选用 startWords[0] = "ab" ，追加字母 'c' ，并重排为 "abc" 。
- startWords 中不存在可以用于获得 targetWords[1] = "abcd" 的字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= startWords.length, targetWords.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= startWords[i].length, targetWords[j].length &lt;= 26</code></li>
	<li><code>startWords</code> 和 <code>targetWords</code> 中的每个字符串都仅由小写英文字母组成</li>
	<li>在 <code>startWords</code> 或 <code>targetWords</code> 的任一字符串中，每个字母至多出现一次</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 位运算

> **思考**
>
> 每个单词字母互异且为小写，目标串由某个起始串加一个字母并重排得到。若对每个目标枚举删除一个字母再与起始串排序比较，字符串操作偏多，但仍与 $26$ 成正比。
>
> 字母集合可用 $26$ 位掩码表示，起始串的掩码放入哈希集合。目标掩码去掉其中一位后若落在集合中，则该目标合法。
>
> 先把 $\textit{startWords}$ 压成集合，再对每个目标试删除每个字母对应的比特。

我们注意到，题目中给定的字符串只包含小写字母，并且每个字符串的字母至多出现一次。因此，我们可以用一个长度为 $26$ 的二进制数表示一个字符串，其中第 $i$ 位为 $1$ 表示字符串中包含第 $i$ 个小写字母，为 $0$ 表示字符串中不包含第 $i$ 个小写字母。

我们可以将字符串数组 $\textit{startWords}$ 中的每个字符串转换为一个二进制数，并将这些二进制数存储到一个集合 $s$ 中。对于字符串数组 $\textit{targetWords}$ 中的每个字符串，我们首先将其转换为一个二进制数，然后枚举这个字符串中的每个字母，将这个字母从二进制数中去掉，再检查是否存在一个二进制数在集合 $s$ 中，使得这个二进制数与去掉的字母的二进制数的异或结果在集合 $s$ 中，如果存在，那么这个字符串可以由 $\textit{startWords}$ 中的某个字符串执行转换操作获得，答案加一。然后我们跳过这个字符串，继续处理下一个字符串。

时间复杂度 $O(n|\Sigma|)$，空间复杂度 $O(n)$。其中 $n$ 为字符串数组 $\textit{targetWords}$ 的长度，而 $|\Sigma|$ 为字符串中的字符集大小，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Hash Table + Bit Manipulation

> **Thinking**
>
> Words have distinct lowercase letters; a target is a start word plus one extra letter, up to order. Sorting both sides after deleting one letter works but does extra string work.
>
> A 26-bit mask represents the letter set. Store start masks in a hash set; a target is valid if clearing one of its bits hits the set.
>
> Build the set from $\textit{startWords}$, then try flipping off each letter of every target.

We notice that the given strings only contain lowercase letters, and each letter in a string appears at most once. Therefore, we can represent a string with a binary number of length $26$, where the $i$-th bit being $1$ indicates that the string contains the $i$-th lowercase letter, and $0$ indicates the absence of the $i$-th lowercase letter.

We can convert each string in the array $\textit{startWords}$ into a binary number and store these binary numbers in a set $s$. For each string in the array $\textit{targetWords}$, we first convert it into a binary number, then enumerate each letter in this string, remove this letter from the binary number, and check if there exists a binary number in the set $s$ such that the XOR result of this binary number with the removed letter's binary number is in the set $s$. If such a binary number exists, then this string can be obtained by performing a transformation operation on some string in $\textit{startWords}$, and we increment the answer by one. Then, we skip this string and continue processing the next string.

The time complexity is $O(n|\Sigma|)$, and the space complexity is $O(n)$, where $n$ is the length of the string array $\textit{targetWords}$, and $|\Sigma|$ is the size of the character set in the string, which is $26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 startWords 与 targetWords"]) --> A["将各 startWord 压成 26 位字母掩码存入集合 s"]
    A --> B["遍历 targetWords 计算目标词掩码 mask"]
    B --> C["枚举去掉 targetWord 中一个字母对应比特位"]
    C --> D{"去掉一位后的掩码在集合 s 中?"}
    D -->|"是"| E["答案 ans 加 1, 跳至下一个目标词"]
    D -->|"否"| F{"是否还有字母位未尝试?"}
    F -->|"是"| C
    F -->|"否"| Z(["遍历结束, 返回合法目标词数 ans"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2135 Count Words Obtained After Adding a Letter.js](./2135%20Count%20Words%20Obtained%20After%20Adding%20a%20Letter.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/description/
 */

/**
 * @param {string[]} startWords
 * @param {string[]} targetWords
 * @return {number}
 */
function wordCount(startWords, targetWords) {
    const s = new Set();
    for (const w of startWords){
        let x = 0;
        for (const c of w){
            x ^= 1 << c.charCodeAt(0) - 97;
        }
        s.add(x);
    }
    let ans = 0;
    for (const w of targetWords){
        let x = 0;
        for (const c of w){
            x ^= 1 << c.charCodeAt(0) - 97;
        }
        for (const c of w){
            if (s.has(x ^ 1 << c.charCodeAt(0) - 97)) {
                ++ans;
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2135 Count Words Obtained After Adding a Letter.go](./2135%20Count%20Words%20Obtained%20After%20Adding%20a%20Letter.go)

```go
// @desc see:https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/description/

func wordCount(startWords []string, targetWords []string) (ans int) {
	s := map[int]bool{}
	for _, w := range startWords {
		x := 0
		for _, c := range w {
			x |= 1 << (c - 'a')
		}
		s[x] = true
	}
	for _, w := range targetWords {
		x := 0
		for _, c := range w {
			x |= 1 << (c - 'a')
		}
		for _, c := range w {
			if s[x^(1<<(c-'a'))] {
				ans++
				break
			}
		}
	}
	return
}
```

### Rust

> 源码：[2135 Count Words Obtained After Adding a Letter.rs](./2135%20Count%20Words%20Obtained%20After%20Adding%20a%20Letter.rs)

```rust
// @desc see:https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/description/

use std::collections::HashSet;

impl Solution {
    fn parse_word(word: String) -> u32 {
        let mut result = 0;

        for c in word.into_bytes() {
            result |= 1 << (c - b'a');
        }

        result
    }

    pub fn word_count(start_words: Vec<String>, target_words: Vec<String>) -> i32 {
        let start_words = start_words.into_iter().map(Self::parse_word).collect::<HashSet<_>>();
        let mut result = 0;

        for word in target_words {
            let word = Self::parse_word(word);
            let mut bits = word;

            while bits != 0 {
                let bit = bits.isolate_lowest_one();

                if start_words.contains(&(word ^ bit)) {
                    result += 1;

                    break;
                }

                bits ^= bit;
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
- 题目来源：[力扣中文 #2135](https://leetcode.cn/problems/count-words-obtained-after-adding-a-letter/description/) · [LeetCode #2135](https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/description/)。
