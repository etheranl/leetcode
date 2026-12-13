# [647. 回文子串 (Palindromic Substrings)](https://leetcode.cn/problems/palindromic-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/palindromic-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindromic-substrings/description/) | 源码：[JavaScript](./647%20Palindromic%20Substrings.js) · [Go](./647%20Palindromic%20Substrings.go) · [Rust](./647%20Palindromic%20Substrings.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，请你统计并返回这个字符串中 <strong>回文子串</strong> 的数目。</p>

<p><strong>回文字符串</strong> 是正着读和倒过来读一样的字符串。</p>

<p><strong>子字符串</strong> 是字符串中的由连续字符组成的一个序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abc"
<strong>输出：</strong>3
<strong>解释：</strong>三个回文子串: "a", "b", "c"
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aaa"
<strong>输出：</strong>6
<strong>解释：</strong>6个回文子串: "a", "a", "a", "aa", "aa", "aaa"</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：从中心向两侧扩展回文串

> **思考**
>
> 统计回文子串个数。DP 填 $n^2$ 个区间位也能做，但只需计数、不必存表。
>
> 枚举 $2n-1$ 个中心（奇偶长度），向两侧扩展直到失配，每成功一步计一个回文。

我们可以枚举回文串的中心位置，然后向两侧扩展，统计回文串的数量。对于长度为 $n$ 的字符串，回文串的中心位置共有 $2n-1$ 个（包括奇数长度和偶数长度的回文串）。对于每个中心位置，我们向两侧扩展，直到不满足回文串的条件为止，统计回文串的数量。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Expand Around Center

> **Thinking**
>
> Count palindromic substrings. A full $n^2$ DP table works but is unnecessary if we only need the count.
>
> Expand around $2n-1$ centers (odd and even) and increment once for every successful step.

We can enumerate the center position of each palindrome and expand outward to count the number of palindromic substrings. For a string of length $n$, there are $2n-1$ possible center positions (covering both odd-length and even-length palindromes). For each center, we expand outward until the palindrome condition is no longer satisfied, and count the number of palindromic substrings.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化回文计数 ans = 0"]
    A --> B{"枚举中心 k 从 0 到 2n - 2?"}
    B -->|"否"| Z(["返回回文子串总数 ans"])
    B -->|"是"| C["设置左右指针 i = k/2, j = (k+1)/2"]
    C --> D{"i ≥ 0 且 j 小于 n 且 s[i] == s[j]?"}
    D -->|"是"| E["ans 加 1，i 左移且 j 右移继续扩展"]
    E --> D
    D -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[647 Palindromic Substrings.js](./647%20Palindromic%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindromic-substrings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countSubstrings = function (s) {
    let ans = 0;
    const n = s.length;
    for (let k = 0; k < n * 2 - 1; ++k) {
        let i = k >> 1;
        let j = (k + 1) >> 1;
        while (~i && j < n && s[i] == s[j]) {
            ++ans;
            --i;
            ++j;
        }
    }
    return ans;
};
```

### Go

> 源码：[647 Palindromic Substrings.go](./647%20Palindromic%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/palindromic-substrings/description/

func countSubstrings(s string) int {
	ans, n := 0, len(s)
	for k := 0; k < n*2-1; k++ {
		i, j := k/2, (k+1)/2
		for i >= 0 && j < n && s[i] == s[j] {
			ans++
			i, j = i-1, j+1
		}
	}
	return ans
}
```

### Rust

> 源码：[647 Palindromic Substrings.rs](./647%20Palindromic%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/palindromic-substrings/description/

impl Solution {
    pub fn count_substrings(s: String) -> i32 {
        let s = s.into_bytes();
        let mut result = s.len();

        for i in 1..s.len() {
            result += s[..i]
                .iter()
                .rev()
                .zip(&s[i..])
                .take_while(|(left, right)| left == right)
                .count();

            result += s[..i]
                .iter()
                .rev()
                .zip(&s[i + 1..])
                .take_while(|(left, right)| left == right)
                .count();
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #647](https://leetcode.cn/problems/palindromic-substrings/description/) · [LeetCode #647](https://leetcode.com/problems/palindromic-substrings/description/)。
