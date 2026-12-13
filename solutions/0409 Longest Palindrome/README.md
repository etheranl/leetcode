# [409. 最长回文串 (Longest Palindrome)](https://leetcode.cn/problems/longest-palindrome/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-palindrome/description/) | 源码：[JavaScript](./409%20Longest%20Palindrome.js) · [Go](./409%20Longest%20Palindrome.go) · [Rust](./409%20Longest%20Palindrome.rs)

## 题目描述

<p>给定一个包含大写字母和小写字母的字符串<meta charset="UTF-8" />&nbsp;<code>s</code>&nbsp;，返回&nbsp;<em>通过这些字母构造成的 <strong>最长的 <span data-keyword="palindrome-string">回文串</span></strong></em>&nbsp;的长度。</p>

<p>在构造过程中，请注意 <strong>区分大小写</strong> 。比如&nbsp;<code>"Aa"</code>&nbsp;不能当做一个回文字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1: </strong></p>

<pre>
<strong>输入:</strong>s = "abccccdd"
<strong>输出:</strong>7
<strong>解释:</strong>
我们可以构造的最长的回文串是"dccaccd", 它的长度是 7。
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong>s = "a"
<strong>输出:</strong>1
<strong>解释：</strong>可以构造的最长回文串是"a"，它的长度是 1。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 2000</code></li>
	<li><code>s</code>&nbsp;只由小写 <strong>和/或</strong> 大写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 回文至多一个出现奇数次的字符，其余必须成对。不必枚举排列，只需看每个字符能贡献多少对。
>
> 统计频次后，每个次数 $v$ 取 $v//2\times 2$ 累加；若总和仍小于 $|s|$，还可以再放一个字符到中心。
>
> 先取偶数对、再决定中心，保证长度最大且构造存在。

一个合法的回文字符串，最多存在一个出现奇数次数的字符，其余字符出现次数均为偶数。

因此，我们可以先遍历字符串 $s$，统计每个字符出现的次数，记录在数组或哈希表 $\textit{cnt}$ 中。

然后，我们遍历 $\textit{cnt}$，对于每个次数 $v$，将 $v$ 除以 2 取整，再乘以 2，累加到答案 $\textit{ans}$ 中。

最后，如果答案小于字符串 $s$ 的长度，则将答案加一，返回 $\textit{ans}$。

时间复杂度 $O(n + |\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串 $s$ 的长度，而 $|\Sigma|$ 为字符集大小，在本题中 $|\Sigma| = 128$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> A palindrome allows at most one odd-count character; the rest must pair. We do not need to try permutations, only how many pairs each character can give.
>
> After counting, add $v//2\times 2$ for every frequency $v$. If the total is still shorter than $|s|$, one leftover character can sit in the center.
>
> Taking pairs first, then the optional center, yields a maximum feasible length.

A valid palindrome string can have at most one character that appears an odd number of times, and the rest of the characters appear an even number of times.

Therefore, we can first traverse the string $s$, count the number of occurrences of each character, and record it in an array or hash table $\textit{cnt}$.

Then, we traverse $\textit{cnt}$, for each count $v$, we divide $v$ by 2, take the integer part, multiply by 2, and add it to the answer $\textit{ans}$.

Finally, if the answer is less than the length of the string $s$, we increment the answer by one and return $\textit{ans}$.

The time complexity is $O(n + |\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $|\Sigma|$ is the size of the character set. In this problem, $|\Sigma| = 128$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化奇数频次字符集合 odd"]
    A --> B["逐个遍历字符串中字符 ch"]
    B --> C{"ch 是否已在 odd 中?"}
    C -->|"是"| D["从 odd 中移除 ch（凑成一对）"]
    C -->|"否"| E["将 ch 加入 odd（等待配对）"]
    D --> B
    E --> B
    B --> Z(["返回 s.length - max(0, odd.size - 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[409 Longest Palindrome.js](./409%20Longest%20Palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-palindrome/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var longestPalindrome = function (s) {
  const odd = new Set();
  for (const ch of s) if (!odd.delete(ch)) odd.add(ch);
  return s.length - Math.max(0, odd.size - 1);
};
```

### Go

> 源码：[409 Longest Palindrome.go](./409%20Longest%20Palindrome.go)

```go
// @desc see:https://leetcode.com/problems/longest-palindrome/description/

func longestPalindrome(s string) (ans int) {
	cnt := [128]int{}
	for _, c := range s {
		cnt[c]++
	}
	for _, v := range cnt {
		ans += v / 2 * 2
	}
	if ans < len(s) {
		ans++
	}
	return
}
```

### Rust

> 源码：[409 Longest Palindrome.rs](./409%20Longest%20Palindrome.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-palindrome/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_palindrome(s: String) -> i32 {
        let mut cnt = HashMap::new();
        for ch in s.chars() {
            *cnt.entry(ch).or_insert(0) += 1;
        }

        let mut ans = 0;
        for &v in cnt.values() {
            ans += (v / 2) * 2;
        }

        if ans < (s.len() as i32) {
            ans += 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #409](https://leetcode.cn/problems/longest-palindrome/description/) · [LeetCode #409](https://leetcode.com/problems/longest-palindrome/description/)。
