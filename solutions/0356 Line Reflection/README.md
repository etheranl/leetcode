# [356. 直线镜像 (Line Reflection) 🔒](https://leetcode.cn/problems/line-reflection/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/line-reflection/description/) · [LeetCode 英文题面](https://leetcode.com/problems/line-reflection/description/) · [源码文件](./356%20Line%20Reflection.js)

## 题目描述

<p>在一个二维平面空间中，给你 n&nbsp;个点的坐标。问，是否能找出一条平行于 y<strong>&nbsp;</strong>轴的直线，让这些点关于这条直线成镜像排布？</p>

<p><strong>注意</strong>：题目数据中可能有重复的点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/356_example_1.png" style="width: 389px; height: 340px;" />
<pre>
<strong>输入：</strong>points = [[1,1],[-1,1]]
<strong>输出：</strong>true
<strong>解释：</strong>可以找出 x = 0 这条线。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/356_example_2.png" style="width: 300px; height: 294px;" />
<pre>
<strong>输入：</strong>points = [[1,1],[-1,-1]]
<strong>输出：</strong>false
<strong>解释：</strong>无法找出这样一条线。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == points.length</code></li>
	<li><code>1 &lt;= n &lt;= 10^4</code></li>
	<li><code>-10^8&nbsp;&lt;= points[i][j] &lt;=&nbsp;10^8</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能找到比 O(<em>n</em><sup>2</sup>) 更优的解法吗?</p>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 判断点集是否关于某条竖直线对称。枚举所有可能中线过多。若对称，中线必过最左与最右 $x$ 的中点。
>
> 令 $s=\min x+\max x$，每个 $(x,y)$ 的对称点 $(s-x,y)$ 须在集合中。先把点放入哈希集合再一次检查。

我们先找出所有点中的最小、最大的 $x$ 坐标 $\textit{minX}$ 和 $\textit{maxX}$。若存在满足条件的直线，则直线 $x = (\textit{minX} + \textit{maxX}) / 2$，或者说 $s = \textit{minX} + \textit{maxX}$。

接下来，我们遍历每个点 $(x, y)$，若 $(s - x, y)$ 不在点集里，说明不满足条件，直接返回 `false`。遍历结束返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{points}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Decide whether the points are symmetric about some vertical line. Trying every candidate axis is unnecessary: if one exists, it is the midpoint of the extreme $x$-coordinates.
>
> Let $s=\min x+\max x$. Every $(x,y)$ must have $(s-x,y)$ in the set. Load the points, then test once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维点集 points"]) --> A["将所有点存入哈希集合并求 minX、maxX"]
    A --> B["计算对称轴横坐标和 sum = minX + maxX"]
    B --> C["遍历点集中的每个点 (x, y)"]
    C --> D{"对称点 (sum - x, y) 在集合中?"}
    D -->|"否"| E(["不存在竖直对称轴返回 false"])
    D -->|"是"| F{"所有点均已检查?"}
    F -->|"否"| C
    F -->|"是"| Z(["全部对称返回 true"])
```

## 代码实现 / Implementation

> 源码：[356 Line Reflection.js](./356%20Line%20Reflection.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/line-reflection/description/
 */

/**
 * @param {number[][]} points
 * @return {boolean}
 */
var isReflected = function(points) {
  const pointSet = new Set(points.map(([x, y]) => `${x},${y}`));
  let minX = Infinity;
  let maxX = -Infinity;

  for (const [x] of points) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
  }

  const sum = minX + maxX;
  for (const [x, y] of points) {
    if (!pointSet.has(`${sum - x},${y}`)) {
      return false;
    }
  }

  return true;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #356](https://leetcode.cn/problems/line-reflection/description/) · [LeetCode #356](https://leetcode.com/problems/line-reflection/description/)。
