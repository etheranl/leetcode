# [223. 矩形面积 (Rectangle Area)](https://leetcode.cn/problems/rectangle-area/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/rectangle-area/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rectangle-area/description/) | 源码：[JavaScript](./223%20Rectangle%20Area.js) · [Go](./223%20Rectangle%20Area.go) · [Rust](./223%20Rectangle%20Area.rs)

## 题目描述

<p>给你 <strong>二维</strong> 平面上两个 <strong>由直线构成且边与坐标轴平行/垂直</strong> 的矩形，请你计算并返回两个矩形覆盖的总面积。</p>

<p>每个矩形由其 <strong>左下</strong> 顶点和 <strong>右上</strong> 顶点坐标表示：</p>

<div class="MachineTrans-Lines">
<ul>
	<li class="MachineTrans-lang-zh-CN">第一个矩形由其左下顶点 <code>(ax1, ay1)</code> 和右上顶点 <code>(ax2, ay2)</code> 定义。</li>
	<li class="MachineTrans-lang-zh-CN">第二个矩形由其左下顶点 <code>(bx1, by1)</code> 和右上顶点 <code>(bx2, by2)</code> 定义。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="Rectangle Area" src="./images/rectangle-plane.png" style="width: 700px; height: 365px;" />
<pre>
<strong>输入：</strong>ax1 = -3, ay1 = 0, ax2 = 3, ay2 = 4, bx1 = 0, by1 = -1, bx2 = 9, by2 = 2
<strong>输出：</strong>45
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>ax1 = -2, ay1 = -2, ax2 = 2, ay2 = 2, bx1 = -2, by1 = -2, bx2 = 2, by2 = 2
<strong>输出：</strong>16
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-10<sup>4</sup> &lt;= ax1 &lt;= ax2 &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= ay1 &lt;= ay2 &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= bx1 &lt;= bx2 &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= by1 &lt;= by2 &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：计算重叠面积

> **思考**
>
> 两矩形并面积等于各自面积之和减去重叠。重叠宽度为右边界较小者减去左边界较大者，高度同理；若为负则不相交。
>
> 为此先算两面积，再用 $\max(\textit{width},0)\times\max(\textit{height},0)$ 扣掉重叠。

我们先计算出两个矩形各自的面积，记为 $a$ 和 $b$，然后计算重叠的宽度 $\textit{width}$ 和高度 $\textit{height}$，那么重叠的面积为 $\max(\textit{width}, 0) \times \max(\textit{height}, 0)$，最后将 $a$, $b$ 和重叠面积相减即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Calculate Overlapping Area

> **Thinking**
>
> The union area is the two areas minus their overlap. Overlap width is the smaller right edge minus the larger left edge (and likewise for height); a negative value means no intersection.
>
> Compute both areas, then subtract $\max(\textit{width},0)\times\max(\textit{height},0)$.

First, we calculate the area of the two rectangles separately, denoted as $a$ and $b$. Then we calculate the overlapping width $\textit{width}$ and height $\textit{height}$. The overlapping area is $\max(\textit{width}, 0) \times \max(\textit{height}, 0)$. Finally, we subtract the overlapping area from $a$ and $b$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两矩形对角坐标"]) --> A["分别计算矩形 A 与 B 的面积 sumArea"]
    A --> B["计算交集宽 overlapW = min(ax2,bx2) - max(ax1,bx1)"]
    B --> C["计算交集高 overlapH = min(ay2,by2) - max(ay1,by1)"]
    C --> D["重叠面积 overlap = max(overlapW, 0) × max(overlapH, 0)"]
    D --> Z(["返回 sumArea - overlap"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[223 Rectangle Area.js](./223%20Rectangle%20Area.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rectangle-area/description/
 */

/**
 * @param {number} ax1
 * @param {number} ay1
 * @param {number} ax2
 * @param {number} ay2
 * @param {number} bx1
 * @param {number} by1
 * @param {number} bx2
 * @param {number} by2
 * @return {number}
 */
var computeArea = function (ax1, ay1, ax2, ay2, bx1, by1, bx2, by2) {
  const overlapW = Math.max(0, Math.min(ax2, bx2) - Math.max(ax1, bx1));
  const overlapH = Math.max(0, Math.min(ay2, by2) - Math.max(ay1, by1));
  return (ax2 - ax1) * (ay2 - ay1) + (bx2 - bx1) * (by2 - by1) - overlapW * overlapH;
};
```

### Go

> 源码：[223 Rectangle Area.go](./223%20Rectangle%20Area.go)

```go
// @desc see:https://leetcode.com/problems/rectangle-area/description/

func computeArea(ax1 int, ay1 int, ax2 int, ay2 int, bx1 int, by1 int, bx2 int, by2 int) int {
	a := (ax2 - ax1) * (ay2 - ay1)
	b := (bx2 - bx1) * (by2 - by1)
	width := min(ax2, bx2) - max(ax1, bx1)
	height := min(ay2, by2) - max(ay1, by1)
	return a + b - max(height, 0)*max(width, 0)
}
```

### Rust

> 源码：[223 Rectangle Area.rs](./223%20Rectangle%20Area.rs)

```rust
// @desc see:https://leetcode.com/problems/rectangle-area/description/

impl Solution {
    #[expect(clippy::many_single_char_names, clippy::too_many_arguments, reason = "required")]
    pub fn compute_area(a: i32, b: i32, c: i32, d: i32, e: i32, f: i32, g: i32, h: i32) -> i32 {
        let left = a.max(e);
        let right = c.min(g);

        if left < right {
            let bottom = b.max(f);
            let top = d.min(h);

            if bottom < top {
                (c - a) * (d - b) + (g - e) * (h - f) - (right - left) * (top - bottom)
            } else {
                (c - a) * (d - b) + (g - e) * (h - f)
            }
        } else {
            (c - a) * (d - b) + (g - e) * (h - f)
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #223](https://leetcode.cn/problems/rectangle-area/description/) · [LeetCode #223](https://leetcode.com/problems/rectangle-area/description/)。
