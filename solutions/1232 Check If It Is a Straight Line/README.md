# [1232. 缀点成线 (Check If It Is a Straight Line)](https://leetcode.cn/problems/check-if-it-is-a-straight-line/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-it-is-a-straight-line/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-it-is-a-straight-line/description/) · [源码文件](./1232%20Check%20If%20It%20Is%20a%20Straight%20Line.js)

## 题目描述

<p>给定一个整数数组&nbsp;<code>coordinates</code>&nbsp;，其中&nbsp;<code>coordinates[i] = [x, y]</code>&nbsp;，<meta charset="UTF-8" />&nbsp;<code>[x, y]</code>&nbsp;表示横坐标为 <code>x</code>、纵坐标为 <code>y</code>&nbsp;的点。请你来判断，这些点是否在该坐标系中属于同一条直线上。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/untitled-diagram-2.jpg" /></p>

<pre>
<strong>输入：</strong>coordinates = [[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]]
<strong>输出：</strong>true
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram-1.jpg" /></strong></p>

<pre>
<strong>输入：</strong>coordinates = [[1,1],[2,2],[3,4],[4,5],[5,6],[7,7]]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;=&nbsp;coordinates.length &lt;= 1000</code></li>
	<li><code>coordinates[i].length == 2</code></li>
	<li><code>-10<sup>4</sup> &lt;=&nbsp;coordinates[i][0],&nbsp;coordinates[i][1] &lt;= 10<sup>4</sup></code></li>
	<li><code>coordinates</code>&nbsp;中不含重复的点</li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 共线当且仅当任意两点与第一点构成的向量平行。斜率比较会遇到竖直边与浮点误差。叉积 $(x-x_1)(y_2-y_1)=(y-y_1)(x_2-x_1)$ 避免除法。
>
> 取前两点为基准，对其余点检验该等式。 $n \le 1000$，一遍线性即可。点不重复，无需处理零向量。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 表示 $\textit{coordinates}$ 数组的长度。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Points are collinear iff every vector from the first point is parallel to the first edge. Comparing slopes hits vertical lines and floating error. The cross product $(x-x_1)(y_2-y_1)=(y-y_1)(x_2-x_1)$ avoids division.
>
> We fix the first two points and test the identity on the rest. $n \le 1000$ allows one linear pass. Points are distinct, so there is no zero vector.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the $\textit{coordinates}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 coordinates"]) --> A["取前两点作基准向量 (dx, dy)"]
    A --> B["依次遍历其余各点计算叉积"]
    B --> C{"(x-x1)*dy 等于 (y-y1)*dx?"}
    C -->|"否"| D(["不共线，返回 false"])
    C -->|"是"| E{"已验完所有点?"}
    E -->|"否"| B
    E -->|"是"| Z(["全部共线，返回 true"])
```

## 代码实现 / Implementation

> 源码：[1232 Check If It Is a Straight Line.js](./1232%20Check%20If%20It%20Is%20a%20Straight%20Line.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-it-is-a-straight-line/description/
 */

/**
 * @param {number[][]} coordinates
 * @return {boolean}
 */
var checkStraightLine = function(coords) {
  const m = (coords[0][1] - coords[1][1]) / (coords[0][0] - coords[1][0]);
  const b = coords[0][1] - m * coords[0][0];

  return coords.every(coord => coord[1] === m * coord[0] + b);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1232](https://leetcode.cn/problems/check-if-it-is-a-straight-line/description/) · [LeetCode #1232](https://leetcode.com/problems/check-if-it-is-a-straight-line/description/)。
