# [1641. 统计字典序元音字符串的数目 (Count Sorted Vowel Strings)](https://leetcode.cn/problems/count-sorted-vowel-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-sorted-vowel-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-sorted-vowel-strings/description/) · [源码文件](./1641%20Count%20Sorted%20Vowel%20Strings.js)

## 题目描述

<p>给你一个整数 <code>n</code>，请返回长度为 <code>n</code> 、仅由元音 (<code>a</code>, <code>e</code>, <code>i</code>, <code>o</code>, <code>u</code>) 组成且按 <strong>字典序排列</strong> 的字符串数量。</p>

<p>字符串 <code>s</code> 按 <strong>字典序排列</strong> 需要满足：对于所有有效的 <code>i</code>，<code>s[i]</code> 在字母表中的位置总是与 <code>s[i+1]</code> 相同或在 <code>s[i+1]</code> 之前。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>5
<strong>解释：</strong>仅由元音组成的 5 个字典序字符串为 <code>["a","e","i","o","u"]</code>
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>15
<strong>解释：</strong>仅由元音组成的 15 个字典序字符串为
["aa","ae","ai","ao","au","ee","ei","eo","eu","ii","io","iu","oo","ou","uu"]
注意，"ea" 不是符合题意的字符串，因为 'e' 在字母表中的位置比 'a' 靠后
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 33
<strong>输出：</strong>66045
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 50</code> </li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 长度为 $n$ 的非降元音串等价于从 $5$ 种字母中可重复地按序选取。 $n$ 通常不超过 $50$，按「已放 $i$ 个、最后字母编号为 $j$」搜索即可。
>
> $\textit{dfs}(i,j)$ 在 $i=n$ 时计 $1$，否则枚举 $k \ge j$ 继续； $\texttt{cache}$ 避免重复状态。

我们设计一个函数 $\textit{dfs}(i, j)$，表示当前已经选了 $i$ 个元音字母，且最后一个元音字母是 $j$ 的方案数。那么答案就是 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

- 如果 $i \ge n$，说明已经选了 $n$ 个元音字母，返回 $1$。
- 否则，枚举 $j$ 后面的元音字母，即 $k \in [j, 4]$，并将 $\textit{dfs}(i + 1, k)$ 的结果累加，即 $\textit{dfs}(i, j) = \sum_{k = j}^4 \textit{dfs}(i + 1, k)$。

过程中，我们可以使用记忆化搜索，将已经计算过的 $\textit{dfs}(i, j)$ 的结果保存起来，避免重复计算。

时间复杂度 $O(n \times C^2)$，空间复杂度 $O(n \times C)$。其中 $n$ 为题目给定的整数，而 $C$ 是元音字母的数量，本题中 $C = 5$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A nondecreasing vowel string of length $n$ is a weakly sorted selection from five letters. $n$ is small, so search by “placed $i$ letters, last vowel index $j$”.
>
> $\textit{dfs}(i,j)$ returns $1$ at $i=n$, otherwise sums $\textit{dfs}(i+1,k)$ for $k \ge j$, memoized to reuse states.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串长度 n"]) --> A["初始化长度 5 数组 vowelCounts 全为 1"]
    A --> B["外层循环迭代 i = 1 到 n - 1"]
    B --> C["内层从 j = 3 倒推到 0 累加后缀和"]
    C --> D["更新 vowelCounts[j] += vowelCounts[j + 1]"]
    D --> E{"外层循环结束?"}
    E -->|"否"| B
    E -->|"是"| Z(["对 vowelCounts 求和并返回方案数"])
```

## 代码实现 / Implementation

> 源码：[1641 Count Sorted Vowel Strings.js](./1641%20Count%20Sorted%20Vowel%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-sorted-vowel-strings/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countVowelStrings = function(n) {
  const vowelCounts = [1, 1, 1, 1, 1];

  for (let i = 1; i < n; i++) {
    for (let j = 3; j >= 0; j--) {
      vowelCounts[j] += vowelCounts[j + 1];
    }
  }

  return vowelCounts.reduce((sum, count) => sum + count, 0);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1641](https://leetcode.cn/problems/count-sorted-vowel-strings/description/) · [LeetCode #1641](https://leetcode.com/problems/count-sorted-vowel-strings/description/)。
