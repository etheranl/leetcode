# [1371. 每个元音包含偶数次的最长子字符串 (Find the Longest Substring Containing Vowels in Even Counts)](https://leetcode.cn/problems/find-the-longest-substring-containing-vowels-in-even-counts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`哈希表`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-longest-substring-containing-vowels-in-even-counts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/description/) | 源码：[JavaScript](./1371%20Find%20the%20Longest%20Substring%20Containing%20Vowels%20in%20Even%20Counts.js) · [Go](./1371%20Find%20the%20Longest%20Substring%20Containing%20Vowels%20in%20Even%20Counts.go) · [Rust](./1371%20Find%20the%20Longest%20Substring%20Containing%20Vowels%20in%20Even%20Counts.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，请你返回满足以下条件的最长子字符串的长度：每个元音字母，即&nbsp;&#39;a&#39;，&#39;e&#39;，&#39;i&#39;，&#39;o&#39;，&#39;u&#39; ，在子字符串中都恰好出现了偶数次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = &quot;eleetminicoworoep&quot;
<strong>输出：</strong>13
<strong>解释：</strong>最长子字符串是 &quot;leetminicowor&quot; ，它包含 <strong>e，i，o</strong>&nbsp;各 2 个，以及 0 个 <strong>a</strong>，<strong>u </strong>。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = &quot;leetcodeisgreat&quot;
<strong>输出：</strong>5
<strong>解释：</strong>最长子字符串是 &quot;leetc&quot; ，其中包含 2 个 <strong>e</strong> 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = &quot;bcbcbc&quot;
<strong>输出：</strong>6
<strong>解释：</strong>这个示例中，字符串 &quot;bcbcbc&quot; 本身就是最长的，因为所有的元音 <strong>a，</strong><strong>e，</strong><strong>i，</strong><strong>o，</strong><strong>u</strong> 都出现了 0 次。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 x 10^5</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀异或 + 数组或哈希表

> **思考**
>
> 最长子串使五个元音各出现偶数次。 $n \le 5 \times 10^5$，不能枚举两端。偶数次等价于两端前缀的奇偶状态相同。用五位掩码表示当前前缀各元音奇偶，记下每种掩码首次出现的位置，再次出现时用 $i-j$ 更新最长长度。

根据题目描述，如果我们用一个数字表示字符串 $s$ 的某个前缀中每个元音字母出现的次数的奇偶性，那么当两个前缀的这个数字相同时，这两个前缀的交集就是一个符合条件的子字符串。

我们可以用一个二进制数的低五位分别表示五个元音字母的奇偶性，其中第 $i$ 位为 $1$ 表示该元音字母在子字符串中出现了奇数次，为 $0$ 表示该元音字母在子字符串中出现了偶数次。

我们用 $\textit{mask}$ 表示这个二进制数，用一个数组或哈希表 $d$ 记录每个 $\textit{mask}$ 第一次出现的位置。初始时，我们将 $d[0] = -1$，表示空字符串的开始位置为 $-1$。

遍历字符串 $s$，如果遇到元音字母，就将 $\textit{mask}$ 的对应位取反。接下来，我们判断 $\textit{mask}$ 是否在之前出现过，如果出现过，那么我们就找到了一个符合条件的子字符串，其长度为当前位置减去 $\textit{mask}$ 上一次出现的位置。否则，我们将 $\textit{mask}$ 的当前位置存入 $d$。

遍历结束后，我们就找到了最长的符合条件的子字符串。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix XOR + Array or Hash Table

> **Thinking**
>
> The longest substring in which every vowel occurs evenly. $n \le 5 \times 10^5$ rules out both ends. Even counts mean two prefixes share the same parity mask. A five-bit mask tracks those parities; the first index of each mask plus a later repeat $i$ yields length $i-j$.

According to the problem description, if we use a number to represent the parity of the occurrences of each vowel in a prefix of the string $s$, then when two prefixes have the same number, the substring between these two prefixes is a valid substring.

We can use the lower five bits of a binary number to represent the parity of the five vowels, where the $i$-th bit being $1$ means the vowel appears an odd number of times in the substring, and $0$ means it appears an even number of times.

We use $\textit{mask}$ to represent this binary number and use an array or hash table $d$ to record the first occurrence of each $\textit{mask}$. Initially, we set $d[0] = -1$, indicating that the start position of the empty string is $-1$.

We traverse the string $s$, and if we encounter a vowel, we toggle the corresponding bit in $\textit{mask}$. Next, we check if $\textit{mask}$ has appeared before. If it has, we have found a valid substring, and its length is the current position minus the last occurrence of $\textit{mask}$. Otherwise, we store the current position of $\textit{mask}$ in $d$.

After traversing the string, we will have found the longest valid substring.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["数组 d[32] 记录各奇偶掩码首次出现下标, d[0]=0"]
    A --> B["遍历字符串 s, 遇到元音 aeiou 则异或对应位"]
    B --> C{"当前掩码 mask 在 d 中已记录过?"}
    C -->|"是"| D["用当前下标减去 d[mask] 更新最大长度 ans"]
    C -->|"否"| E["记录 d[mask] = 当前位置"]
    D --> Z(["返回最长偶次元音子串长度 ans"])
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1371 Find the Longest Substring Containing Vowels in Even Counts.js](./1371%20Find%20the%20Longest%20Substring%20Containing%20Vowels%20in%20Even%20Counts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function findTheLongestSubstring(s) {
    const vowels = 'aeiou';
    const d = Array(32).fill(1 << 29);
    d[0] = 0;
    let [ans, mask] = [
        0,
        0
    ];
    for(let i = 1; i <= s.length; i++){
        const c = s[i - 1];
        for(let j = 0; j < 5; j++){
            if (c === vowels[j]) {
                mask ^= 1 << j;
                break;
            }
        }
        ans = Math.max(ans, i - d[mask]);
        d[mask] = Math.min(d[mask], i);
    }
    return ans;
}
```

### Go

> 源码：[1371 Find the Longest Substring Containing Vowels in Even Counts.go](./1371%20Find%20the%20Longest%20Substring%20Containing%20Vowels%20in%20Even%20Counts.go)

```go
// @desc see:https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/description/

func findTheLongestSubstring(s string) (ans int) {
    vowels := "aeiou"
    d := [32]int{}
    for i := range d {
        d[i] = 1 << 29
    }
    d[0] = 0
    mask := 0
    for i := 1; i <= len(s); i++ {
        c := s[i-1]
        for j := 0; j < 5; j++ {
            if c == vowels[j] {
                mask ^= 1 << j
                break
            }
        }
        ans = max(ans, i-d[mask])
        d[mask] = min(d[mask], i)
    }
    return
}
```

### Rust

> 源码：[1371 Find the Longest Substring Containing Vowels in Even Counts.rs](./1371%20Find%20the%20Longest%20Substring%20Containing%20Vowels%20in%20Even%20Counts.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/description/

impl Solution {
    pub fn find_the_longest_substring(s: String) -> i32 {
        let mut result = 0;
        let mut cache = [0_u32; 32];
        let mut state = 0;

        cache[0] = 1;

        for (i, c) in (2..).zip(s.bytes()) {
            state ^= match c {
                b'a' => 1 << 0,
                b'e' => 1 << 1,
                b'i' => 1 << 2,
                b'o' => 1 << 3,
                b'u' => 1 << 4,
                _ => 0,
            };

            let first_index = &mut cache[state];

            if *first_index == 0 {
                *first_index = i;
            } else {
                result = result.max(i - *first_index);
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
- 题目来源：[力扣中文 #1371](https://leetcode.cn/problems/find-the-longest-substring-containing-vowels-in-even-counts/description/) · [LeetCode #1371](https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/description/)。
