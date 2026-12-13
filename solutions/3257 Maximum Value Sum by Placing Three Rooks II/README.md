# [3257. 放三个车的价值之和最大 II (Maximum Value Sum by Placing Three Rooks II)](https://leetcode.cn/problems/maximum-value-sum-by-placing-three-rooks-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`枚举`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-value-sum-by-placing-three-rooks-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/description/) · [源码文件](./3257%20Maximum%20Value%20Sum%20by%20Placing%20Three%20Rooks%20II.js)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的二维整数数组&nbsp;<code>board</code>&nbsp;，它表示一个国际象棋棋盘，其中&nbsp;<code>board[i][j]</code>&nbsp;表示格子 <code>(i, j)</code>&nbsp;的 <strong>价值</strong>&nbsp;。</p>

<p>处于 <strong>同一行</strong>&nbsp;或者 <strong>同一列</strong>&nbsp;车会互相 <strong>攻击</strong>&nbsp;。你需要在棋盘上放三个车，确保它们两两之间都&nbsp;<b>无法互相攻击</b>&nbsp;。</p>

<p>请你返回满足上述条件下，三个车所在格子 <strong>值</strong>&nbsp;之和 <strong>最大</strong>&nbsp;为多少。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>board = </span>[[-3,1,1,1],[-3,1,-3,1],[-3,2,1,1]]</p>

<p><b>输出：</b>4</p>

<p><strong>解释：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3200-3299/3257.Maximum%20Value%20Sum%20by%20Placing%20Three%20Rooks%20II/images/rooks2.png" style="width: 294px; height: 450px;" /></p>

<p>我们可以将车分别放在格子&nbsp;<code>(0, 2)</code>&nbsp;，<code>(1, 3)</code>&nbsp;和&nbsp;<code>(2, 1)</code>&nbsp;处，价值之和为&nbsp;<code>1 + 1 + 2 = 4</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>board = [[1,2,3],[4,5,6],[7,8,9]]</span></p>

<p><span class="example-io"><b>输出：</b>15</span></p>

<p><strong>解释：</strong></p>

<p>我们可以将车分别放在格子&nbsp;<code>(0, 0)</code>&nbsp;，<code>(1, 1)</code>&nbsp;和&nbsp;<code>(2, 2)</code>&nbsp;处，价值之和为&nbsp;<code>1 + 5 + 9 = 15</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>board = [[1,1,1],[1,1,1],[1,1,1]]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>我们可以将车分别放在格子&nbsp;<code>(0, 2)</code>&nbsp;，<code>(1, 1)</code>&nbsp;和&nbsp;<code>(2, 0)</code>&nbsp;处，价值之和为&nbsp;<code>1 + 1 + 1 = 3</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= m == board.length &lt;= 500</code></li>
	<li><code>3 &lt;= n == board[i].length &lt;= 500</code></li>
	<li><code>-10<sup>9</sup> &lt;= board[i][j] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 与 I 相同，但边长达 $500$，即使每行留常数个候选，枚举行三元组仍偏紧，需要按列再筛最大，或对全局最大格点做有限枚举。
>
> 核心仍是三枚车行列互异，候选从「每行/每列前几大」中取，避免扫描整盘。题面暂无实现代码，思考依此缩小候选后再验证冲突。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Same as I, but the side length is $500$, so even a few candidates per row make row-triple enumeration tight. We further keep top cells per column, or enumerate only globally large cells.
>
> The rooks still need distinct rows and columns; candidates come from the top few of each row or column. There is no implementation in the tree yet; the reasoning is to shrink candidates, then check conflicts.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大尺寸棋盘 board"]) --> A["每行仅保留前 3 大格点，并按列筛最大候选"]
    A --> B["缩小全盘候选格点至有限集合"]
    B --> C["枚举三枚车的候选格点组合"]
    C --> D{"三枚车行号互异且列号互异?"}
    D -->|"是"| E["更新最大价值和 ans"]
    D -->|"否"| C
    E --> C
    C -->|"枚举结束"| Z(["返回全局最大价值和 ans"])
```

## 代码实现 / Implementation

> 源码：[3257 Maximum Value Sum by Placing Three Rooks II.js](./3257%20Maximum%20Value%20Sum%20by%20Placing%20Three%20Rooks%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/description/
 */

/**
 * @param {number[][]} board
 * @return {number}
 */
var maximumValueSum = function(board) {
  const m = board.length;
  const n = board[0].length;
  const colTop = Array.from({ length: n }, () => []);

  for (let i = 0; i < m; i++) {
    const row = board[i];
    let v1 = -Infinity, c1 = -1;
    let v2 = -Infinity, c2 = -1;
    let v3 = -Infinity, c3 = -1;
    for (let j = 0; j < n; j++) {
      const v = row[j];
      if (v >= v1) {
        v3 = v2; c3 = c2;
        v2 = v1; c2 = c1;
        v1 = v; c1 = j;
      } else if (v >= v2) {
        v3 = v2; c3 = c2;
        v2 = v; c2 = j;
      } else if (v > v3) {
        v3 = v; c3 = j;
      }
    }
    const top3 = [[v1, i, c1], [v2, i, c2], [v3, i, c3]];
    for (let t = 0; t < 3; t++) {
      const entry = top3[t];
      const arr = colTop[entry[2]];
      arr.push(entry);
      for (let p = arr.length - 1; p > 0 && arr[p][0] > arr[p - 1][0]; p--) {
        const tmp = arr[p];
        arr[p] = arr[p - 1];
        arr[p - 1] = tmp;
      }
      if (arr.length > 3) arr.pop();
    }
  }

  const all = [];
  for (let j = 0; j < n; j++) {
    const arr = colTop[j];
    for (let t = 0; t < arr.length; t++) all.push(arr[t]);
  }
  all.sort((a, b) => b[0] - a[0]);
  const lim = Math.min(all.length, 11);

  let ans = -Infinity;
  for (let a = 0; a < lim; a++) {
    const [va, ra, ca] = all[a];
    for (let b = a + 1; b < lim; b++) {
      const [vb, rb, cb] = all[b];
      if (ra === rb || ca === cb) continue;
      for (let c = b + 1; c < lim; c++) {
        const [vc, rc, cc] = all[c];
        if (rc === ra || rc === rb || cc === ca || cc === cb) continue;
        const s = va + vb + vc;
        if (s > ans) ans = s;
      }
    }
  }
  return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3257](https://leetcode.cn/problems/maximum-value-sum-by-placing-three-rooks-ii/description/) · [LeetCode #3257](https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/description/)。
