# [1180. 统计只含单一字母的子串 (Count Substrings with Only One Distinct Letter) 🔒](https://leetcode.cn/problems/count-substrings-with-only-one-distinct-letter/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-substrings-with-only-one-distinct-letter/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-substrings-with-only-one-distinct-letter/description/) | 源码：[JavaScript](./1180%20Count%20Substrings%20with%20Only%20One%20Distinct%20Letter.js) · [Go](./1180%20Count%20Substrings%20with%20Only%20One%20Distinct%20Letter.go) · [Rust](./1180%20Count%20Substrings%20with%20Only%20One%20Distinct%20Letter.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，返回 <em>只含 <strong>单一字母</strong> 的子串个数</em> 。</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入： </strong>s = "aaaba"
<strong>输出： </strong>8
<strong>解释： </strong>只含单一字母的子串分别是 "aaa"， "aa"， "a"， "b"。
"aaa" 出现 1 次。
"aa" 出现 2 次。
"a" 出现 4 次。
"b" 出现 1 次。
所以答案是 1 + 2 + 4 + 1 = 8。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入： </strong>s = "aaaaaaaaaa"
<strong>输出： </strong>55
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s[i]</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 仅含一种字母的子串必落在一段连续相同字符内。长为 $L$ 的段贡献 $L(L+1)/2$ 个子串。双指针切出每段长度，按三角数累加，不必枚举全部 $O(n^2)$ 子串。

我们可以使用双指针，用指针 $i$ 指向当前子串的起始位置，指针 $j$ 向右移动到第一个与 $s[i]$ 不同的位置，那么 $[i,..j-1]$ 就是以 $s[i]$ 为唯一字母的子串，长度为 $j-i$，那么以 $s[i]$ 为唯一字母的子串的个数就是 $\frac{(j-i+1)(j-i)}{2}$，累加到答案中。然后令 $i=j$，继续遍历，直到 $i$ 超出字符串 $s$ 的范围。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> A one-letter substring lies inside a run of equal characters. A run of length $L$ contributes $L(L+1)/2$ substrings. Two pointers measure each run and add the triangular number, instead of listing $O(n^2)$ substrings.

We can use two pointers, where pointer $i$ points to the start of the current substring, and pointer $j$ moves to the right to the first position that is different from $s[i]$. Then, $[i,..j-1]$ is a substring with $s[i]$ as the only character, and its length is $j-i$. Therefore, the number of substrings with $s[i]$ as the only character is $\frac{(j-i+1)(j-i)}{2}$, which is added to the answer. Then, we set $i=j$ and continue to traverse until $i$ exceeds the range of string $s$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化左指针 i=0 与答案 ans=0"]
    A --> B{"i 小于 n?"}
    B -->|"是"| C["右指针 j=i, 计数值 cnt=0"]
    C --> D{"j 小于 n 且 s[j] = s[i]?"}
    D -->|"是"| E["j 与 cnt 自增 1, ans 累加 cnt"]
    E --> D
    D -->|"否"| F["令 i = j 开启下一连续段"]
    F --> B
    B -->|"否"| Z(["返回单字母子串总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1180 Count Substrings with Only One Distinct Letter.js](./1180%20Count%20Substrings%20with%20Only%20One%20Distinct%20Letter.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-substrings-with-only-one-distinct-letter/description/
 */

function countLetters(s) {
    let ans = 0;
    const n = s.length;
    for(let i = 0; i < n;){
        let j = i;
        let cnt = 0;
        while(j < n && s[j] === s[i]){
            ++j;
            ans += ++cnt;
        }
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[1180 Count Substrings with Only One Distinct Letter.go](./1180%20Count%20Substrings%20with%20Only%20One%20Distinct%20Letter.go)

```go
// @desc see:https://leetcode.com/problems/count-substrings-with-only-one-distinct-letter/description/

func countLetters(s string) int {
	ans := 0
	for i, n := 0, len(s); i < n; {
		j := i
		for j < n && s[j] == s[i] {
			j++
		}
		ans += (1 + j - i) * (j - i) / 2
		i = j
	}
	return ans
}
```

### Rust

> 源码：[1180 Count Substrings with Only One Distinct Letter.rs](./1180%20Count%20Substrings%20with%20Only%20One%20Distinct%20Letter.rs)

```rust
// @desc see:https://leetcode.com/problems/count-substrings-with-only-one-distinct-letter/description/

impl Solution {
    pub fn count_letters(s: String) -> i32 {
        let mut prev: Option<char> = None;
        let mut count = 0;
        let mut sum = 0;
        for c in s.chars() {
            if let Some(prev_c) = prev {
                if c == prev_c {
                    count += 1;
                } else {
                    sum += count * (count + 1) / 2;
                    count = 1;
                    prev = Some(c);
                }
            } else {
                count = 1;
                prev = Some(c);
            }
        }
        sum += count * (count + 1) / 2;
        sum as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1180](https://leetcode.cn/problems/count-substrings-with-only-one-distinct-letter/description/) · [LeetCode #1180](https://leetcode.com/problems/count-substrings-with-only-one-distinct-letter/description/)。
