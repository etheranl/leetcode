# [1037. 有效的回旋镖 (Valid Boomerang)](https://leetcode.cn/problems/valid-boomerang/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-boomerang/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-boomerang/description/) | 源码：[JavaScript](./1037%20Valid%20Boomerang.js) · [Go](./1037%20Valid%20Boomerang.go) · [Rust](./1037%20Valid%20Boomerang.rs)

## 题目描述

<p>给定一个数组<meta charset="UTF-8" />&nbsp;<code>points</code>&nbsp;，其中<meta charset="UTF-8" />&nbsp;<code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;表示 <strong>X-Y</strong> 平面上的一个点，<em>如果这些点构成一个&nbsp;</em><strong>回旋镖</strong>&nbsp;则返回&nbsp;<code>true</code>&nbsp;。</p>

<p><strong>回旋镖</strong>&nbsp;定义为一组三个点，这些点&nbsp;<strong>各不相同</strong>&nbsp;且&nbsp;<strong>不在一条直线上</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>points = [[1,1],[2,3],[3,2]]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>points = [[1,1],[2,2],[3,3]]
<strong>输出：</strong>false</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>
<meta charset="UTF-8" />

<ul>
	<li><code>points.length == 3</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：斜率比较

> **思考**
>
> 三点构成回旋镖当且仅当互不重合且不共线。斜率相减会遇到竖直边与浮点误差。
>
> 两段斜率不等写成叉积 $(y_2-y_1)(x_3-x_2)\neq(y_3-y_2)(x_2-x_1)$，竖直边与重合点都包含在该式中。
>
> 对三个坐标做一次乘法比较即可。

设三点分别为 $(x_1,y_1)$, $(x_2,y_2)$, $(x_3,y_3)$。两点之间斜率计算公式为 $\frac{y_2-y_1}{x_2-x_1}$。

要使得三点不共线，需要满足 $\frac{y_2-y_1}{x_2-x_1}\neq\frac{y_3-y_2}{x_3-x_2}$，我们将式子变形得到 $(y_2-y_1)\cdot(x_3-x_2) \neq (y_3-y_2)\cdot(x_2-x_1)$。

注意：

1. 当两点之间斜率不存在，即 $x_1=x_2$，上述变式仍然成立；
2. 若斜率除法运算比较存在精度问题，同样可以变换为乘法。

时间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Slope Comparison

> **Thinking**
>
> Three points form a boomerang iff they are distinct and not collinear. Subtracting slopes hits vertical edges and floating-point noise.
>
> Unequal slopes become the cross product $(y_2-y_1)(x_3-x_2)\neq(y_3-y_2)(x_2-x_1)$, which also covers vertical sides and coincident points.
>
> One multiplication check on the three coordinates is enough.

Let the three points be $(x_1, y_1)$, $(x_2, y_2)$, and $(x_3, y_3)$. The formula for calculating the slope between two points is $\frac{y_2 - y_1}{x_2 - x_1}$.

To ensure that the three points are not collinear, the condition $\frac{y_2 - y_1}{x_2 - x_1} \neq \frac{y_3 - y_2}{x_3 - x_2}$ must be satisfied. By transforming the equation, we get $(y_2 - y_1) \cdot (x_3 - x_2) \neq (y_3 - y_2) \cdot (x_2 - x_1)$.

Note:

1. When the slope between two points does not exist, i.e., $x_1 = x_2$, the transformed equation still holds.
2. If there are precision issues with division in slope comparison, it can be converted to multiplication.

The time complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三点坐标 points"]) --> A["解构 (x1, y1), (x2, y2), (x3, y3)"]
    A --> B["计算叉积差 (x1 - x2) * (y2 - y3) 与 (x2 - x3) * (y1 - y2)"]
    B --> C{"两叉积结果不相等?"}
    C -->|"是"| D(["三点不重合且不共线, 返回 true"])
    C -->|"否"| E(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1037 Valid Boomerang.js](./1037%20Valid%20Boomerang.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-boomerang/description/
 */

/**
 * @param {number[][]} points
 * @return {boolean}
 */
function isBoomerang(points) {
    const [x1, y1] = points[0];
    const [x2, y2] = points[1];
    const [x3, y3] = points[2];
    return (x1 - x2) * (y2 - y3) !== (x2 - x3) * (y1 - y2);
}
```

### Go

> 源码：[1037 Valid Boomerang.go](./1037%20Valid%20Boomerang.go)

```go
// @desc see:https://leetcode.com/problems/valid-boomerang/description/

func isBoomerang(points [][]int) bool {
	x1, y1 := points[0][0], points[0][1]
	x2, y2 := points[1][0], points[1][1]
	x3, y3 := points[2][0], points[2][1]
	return (y2-y1)*(x3-x2) != (y3-y2)*(x2-x1)
}
```

### Rust

> 源码：[1037 Valid Boomerang.rs](./1037%20Valid%20Boomerang.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-boomerang/description/

impl Solution {
    pub fn is_boomerang(points: Vec<Vec<i32>>) -> bool {
        let (x1, y1) = (points[0][0], points[0][1]);
        let (x2, y2) = (points[1][0], points[1][1]);
        let (x3, y3) = (points[2][0], points[2][1]);
        (x1 - x2) * (y2 - y3) != (x2 - x3) * (y1 - y2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1037](https://leetcode.cn/problems/valid-boomerang/description/) · [LeetCode #1037](https://leetcode.com/problems/valid-boomerang/description/)。
