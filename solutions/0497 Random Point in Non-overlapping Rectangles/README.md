# [497. 非重叠矩形中的随机点 (Random Point in Non-overlapping Rectangles)](https://leetcode.cn/problems/random-point-in-non-overlapping-rectangles/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`水塘抽样`、`数组`、`数学`、`二分查找`、`有序集合`、`前缀和`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/random-point-in-non-overlapping-rectangles/description/) · [LeetCode 英文题面](https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/description/) · [源码文件](./497%20Random%20Point%20in%20Non-overlapping%20Rectangles.js)

## 题目描述

<p>给定一个由非重叠的轴对齐矩形的数组 <code>rects</code> ，其中 <code>rects[i] = [ai, bi, xi, yi]</code> 表示 <code>(ai, bi)</code> 是第 <code>i</code> 个矩形的左下角点，<code>(xi, yi)</code> 是第 <code>i</code> 个矩形的右上角点。设计一个算法来随机挑选一个被某一矩形覆盖的整数点。矩形周长上的点也算做是被矩形覆盖。所有满足要求的点必须等概率被返回。</p>

<p>在给定的矩形覆盖的空间内的任何整数点都有可能被返回。</p>

<p><strong>请注意&nbsp;</strong>，整数点是具有整数坐标的点。</p>

<p>实现&nbsp;<code>Solution</code>&nbsp;类:</p>

<ul>
	<li><code>Solution(int[][] rects)</code>&nbsp;用给定的矩形数组&nbsp;<code>rects</code> 初始化对象。</li>
	<li><code>int[] pick()</code>&nbsp;返回一个随机的整数点 <code>[u, v]</code> 在给定的矩形所覆盖的空间内。</li>
</ul>

<ol>
</ol>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/lc-pickrandomrec.jpg" style="height: 539px; width: 419px;" /></p>

<pre>
<strong>输入: 
</strong>["Solution", "pick", "pick", "pick", "pick", "pick"]
[[[[-2, -2, 1, 1], [2, 2, 4, 6]]], [], [], [], [], []]
<strong>输出: 
</strong>[null, [1, -2], [1, -1], [-1, -2], [-2, -2], [0, 0]]

<strong>解释：</strong>
Solution solution = new Solution([[-2, -2, 1, 1], [2, 2, 4, 6]]);
solution.pick(); // 返回 [1, -2]
solution.pick(); // 返回 [1, -1]
solution.pick(); // 返回 [-1, -2]
solution.pick(); // 返回 [-2, -2]
solution.pick(); // 返回 [0, 0]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= rects.length &lt;= 100</code></li>
	<li><code>rects[i].length == 4</code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= a<sub>i</sub>&nbsp;&lt; x<sub>i</sub>&nbsp;&lt;= 10<sup>9</sup></code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= b<sub>i</sub>&nbsp;&lt; y<sub>i</sub>&nbsp;&lt;= 10<sup>9</sup></code></li>
	<li><code>x<sub>i</sub>&nbsp;- a<sub>i</sub>&nbsp;&lt;= 2000</code></li>
	<li><code>y<sub>i</sub>&nbsp;- b<sub>i</sub>&nbsp;&lt;= 2000</code></li>
	<li>所有的矩形不重叠。</li>
	<li><code>pick</code> 最多被调用&nbsp;<code>10<sup>4</sup></code>&nbsp;次。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 二分查找

> **思考**
>
> 在若干不重叠矩形的整数点上均匀采样。若先等概率选矩形再选点，小矩形被抽中的机会过大。
>
> 按格子数做前缀和，在 $[1,\textit{total}]$ 上均匀取 $v$，二分定位矩形，再在该矩形内均匀取整点。
>
> 前缀和把「按面积加权」变成一次二分。矩形不重叠保证每个整点只属于一个矩形。

将矩形面积求前缀和 $s$，然后随机获取到一个面积 $v$，利用二分查找定位到是哪个矩形，然后继续随机获取该矩形的其中一个整数点坐标即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Sample an integer point uniformly from disjoint rectangles. Picking a rectangle uniformly then a point inside it oversamples small rectangles.
>
> Prefix sums of cell counts, draw $v$ in $[1,\textit{total}]$, binary-search the rectangle, then draw a lattice point inside it.
>
> The prefix sum turns area-weighting into one binary search. Disjointness means each lattice point belongs to one rectangle.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化矩形列表 rects"]) --> A["计算各矩形整点数并生成前缀和数组 prefix"]
    A --> B["pick 阶段在 [1, total] 内均匀随机目标值 target"]
    B --> C["二分查找 prefix 中首个 ≥ target 的矩形下标"]
    C --> D["在该矩形 [a..x] × [b..y] 内均匀随机整数坐标"]
    D --> Z(["返回随机整点坐标 [px, py]"])
```

## 代码实现 / Implementation

> 源码：[497 Random Point in Non-overlapping Rectangles.js](./497%20Random%20Point%20in%20Non-overlapping%20Rectangles.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/description/
 */

/**
 * @param {number[][]} rects
 */
var Solution = function (rects) {
  this.rects = rects;
  this.prefix = [];
  let total = 0;
  for (const [a, b, x, y] of rects) {
    total += (x - a + 1) * (y - b + 1);
    this.prefix.push(total);
  }
};

/**
 * @return {number[]}
 */
Solution.prototype.pick = function () {
  const target = Math.floor(Math.random() * this.prefix[this.prefix.length - 1]);
  let lo = 0, hi = this.prefix.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (this.prefix[mid] > target) hi = mid; else lo = mid + 1;
  }
  const [a, b, x] = this.rects[lo];
  const offset = target - (lo ? this.prefix[lo - 1] : 0), width = x - a + 1;
  return [a + (offset % width), b + Math.floor(offset / width)];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #497](https://leetcode.cn/problems/random-point-in-non-overlapping-rectangles/description/) · [LeetCode #497](https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/description/)。
