# [593. 有效的正方形 (Valid Square)](https://leetcode.cn/problems/valid-square/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-square/description/) · [源码文件](./593%20Valid%20Square.js)

## 题目描述

<p>给定2D空间中四个点的坐标&nbsp;<code>p1</code>,&nbsp;<code>p2</code>,&nbsp;<code>p3</code>&nbsp;和&nbsp;<code>p4</code>，如果这四个点构成一个正方形，则返回 <code>true</code> 。</p>

<p>点的坐标&nbsp;<code>p<sub>i</sub></code> 表示为 <code>[xi, yi]</code> 。 <code>输入没有任何顺序</code> 。</p>

<p>一个 <strong>有效的正方形</strong> 有四条等边和四个等角(90度角)。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,1]
<strong>输出:</strong> true
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入：</strong>p1 = [0,0], p2 = [1,1], p3 = [1,0], p4 = [0,12]
<b>输出：</b>false
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<b>输入：</b>p1 = [1,0], p2 = [-1,0], p3 = [0,1], p4 = [0,-1]
<b>输出：</b>true
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>p1.length == p2.length == p3.length == p4.length == 2</code></li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 四点能否构成正方形：四边相等且邻边垂直，或等价地任意三点都是等腰直角三角形。枚举排列再判断 quadrilateral 较繁。
>
> 对每三个点检查三条边是否满足两边相等且勾股（并排除零边长）。四个三点组都成立则四点构成正方形。用平方距离避免开方。

若任选三个点，都能构成等腰直角三角形，说明是有效的正方形。

时间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Four points form a square if the sides are equal and adjacent sides are perpendicular — equivalently, every triple is an isosceles right triangle. Testing permutations of a quadrilateral is messy.
>
> For each triple, check that two squared sides are equal and the Pythagorean identity holds, rejecting zero length. If all four triples pass, the points form a square.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入四个二维点 p1..p4"]) --> A["计算四点两两之间的 6 个平方距离"]
    A --> B["对 6 个距离升序排序存入 dists"]
    B --> C{"前 4 条边大于 0 且全相等?"}
    C -->|"否"| D(["返回 false"])
    C -->|"是"| E{"后 2 条对角线相等且为边平方的 2 倍?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| D
```

## 代码实现 / Implementation

> 源码：[593 Valid Square.js](./593%20Valid%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-square/description/
 */

/**
 * @param {number[]} p1
 * @param {number[]} p2
 * @param {number[]} p3
 * @param {number[]} p4
 * @return {boolean}
 */
var validSquare = function (p1, p2, p3, p4) {
  const points = [p1, p2, p3, p4], dists = [];
  for (let i = 0; i < 4; i++) {
    for (let j = i + 1; j < 4; j++) dists.push((points[i][0] - points[j][0]) ** 2 + (points[i][1] - points[j][1]) ** 2);
  }
  dists.sort((a, b) => a - b);
  return dists[0] > 0 && dists[0] === dists[3] && dists[4] === dists[5] && dists[4] === 2 * dists[0];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #593](https://leetcode.cn/problems/valid-square/description/) · [LeetCode #593](https://leetcode.com/problems/valid-square/description/)。
