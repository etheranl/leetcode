# [850. 矩形面积 II (Rectangle Area II)](https://leetcode.cn/problems/rectangle-area-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`有序集合`、`扫描线`
>
> [力扣中文题面](https://leetcode.cn/problems/rectangle-area-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rectangle-area-ii/description/) · [源码文件](./850%20Rectangle%20Area%20II.js)

## 题目描述

<p>给你一个轴对齐的二维数组&nbsp;<code>rectangles</code>&nbsp;。 对于&nbsp;<code>rectangle[i] = [x1, y1, x2, y2]</code>，其中&nbsp;<code>(x<sub>i1</sub>, y<sub>i1</sub>)</code>&nbsp;是该矩形 <strong>左下角</strong> 的坐标，<meta charset="UTF-8" />&nbsp;<code>(x<sub>i2</sub>, y<sub>i2</sub>)</code>&nbsp;是该矩形&nbsp;<strong>右上角</strong> 的坐标。</p>

<p>计算平面中所有&nbsp;<code>rectangles</code>&nbsp;所覆盖的 <strong>总面积 </strong>。任何被两个或多个矩形覆盖的区域应只计算 <strong>一次</strong> 。</p>

<p>返回<em> <strong>总面积</strong> </em>。因为答案可能太大，返回<meta charset="UTF-8" />&nbsp;<code>10<sup>9</sup>&nbsp;+ 7</code> 的&nbsp;<strong>模</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/rectangle_area_ii_pic.png" style="height: 360px; width: 480px;" /></p>

<pre>
<strong>输入：</strong>rectangles = [[0,0,2,2],[1,0,2,3],[1,0,3,1]]
<strong>输出：</strong>6
<strong>解释：</strong>如图所示，三个矩形覆盖了总面积为 6 的区域。
从(1,1)到(2,2)，绿色矩形和红色矩形重叠。
从(1,0)到(2,3)，三个矩形都重叠。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>rectangles = [[0,0,1000000000,1000000000]]
<strong>输出：</strong>49
<strong>解释：</strong>答案是 10<sup>18</sup> 对 (10<sup>9</sup> + 7) 取模的结果， 即 49 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= rectangles.length &lt;= 200</code></li>
	<li><code>rectanges[i].length = 4</code><meta charset="UTF-8" /></li>
	<li><code>0 &lt;= x<sub>i1</sub>, y<sub>i1</sub>, x<sub>i2</sub>, y<sub>i2</sub>&nbsp;&lt;= 10<sup>9</sup></code></li>
	<li><code>x<sub>i1&nbsp;</sub>&lt;= x<sub>i2</sub></code></li>
	<li><code>y<sub>i1&nbsp;</sub>&lt;= y<sub>i2</sub></code></li>
	<li>所有矩阵面积不为 0。</li>
</ul>

## 解题思路（中文）

### 方法一：离散化 + 线段树 + 扫描线

> **思考**
>
> 求矩形并的面积，坐标达 $10^9$、矩形至多 $200$ 个。两两容斥项数随交集增多而难以控制，沿 $x$ 扫描更稳：把每条左右边界当成事件，中间夹着的是当前被覆盖的 $y$ 向长度。
>
> 将 $y$ 坐标离散化后，用线段树维护「覆盖次数 $>0$ 的纵坐标长度」。按 $x$ 排序扫描，相邻事件的 $\Delta x$ 乘树中覆盖长度即这一竖条的面积。

线段树将整个区间分割为多个不连续的子区间，子区间的数量不超过 $\log(\textit{width})$。更新某个元素的值，只需要更新 $\log(\textit{width})$ 个区间，并且这些区间都包含在一个包含该元素的大区间内。区间修改时，需要使用**懒标记**保证效率。

- 线段树的每个节点代表一个区间；
- 线段树具有唯一的根节点，代表的区间是整个统计范围，如 $[1, N]$；
- 线段树的每个叶子节点代表一个长度为 1 的元区间 $[x, x]$；
- 对于每个内部节点 $[l, r]$，它的左儿子是 $[l, \textit{mid}]$，右儿子是 $[\textit{mid} + 1, r]$, 其中 $\textit{mid} = ⌊(l + r) / 2⌋$ (即向下取整)。

对于本题，线段树节点维护的信息有：

1. 区间被覆盖的次数 `cnt`；
1. 区间被覆盖的长度 `len`。

另外，由于本题利用了扫描线本身的特性，因此，区间修改时，不需要懒标记，也无须进行 pushdown 操作。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need the area of a union of rectangles with coordinates up to $10^9$ and at most $200$ rectangles. Inclusion-exclusion explodes with intersections. A vertical sweep is stabler: left and right edges are events, and the measure between them is the covered $y$-length.
>
> Discretize $y$-coordinates and let a segment tree store the length where the cover count is positive. Sorting events by $x$, each gap $\Delta x$ times the tree length is the area of that slab.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩形列表 rectangles"]) --> A["提取 x 扫描事件并离散化所有 y 坐标"]
    A --> B["按 x 升序排序扫描事件，建线段树"]
    B --> C["计算当前覆盖 y 总长 len 与 Δx 乘积累加面积"]
    C --> D["用当前事件 +/-1 更新线段树对应 y 区间"]
    D --> E{"还有未处理事件?"}
    E -->|"是"| C
    E -->|"否"| Z(["返回总面积对 10^9 + 7 取模"])
```

## 代码实现 / Implementation

> 源码：[850 Rectangle Area II.js](./850%20Rectangle%20Area%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rectangle-area-ii/description/
 */

/**
 * @param {number[][]} rectangles
 * @return {number}
 */
var rectangleArea = function(rectangles) {
  const MOD = 1e9 + 7;
  const events = [];
  const xCoords = new Set();
  const yCoords = new Set();

  for (const [x1, y1, x2, y2] of rectangles) {
    xCoords.add(x1);
    xCoords.add(x2);
    yCoords.add(y1);
    yCoords.add(y2);
    events.push([x1, 1, y1, y2]);
    events.push([x2, -1, y1, y2]);
  }

  const xArray = [...xCoords].sort((a, b) => a - b);
  const yArray = [...yCoords].sort((a, b) => a - b);

  const xMap = new Map();
  const yMap = new Map();

  for (let i = 0; i < xArray.length; i++) {
    xMap.set(xArray[i], i);
  }

  for (let i = 0; i < yArray.length; i++) {
    yMap.set(yArray[i], i);
  }

  const grid = Array(xArray.length).fill(0).map(() => Array(yArray.length).fill(0));

  for (const [x1, y1, x2, y2] of rectangles) {
    for (let x = xMap.get(x1); x < xMap.get(x2); x++) {
      for (let y = yMap.get(y1); y < yMap.get(y2); y++) {
        grid[x][y] = 1;
      }
    }
  }

  let totalArea = 0;

  for (let x = 0; x < xArray.length - 1; x++) {
    for (let y = 0; y < yArray.length - 1; y++) {
      if (grid[x][y]) {
        const width = xArray[x + 1] - xArray[x];
        const height = yArray[y + 1] - yArray[y];
        totalArea = (totalArea + width * height) % MOD;
      }
    }
  }

  return totalArea;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #850](https://leetcode.cn/problems/rectangle-area-ii/description/) · [LeetCode #850](https://leetcode.com/problems/rectangle-area-ii/description/)。
