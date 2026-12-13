# [1910. 删除一个字符串中所有出现的给定子字符串 (Remove All Occurrences of a Substring)](https://leetcode.cn/problems/remove-all-occurrences-of-a-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-all-occurrences-of-a-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-all-occurrences-of-a-substring/description/) · [源码文件](./1910%20Remove%20All%20Occurrences%20of%20a%20Substring.js)

## 题目描述

<p>给你两个字符串 <code>s</code> 和 <code>part</code> ，请你对 <code>s</code> 反复执行以下操作直到 <b>所有</b> 子字符串 <code>part</code> 都被删除：</p>

<ul>
	<li>找到 <code>s</code> 中 <strong>最左边</strong> 的子字符串 <code>part</code> ，并将它从 <code>s</code> 中删除。</li>
</ul>

<p>请你返回从 <code>s</code> 中删除所有 <code>part</code> 子字符串以后得到的剩余字符串。</p>

<p>一个 <strong>子字符串</strong> 是一个字符串中连续的字符序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "daabcbaabcbc", part = "abc"
<b>输出：</b>"dab"
<b>解释：</b>以下操作按顺序执行：
- s = "da<strong>abc</strong>baabcbc" ，删除下标从 2 开始的 "abc" ，得到 s = "dabaabcbc" 。
- s = "daba<strong>abc</strong>bc" ，删除下标从 4 开始的 "abc" ，得到 s = "dababc" 。
- s = "dab<strong>abc</strong>" ，删除下标从 3 开始的 "abc" ，得到 s = "dab" 。
此时 s 中不再含有子字符串 "abc" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "axxxxyyyyb", part = "xy"
<b>输出：</b>"ab"
<b>解释：</b>以下操作按顺序执行：
- s = "axxx<strong>xy</strong>yyyb" ，删除下标从 4 开始的 "xy" ，得到 s = "axxxyyyb" 。
- s = "axx<strong>xy</strong>yyb" ，删除下标从 3 开始的 "xy" ，得到 s = "axxyyb" 。
- s = "ax<strong>xy</strong>yb" ，删除下标从 2 开始的 "xy" ，得到 s = "axyb" 。
- s = "a<strong>xy</strong>b" ，删除下标从 1 开始的 "xy" ，得到 s = "ab" 。
此时 s 中不再含有子字符串 "xy" 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>1 &lt;= part.length &lt;= 1000</code></li>
	<li><code>s</code>​​​​​​ 和 <code>part</code> 只包小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：暴力替换

> **思考**
>
> $s$ 与 $\textit{part}$ 长度分别不超过 $10^3$，反复寻找并删除一次出现的代价可接受，不必先构造自动机。
>
> 每次用库函数替换最左侧的 $\textit{part}$，直到不再出现。删除后可能拼出新的 $\textit{part}$，因此必须循环而非只扫一遍。
>
> 总长度每次至少缩短 $|\textit{part}|$，循环次数有上界，实现与题意一致。

我们循环判断 $s$ 中是否存在字符串 $\textit{part}$，是则进行一次替换，继续循环此操作，直至 $s$ 中不存在字符串 $\textit{part}$，返回此时的 $s$ 作为答案字符串。

时间复杂度 $O(n^2 + nm)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是字符串 $s$ 和字符串 $\textit{part}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brute Force

> **Thinking**
>
> Both $s$ and $\textit{part}$ are at most $10^3$ long, so repeatedly locating and erasing one occurrence is acceptable.
>
> Each step replaces the leftmost $\textit{part}$. A later concatenation may recreate $\textit{part}$, so the loop continues until none remain.
>
> Every replacement shortens $s$, so the process terminates and matches the required leftmost-first order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与子串 part"]) --> A{"s 中是否包含 part?"}
    A -->|"否"| Z(["返回最终字符串 s"])
    A -->|"是"| B["替换 s 中最左侧出现的 part 为空串"]
    B --> C["删后可能拼出新 part，回到条件重新检测"]
    C --> A
```

## 代码实现 / Implementation

> 源码：[1910 Remove All Occurrences of a Substring.js](./1910%20Remove%20All%20Occurrences%20of%20a%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-all-occurrences-of-a-substring/description/
 */

/**
 * @param {string} s
 * @param {string} part
 * @return {string}
 */
function removeOccurrences(s, part) {
    while(s.includes(part)){
        s = s.replace(part, '');
    }
    return s;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1910](https://leetcode.cn/problems/remove-all-occurrences-of-a-substring/description/) · [LeetCode #1910](https://leetcode.com/problems/remove-all-occurrences-of-a-substring/description/)。
