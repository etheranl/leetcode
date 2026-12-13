# [1269. 停在原地的方案数 (Number of Ways to Stay in the Same Place After Some Steps)](https://leetcode.cn/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/description/) · [源码文件](./1269%20Number%20of%20Ways%20to%20Stay%20in%20the%20Same%20Place%20After%20Some%20Steps.js)

## 题目描述

<p>有一个长度为 <code>arrLen</code> 的数组，开始有一个指针在索引 <code>0</code> 处。</p>

<p>每一步操作中，你可以将指针向左或向右移动 1 步，或者停在原地（指针不能被移动到数组范围外）。</p>

<p>给你两个整数 <code>steps</code> 和 <code>arrLen</code> ，请你计算并返回：在恰好执行 <code>steps</code> 次操作以后，指针仍然指向索引 <code>0</code> 处的方案数。</p>

<p>由于答案可能会很大，请返回方案数 <strong>模</strong> <code>10^9 + 7</code> 后的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>steps = 3, arrLen = 2
<strong>输出：</strong>4
<strong>解释：</strong>3 步后，总共有 4 种不同的方法可以停在索引 0 处。
向右，向左，不动
不动，向右，向左
向右，不动，向左
不动，不动，不动
</pre>

<p><strong>示例  2：</strong></p>

<pre>
<strong>输入：</strong>steps = 2, arrLen = 4
<strong>输出：</strong>2
<strong>解释：</strong>2 步后，总共有 2 种不同的方法可以停在索引 0 处。
向右，向左
不动，不动
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>steps = 4, arrLen = 2
<strong>输出：</strong>8
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= steps <= 500</code></li>
	<li><code>1 <= arrLen <= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 在长为 $\textit{arrLen}$ 的数组上走 $\textit{steps}$ 步回到原点。 $\textit{arrLen}$ 可达 $10^6$，但 $\textit{steps} \le 500$，能到达的位置不超过 $\textit{steps}$。方案数由位置与剩余步数决定。
>
> $\textit{dfs}(i,j)$ 为位置 $i$、剩余 $j$ 步回到原点的方案；可左、右或停。 $i>j$ 时不可能赶回，直接剪掉。记忆化状态 $O(\textit{steps}^2)$。

我们观察题目的数据范围，可以发现 $\textit{steps}$ 最大不超过 $500$，这意味着我们最远只能往右走 $500$ 步。

我们可以设计一个函数 $\textit{dfs}(i, j)$，表示当前在位置 $i$，并且剩余步数为 $j$ 的方案数。那么答案就是 $\textit{dfs}(0, \textit{steps})$。

函数 $\textit{dfs}(i, j)$ 的执行过程如下：

1. 如果 $i \gt j$ 或者 $i \geq \textit{arrLen}$ 或者 $i \lt 0$ 或者 $j \lt 0$，那么返回 $0$。
1. 如果 $i = 0$ 且 $j = 0$，那么此时指针已经停在原地，并且没有剩余步数，所以返回 $1$。
1. 否则，我们可以选择向左走一步，向右走一步，或者不动，所以返回 $\textit{dfs}(i - 1, j - 1) + \textit{dfs}(i + 1, j - 1) + \textit{dfs}(i, j - 1)$。注意答案的取模操作。

过程中，我们可以使用记忆化搜索避免重复计算。

时间复杂度 $O(\textit{steps}^2)$，空间复杂度 $O(\textit{steps}^2)$。其中 $\textit{steps}$ 是题目给定的步数。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> We walk $\textit{steps}$ steps on an array of length $\textit{arrLen}$ and return to the origin. $\textit{arrLen}$ may be $10^6$, but $\textit{steps} \le 500$, so reachable cells are at most $\textit{steps}$. The count depends on position and remaining steps.
>
> $\textit{dfs}(i,j)$ is the number of ways from index $i$ with $j$ steps left to finish at $0$; we may go left, right, or stay. If $i>j$ we cannot return. Memoized states are $O(\textit{steps}^2)$.

We observe the data range of the problem and find that $\textit{steps}$ does not exceed $500$, which means that we can only go to the right for up to $500$ steps.

We can design a function $\textit{dfs}(i, j)$, which represents the number of schemes when we are currently at position $i$ and the remaining steps are $j$. So the answer is $\textit{dfs}(0, \textit{steps})$.

The execution process of the function $\textit{dfs}(i, j)$ is as follows:

1. If $i \gt j$ or $i \geq \textit{arrLen}$ or $i \lt 0$ or $j \lt 0$, then return $0$.
1. If $i = 0$ and $j = 0$, then the pointer has stopped in place and there are no remaining steps, so return $1$.
1. Otherwise, we can choose to move one step to the left, one step to the right, or stay still, so return $\textit{dfs}(i - 1, j - 1) + \textit{dfs}(i + 1, j - 1) + \textit{dfs}(i, j - 1)$. Note the modulo operation of the answer.

During the process, we can use memoization search to avoid repeated calculations.

The time complexity is $O(\textit{steps}^2)$, and the space complexity is $O(\textit{steps}^2)$, where $\textit{steps}$ is the number of steps given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 steps 与 arrLen"]) --> A["定义 dfs(i, j): 位置 i 剩 j 步回 0"]
    A --> B{"i大于j 或 i越界?"}
    B -->|"是"| C(["剪枝返回 0"])
    B -->|"否"| D{"i=0 且 j=0?"}
    D -->|"是"| E(["返回 1 种方案"])
    D -->|"否"| F["累加左移、右移、停留并记忆化取模"]
    F --> Z(["返回 dfs(0, steps)"])
```

## 代码实现 / Implementation

> 源码：[1269 Number of Ways to Stay in the Same Place After Some Steps.js](./1269%20Number%20of%20Ways%20to%20Stay%20in%20the%20Same%20Place%20After%20Some%20Steps.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/description/
 */

/**
 * @param {number} steps
 * @param {number} arrLen
 * @return {number}
 */
function numWays(steps, arrLen) {
    const f = Array.from({
        length: steps
    }, ()=>Array(steps + 1).fill(-1));
    const mod = 10 ** 9 + 7;
    const dfs = (i, j)=>{
        if (i > j || i >= arrLen || i < 0 || j < 0) {
            return 0;
        }
        if (i == 0 && j == 0) {
            return 1;
        }
        if (f[i][j] != -1) {
            return f[i][j];
        }
        let ans = 0;
        for(let k = -1; k <= 1; ++k){
            ans = (ans + dfs(i + k, j - 1)) % mod;
        }
        return f[i][j] = ans;
    };
    return dfs(0, steps);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1269](https://leetcode.cn/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/description/) · [LeetCode #1269](https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/description/)。
