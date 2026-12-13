# [383. 赎金信 (Ransom Note)](https://leetcode.cn/problems/ransom-note/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/ransom-note/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ransom-note/description/) | 源码：[JavaScript](./383%20Ransom%20Note.js) · [Go](./383%20Ransom%20Note.go) · [Rust](./383%20Ransom%20Note.rs)

## 题目描述

<p>给你两个字符串：<code>ransomNote</code> 和 <code>magazine</code> ，判断 <code>ransomNote</code> 能不能由 <code>magazine</code> 里面的字符构成。</p>

<p>如果可以，返回 <code>true</code> ；否则返回 <code>false</code> 。</p>

<p><code>magazine</code> 中的每个字符只能在 <code>ransomNote</code> 中使用一次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>ransomNote = "a", magazine = "b"
<strong>输出：</strong>false
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>ransomNote = "aa", magazine = "ab"
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>ransomNote = "aa", magazine = "aab"
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= ransomNote.length, magazine.length &lt;= 10<sup>5</sup></code></li>
	<li><code>ransomNote</code> 和 <code>magazine</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 判断 `ransomNote` 的字母是否都能从 `magazine` 中取出。多重集合包含关系。
>
> 统计杂志字母频次，再扫勒索信逐个减一；任一字母减成负数则不够。字母表大小为 $26$。

我们可以用一个哈希表或长度为 $26$ 的数组 $\textit{cnt}$ 记录字符串 `magazine` 中所有字符出现的次数。然后遍历字符串 `ransomNote`，对于其中的每个字符 $c$，我们将其从 $\textit{cnt}$ 的次数减 $1$，如果减 $1$ 之后的次数小于 $0$，说明 $c$ 在 `magazine` 中出现的次数不够，因此无法构成 `ransomNote`，返回 $\textit{false}$ 即可。

否则，遍历结束后，说明 `ransomNote` 中的每个字符都可以在 `magazine` 中找到对应的字符，因此返回 $\textit{true}$。

时间复杂度 $O(m + n)$，空间复杂度 $O(C)$。其中 $m$ 和 $n$ 分别为字符串 $\textit{ransomNote}$ 和 $\textit{magazine}$ 的长度；而 $C$ 为字符集的大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> Can `ransomNote` be formed from `magazine` letters? A multiset inclusion.
>
> Count magazine frequencies, then decrement along the note; a negative count means shortage. The alphabet has size $26$.

We can use a hash table or an array $\textit{cnt}$ of length $26$ to record the number of times each character appears in the string `magazine`. Then traverse the string `ransomNote`, for each character $c$ in it, we decrease the number of $c$ by $1$ in $\textit{cnt}$. If the number of $c$ is less than $0$ after the decrease, it means that the number of $c$ in `magazine` is not enough, so it cannot be composed of `ransomNote`, just return $\textit{false}$.

Otherwise, after the traversal, it means that each character in `ransomNote` can be found in `magazine`. Therefore, return $\textit{true}$.

The time complexity is $O(m + n)$, and the space complexity is $O(C)$, where $m$ and $n$ are the lengths of the strings $\textit{ransomNote}$ and $\textit{magazine}$ respectively; and $C$ is the size of the character set, which is $26$ in this question.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 ransomNote 与 magazine"]) --> A["使用长度为 26 的数组统计 magazine 字符频次"]
    A --> B["遍历 ransomNote 中每个字符 ch"]
    B --> C["将 ch 对应计数减 1"]
    C --> D{"减 1 后计数是否小于 0?"}
    D -->|"是"| E(["字符不足返回 false"])
    D -->|"否"| F{"是否遍历完 ransomNote?"}
    F -->|"否"| B
    F -->|"是"| Z(["全部满足返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[383 Ransom Note.js](./383%20Ransom%20Note.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ransom-note/description/
 */

/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function (ransomNote, magazine) {
  const count = new Array(26).fill(0);
  for (let i = 0; i < magazine.length; i++) count[magazine.charCodeAt(i) - 97]++;
  for (let i = 0; i < ransomNote.length; i++) if (--count[ransomNote.charCodeAt(i) - 97] < 0) return false;
  return true;
};
```

### Go

> 源码：[383 Ransom Note.go](./383%20Ransom%20Note.go)

```go
// @desc see:https://leetcode.com/problems/ransom-note/description/

func canConstruct(ransomNote string, magazine string) bool {
	cnt := [26]int{}
	for _, c := range magazine {
		cnt[c-'a']++
	}
	for _, c := range ransomNote {
		cnt[c-'a']--
		if cnt[c-'a'] < 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[383 Ransom Note.rs](./383%20Ransom%20Note.rs)

```rust
// @desc see:https://leetcode.com/problems/ransom-note/description/

impl Solution {
    pub fn can_construct(ransom_note: String, magazine: String) -> bool {
        let mut available = [0_usize; 26];

        for letter in magazine.bytes() {
            available[usize::from(letter - b'a')] += 1;
        }

        for letter in ransom_note.bytes() {
            let count = &mut available[usize::from(letter - b'a')];

            if *count == 0 {
                return false;
            }

            *count -= 1;
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #383](https://leetcode.cn/problems/ransom-note/description/) · [LeetCode #383](https://leetcode.com/problems/ransom-note/description/)。
