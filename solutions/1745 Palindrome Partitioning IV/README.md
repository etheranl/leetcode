# [1745. 分割回文串 IV (Palindrome Partitioning IV)](https://leetcode.cn/problems/palindrome-partitioning-iv/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/palindrome-partitioning-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindrome-partitioning-iv/description/) · [源码文件](./1745%20Palindrome%20Partitioning%20IV.js)

## 题目描述

<p>给你一个字符串 <code>s</code> ，如果可以将它分割成三个 <strong>非空</strong> 回文子字符串，那么返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>当一个字符串正着读和反着读是一模一样的，就称其为 <strong>回文字符串</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "abcbdd"
<b>输出：</b>true
<strong>解释：</strong>"abcbdd" = "a" + "bcb" + "dd"，三个子字符串都是回文的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "bcbddxy"
<b>输出：</b>false
<strong>解释：</strong>s 没办法被分割成 3 个回文子字符串。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 <= s.length <= 2000</code></li>
	<li><code>s</code>​​​​​​ 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 要把串切成三段回文。若对每段现判回文，三段枚举达 $O(n^3)$ 次检测。 $n$ 可达数百，宜先预处理回文。
>
> $f[i][j]$ 表示 $s[i..j]$ 是否回文，按区间长度转移后，枚举两道切口验证三段即可，总时间 $O(n^2)$。

我们定义 $f[i][j]$ 表示字符串 $s$ 的第 $i$ 个字符到第 $j$ 个字符是否为回文串，初始时 $f[i][j] = \textit{true}$。

然后我们可以通过以下的状态转移方程来计算 $f[i][j]$：

$$
f[i][j] = \begin{cases}
\textit{true}, & \text{if } s[i] = s[j] \text{ and } (i + 1 = j \text{ or } f[i + 1][j - 1]) \\
\textit{false}, & \text{otherwise}
\end{cases}
$$

由于 $f[i][j]$ 依赖于 $f[i + 1][j - 1]$，因此，我们需要从大到小的顺序枚举 $i$，从小到大的顺序枚举 $j$，这样才能保证当计算 $f[i][j]$ 时 $f[i + 1][j - 1]$ 已经被计算过。

接下来，我们枚举第一个子串的右端点 $i$，第二个子串的右端点 $j$，那么第三个子串的左端点可以枚举的范围为 $[j + 1, n - 1]$，其中 $n$ 是字符串 $s$ 的长度。如果第一个子串 $s[0..i]$、第二个子串 $s[i+1..j]$ 和第三个子串 $s[j+1..n-1]$ 都是回文串，那么我们就找到了一种可行的分割方案，返回 $\textit{true}$。

枚举完所有的分割方案后，如果没有找到符合要求的分割方案，那么返回 $\textit{false}$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Split the string into three palindromes. Checking each candidate split from scratch is $O(n^3)$ palindrome tests. $n$ can be a few hundred, so precompute palindromes.
>
> $f[i][j]$ is whether $s[i..j]$ is a palindrome. After filling it by interval length, try two cuts; the total is $O(n^2)$.

We define $f[i][j]$ to indicate whether the substring of $s$ from the $i$-th character to the $j$-th character is a palindrome, initially $f[i][j] = \textit{true}$.

Then we can calculate $f[i][j]$ using the following state transition equation:

$$
f[i][j] = \begin{cases}
\textit{true}, & \text{if } s[i] = s[j] \text{ and } (i + 1 = j \text{ or } f[i + 1][j - 1]) \\
\textit{false}, & \text{otherwise}
\end{cases}
$$

Since $f[i][j]$ depends on $f[i + 1][j - 1]$, we need to enumerate $i$ from large to small and $j$ from small to large, so that when calculating $f[i][j]$, $f[i + 1][j - 1]$ has already been calculated.

Next, we enumerate the right endpoint $i$ of the first substring and the right endpoint $j$ of the second substring. The left endpoint of the third substring can be enumerated in the range $[j + 1, n - 1]$, where $n$ is the length of the string $s$. If the first substring $s[0..i]$, the second substring $s[i+1..j]$, and the third substring $s[j+1..n-1]$ are all palindromes, then we have found a feasible partitioning scheme and return $\textit{true}$.

After enumerating all partitioning schemes, if no valid partitioning scheme is found, return $\textit{false}$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化布尔 DP 表 f[n][n]"]
    A --> B["逆序枚举 i、正序枚举 j，转移 f[i][j] = (s[i]==s[j]) 且 f[i+1][j-1]"]
    B --> C["枚举两处切分点 i 与 j，将串分成三段"]
    C --> D{"f[0][i] 且 f[i+1][j] 且 f[j+1][n-1] 均为真?"}
    D -->|"是"| E(["存在三回文划分，返回 true"])
    D -->|"否"| C
    C --> Z(["枚举结束未找到，返回 false"])
```

## 代码实现 / Implementation

> 源码：[1745 Palindrome Partitioning IV.js](./1745%20Palindrome%20Partitioning%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindrome-partitioning-iv/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function checkPartitioning(s) {
    const n = s.length;
    const f = Array.from({
        length: n
    }, ()=>Array(n).fill(true));
    for(let i = n - 1; i >= 0; --i){
        for(let j = i + 1; j < n; ++j){
            f[i][j] = s[i] === s[j] && f[i + 1][j - 1];
        }
    }
    for(let i = 0; i < n - 2; ++i){
        for(let j = i + 1; j < n - 1; ++j){
            if (f[0][i] && f[i + 1][j] && f[j + 1][n - 1]) {
                return true;
            }
        }
    }
    return false;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1745](https://leetcode.cn/problems/palindrome-partitioning-iv/description/) · [LeetCode #1745](https://leetcode.com/problems/palindrome-partitioning-iv/description/)。
