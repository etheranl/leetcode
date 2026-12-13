# [943. 最短超级串 (Find the Shortest Superstring)](https://leetcode.cn/problems/find-the-shortest-superstring/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`字符串`、`动态规划`、`位掩码`、`哈密顿通路`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-shortest-superstring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-shortest-superstring/description/) · [源码文件](./943%20Find%20the%20Shortest%20Superstring.js)

## 题目描述

<p>给定一个字符串数组 <code>words</code>，找到以 <code>words</code> 中每个字符串作为子字符串的最短字符串。如果有多个有效最短字符串满足题目条件，返回其中 <strong>任意一个</strong> 即可。</p>

<p>我们可以假设 <code>words</code> 中没有字符串是 <code>words</code> 中另一个字符串的子字符串。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["alex","loves","leetcode"]
<strong>输出：</strong>"alexlovesleetcode"
<strong>解释：</strong>"alex"，"loves"，"leetcode" 的所有排列都会被接受。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["catg","ctaagt","gcta","ttca","atgcatc"]
<strong>输出：</strong>"gctaagttcatgcatc"</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= words.length <= 12</code></li>
	<li><code>1 <= words[i].length <= 20</code></li>
	<li><code>words[i]</code> 由小写英文字母组成</li>
	<li><code>words</code> 中的所有字符串 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 动态规划

> **思考**
>
> 最短超级串相当于一条经过每个单词恰好一次的路径，重叠尽量大。 $n\le 12$，状态可用子集表示。预处理 $g[i][j]$ 为 $i$ 接到 $j$ 的最大重叠，再 DP： $dp[S][j]$ 为走过集合 $S$、止于 $j$ 的最大重叠。记录前驱后逆推出顺序并拼接未覆盖的单词。

由于题目中字符串数组 `words` 的长度不超过 12，因此可以使用状态压缩的方法来表示字符串数组中的每个字符串是否被选中。

定义 $dp[i][j]$ 表示字符串当前选中状态为 $i$，且最后一个选中的字符串为 $s[j]$ 时，字符串重叠部分的最大长度。其中 $i$ 的二进制表示中的第 $j$ 位为 $1$ 表示字符串 $s[j]$ 被选中，为 $0$ 表示字符串 $s[j]$ 未被选中。重叠部分达到最大时，最终得到的字符串最短。我们只要求出重叠部分的最大值以及对应的字符串 $s[j]$，记录每一步状态转移，就能够逆推出最终的字符串。

字符串两两之间的重叠部分长度可以预处理出来，存储在二维数组 $g$ 中，其中 $g[i][j]$ 表示字符串 $s[i]$ 和字符串 $s[j]$ 之间的重叠部分长度。

动态规划的状态转移方程如下：

$$
dp[i][j] = \max_{k \in \{0, 1, \cdots, n - 1\}} \{dp[i - 2^j][k] + g[k][j]\}
$$

时间复杂度 $O(2^n n^2)$，空间复杂度 $O(2^n n)$。其中 $n$ 为字符串数组 $\textit{words}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The shortest superstring is a Hamiltonian path on the words that maximizes overlap. $n\le 12$, so subsets fit. Precompute $g[i][j]$, the longest suffix-prefix overlap from $i$ to $j$, then DP: $dp[S][j]$ is the best overlap after visiting $S$ and ending at $j$. Reconstruct via predecessors and append any leftover words.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words (n ≤ 12)"]) --> A["预处理任意两词重叠长度 overlap[i][j]"]
    A --> B["状压 DP: dp[mask][j] 记走过子集止于 j 的最大重叠"]
    B --> C["枚举状态 mask、末词 i 与下一词 j 转移并记前驱"]
    C --> D["在全集 mask 中找最大重叠末词并回溯路径"]
    D --> E["按路径顺序拼接各词非重叠后缀"]
    E --> Z(["返回最短超级串"])
```

## 代码实现 / Implementation

> 源码：[943 Find the Shortest Superstring.js](./943%20Find%20the%20Shortest%20Superstring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-shortest-superstring/description/
 */

/**
 * @param {string[]} words
 * @return {string}
 */
var shortestSuperstring = function(words) {
  const n = words.length;
  const overlap = Array(n).fill().map(() => Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i !== j) {
        for (let k = Math.min(words[i].length, words[j].length); k > 0; k--) {
          if (words[i].slice(-k) === words[j].slice(0, k)) {
            overlap[i][j] = k;
            break;
          }
        }
      }
    }
  }

  const dp = new Array(1 << n).fill().map(() => new Array(n).fill(''));
  for (let i = 0; i < n; i++) {
    dp[1 << i][i] = words[i];
  }

  for (let mask = 1; mask < (1 << n); mask++) {
    for (let i = 0; i < n; i++) {
      if (!(mask & (1 << i))) continue;
      for (let j = 0; j < n; j++) {
        if (mask & (1 << j)) continue;
        const nextMask = mask | (1 << j);
        const candidate = dp[mask][i] + words[j].slice(overlap[i][j]);
        if (dp[nextMask][j] === '' || candidate.length < dp[nextMask][j].length) {
          dp[nextMask][j] = candidate;
        }
      }
    }
  }

  let result = dp[(1 << n) - 1][0];
  for (let i = 1; i < n; i++) {
    if (dp[(1 << n) - 1][i].length < result.length) {
      result = dp[(1 << n) - 1][i];
    }
  }

  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #943](https://leetcode.cn/problems/find-the-shortest-superstring/description/) · [LeetCode #943](https://leetcode.com/problems/find-the-shortest-superstring/description/)。
