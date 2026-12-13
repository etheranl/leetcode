# [1876. 长度为三且各字符不同的子字符串 (Substrings of Size Three with Distinct Characters)](https://leetcode.cn/problems/substrings-of-size-three-with-distinct-characters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/substrings-of-size-three-with-distinct-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/description/) | 源码：[JavaScript](./1876%20Substrings%20of%20Size%20Three%20with%20Distinct%20Characters.js) · [Go](./1876%20Substrings%20of%20Size%20Three%20with%20Distinct%20Characters.go) · [Rust](./1876%20Substrings%20of%20Size%20Three%20with%20Distinct%20Characters.rs)

## 题目描述

<p>如果一个字符串不含有任何重复字符，我们称这个字符串为 <strong>好</strong> 字符串。</p>

<p>给你一个字符串 <code>s</code> ，请你返回 <code>s</code> 中长度为 <strong>3</strong> 的 <strong>好子字符串</strong> 的数量。</p>

<p>注意，如果相同的好子字符串出现多次，每一次都应该被记入答案之中。</p>

<p><strong>子字符串</strong> 是一个字符串中连续的字符序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "xyzzaz"
<b>输出：</b>1
<b>解释：</b>总共有 4 个长度为 3 的子字符串："xyz"，"yzz"，"zza" 和 "zaz" 。
唯一的长度为 3 的好子字符串是 "xyz" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "aababcabc"
<b>输出：</b>4
<b>解释：</b>总共有 7 个长度为 3 的子字符串："aab"，"aba"，"bab"，"abc"，"bca"，"cab" 和 "abc" 。
好子字符串包括 "abc"，"bca"，"cab" 和 "abc" 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 100</code></li>
	<li><code>s</code>​​​​​​ 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 统计长为 $3$ 且字符互不相同的子串。窗口很短，枚举每个起点检查三位即可；写成可扩展的滑动窗口则能推广到任意 $k$。
>
> 维护无重复字符的窗口： $\textit{mask}$ 标记窗口内字母，右端遇重复则收缩左端。窗口长度至少为 $3$ 时，以右端结尾的长为 $3$ 的子串一定互异，计入答案。

我们可以维护一个滑动窗口，使得窗口内的字符不重复。初始时，我们用一个长度为 $26$ 的二进制整数 $\textit{mask}$ 表示窗口内的字符，其中第 $i$ 位为 $1$ 表示字符 $i$ 在窗口内出现过，否则表示字符 $i$ 在窗口内没有出现过。

然后，我们遍历字符串 $s$，对于每一个位置 $r$，如果 $s[r]$ 在窗口内出现过，我们需要将窗口的左边界 $l$ 右移，直到窗口内不再有重复的字符。在这之后，我们将 $s[r]$ 加入窗口内，此时如果窗口的长度大于等于 $3$，那么我们就找到了一个以 $s[r]$ 结尾的长度为 $3$ 的好子字符串。

遍历结束后，我们就找到了所有的好子字符串的数量。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

> 该解法可以拓展到长度为 $k$ 的好子字符串的数量。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Count length-$3$ substrings with distinct characters. Checking every triple works; a sliding window generalizes to any $k$.
>
> Keep a duplicate-free window: $\textit{mask}$ marks letters inside it, and the left end advances on a repeat. When the window is at least length $3$, the triple ending at the right end is distinct and we add one.

We can maintain a sliding window such that the characters within the window are not repeated. Initially, we use a binary integer $\textit{mask}$ of length $26$ to represent the characters within the window, where the $i$-th bit being $1$ indicates that character $i$ has appeared in the window, otherwise it indicates that character $i$ has not appeared in the window.

Then, we traverse the string $s$. For each position $r$, if $s[r]$ has appeared in the window, we need to move the left boundary $l$ of the window to the right until there are no repeated characters in the window. After this, we add $s[r]$ to the window. At this point, if the length of the window is greater than or equal to $3$, then we have found a good substring of length $3$ ending at $s[r]$.

After the traversal, we have found the number of all good substrings.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

> This solution can be extended to find the number of good substrings of length $k$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 l = 0, mask = 0, ans = 0"]) --> A["右指针 r 遍历字符串 s"]
    A --> B{"mask 中已包含 s[r]?"}
    B -->|"是"| C["左端 l 右移并从 mask 异或清除 s[l]"]
    B -->|"否"| D["将 s[r] 加入位掩码 mask"]
    C --> B
    D --> E{"窗口长度 r - l + 1 ≥ 3?"}
    E -->|"是"| F["ans++"]
    E -->|"否"| A
    F --> A
    A -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1876 Substrings of Size Three with Distinct Characters.js](./1876%20Substrings%20of%20Size%20Three%20with%20Distinct%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function countGoodSubstrings(s) {
    let ans = 0;
    const n = s.length;
    for(let l = 0, r = 0, mask = 0; r < n; ++r){
        const x = s.charCodeAt(r) - 'a'.charCodeAt(0);
        while(mask >> x & 1){
            const y = s.charCodeAt(l++) - 'a'.charCodeAt(0);
            mask ^= 1 << y;
        }
        mask |= 1 << x;
        ans += r - l + 1 >= 3 ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[1876 Substrings of Size Three with Distinct Characters.go](./1876%20Substrings%20of%20Size%20Three%20with%20Distinct%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/description/

func countGoodSubstrings(s string) (ans int) {
	mask, l := 0, 0
	for r, c := range s {
		x := int(c - 'a')
		for (mask>>x)&1 == 1 {
			y := int(s[l] - 'a')
			l++
			mask ^= 1 << y
		}
		mask |= 1 << x
		if r-l+1 >= 3 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1876 Substrings of Size Three with Distinct Characters.rs](./1876%20Substrings%20of%20Size%20Three%20with%20Distinct%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/description/

impl Solution {
    pub fn count_good_substrings(s: String) -> i32 {
        let mut result = 0;
        let mut iter = s.bytes();
        let mut first = iter.next().unwrap();
        let mut second = first;

        for c in iter {
            result += i32::from(first != second && first != c && second != c);
            first = second;
            second = c;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1876](https://leetcode.cn/problems/substrings-of-size-three-with-distinct-characters/description/) · [LeetCode #1876](https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/description/)。
