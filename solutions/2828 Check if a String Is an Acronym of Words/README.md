# [2828. 判别首字母缩略词 (Check if a String Is an Acronym of Words)](https://leetcode.cn/problems/check-if-a-string-is-an-acronym-of-words/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-a-string-is-an-acronym-of-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-a-string-is-an-acronym-of-words/description/) · [源码文件](./2828%20Check%20if%20a%20String%20Is%20an%20Acronym%20of%20Words.js)

## 题目描述

<p>给你一个字符串数组&nbsp;<code>words</code> 和一个字符串 <code>s</code> ，请你判断 <code>s</code> 是不是 <code>words</code> 的 <strong>首字母缩略词</strong> 。</p>

<p>如果可以按顺序串联 <code>words</code> 中每个字符串的第一个字符形成字符串 <code>s</code> ，则认为 <code>s</code> 是 <code>words</code> 的首字母缩略词。例如，<code>"ab"</code> 可以由 <code>["apple", "banana"]</code> 形成，但是无法从 <code>["bear", "aardvark"]</code> 形成。</p>

<p>如果 <code>s</code> 是 <code>words</code> 的首字母缩略词，返回 <code>true</code><em> </em>；否则，返回<em> </em><code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["alice","bob","charlie"], s = "abc"
<strong>输出：</strong>true
<strong>解释：</strong>words 中 "alice"、"bob" 和 "charlie" 的第一个字符分别是 'a'、'b' 和 'c'。因此，s = "abc" 是首字母缩略词。 
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["an","apple"], s = "a"
<strong>输出：</strong>false
<strong>解释：</strong>words 中 "an" 和 "apple" 的第一个字符分别是 'a' 和 'a'。
串联这些字符形成的首字母缩略词是 "aa" 。
因此，s = "a" 不是首字母缩略词。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["never","gonna","give","up","on","you"], s = "ngguoy"
<strong>输出：</strong>true
<strong>解释：</strong>串联数组 words 中每个字符串的第一个字符，得到字符串 "ngguoy" 。
因此，s = "ngguoy" 是首字母缩略词。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10</code></li>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>words[i]</code> 和 <code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 首字母缩略词即每个单词首字符的拼接。一次遍历取出首字母并与 $s$ 比较即可。

我们可以遍历数组 $\textit{words}$ 中的每个字符串，将其首字母拼接起来，得到一个新的字符串 $t$，然后判断 $t$ 是否等于 $s$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{words}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> An acronym is the concatenation of each word's first character. One pass that joins those letters and compares with $s$ is enough.

We can iterate over each string in the array $\textit{words}$, concatenate their first letters to form a new string $t$, and then check if $t$ is equal to $s$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 与字符串 s"]) --> A["提取 words 中每个单词的首字符 w[0]"]
    A --> B["按顺序拼接成字符串 t"]
    B --> C{"t 等于 s?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| E(["返回 false"])
```

## 代码实现 / Implementation

> 源码：[2828 Check if a String Is an Acronym of Words.js](./2828%20Check%20if%20a%20String%20Is%20an%20Acronym%20of%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-a-string-is-an-acronym-of-words/description/
 */

/**
 * @param {string[]} words
 * @param {string} s
 * @return {boolean}
 */
function isAcronym(words, s) {
    return words.map((w)=>w[0]).join('') === s;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2828](https://leetcode.cn/problems/check-if-a-string-is-an-acronym-of-words/description/) · [LeetCode #2828](https://leetcode.com/problems/check-if-a-string-is-an-acronym-of-words/description/)。
