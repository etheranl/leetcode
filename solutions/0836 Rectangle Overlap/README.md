# [836. 矩形重叠 (Rectangle Overlap)](https://leetcode.cn/problems/rectangle-overlap/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`几何`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/rectangle-overlap/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rectangle-overlap/description/) | 源码：[JavaScript](./836%20Rectangle%20Overlap.js) · [Go](./836%20Rectangle%20Overlap.go) · [Rust](./836%20Rectangle%20Overlap.rs)

## 题目描述

<p>矩形以列表 <code>[x1, y1, x2, y2]</code> 的形式表示，其中 <code>(x1, y1)</code> 为左下角的坐标，<code>(x2, y2)</code> 是右上角的坐标。矩形的上下边平行于 x 轴，左右边平行于 y 轴。</p>

<p>如果相交的面积为 <strong>正</strong> ，则称两矩形重叠。需要明确的是，只在角或边接触的两个矩形不构成重叠。</p>

<p>给出两个矩形 <code>rec1</code> 和 <code>rec2</code> 。如果它们重叠，返回 <code>true</code>；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">rec1 = [0,0,2,2], rec2 = [1,1,3,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>两个矩形在由 <code>(1,1)</code>、<code>(2,1)</code>、<code>(1,2)</code> 和 <code>(2,2)</code> 四个顶点围成的区域内重叠。</p>

<p>该区域的面积大于零，因此两个矩形重叠。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">rec1 = [0,0,1,1], rec2 = [1,0,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>两个矩形共用 <code>x = 1</code> 处的竖直边，但它们没有任何公共的内部区域。</p>

<p>由于它们的交集面积为零，因此两个矩形不重叠。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">rec1 = [0,0,1,1], rec2 = [2,2,3,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>两个矩形完全分离。矩形 <code>rec1</code> 在 <code>x = 1</code> 和 <code>y = 1</code> 处结束，而矩形 <code>rec2</code> 从 <code>x = 2</code> 和 <code>y = 2</code> 处开始。</p>

<p>因此，它们没有任何公共点，也就不存在重叠。</p>
</div>
&nbsp;

<p><strong>提示：</strong></p>

<ul>
	<li><code>rec1.length == 4</code></li>
	<li><code>rec2.length == 4</code></li>
	<li><code>-10<sup>9</sup> &lt;= rec1[i], rec2[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>rec1</code> 和 <code>rec2</code> 表示一个面积不为零的有效矩形</li>
</ul>

## 解题思路（中文）

### 方法一：判断不重叠的情况

> **思考**
>
> 判断两个轴对齐矩形是否有正面积相交。直接描述相交区域的边界较繁，补集更干净：上下错开或左右错开则不相交。
>
> 四个不等式任一成立即分离，对其取反便得到重叠判定。题目保证矩形面积非零，无需处理退化边。

我们记矩形 $\textit{rec1}$ 的坐标点为 $(x_1, y_1, x_2, y_2)$，矩形 $\textit{rec2}$ 的坐标点为 $(x_3, y_3, x_4, y_4)$。

那么当满足以下任一条件时，矩形 $\textit{rec1}$ 和 $\textit{rec2}$ 不重叠：

- 满足 $y_3 \geq y_2$，即 $\textit{rec2}$ 在 $\textit{rec1}$ 的上方；
- 满足 $y_4 \leq y_1$，即 $\textit{rec2}$ 在 $\textit{rec1}$ 的下方；
- 满足 $x_3 \geq x_2$，即 $\textit{rec2}$ 在 $\textit{rec1}$ 的右方；
- 满足 $x_4 \leq x_1$，即 $\textit{rec2}$ 在 $\textit{rec1}$ 的左方。

当以上条件都不满足时，矩形 $\textit{rec1}$ 和 $\textit{rec2}$ 重叠。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Determine Non-Overlap Cases

> **Thinking**
>
> We decide whether two axis-aligned rectangles have positive-area overlap. Describing the intersection box is messy; the complement is simpler: they miss if they are separated vertically or horizontally.
>
> If any of the four separations holds they are disjoint; negating that test is the overlap predicate. Areas are nonzero, so degenerate edges do not arise.

Let the coordinates of rectangle $\textit{rec1}$ be $(x_1, y_1, x_2, y_2)$, and the coordinates of rectangle $\textit{rec2}$ be $(x_3, y_3, x_4, y_4)$.

The rectangles $\textit{rec1}$ and $\textit{rec2}$ do not overlap if any of the following conditions are met:

- $y_3 \geq y_2$: $\textit{rec2}$ is above $\textit{rec1}$;
- $y_4 \leq y_1$: $\textit{rec2}$ is below $\textit{rec1}$;
- $x_3 \geq x_2$: $\textit{rec2}$ is to the right of $\textit{rec1}$;
- $x_4 \leq x_1$: $\textit{rec2}$ is to the left of $\textit{rec1}$.

If none of the above conditions are met, the rectangles $\textit{rec1}$ and $\textit{rec2}$ overlap.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩形 rec1 与 rec2 坐标"]) --> A{"rec2 在 rec1 上方或下方 (y3 ≥ y2 或 y4 ≤ y1)?"}
    A -->|"是"| Z1(["不重叠，返回 false"])
    A -->|"否"| B{"rec2 在 rec1 右侧或左侧 (x3 ≥ x2 或 x4 ≤ x1)?"}
    B -->|"是"| Z1
    B -->|"否"| Z2(["两矩形相交，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[836 Rectangle Overlap.js](./836%20Rectangle%20Overlap.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rectangle-overlap/description/
 */

/**
 * @param {number[]} rec1
 * @param {number[]} rec2
 * @return {boolean}
 */
function isRectangleOverlap(rec1, rec2) {
    const [x1, y1, x2, y2] = rec1;
    const [x3, y3, x4, y4] = rec2;
    return !(y3 >= y2 || y4 <= y1 || x3 >= x2 || x4 <= x1);
}
```

### Go

> 源码：[836 Rectangle Overlap.go](./836%20Rectangle%20Overlap.go)

```go
// @desc see:https://leetcode.com/problems/rectangle-overlap/description/

func isRectangleOverlap(rec1 []int, rec2 []int) bool {
	x1, y1, x2, y2 := rec1[0], rec1[1], rec1[2], rec1[3]
	x3, y3, x4, y4 := rec2[0], rec2[1], rec2[2], rec2[3]
	return !(y3 >= y2 || y4 <= y1 || x3 >= x2 || x4 <= x1)
}
```

### Rust

> 源码：[836 Rectangle Overlap.rs](./836%20Rectangle%20Overlap.rs)

```rust
// @desc see:https://leetcode.com/problems/rectangle-overlap/description/

impl Solution {
    fn decode(rec: &[i32]) -> (i32, i32, i32, i32) {
        <[_; 4]>::try_from(rec).ok().unwrap().into()
    }

    fn overlaps(start_1: i32, end_1: i32, start_2: i32, end_2: i32) -> bool {
        if start_2 < start_1 {
            start_1 < end_2
        } else {
            start_2 < end_1
        }
    }

    pub fn is_rectangle_overlap(rec1: Vec<i32>, rec2: Vec<i32>) -> bool {
        let rec1 = Self::decode(&rec1);
        let rec2 = Self::decode(&rec2);

        Self::overlaps(rec1.0, rec1.2, rec2.0, rec2.2) && Self::overlaps(rec1.1, rec1.3, rec2.1, rec2.3)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #836](https://leetcode.cn/problems/rectangle-overlap/description/) · [LeetCode #836](https://leetcode.com/problems/rectangle-overlap/description/)。
