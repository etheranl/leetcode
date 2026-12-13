# [546. 移除盒子 (Remove Boxes)](https://leetcode.cn/problems/remove-boxes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-boxes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-boxes/description/) · [源码文件](./546%20Remove%20Boxes.js)

## 题目描述

<p>给出一些不同颜色的盒子<meta charset="UTF-8" />&nbsp;<code>boxes</code>&nbsp;，盒子的颜色由不同的正数表示。</p>

<p>你将经过若干轮操作去去掉盒子，直到所有的盒子都去掉为止。每一轮你可以移除具有相同颜色的连续 <code>k</code> 个盒子（<code>k&nbsp;&gt;= 1</code>），这样一轮之后你将得到 <code>k * k</code> 个积分。</p>

<p>返回 <em>你能获得的最大积分和</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>boxes = [1,3,2,2,2,3,4,3,1]
<strong>输出：</strong>23
<strong>解释：</strong>
[1, 3, 2, 2, 2, 3, 4, 3, 1] 
----&gt; [1, 3, 3, 4, 3, 1] (3*3=9 分) 
----&gt; [1, 3, 3, 3, 1] (1*1=1 分) 
----&gt; [1, 1] (3*3=9 分) 
----&gt; [] (2*2=4 分)
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>boxes = [1,1,1]
<strong>输出：</strong>9
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>boxes = [1]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= boxes.length &lt;= 100</code></li>
	<li><code>1 &lt;= boxes[i]&nbsp;&lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每次消除一段连续同色，得分为长度平方，消除顺序影响后续拼接。区间 DP 的状态还要带上右侧已经连着的同色个数，否则无法表达「先消中间再与右边合并」。
>
> $\textit{dfs}(i,j,k)$ 表示区间 $[i,j]$ 且 $\textit{boxes}[j]$ 右侧已有 $k$ 个同色。先把 $j$ 左侧连续同色收进 $k$，再选择直接消掉 $j$ 或找到更左的同色 $h$ 先清开中间再与 $j$ 合并。记忆化避免重复区间。

设计递归函数 `dfs(i, j, k)` 表示当前处理的区间为 `[i, j]`，且该区间的右边有 `k` 个与 `boxes[j]` 相同的元素，返回该区间的最大积分。答案即为 `dfs(0, n - 1, 0)`。

对于 `dfs(i, j, k)`，我们可以直接删除 `boxes[j]` 和其右边的 `k` 个元素，所得积分为 `dfs(i, j - 1, 0) + (k + 1) * (k + 1)`。

我们还可以在区间 `[i, j-1]` 内枚举下标 `h`，找到满足 `boxes[h] == boxes[j]` 的下标，那么我们就将区间 `[i, j - 1]` 分成两部分，即 `[i, h]` 和 `[h + 1, j - 1]`。其中 `[i, h]` 的部分可以与 `boxes[j]` 合并，所以积分为 `dfs(i, h, k + 1) + dfs(h + 1, j - 1, 0)`。求不同 `h` 下的最大值即可。

我们使用记忆化搜索来优化递归函数的时间复杂度。

时间复杂度 $O(n^4)$，空间复杂度 $O(n^3)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Removing a run scores the square of its length, and order changes later merges. A plain interval DP cannot express "clear the middle, then join the right run".
>
> $\textit{dfs}(i,j,k)$ is the interval $[i,j]$ with $k$ extra boxes already equal to $\textit{boxes}[j]$. Absorb the run ending at $j$ into $k$, then either remove $j$ now or find an earlier $h$ of the same color, clear $(h,j)$, and merge. Memoization caches each triple.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入盒子颜色数组 boxes"]) --> A["定义记忆化函数 solve(l, r, k) 表示右端附带 k 个同色"]
    A --> B["将 r 左侧连续同色盒子合并入 k 并左移 r"]
    B --> C["基线方案: 直接消除右端同色得 solve(l, r-1, 0) + (k+1)^2"]
    C --> D["枚举中间同色位置 m ∈ [l, r), 尝试先清 [m+1, r-1] 再合并"]
    D --> E["在所有划分中取最大分并存入 memo 缓存"]
    E --> Z(["返回 solve(0, n-1, 0)"])
```

## 代码实现 / Implementation

> 源码：[546 Remove Boxes.js](./546%20Remove%20Boxes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-boxes/description/
 */

/**
 * @param {number[]} boxes
 * @return {number}
 */
var removeBoxes = function (boxes) {
  const n = boxes.length, memo = new Int32Array(n * n * n);
  const solve = (l, r, k) => {
    if (l > r) return 0;
    while (l < r && boxes[r - 1] === boxes[r]) {
      r--;
      k++;
    }
    const key = (l * n + r) * n + k;
    if (memo[key]) return memo[key];
    let best = solve(l, r - 1, 0) + (k + 1) * (k + 1);
    for (let i = l; i < r; i++) {
      if (boxes[i] === boxes[r]) best = Math.max(best, solve(l, i, k + 1) + solve(i + 1, r - 1, 0));
    }
    return (memo[key] = best);
  };
  return solve(0, n - 1, 0);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #546](https://leetcode.cn/problems/remove-boxes/description/) · [LeetCode #546](https://leetcode.com/problems/remove-boxes/description/)。
