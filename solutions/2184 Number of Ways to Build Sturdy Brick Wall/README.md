# [2184. 建造坚实的砖墙的方法数 (Number of Ways to Build Sturdy Brick Wall) 🔒](https://leetcode.cn/problems/number-of-ways-to-build-sturdy-brick-wall/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-build-sturdy-brick-wall/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-build-sturdy-brick-wall/description/) · [源码文件](./2184%20Number%20of%20Ways%20to%20Build%20Sturdy%20Brick%20Wall.js)

## 题目描述

<p>给你两个整数&nbsp;<code>height</code>&nbsp;与<code>width</code>&nbsp;，表示你要建造的砖墙的高和宽。再给你一个下标从 <strong>0</strong> 开始的数组 <code>bricks</code> ，其中第 <code>i</code> 块砖的高度是 <code>1</code> ，宽度为 <code>bricks[i]</code> 。每种砖的数量都是 <strong>无限 </strong>的，并且砖 <strong>不可以</strong> 进行旋转。</p>

<p>墙的每一行必须正好&nbsp;<code>width</code> 单位长。为了让墙体<strong> 坚实 </strong>，除了在首尾的位置，相邻的行砖缝<strong> 不能 </strong>在同一个位置。</p>

<p>请你返回建造坚实的砖墙的方法数，由于答案可能很大，需要对 <code>10<sup>9</sup> + 7</code><strong> 取余</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img src="./images/image-20220220190749-1.png" style="width: 919px; height: 250px;" />
<pre>
<strong>输入：</strong>height = 2, width = 3, bricks = [1,2]
<strong>输出：</strong>2
<strong>解释：</strong>前两图中的两种方法是建造一座坚实砖墙的唯二的方法。注意，第三幅图所展示的不是坚实的砖墙，因为相邻的行在中间的连接点位置相同。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>height = 1, width = 1, bricks = [5]
<strong>输出：</strong>0
<strong>解释：</strong>无法建造符合题目要求的砖墙，因为仅有的砖的长度比墙还要长。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= height &lt;= 100</code></li>
	<li><code>1 &lt;= width &lt;= 10</code></li>
	<li><code>1 &lt;= bricks.length &lt;= 10</code></li>
	<li><code>1 &lt;= bricks[i] &lt;= 10</code></li>
	<li><code>bricks</code>&nbsp;中所有数字<strong> 互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 动态规划

> **思考**
>
> 墙的每一层是若干砖块拼满宽度，且相邻两层的竖缝不能对齐。层高与砖种有限，先列出一层的所有切分，再决定层与层之间的相容关系。
>
> DFS 枚举砖长组成和为 $\textit{width}$ 的序列；两个序列若除两端外存在相同前缀和则不相容。层间转移是在相容排列上的路径计数，可用 DP： $dp[i][j]$ 表示第 $i$ 层用排列 $j$ 的方案数。
>
> 首层每种排列为 $1$，向上累加邻居，最后一层求和取模。

首先通过 DFS 构造出所有合法的排列。然后所有排列进行两两比较，找出每种排列相邻的合法排列，记录在 `g` 数组中。

然后进行动态规划。

过程是这样的：计算以某种排列结束的所有方案数。

初始化第一排每种排列的方案数为 1；每一排选取某种排列的总方案数为上一排能与自己相邻的排列的方案数之和。

答案为最后一排的方案数之和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each row is a partition of the width, and vertical cracks of adjacent rows must not align. Height and brick types are limited, so we list all one-row layouts and their compatibility.
>
> DFS builds sequences of brick lengths summing to $\textit{width}$. Two sequences are incompatible if they share a prefix sum other than $0$ and $\textit{width}$. Row-to-row transfer is path counting on that graph: $dp[i][j]$ is the number of ways to use layout $j$ on row $i$.
>
> Initialize the first row with ones, add compatible predecessors, and sum the last row modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 height、width 与砖块 bricks"]) --> A["DFS 枚举单层和为 width 的全部砌法并记录内缝掩码"]
    A --> B["两两比较内缝交集为 0 建立层间相容图"]
    B --> C["初始化第 1 层各砌法方案数 dp 为 1"]
    C --> D["自第 2 层起按相容边转移累加前层方案数并取模"]
    D --> E["汇总第 height 层全部砌法方案数"]
    E --> Z(["返回总方案数"])
```

## 代码实现 / Implementation

> 源码：[2184 Number of Ways to Build Sturdy Brick Wall.js](./2184%20Number%20of%20Ways%20to%20Build%20Sturdy%20Brick%20Wall.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-build-sturdy-brick-wall/description/
 */

/**
 * @param {number} height
 * @param {number} width
 * @param {number[]} bricks
 * @return {number}
 */
var buildWall = function(height, width, bricks) {
  const MOD = 1e9 + 7;
  const patterns = [];

  generatePatterns(0, []);

  if (patterns.length === 0) return 0;

  const graph = buildCompatibilityGraph();
  let dp = new Array(patterns.length).fill(1);
  for (let row = 1; row < height; row++) {
    const newDp = new Array(patterns.length).fill(0);

    for (let i = 0; i < patterns.length; i++) {
      for (const j of graph[i]) {
        newDp[i] = (newDp[i] + dp[j]) % MOD;
      }
    }

    dp = newDp;
  }

  return dp.reduce((sum, count) => (sum + count) % MOD, 0);

  function generatePatterns(currentWidth, currentPattern) {
    if (currentWidth === width) {
      patterns.push([...currentPattern]);
      return;
    }

    for (const brick of bricks) {
      if (currentWidth + brick <= width) {
        currentPattern.push(brick);
        generatePatterns(currentWidth + brick, currentPattern);
        currentPattern.pop();
      }
    }
  }

  function buildCompatibilityGraph() {
    const graph = Array.from({ length: patterns.length }, () => []);

    for (let i = 0; i < patterns.length; i++) {
      for (let j = 0; j < patterns.length; j++) {
        if (areCompatible(patterns[i], patterns[j])) {
          graph[i].push(j);
        }
      }
    }

    return graph;
  }

  function areCompatible(pattern1, pattern2) {
    const cuts1 = new Set();
    const cuts2 = new Set();

    let pos = 0;
    for (const brick of pattern1) {
      pos += brick;
      if (pos < width) cuts1.add(pos);
    }

    pos = 0;
    for (const brick of pattern2) {
      pos += brick;
      if (pos < width) cuts2.add(pos);
    }

    for (const cut of cuts1) {
      if (cuts2.has(cut)) return false;
    }

    return true;
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2184](https://leetcode.cn/problems/number-of-ways-to-build-sturdy-brick-wall/description/) · [LeetCode #2184](https://leetcode.com/problems/number-of-ways-to-build-sturdy-brick-wall/description/)。
