# [3992. 重新排列字符串以避免字符对 (Rearrange String to Avoid Character Pair)](https://leetcode.cn/problems/rearrange-string-to-avoid-character-pair/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/rearrange-string-to-avoid-character-pair/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/description/) | 源码：[JavaScript](./3992%20Rearrange%20String%20to%20Avoid%20Character%20Pair.js) · [Go](./3992%20Rearrange%20String%20to%20Avoid%20Character%20Pair.go) · [Rust](./3992%20Rearrange%20String%20to%20Avoid%20Character%20Pair.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和两个 <strong>不同</strong> 的小写英文字母 <code>x</code> 和 <code>y</code>。</p>

<p>重新排列 <code>s</code> 中的字符来构造一个新的字符串 <code>t</code>，使得：</p>

<ul>
	<li><code>t</code> 是 <code>s</code> 的一个 <strong>排列</strong>。</li>
	<li>在 <code>t</code> 中，所有&nbsp;<code>y</code> 都必须在所有&nbsp;<code>x</code> <strong>之前</strong>。</li>
</ul>

<p>返回 <strong>任意</strong> 一个有效的字符串 <code>t</code>。</p>

<p><strong>排列</strong> 是对一个字符串中所有字符的重新排列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aabc", x = "a", y = "c"</span></p>

<p><strong>输出：</strong> <span class="example-io">"cbaa"</span></p>

<p><strong>解释：</strong></p>

<p>字符串 <code>"cbaa"</code> 是 <code>"aabc"</code> 的一个排列，且每次出现的 <code>'c'</code> 都在每次出现的 <code>'a'</code> 之前。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "dcab", x = "d", y = "b"</span></p>

<p><strong>输出：</strong> <span class="example-io">"cabd"</span></p>

<p><strong>解释：</strong></p>

<p>字符串 <code>"cabd"</code> 是 <code>"dcab"</code> 的一个排列，且每次出现的 <code>'b'</code> 都在每次出现的 <code>'d'</code> 之前。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "axe", x = "o", y = "x"</span></p>

<p><strong>输出：</strong> <span class="example-io">"axe"</span></p>

<p><strong>解释：</strong></p>

<p>字符串 <code>"axe"</code> 已经有效。因为 <code>'o'</code> 没有在字符串中出现，所以自动满足要求的条件。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
	<li><code>x</code> 和 <code>y</code> 都是小写英文字母。</li>
	<li><code>x != y</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 只需所有 $y$ 出现在所有 $x$ 之前，其它字符无约束。把全部 $y$ 稳定地移到最前即可。
>
> 双指针：遇到 $y$ 就与位置 $i$ 交换并右移 $i$，前缀成为全 $y$，自然满足先后关系。 $n\le 100$。

题目要求构造 $s$ 的一个排列 $t$，使得所有字符 $y$ 都出现在所有字符 $x$ 之前。其余字符的相对位置没有额外约束。

因此，只需把所有 $y$ 移到字符串前面即可。用双指针遍历字符串：指针 $i$ 指向下一个应放置 $y$ 的位置，指针 $j$ 从左到右扫描；每当 $t[j] = y$ 时，交换 $t[i]$ 与 $t[j]$，并将 $i$ 右移一位。扫描结束后， $t$ 的前缀全部为 $y$，自然满足「所有 $y$ 在所有 $x$ 之前」。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Every $y$ must precede every $x$; other characters are free. Moving all $y$s to the front is enough.
>
> A two-pointer swap sends each $y$ to index $i$ and advances $i$, so the prefix is all $y$s. $n\le 100$.

We need to construct a permutation $t$ of $s$ such that every occurrence of $y$ appears before every occurrence of $x$. There are no extra constraints on the other characters.

Therefore, it suffices to move all occurrences of $y$ to the front of the string. Traverse the string with two pointers: $i$ points to the next position where a $y$ should be placed, and $j$ scans from left to right. Whenever $t[j] = y$, swap $t[i]$ with $t[j]$ and increment $i$. After the scan, the prefix of $t$ consists entirely of $y$, which naturally satisfies the requirement that all $y$ appear before all $x$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与字符 x, y"]) --> A["转为字符数组 t, 初始化写指针 i = 0"]
    A --> B{"扫描指针 j 遍历数组 t?"}
    B -->|"是"| C{"t[j] = y?"}
    C -->|"是"| D["交换 t[i] 与 t[j], 令 i = i + 1"]
    C -->|"否"| B
    D --> B
    B -->|"否"| Z(["拼接 t 为字符串并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3992 Rearrange String to Avoid Character Pair.js](./3992%20Rearrange%20String%20to%20Avoid%20Character%20Pair.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/description/
 */

/**
 * @param {string} s
 * @param {character} x
 * @param {character} y
 * @return {string}
 */
function rearrangeString(s, x, y) {
    const t = s.split('');
    let i = 0;
    for(let j = 0; j < t.length; j++){
        if (t[j] === y) {
            [t[i], t[j]] = [
                t[j],
                t[i]
            ];
            i++;
        }
    }
    return t.join('');
}
```

### Go

> 源码：[3992 Rearrange String to Avoid Character Pair.go](./3992%20Rearrange%20String%20to%20Avoid%20Character%20Pair.go)

```go
// @desc see:https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/description/

func rearrangeString(s string, x byte, y byte) string {
	t := []byte(s)
	i := 0
	for j, c := range t {
		if c == y {
			t[i], t[j] = t[j], t[i]
			i++
		}
	}
	return string(t)
}
```

### Rust

> 源码：[3992 Rearrange String to Avoid Character Pair.rs](./3992%20Rearrange%20String%20to%20Avoid%20Character%20Pair.rs)

```rust
// @desc see:https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/description/

impl Solution {
    pub fn rearrange_string(s: String, x: char, y: char) -> String {
        let mut s = s.into_bytes();
        let x = x as u8;
        let y = y as u8;
        let mut iter = s.iter_mut();

        while let Some(left) = iter.find(|c| **c == x) {
            if let Some(right) = iter.rfind(|c| **c == y) {
                *left = y;
                *right = x;
            } else {
                break;
            }
        }

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3992](https://leetcode.cn/problems/rearrange-string-to-avoid-character-pair/description/) · [LeetCode #3992](https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/description/)。
