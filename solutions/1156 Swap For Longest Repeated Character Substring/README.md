# [1156. 单字符重复子串的最大长度 (Swap For Longest Repeated Character Substring)](https://leetcode.cn/problems/swap-for-longest-repeated-character-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/swap-for-longest-repeated-character-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/swap-for-longest-repeated-character-substring/description/) | 源码：[JavaScript](./1156%20Swap%20For%20Longest%20Repeated%20Character%20Substring.js) · [Go](./1156%20Swap%20For%20Longest%20Repeated%20Character%20Substring.go) · [Rust](./1156%20Swap%20For%20Longest%20Repeated%20Character%20Substring.rs)

## 题目描述

<p>如果字符串中的所有字符都相同，那么这个字符串是单字符重复的字符串。</p>

<p>给你一个字符串&nbsp;<code>text</code>，你只能交换其中两个字符一次或者什么都不做，然后得到一些单字符重复的子串。返回其中最长的子串的长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>text = &quot;ababa&quot;
<strong>输出：</strong>3
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>text = &quot;aaabaaa&quot;
<strong>输出：</strong>6
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>text = &quot;aaabbaaa&quot;
<strong>输出：</strong>4
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>text = &quot;aaaaa&quot;
<strong>输出：</strong>5
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>text = &quot;abcdef&quot;
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= text.length &lt;= 20000</code></li>
	<li><code>text</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 至多交换一次，最长单字符段要么是一段连续相同字符再并入一个远处的相同字符，要么是被一个不同字符隔开的两段相同字符拼起来。双指针切出每段长度 $l$，再看间隔一个字符后的同字符段 $r$，候选长度为 $\min(l+r+1,\text{该字符全局次数})$，避免无字符可换入。

我们先用哈希表或数组 $\textit{cnt}$ 统计字符串 $\textit{text}$ 中每个字符出现的次数。

接下来，我们定义一个指针 $i$，初始时 $i = 0$。每一次，我们将指针 $j$ 指向 $i$，并不断地向右移动 $j$，直到 $j$ 指向的字符与 $i$ 指向的字符不同，此时我们得到了一个长度为 $l = j - i$ 的子串 $\textit{text}[i..j-1]$，其中所有字符都相同。

然后我们跳过指针 $j$ 指向的字符，用指针 $k$ 继续向右移动，直到 $k$ 指向的字符与 $i$ 指向的字符不同，此时我们得到了一个长度为 $r = k - j - 1$ 的子串 $\textit{text}[j+1..k-1]$，其中所有字符都相同。那么我们最多通过一次交换操作，可以得到的最长单字符重复子串的长度为 $\min(l + r + 1, \textit{cnt}[\textit{text}[i]])$。接下来，我们将指针 $i$ 移动到 $j$，继续寻找下一个子串。我们取所有满足条件的子串的最大长度即可。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为字符串的长度；而 $C$ 为字符集的大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> With one swap, the longest run is either a block extended by a distant same character, or two same-character blocks separated by one other character. Two pointers take each run length $l$ and the run $r$ after one skip; the candidate is $\min(l+r+1,\text{global count of that character})$ so we never invent a character.

First, we use a hash table or array $\textit{cnt}$ to count the occurrence of each character in the string $\textit{text}$.

Next, we define a pointer $i$, initially $i = 0$. Each time, we set the pointer $j$ to $i$, and continuously move $j$ to the right until the character pointed by $j$ is different from the character pointed by $i$. At this time, we get a substring $\textit{text}[i..j-1]$ of length $l = j - i$, where all characters are the same.

Then we skip the character pointed by the pointer $j$, and continue to move the pointer $k$ to the right until the character pointed by $k$ is different from the character pointed by $i$. At this time, we get a substring $\textit{text}[j+1..k-1]$ of length $r = k - j - 1$, where all characters are the same. So the longest single-character repeated substring we can get by at most one swap operation is $\min(l + r + 1, \textit{cnt}[\textit{text}[i]])$. Next, we move the pointer $i$ to $j$ and continue to find the next substring. We take the maximum length of all substrings that meet the conditions.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string, and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 text"]) --> A["统计 26 个字母全局频次 cnt"]
    A --> B["指针 i 向右扫描连续相同段长度 l"]
    B --> C["跳过中间 1 个异字符再扫右侧同字符段长度 r"]
    C --> D["用 min(l + r + 1, cnt[text[i]]) 更新 ans"]
    D --> E["移动指针 i 至第一段末尾继续"]
    E --> F{"指针到达串尾?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最大单字符子串长 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1156 Swap For Longest Repeated Character Substring.js](./1156%20Swap%20For%20Longest%20Repeated%20Character%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/swap-for-longest-repeated-character-substring/description/
 */

/**
 * @param {string} text
 * @return {number}
 */
function maxRepOpt1(text) {
    const idx = (c)=>c.charCodeAt(0) - 'a'.charCodeAt(0);
    const cnt = new Array(26).fill(0);
    for (const c of text){
        cnt[idx(c)]++;
    }
    let ans = 0;
    let i = 0;
    const n = text.length;
    while(i < n){
        let j = i;
        while(j < n && text[j] === text[i]){
            ++j;
        }
        const l = j - i;
        let k = j + 1;
        while(k < n && text[k] === text[i]){
            ++k;
        }
        const r = k - j - 1;
        ans = Math.max(ans, Math.min(cnt[idx(text[i])], l + r + 1));
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[1156 Swap For Longest Repeated Character Substring.go](./1156%20Swap%20For%20Longest%20Repeated%20Character%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/swap-for-longest-repeated-character-substring/description/

func maxRepOpt1(text string) (ans int) {
	cnt := [26]int{}
	for _, c := range text {
		cnt[c-'a']++
	}
	n := len(text)
	for i, j := 0, 0; i < n; i = j {
		j = i
		for j < n && text[j] == text[i] {
			j++
		}
		l := j - i
		k := j + 1
		for k < n && text[k] == text[i] {
			k++
		}
		r := k - j - 1
		ans = max(ans, min(l+r+1, cnt[text[i]-'a']))
	}
	return
}
```

### Rust

> 源码：[1156 Swap For Longest Repeated Character Substring.rs](./1156%20Swap%20For%20Longest%20Repeated%20Character%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/swap-for-longest-repeated-character-substring/description/

use std::iter;

impl Solution {
    fn helper(text: &[u8], start: usize, diff: usize) -> u32 {
        let mut i = start;

        let iter_1 = iter::from_fn(move || {
            text.get(i).map(|&c| {
                i = i.wrapping_add(diff);

                usize::from(c) - usize::from(b'a')
            })
        });

        let iter_2 = iter_1.clone();
        let mut counts = [0_u32; 26];

        for c in iter_1 {
            counts[c] += 1;
        }

        let mut result = 0;
        let mut block_1 = (0, 0);
        let mut block_2 = (0, 0);
        let mut block_3 = (0, 0);

        for c in iter_2 {
            counts[c] -= 1;

            if c == block_3.0 {
                // Update blocks.

                block_3.1 += 1;
            } else {
                // Append to a block.

                result = result.max(block_3.1 + u32::from(counts[block_3.0] != 0));

                // Join two blocks.

                if block_1.0 == block_3.0 && block_2.1 == 1 {
                    result = result.max(block_1.1 + block_3.1 + u32::from(counts[block_1.0] != 0));
                }

                // Update blocks.

                block_1 = block_2;
                block_2 = block_3;
                block_3 = (c, 1);
            }
        }

        // Join two blocks.

        if block_1.0 == block_3.0 && block_2.1 == 1 {
            result = result.max(block_1.1 + block_3.1);
        }

        result.max(block_3.1)
    }

    pub fn max_rep_opt1(text: String) -> i32 {
        let text = text.as_bytes();
        let forward = Self::helper(text, 0, 1);
        let backward = Self::helper(text, text.len().wrapping_sub(1), usize::MAX);

        forward.max(backward) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1156](https://leetcode.cn/problems/swap-for-longest-repeated-character-substring/description/) · [LeetCode #1156](https://leetcode.com/problems/swap-for-longest-repeated-character-substring/description/)。
