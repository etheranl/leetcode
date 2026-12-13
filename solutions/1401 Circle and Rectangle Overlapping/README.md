# [1401. 圆和矩形是否有重叠 (Circle and Rectangle Overlapping)](https://leetcode.cn/problems/circle-and-rectangle-overlapping/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/circle-and-rectangle-overlapping/description/) · [LeetCode 英文题面](https://leetcode.com/problems/circle-and-rectangle-overlapping/description/) | 源码：[JavaScript](./1401%20Circle%20and%20Rectangle%20Overlapping.js) · [Go](./1401%20Circle%20and%20Rectangle%20Overlapping.go) · [Rust](./1401%20Circle%20and%20Rectangle%20Overlapping.rs)

## 题目描述

<p>给你一个以 <code>(radius, xCenter, yCenter)</code> 表示的圆和一个与坐标轴平行的矩形 <code>(x1, y1, x2, y2)</code> ，其中 <code>(x1, y1)</code> 是矩形左下角的坐标，而 <code>(x2, y2)</code> 是右上角的坐标。</p>

<p>如果圆和矩形有重叠的部分，请你返回 <code>true</code> ，否则返回 <code>false</code>&nbsp;。</p>

<p>换句话说，请你检测是否 <strong>存在</strong> 点 <code>(x<sub>i</sub>, y<sub>i</sub>)</code> ，它既在圆上也在矩形上（两者都包括点落在边界上的情况）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>
<img alt="" src="./images/sample_4_1728.png" style="width: 258px; height: 167px;" />
<pre>
<strong>输入：</strong>radius = 1, xCenter = 0, yCenter = 0, x1 = 1, y1 = -1, x2 = 3, y2 = 1
<strong>输出：</strong>true
<strong>解释：</strong>圆和矩形存在公共点 (1,0) 。
</pre>

<p><strong class="example">示例 2 ：</strong></p>

<pre>
<strong>输入：</strong>radius = 1, xCenter = 1, yCenter = 1, x1 = 1, y1 = -3, x2 = 2, y2 = -1
<strong>输出：</strong>false
</pre>

<p><strong class="example">示例 3 ：</strong></p>
<img alt="" src="./images/sample_2_1728.png" style="width: 150px; height: 135px;" />
<pre>
<strong>输入：</strong>radius = 1, xCenter = 0, yCenter = 0, x1 = -1, y1 = 0, x2 = 0, y2 = 1
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= radius &lt;= 2000</code></li>
	<li><code>-10<sup>4</sup> &lt;= xCenter, yCenter &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= x1 &lt; x2 &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= y1 &lt; y2 &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 枚举矩形内的格点或仅检查四个顶点，既可能漏掉边、内部与圆相交的情形，也与连续几何判定无关。坐标范围达 $10^4$，需要一次精确的几何判断。
>
> 圆与矩形相交，当且仅当矩形上距圆心最近的点落入圆内（含边界）。该最近点的横、纵坐标可分别在区间 $[x_1,x_2]$、 $[y_1,y_2]$ 上独立夹取。
>
> 若圆心投影落在对应区间内，则该维距离为 $0$；否则取到较近端点的距离。两维平方和与 $\textit{radius}^2$ 比较即可，避免开方。

对于一个点 $(x, y)$，它到圆心 $(\textit{xCenter}, \textit{yCenter})$ 的最短距离为 $\sqrt{(x - \textit{xCenter})^2 + (y - \textit{yCenter})^2}$，如果这个距离小于等于半径 $\textit{radius}$，那么这个点就在圆内（包括边界）。

而对于矩形内（包括边界）的点，它们的横坐标 $x$ 满足 $x_1 \leq x \leq x_2$，纵坐标 $y$ 满足 $y_1 \leq y \leq y_2$。要判断圆和矩形是否有重叠的部分，相当于在矩形内找到一个点 $(x, y)$，使得 $a = |x - \textit{xCenter}|$ 和 $b = |y - \textit{yCenter}|$ 都取到最小值，此时若 $a^2 + b^2 \leq \textit{radius}^2$，则说明圆和矩形有重叠的部分。

因此，问题转化为求 $x \in [x_1, x_2]$ 时 $a = |x - \textit{xCenter}|$ 的最小值，以及 $y \in [y_1, y_2]$ 时 $b = |y - \textit{yCenter}|$ 的最小值。

对于 $x \in [x_1, x_2]$：

- 如果 $x_1 \leq \textit{xCenter} \leq x_2$，那么 $|x - \textit{xCenter}|$ 的最小值为 $0$；
- 如果 $\textit{xCenter} \lt x_1$，那么 $|x - \textit{xCenter}|$ 的最小值为 $x_1 - \textit{xCenter}$；
- 如果 $\textit{xCenter} \gt x_2$，那么 $|x - \textit{xCenter}|$ 的最小值为 $\textit{xCenter} - x_2$。

同理，我们可以求出 $y \in [y_1, y_2]$ 时 $|y - \textit{yCenter}|$ 的最小值。以上我们可以统一用函数 $f(i, j, k)$ 来处理。

即 $a = f(x_1, x_2, \textit{xCenter})$, $b = f(y_1, y_2, \textit{yCenter})$，如果 $a^2 + b^2 \leq \textit{radius}^2$，则说明圆和矩形有重叠的部分。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Sampling grid points or checking only the four corners misses edge and interior intersections. Coordinates go to $10^4$, so we need an exact geometric test.
>
> The circle meets the rectangle iff the closest point of the rectangle to the center lies inside the circle. That point's $x$ and $y$ can be clamped independently to $[x_1,x_2]$ and $[y_1,y_2]$.
>
> A coordinate that already lies in its interval contributes distance $0$; otherwise we take the nearer endpoint. Compare the sum of squared distances with $\textit{radius}^2$.

For a point $(x, y)$, its shortest distance to the center of the circle $(\textit{xCenter}, \textit{yCenter})$ is $\sqrt{(x - \textit{xCenter})^2 + (y - \textit{yCenter})^2}$. If this distance is less than or equal to the radius $\textit{radius}$, then this point is within the circle (including the boundary).

For points within the rectangle (including the boundary), their x-coordinates $x$ satisfy $x_1 \leq x \leq x_2$, and their y-coordinates $y$ satisfy $y_1 \leq y \leq y_2$. To determine whether the circle and rectangle overlap, we need to find a point $(x, y)$ within the rectangle such that $a = |x - \textit{xCenter}|$ and $b = |y - \textit{yCenter}|$ are minimized. If $a^2 + b^2 \leq \textit{radius}^2$, then the circle and rectangle overlap.

Therefore, the problem is transformed into finding the minimum value of $a = |x - \textit{xCenter}|$ when $x \in [x_1, x_2]$, and the minimum value of $b = |y - \textit{yCenter}|$ when $y \in [y_1, y_2]$.

For $x \in [x_1, x_2]$:

- If $x_1 \leq \textit{xCenter} \leq x_2$, then the minimum value of $|x - \textit{xCenter}|$ is $0$;
- If $\textit{xCenter} < x_1$, then the minimum value of $|x - \textit{xCenter}|$ is $x_1 - \textit{xCenter}$;
- If $\textit{xCenter} > x_2$, then the minimum value of $|x - \textit{xCenter}|$ is $\textit{xCenter} - x_2$.

Similarly, we can find the minimum value of $|y - \textit{yCenter}|$ when $y \in [y_1, y_2]$. We can use a function $f(i, j, k)$ to handle the above situations.

That is, $a = f(x_1, x_2, \textit{xCenter})$, $b = f(y_1, y_2, \textit{yCenter})$. If $a^2 + b^2 \leq \textit{radius}^2$, then the circle and rectangle overlap.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入圆心、半径与矩形对角坐标"]) --> A["分别在区间 [x1,x2] 和 [y1,y2] 夹取最近点坐标"]
    A --> B["计算最近点到圆心横向距离 dx 与纵向距离 dy"]
    B --> C{"dx² + dy² ≤ radius²?"}
    C -->|"是"| D(["返回 true（存在重叠）"])
    C -->|"否"| E(["返回 false（无重叠）"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1401 Circle and Rectangle Overlapping.js](./1401%20Circle%20and%20Rectangle%20Overlapping.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/circle-and-rectangle-overlapping/description/
 */

/**
 * @param {number} radius
 * @param {number} xCenter
 * @param {number} yCenter
 * @param {number} x1
 * @param {number} y1
 * @param {number} x2
 * @param {number} y2
 * @return {boolean}
 */
function checkOverlap(radius, xCenter, yCenter, x1, y1, x2, y2) {
    const f = (i, j, k)=>{
        if (i <= k && k <= j) {
            return 0;
        }
        return k < i ? i - k : k - j;
    };
    const a = f(x1, x2, xCenter);
    const b = f(y1, y2, yCenter);
    return a * a + b * b <= radius * radius;
}
```

### Go

> 源码：[1401 Circle and Rectangle Overlapping.go](./1401%20Circle%20and%20Rectangle%20Overlapping.go)

```go
// @desc see:https://leetcode.com/problems/circle-and-rectangle-overlapping/description/

func checkOverlap(radius int, xCenter int, yCenter int, x1 int, y1 int, x2 int, y2 int) bool {
	f := func(i, j, k int) int {
		if i <= k && k <= j {
			return 0
		}
		if k < i {
			return i - k
		}
		return k - j
	}
	a := f(x1, x2, xCenter)
	b := f(y1, y2, yCenter)
	return a*a+b*b <= radius*radius
}
```

### Rust

> 源码：[1401 Circle and Rectangle Overlapping.rs](./1401%20Circle%20and%20Rectangle%20Overlapping.rs)

```rust
// @desc see:https://leetcode.com/problems/circle-and-rectangle-overlapping/description/

impl Solution {
    pub fn check_overlap(radius: i32, x_center: i32, y_center: i32, x1: i32, y1: i32, x2: i32, y2: i32) -> bool {
        let (x, y) = 'block: {
            let distance = if y_center < y1 {
                if x_center < x1 {
                    // Bottom left.

                    break 'block (x1, y1);
                } else if x_center < x2 {
                    // Bottom.

                    y1 - y_center
                } else {
                    // Bottom right.

                    break 'block (x2, y1);
                }
            } else if y_center < y2 {
                if x_center < x1 {
                    // Left.

                    x1 - x_center
                } else if x_center < x2 {
                    // Center.

                    return true;
                } else {
                    // Right.

                    x_center - x2
                }
            } else if x_center < x1 {
                // Top left.

                break 'block (x1, y2);
            } else if x_center < x2 {
                // Top.

                y_center - y2
            } else {
                // Top right.

                break 'block (x2, y2);
            };

            return distance <= radius;
        };

        (x_center - x).pow(2) + (y_center - y).pow(2) <= radius.pow(2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1401](https://leetcode.cn/problems/circle-and-rectangle-overlapping/description/) · [LeetCode #1401](https://leetcode.com/problems/circle-and-rectangle-overlapping/description/)。
