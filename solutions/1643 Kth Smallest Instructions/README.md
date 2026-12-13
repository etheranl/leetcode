# [1643. 第 K 条最小指令 (Kth Smallest Instructions)](https://leetcode.cn/problems/kth-smallest-instructions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-smallest-instructions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-smallest-instructions/description/) · [源码文件](./1643%20Kth%20Smallest%20Instructions.js)

## 题目描述

<p>Bob 站在单元格 <code>(0, 0)</code> ，想要前往目的地 <code>destination</code> ：<code>(row, column)</code> 。他只能向 <strong>右</strong> 或向 <strong>下</strong> 走。你可以为 Bob 提供导航 <strong>指令</strong> 来帮助他到达目的地 <code>destination</code> 。</p>

<p><strong>指令</strong> 用字符串表示，其中每个字符：</p>

<ul>
	<li><code>'H'</code> ，意味着水平向右移动</li>
	<li><code>'V'</code> ，意味着竖直向下移动</li>
</ul>

<p>能够为 Bob 导航到目的地 <code>destination</code> 的指令可以有多种，例如，如果目的地 <code>destination</code> 是 <code>(2, 3)</code>，<code>"HHHVV"</code> 和 <code>"HVHVH"</code> 都是有效<strong> 指令</strong> 。</p>

<ul>
</ul>

<p>然而，Bob 很挑剔。因为他的幸运数字是 <code>k</code>，他想要遵循 <strong>按字典序排列后的第 <code>k</code> 条最小指令 </strong>的导航前往目的地 <code>destination</code> 。<code>k</code>  的编号 <strong>从 1 开始</strong> 。</p>

<p>给你一个整数数组 <code>destination</code> 和一个整数 <code>k</code> ，请你返回可以为<em> </em>Bob<em> </em>提供前往目的地 <code>destination</code> 导航的<strong> 按字典序排列后的第 <code>k</code> 条最小指令 </strong>。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.png" style="width: 300px;" /></p>

<pre>
<strong>输入：</strong>destination = [2,3], k = 1
<strong>输出：</strong>"HHHVV"
<strong>解释：</strong>能前往 (2, 3) 的所有导航指令 <strong>按字典序排列后</strong> 如下所示：
["HHHVV", "HHVHV", "HHVVH", "HVHHV", "HVHVH", "HVVHH", "VHHHV", "VHHVH", "VHVHH", "VVHHH"].
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/ex2.png" style="width: 300px; height: 229px;" /></strong></p>

<pre>
<strong>输入：</strong>destination = [2,3], k = 2
<strong>输出：</strong>"HHVHV"
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/ex3.png" style="width: 300px; height: 229px;" /></strong></p>

<pre>
<strong>输入：</strong>destination = [2,3], k = 3
<strong>输出：</strong>"HHVVH"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>destination.length == 2</code></li>
	<li><code>1 <= row, column <= 15</code></li>
	<li><code>1 <= k <= nCr(row + column, row)</code>，其中 <code>nCr(a, b)</code> 表示组合数，即从 <code>a</code> 个物品中选 <code>b</code> 个物品的不同方案数。</li>
</ul>

## 解题思路（中文）

### 方法一：组合计数

> **思考**
>
> 路径由 $v$ 个 $\texttt{V}$ 与 $h$ 个 $\texttt{H}$ 组成，字典序第 $k$ 条不能把全部 $\binom{h+v}{h}$ 条路径列出来。
>
> 最高位若取 $\texttt{H}$，以 $\texttt{H}$ 开头的条数是 $C_{h+v-1}^{h-1}$。 $k$ 大于该数则最高位只能是 $\texttt{V}$ 并扣掉这些方案，否则取 $\texttt{H}$。
>
> 从左到右逐位用组合数决策，直到 $h$ 用尽则其余全为 $\texttt{V}$。

根据题目描述我们可以知道，最终的路径是由 $\textit{destination}[0]$ 个 `'V'` 和 $\textit{destination}[1]$ 个 `'H'` 组成的，且按字典序排列后的第 $k$ 条最小指令。

我们首先考虑字典序的最高位，即最左边的字符。如果高位字符是 `'V'`，那么所有以 `'H'` 开头的路径的字典序都比它小，而以 `'H'` 开头的路径总数为 $x = C_{v+h-1}^{h-1}$。

如果 $k \lt x$，那么高位字符一定是 `'V'`，我们将 $k$ 减去 $x$，并将 $v$ 减 $1$，然后继续考虑下一位字符；否则，高位字符一定是 `'H'`，我们将 $h$ 减 $1$，然后继续考虑下一位字符。

注意，如果 $h = 0$，那么高位字符一定是 `'V'`，因为剩下的字符都是 `'V'`。

问题可以转换为求解 $C_{n}^{k}$，我们可以通过公式 $C_{n}^{k} = C_{n-1}^{k-1} + C_{n-1}^{k}$ 递推求解。

时间复杂度 $O((h + v)h)$，空间复杂度 $O((h + v)h)$。其中 $h$ 和 $v$ 分别为 $\textit{destination}[1]$ 和 $\textit{destination}[0]$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every path has $v$ $\texttt{V}$s and $h$ $\texttt{H}$s. Listing all $\binom{h+v}{h}$ paths to take the $k$-th is unnecessary.
>
> If the next bit is $\texttt{H}$, there are $C_{h+v-1}^{h-1}$ such paths. If $k$ is larger, the bit must be $\texttt{V}$ and we subtract that count; otherwise it is $\texttt{H}$.
>
> Decide bit by bit with binomial coefficients; when $h$ hits zero the rest are $\texttt{V}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入终点 (v, h) 与序号 k"]) --> A{"剩余水平步数 h 大于 0?"}
    A -->|"否"| B["剩余全填 V 后结束"]
    A -->|"是"| C["计算以 H 开头方案数 c = C(h+v-1, h-1)"]
    C --> D{"k 大于 c?"}
    D -->|"是"| E["该位填 V, k -= c, v 减 1"]
    D -->|"否"| F["该位填 H, h 减 1"]
    E --> A
    F --> A
    B --> Z(["返回第 k 条路径字符串"])
```

## 代码实现 / Implementation

> 源码：[1643 Kth Smallest Instructions.js](./1643%20Kth%20Smallest%20Instructions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-smallest-instructions/description/
 */

/**
 * @param {number[]} destination
 * @param {number} k
 * @return {string}
 */
var kthSmallestPath = function(destination, k) {
  let verticalMoves = destination[0];
  let horizontalMoves = destination[1];
  const totalMoves = verticalMoves + horizontalMoves;
  let path = '';

  for (let i = 0; i < totalMoves; i++) {
    if (horizontalMoves === 0) {
      path += 'V';
      verticalMoves--;
      continue;
    }
    const combinations = calculateCombinations(
      verticalMoves + horizontalMoves - 1,
      horizontalMoves - 1
    );
    if (k <= combinations) {
      path += 'H';
      horizontalMoves--;
    } else {
      path += 'V';
      verticalMoves--;
      k -= combinations;
    }
  }

  return path;
};

function calculateCombinations(n, r) {
  if (r < 0 || r > n) return 0;
  let result = 1;
  for (let i = 1; i <= r; i++) {
    result = result * (n - i + 1) / i;
  }
  return Math.floor(result);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1643](https://leetcode.cn/problems/kth-smallest-instructions/description/) · [LeetCode #1643](https://leetcode.com/problems/kth-smallest-instructions/description/)。
