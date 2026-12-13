# [939. 最小面积矩形 (Minimum Area Rectangle)](https://leetcode.cn/problems/minimum-area-rectangle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`哈希表`、`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-area-rectangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-area-rectangle/description/) · [源码文件](./939%20Minimum%20Area%20Rectangle.js)

## 题目描述

<p>给你一个&nbsp;<strong>X-Y&nbsp;</strong>平面上的点数组 <code>points</code>，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>。</p>

<p>返回由这些点形成的矩形的最小面积，矩形的边与 X 轴和 Y 轴平行。如果不存在这样的矩形，则返回 <code>0</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/rec1.jpg" style="width: 500px; height: 447px;" />
<pre>
<strong>输入：</strong> points = [[1,1],[1,3],[3,1],[3,3],[2,2]]
<strong>输出：</strong> 4
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/rec2.jpg" style="width: 500px; height: 477px;" />
<pre>
<strong>输入：</strong> points = [[1,1],[1,3],[3,1],[3,3],[4,1],[4,3]]
<strong>输出：</strong> 2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= points.length &lt;= 500</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 4 * 10<sup>4</sup></code></li>
	<li>所有给定的点都是&nbsp;<strong>唯一&nbsp;</strong>的。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序 + 枚举

> **思考**
>
> 轴对齐矩形由两对相同纵坐标撑开。 $n\le 500$，枚举四个点不可行，枚举同一竖线上的点对则可以。按 $x$ 分组并排序，从左向右扫；对当前竖线上的每一对 $(y_1,y_2)$，若该对曾在更左的竖线出现，即可用两次出现的 $x$ 差计算面积。哈希表记下每对纵坐标最近一次的 $x$。

对于每个点，我们将其横坐标作为键，纵坐标作为值存入哈希表 $d$ 中。对于哈希表中的每个键，我们将其对应的纵坐标按照从小到大的顺序排序。

然后我们从小到大枚举横坐标，对于每个横坐标，我们枚举其对应的纵坐标中的所有点对 $(y_1, y_2)$，其中 $y_1 \lt y_2$。如果我们之前已经遇到过点对 $(y_1, y_2)$，那么就可以用当前的横坐标和之前的横坐标计算出一个矩形的面积。我们用哈希表 $\textit{pos}$ 记录每个点对 $(y_1, y_2)$ 第一次出现的横坐标，这样我们就可以在常数时间内找到这个横坐标。

最后，我们返回所有矩形的面积中的最小值。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(n^2)$。其中 $n$ 是点的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An axis-aligned rectangle is spanned by two pairs of matching $y$-coordinates. $n\le 500$, so four-nested loops are too slow, but pairs on the same vertical line are manageable. Group by $x$ and scan left to right. For each pair $(y_1,y_2)$ on the current line, a previous occurrence of that pair yields a rectangle. A map stores the latest $x$ of every $y$-pair.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 points"]) --> A["按横坐标 x 分组并对各组 y 升序排序"]
    A --> B["初始化哈希表 lastX 记录 (y1,y2) 最近横坐标"]
    B --> C["按 x 从小到大枚举竖线上的点对 (y1, y2)"]
    C --> D{"(y1, y2) 是否已在 lastX 中?"}
    D -->|"是"| E["计算矩形面积 (x - lastX) × (y2 - y1) 取最小"]
    D -->|"否"| F["跳过面积计算"]
    E --> G["更新 lastX[(y1, y2)] = x"]
    F --> G
    G --> Z(["返回最小面积 (无解则 0)"])
```

## 代码实现 / Implementation

> 源码：[939 Minimum Area Rectangle.js](./939%20Minimum%20Area%20Rectangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-area-rectangle/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
var minAreaRect = function(points) {
  const pointSet = new Set(points.map(([x, y]) => `${x},${y}`));
  let result = 0;

  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    for (let j = i + 1; j < points.length; j++) {
      const [x2, y2] = points[j];
      if (x1 !== x2 && y1 !== y2) {
        if (pointSet.has(`${x1},${y2}`) && pointSet.has(`${x2},${y1}`)) {
          const area = Math.abs(x1 - x2) * Math.abs(y1 - y2);
          result = result === 0 ? area : Math.min(result, area);
        }
      }
    }
  }

  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #939](https://leetcode.cn/problems/minimum-area-rectangle/description/) · [LeetCode #939](https://leetcode.com/problems/minimum-area-rectangle/description/)。
