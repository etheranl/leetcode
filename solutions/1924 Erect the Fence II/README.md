# [1924. 安装栅栏 II (Erect the Fence II) 🔒](https://leetcode.cn/problems/erect-the-fence-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`最小圆覆盖`
>
> [力扣中文题面](https://leetcode.cn/problems/erect-the-fence-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/erect-the-fence-ii/description/) · [源码文件](./1924%20Erect%20the%20Fence%20II.js)

## 题目描述

<p>给你一个二维整数数组&nbsp;<code>trees</code>，其中 <code>trees[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示花园中第 <code>i</code> 棵树的坐标。</p>

<p>你需要用最少的原材料给花园安装一个 <strong>圆形</strong> 的栅栏，使花园中所有的树都在被 <strong>围在栅栏内部</strong>（在栅栏边界上的树也算在内）。</p>

<p>正式地说，你需要求出栅栏的圆心坐标 <code>(x,y)</code> 和半径 <code>r</code>，使花园中所有的树都在圆的内部或边界上，并且让半径 <code>r</code> <strong>最小</strong>。</p>

<p>请用一个长度为 3 的数组 <code>[x,y,r]</code> 来返回圆心坐标和半径。如果答案与正确答案的误差不超过&nbsp;<code>10<sup>-5</sup></code>，则该答案将被视为正确答案通过。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><strong><img alt="" src="./images/trees1.png" style="width: 510px; height: 501px;"></strong></p>

<pre><strong>输入:</strong> trees = [[1,1],[2,2],[2,0],[2,4],[3,3],[4,2]]
<strong>输出:</strong> [2.00000,2.00000,2.00000]
<strong>解释:</strong> 栅栏的圆心应当在 (2, 2) 处，半径为 2。
</pre>

<p><strong>示例 2:</strong></p>

<p><strong><img alt="" src="./images/trees2.png" style="width: 510px; height: 501px;"></strong></p>

<pre><strong>输入:</strong> trees = [[1,2],[2,2],[4,2]]
<strong>输出:</strong> [2.50000,2.00000,1.50000]
<strong>解释:</strong> 栅栏的圆心应当在 (2.5, 2) 处，半径为 1.5。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= trees.length &lt;= 3000</code></li>
	<li><code>trees[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 3000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 所求为覆盖全部点的最小圆。枚举直径或三点定圆可达 $O(n^3)$， $n\le 3000$ 偏紧。
>
> 最小覆盖圆由边界上两点（直径）或三点确定，Welzl 随机增量算法在期望线性时间内求出：若新点已在当前圆内则不变，否则该点必在新圆边界上，于是递归缩小点集。
>
> 实现时打乱点序并维护当前圆心与半径，误差按题面允许的 $10^{-5}$ 控制。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The fence is the minimum enclosing circle of the points. Trying every pair or triple is $O(n^3)$ and tight for $n\le 3000$.
>
> The circle is defined by two diametral points or three boundary points. Welzl's randomized incremental construction is expected linear: a new point inside the current circle changes nothing, otherwise it must lie on the next boundary and the instance shrinks.
>
> Shuffle the points, maintain the current center and radius, and keep the error within the allowed $10^{-5}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维树坐标数组 trees"]) --> A["随机打乱点集顺序，调用 Welzl 最小覆盖圆算法"]
    A --> B["初始化圆心与半径为首个点 (r=0)，逐点扫描"]
    B --> C{"当前点 i 是否在现覆盖圆之外?"}
    C -->|"否"| D["保持当前圆不变，继续下一点"]
    C -->|"是"| E["固定点 i 在圆周，对其前缀点递归确定两点直径或三点定圆"]
    D --> F{"扫描完所有点?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最小圆 [圆心x, 圆心y, 半径r]"])
```

## 代码实现 / Implementation

> 源码：[1924 Erect the Fence II.js](./1924%20Erect%20the%20Fence%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/erect-the-fence-ii/description/
 */

/**
 * @param {number[][]} trees
 * @return {number[]}
 */
var outerTrees = function(trees) {
  const n = trees.length;

  if (n === 1) {
    return [trees[0][0], trees[0][1], 0];
  }

  const shuffled = [...trees];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return getMinimumEnclosingCircle(shuffled, []);

  function distance(p1, p2) {
    return Math.sqrt((p1[0] - p2[0]) ** 2 + (p1[1] - p2[1]) ** 2);
  }

  function getCircleFromTwoPoints(p1, p2) {
    const x = (p1[0] + p2[0]) / 2;
    const y = (p1[1] + p2[1]) / 2;
    const r = distance(p1, p2) / 2;
    return [x, y, r];
  }

  function getCircleFromThreePoints(p1, p2, p3) {
    const [x1, y1] = p1;
    const [x2, y2] = p2;
    const [x3, y3] = p3;

    const d = 2 * (x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));

    if (Math.abs(d) < 1e-10) {
      return null;
    }

    const ux = ((x1 ** 2 + y1 ** 2) * (y2 - y3) + (x2 ** 2 + y2 ** 2) * (y3 - y1)
      + (x3 ** 2 + y3 ** 2) * (y1 - y2)) / d;
    const uy = ((x1 ** 2 + y1 ** 2) * (x3 - x2) + (x2 ** 2 + y2 ** 2) * (x1 - x3)
      + (x3 ** 2 + y3 ** 2) * (x2 - x1)) / d;
    const r = distance([ux, uy], p1);

    return [ux, uy, r];
  }

  function isInsideCircle(point, circle) {
    const [x, y, r] = circle;
    return distance(point, [x, y]) <= r + 1e-7;
  }

  function getMinimumEnclosingCircle(points, boundary) {
    if (boundary.length === 3 || points.length === 0) {
      if (boundary.length === 0) return [0, 0, 0];
      if (boundary.length === 1) return [boundary[0][0], boundary[0][1], 0];
      if (boundary.length === 2) return getCircleFromTwoPoints(boundary[0], boundary[1]);
      return getCircleFromThreePoints(boundary[0], boundary[1], boundary[2]);
    }

    const point = points[0];
    const circle = getMinimumEnclosingCircle(points.slice(1), boundary);
    if (isInsideCircle(point, circle)) {
      return circle;
    }

    return getMinimumEnclosingCircle(points.slice(1), boundary.concat([point]));
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1924](https://leetcode.cn/problems/erect-the-fence-ii/description/) · [LeetCode #1924](https://leetcode.com/problems/erect-the-fence-ii/description/)。
