# [2083. 求以相同字母开头和结尾的子串总数 (Substrings That Begin and End With the Same Letter) 🔒](https://leetcode.cn/problems/substrings-that-begin-and-end-with-the-same-letter/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`计数`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/substrings-that-begin-and-end-with-the-same-letter/description/) · [LeetCode 英文题面](https://leetcode.com/problems/substrings-that-begin-and-end-with-the-same-letter/description/) | 源码：[JavaScript](./2083%20Substrings%20That%20Begin%20and%20End%20With%20the%20Same%20Letter.js) · [Go](./2083%20Substrings%20That%20Begin%20and%20End%20With%20the%20Same%20Letter.go) · [Rust](./2083%20Substrings%20That%20Begin%20and%20End%20With%20the%20Same%20Letter.rs)

## 题目描述

<p>给你一个仅由小写英文字母组成的，&nbsp; 下标从 <code>0</code> 开始的字符串 <code>s</code> 。返回 <code>s</code> 中以相同字符开头和结尾的子字符串总数。</p>

<p>子字符串是字符串中连续的非空字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abcba"
<strong>输出：</strong>7
<strong>解释：</strong>
以相同字母开头和结尾的长度为 1 的子串是："a"、"b"、"c"、"b" 和 "a" 。
以相同字母开头和结尾的长度为 3 的子串是："bcb" 。
以相同字母开头和结尾的长度为 5 的子串是："abcba" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abacad"
<strong>输出：</strong>9
<strong>解释：</strong>
以相同字母开头和结尾的长度为 1 的子串是："a"、"b"、"a"、"c"、"a" 和 "d" 。
以相同字母开头和结尾的长度为 3 的子串是："aba" 和 "aca" 。
以相同字母开头和结尾的长度为 5 的子串是："abaca" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "a"
<strong>输出：</strong>1
<strong>解释：</strong>
只有一个，以相同字母开头和结尾的长度为 1 的子串是："a"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：数组或哈希表

> **思考**
>
> 子串起点终点同字母。枚举两端是平方， $n \le 10^5$。以某字母结尾的子串个数等于该字母至此出现次数（含单字符）。
>
> 边走边累加计数器，每见到 $c$ 先加一再把新频次加入答案。

我们可以用哈希表或者一个长度为 $26$ 的数组 $\textit{cnt}$ 来记录每个字符出现的次数。

遍历字符串 $s$，对于每个字符 $c$，我们将 $\textit{cnt}[c]$ 的值加 $1$，然后将 $\textit{cnt}[c]$ 的值加到答案中。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $\Sigma$ 是字符集，这里是小写英文字母，所以 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Array or Hash Table

> **Thinking**
>
> Substrings whose ends share a letter. Pair enumeration is quadratic for $n \le 10^5$. Those ending at a given $c$ equal the number of $c$s seen so far (including now).
>
> Increment the counter for $c$ and add the new frequency to the answer.

We can use a hash table or an array $\textit{cnt}$ of length $26$ to record the occurrences of each character.

Traverse the string $s$. For each character $c$, increment the value of $\textit{cnt}[c]$ by $1$, and then add the value of $\textit{cnt}[c]$ to the answer.

Finally, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the character set. Here, it is lowercase English letters, so $|\Sigma|=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化频次表 cnt 与答案 ans = 0"]
    A --> B["顺序遍历每个字符 c"]
    B --> C["将字符频次 cnt[c] 加 1"]
    C --> D["将 cnt[c] 累加至 ans (含单字符与历史配对)"]
    D --> B
    B -->|"遍历结束"| Z(["返回同首尾子串总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2083 Substrings That Begin and End With the Same Letter.js](./2083%20Substrings%20That%20Begin%20and%20End%20With%20the%20Same%20Letter.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/substrings-that-begin-and-end-with-the-same-letter/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var numberOfSubstrings = function (s) {
    const cnt = {};
    let ans = 0;
    for (const c of s) {
        cnt[c] = (cnt[c] || 0) + 1;
        ans += cnt[c];
    }
    return ans;
};
```

### Go

> 源码：[2083 Substrings That Begin and End With the Same Letter.go](./2083%20Substrings%20That%20Begin%20and%20End%20With%20the%20Same%20Letter.go)

```go
// @desc see:https://leetcode.com/problems/substrings-that-begin-and-end-with-the-same-letter/description/

func numberOfSubstrings(s string) (ans int64) {
	cnt := [26]int{}
	for _, c := range s {
		c -= 'a'
		cnt[c]++
		ans += int64(cnt[c])
	}
	return ans
}
```

### Rust

> 源码：[2083 Substrings That Begin and End With the Same Letter.rs](./2083%20Substrings%20That%20Begin%20and%20End%20With%20the%20Same%20Letter.rs)

```rust
// @desc see:https://leetcode.com/problems/substrings-that-begin-and-end-with-the-same-letter/description/

impl Solution {
    pub fn number_of_substrings(s: String) -> i64 {
        let mut cnt = [0; 26];
        let mut ans = 0_i64;
        for c in s.chars() {
            let idx = (c as u8 - b'a') as usize;
            cnt[idx] += 1;
            ans += cnt[idx];
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2083](https://leetcode.cn/problems/substrings-that-begin-and-end-with-the-same-letter/description/) · [LeetCode #2083](https://leetcode.com/problems/substrings-that-begin-and-end-with-the-same-letter/description/)。
