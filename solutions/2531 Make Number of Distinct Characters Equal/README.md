# [2531. 使字符串中不同字符的数目相等 (Make Number of Distinct Characters Equal)](https://leetcode.cn/problems/make-number-of-distinct-characters-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/make-number-of-distinct-characters-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-number-of-distinct-characters-equal/description/) | 源码：[JavaScript](./2531%20Make%20Number%20of%20Distinct%20Characters%20Equal.js) · [Go](./2531%20Make%20Number%20of%20Distinct%20Characters%20Equal.go) · [Rust](./2531%20Make%20Number%20of%20Distinct%20Characters%20Equal.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong> 开始的字符串 <code>word1</code> 和 <code>word2</code> 。</p>

<p>一次 <strong>移动</strong> 由以下两个步骤组成：</p>

<ul>
	<li>选中两个下标&nbsp;<code>i</code> 和 <code>j</code> ，分别满足 <code>0 &lt;= i &lt; word1.length</code> 和 <code>0 &lt;= j &lt; word2.length</code> ，</li>
	<li>交换 <code>word1[i]</code> 和 <code>word2[j]</code> 。</li>
</ul>

<p>如果可以通过 <strong>恰好一次</strong> 移动，使 <code>word1</code> 和 <code>word2</code> 中不同字符的数目相等，则返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>word1 = "ac", word2 = "b"
<strong>输出：</strong>false
<strong>解释：</strong>交换任何一组下标都会导致第一个字符串中有 2 个不同的字符，而在第二个字符串中只有 1 个不同字符。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>word1 = "abcc", word2 = "aab"
<strong>输出：</strong>true
<strong>解释：</strong>交换第一个字符串的下标 2 和第二个字符串的下标 0 。之后得到 word1 = "abac" 和 word2 = "cab" ，各有 3 个不同字符。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>word1 = "abcde", word2 = "fghij"
<strong>输出：</strong>true
<strong>解释：</strong>无论交换哪一组下标，两个字符串中都会有 5 个不同字符。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word1.length, word2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>word1</code> 和 <code>word2</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> 必须交换恰好一个字符，使两串的不同字母个数相等。字符串很长，但字母只有 $26$ 种，真正影响答案的是频次而非位置。
>
> 先统计两侧频次与种类数 $x,y$。枚举从第一串拿出的 $c_1$ 与从第二串拿出的 $c_2$：相同则种类不变，只需 $x=y$；不同则按“该字母是否因此消失或新出现”修正两侧种类，相等即成功。

我们先用两个长度为 $26$ 的数组 $\textit{cnt1}$ 和 $\textit{cnt2}$ 分别记录字符串 $\textit{word1}$ 和 $\textit{word2}$ 中每个字符的出现次数。

然后我们分别统计 $\textit{word1}$ 和 $\textit{word2}$ 中不同字符的个数，分别记为 $x$ 和 $y$。

接下来我们枚举 $\textit{word1}$ 中的每个字符 $\textit{c1}$ 和 $\textit{word2}$ 中的每个字符 $\textit{c2}$，如果 $\textit{c1} = \textit{c2}$，那么我们只需要判断 $x$ 和 $y$ 是否相等；否则，我们需要判断 $x - (\textit{cnt1}[\textit{c1}] = 1) + (\textit{cnt1}[\textit{c2}] = 0)$ 和 $y - (\textit{cnt2}[\textit{c2}] = 1) + (\textit{cnt2}[\textit{c1}] = 0)$ 是否相等。如果相等，那么我们就找到了一种方案，返回 $\textit{true}$。

如果我们枚举完所有的字符都没有找到合适的方案，那么我们就返回 $\textit{false}$。

时间复杂度 $O(m + n + |\Sigma|^2)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{word1}$ 和 $\textit{word2}$ 的长度，而 $\Sigma$ 是字符集，本题中字符集为小写字母，所以 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> We must swap exactly one character so the two strings have the same number of distinct letters. The strings are long, but only $26$ letters matter — frequencies, not positions.
>
> Count frequencies and the two distinct-counts $x,y$. Enumerate the letter $c_1$ taken from the first string and $c_2$ from the second. Equal letters leave the counts unchanged, so $x=y$ suffices; otherwise adjust each side by whether a letter vanishes or appears, and accept when the new counts match.

We first use two arrays $\textit{cnt1}$ and $\textit{cnt2}$ of length $26$ to record the frequency of each character in the strings $\textit{word1}$ and $\textit{word2}$, respectively.

Then, we count the number of distinct characters in $\textit{word1}$ and $\textit{word2}$, denoted as $x$ and $y$ respectively.

Next, we enumerate each character $\textit{c1}$ in $\textit{word1}$ and each character $\textit{c2}$ in $\textit{word2}$. If $\textit{c1} = \textit{c2}$, we only need to check if $x$ and $y$ are equal; otherwise, we need to check if $x - (\textit{cnt1}[\textit{c1}] = 1) + (\textit{cnt1}[\textit{c2}] = 0)$ and $y - (\textit{cnt2}[\textit{c2}] = 1) + (\textit{cnt2}[\textit{c1}] = 0)$ are equal. If they are equal, then we have found a solution and return $\textit{true}$.

If we have enumerated all characters and have not found a suitable solution, we return $\textit{false}$.

The time complexity is $O(m + n + |\Sigma|^2)$, where $m$ and $n$ are the lengths of the strings $\textit{word1}$ and $\textit{word2}$, and $\Sigma$ is the character set. In this problem, the character set consists of lowercase letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word1 与 word2"]) --> A["统计两串字母频次数组与不同字符数 x、y"]
    A --> B["双重循环枚举两串出现的字符 c1 与 c2"]
    B --> C{"c1 与 c2 是否相同?"}
    C -->|"是"| D{"当前种类数 x 等于 y?"}
    C -->|"否"| E["模拟互换并修正新种类数 x1、y1"]
    E --> F{"x1 是否等于 y1?"}
    D -->|"是"| Z1(["存在可行交换，返回 true"])
    F -->|"是"| Z1
    D -->|"否"| B
    F -->|"否"| Z2(["全部枚举无解则返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2531 Make Number of Distinct Characters Equal.js](./2531%20Make%20Number%20of%20Distinct%20Characters%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-number-of-distinct-characters-equal/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @return {boolean}
 */
function isItPossible(word1, word2) {
    const cnt1 = Array(26).fill(0);
    const cnt2 = Array(26).fill(0);
    let [x, y] = [
        0,
        0
    ];
    for (const c of word1){
        if (++cnt1[c.charCodeAt(0) - 'a'.charCodeAt(0)] === 1) {
            ++x;
        }
    }
    for (const c of word2){
        if (++cnt2[c.charCodeAt(0) - 'a'.charCodeAt(0)] === 1) {
            ++y;
        }
    }
    for(let i = 0; i < 26; ++i){
        for(let j = 0; j < 26; ++j){
            if (cnt1[i] > 0 && cnt2[j] > 0) {
                if (i === j) {
                    if (x === y) {
                        return true;
                    }
                } else {
                    const a = x - (cnt1[i] === 1 ? 1 : 0) + (cnt1[j] === 0 ? 1 : 0);
                    const b = y - (cnt2[j] === 1 ? 1 : 0) + (cnt2[i] === 0 ? 1 : 0);
                    if (a === b) {
                        return true;
                    }
                }
            }
        }
    }
    return false;
}
```

### Go

> 源码：[2531 Make Number of Distinct Characters Equal.go](./2531%20Make%20Number%20of%20Distinct%20Characters%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/make-number-of-distinct-characters-equal/description/

func isItPossible(word1 string, word2 string) bool {
	cnt1 := [26]int{}
	cnt2 := [26]int{}
	x, y := 0, 0
	for _, c := range word1 {
		cnt1[c-'a']++
		if cnt1[c-'a'] == 1 {
			x++
		}
	}
	for _, c := range word2 {
		cnt2[c-'a']++
		if cnt2[c-'a'] == 1 {
			y++
		}
	}
	for i := range cnt1 {
		for j := range cnt2 {
			if cnt1[i] > 0 && cnt2[j] > 0 {
				if i == j {
					if x == y {
						return true
					}
				} else {
					a := x
					if cnt1[i] == 1 {
						a--
					}
					if cnt1[j] == 0 {
						a++
					}

					b := y
					if cnt2[j] == 1 {
						b--
					}
					if cnt2[i] == 0 {
						b++
					}

					if a == b {
						return true
					}
				}
			}
		}
	}
	return false
}
```

### Rust

> 源码：[2531 Make Number of Distinct Characters Equal.rs](./2531%20Make%20Number%20of%20Distinct%20Characters%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/make-number-of-distinct-characters-equal/description/

impl Solution {
    pub fn is_it_possible(word1: String, word2: String) -> bool {
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2531](https://leetcode.cn/problems/make-number-of-distinct-characters-equal/description/) · [LeetCode #2531](https://leetcode.com/problems/make-number-of-distinct-characters-equal/description/)。
