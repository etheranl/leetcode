# [266. 回文排列 (Palindrome Permutation) 🔒](https://leetcode.cn/problems/palindrome-permutation/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/palindrome-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindrome-permutation/description/) · [源码文件](./266%20Palindrome%20Permutation.js)

## 题目描述

<p>给你一个字符串 <code>s</code> ，如果该字符串的某个排列是 <span data-keyword="palindrome-string">回文串</span> ，则返回 <code>true</code> ；否则，返回<em> </em><code>false</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "code"
<strong>输出：</strong>false
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aab"
<strong>输出：</strong>true
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "carerac"
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5000</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 能排成回文当且仅当最多一个字符出现奇数次。统计频次后看奇数个计数是否少于 $2$。

如果一个字符串是回文串，那么至多只有一个字符出现奇数次数，其余字符都出现偶数次数。因此我们只需要统计每个字符出现的次数，然后判断是否满足这个条件即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串的长度，而 $|\Sigma|$ 是字符集的大小，本题中字符集为小写字母，因此 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> A permutation is a palindrome iff at most one character has an odd count. Tally frequencies and test that the number of odd counts is less than $2$.

If a string is a palindrome, at most one character can appear an odd number of times, while all other characters must appear an even number of times. Therefore, we only need to count the occurrences of each character and then check if this condition is satisfied.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $|\Sigma|$ is the size of the character set. In this problem, the character set consists of lowercase letters, so $|\Sigma|=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["用哈希表或数组统计每个字符频次"]
    A --> B["遍历频次表统计出现奇数次的字符种类数 odd"]
    B --> C{"odd 小于 2 ?"}
    C -->|"是"| Z(["可排成回文, 返回 true"])
    C -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

> 源码：[266 Palindrome Permutation.js](./266%20Palindrome%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindrome-permutation/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var canPermutePalindrome = function (s) {
    const cnt = new Map();
    for (const c of s) {
        cnt.set(c, (cnt.get(c) || 0) + 1);
    }
    return [...cnt.values()].filter(v => v % 2 === 1).length < 2;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #266](https://leetcode.cn/problems/palindrome-permutation/description/) · [LeetCode #266](https://leetcode.com/problems/palindrome-permutation/description/)。
