# [3047. 求交集区域内的最大正方形面积 (Find the Largest Area of Square Inside Two Rectangles)](https://leetcode.cn/problems/find-the-largest-area-of-square-inside-two-rectangles/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-largest-area-of-square-inside-two-rectangles/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-largest-area-of-square-inside-two-rectangles/description/) | 源码：[JavaScript](./3047%20Find%20the%20Largest%20Area%20of%20Square%20Inside%20Two%20Rectangles.js) · [Go](./3047%20Find%20the%20Largest%20Area%20of%20Square%20Inside%20Two%20Rectangles.go) · [Rust](./3047%20Find%20the%20Largest%20Area%20of%20Square%20Inside%20Two%20Rectangles.rs)

## 题目描述

<p>在二维平面上存在 <code>n</code> 个矩形。给你两个下标从 <strong>0</strong> 开始的二维整数数组 <code>bottomLeft</code> 和 <code>topRight</code>，两个数组的大小都是 <code>n x 2</code> ，其中 <code>bottomLeft[i]</code> 和 <code>topRight[i]</code> 分别代表第 <code>i</code> 个矩形的<strong> 左下角 </strong>和 <strong>右上角 </strong>坐标。</p>

<p>我们定义 <strong>向右 </strong>的方向为 x 轴正半轴（<strong>x 坐标增加</strong>），<strong>向左 </strong>的方向为 x 轴负半轴（<strong>x 坐标减少</strong>）。同样地，定义 <strong>向上 </strong>的方向为 y 轴正半轴（<strong>y 坐标增加</strong>）<strong>，向下 </strong>的方向为 y 轴负半轴（<strong>y 坐标减少</strong>）。</p>

<p>你可以选择一个区域，该区域由两个矩形的 <strong>交集</strong>&nbsp;形成。你需要找出能够放入该区域 <strong>内 </strong>的<strong> 最大 </strong>正方形面积，并选择最优解。</p>

<p>返回能够放入交集区域的正方形的 <strong>最大 </strong>可能面积，如果矩形之间不存在任何交集区域，则返回 <code>0</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/example12.png" style="width: 443px; height: 364px; padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem;" />
<pre>
<strong>输入：</strong>bottomLeft = [[1,1],[2,2],[3,1]], topRight = [[3,3],[4,4],[6,6]]
<strong>输出：</strong>1
<strong>解释：</strong>边长为 1 的正方形可以放入矩形 0 和矩形 1 的交集区域，或矩形 1 和矩形 2 的交集区域。因此最大面积是边长 * 边长，即 1 * 1 = 1。
可以证明，边长更大的正方形无法放入任何交集区域。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/rectanglesexample2.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 445px; height: 365px;" />
<pre>
<strong>输入：</strong>bottomLeft = [[1,1],[2,2],[1,2]], topRight = [[3,3],[4,4],[3,4]]
<strong>输出：</strong>1
<strong>解释：</strong>边长为 1 的正方形可以放入矩形 0 和矩形 1，矩形 1 和矩形 2，或所有三个矩形的交集区域。因此最大面积是边长 * 边长，即 1 * 1 = 1。
可以证明，边长更大的正方形无法放入任何交集区域。
请注意，区域可以由多于两个矩形的交集构成。
</pre>

<p><strong class="example">示例 3：</strong></p>
<img alt="" src="./images/rectanglesexample3.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 444px; height: 364px;" />
<pre>
<strong>输入：</strong>bottomLeft = [[1,1],[3,3],[3,1]], topRight = [[2,2],[4,4],[4,2]]
<strong>输出：</strong>0
<strong>解释：</strong>不存在相交的矩形，因此，返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == bottomLeft.length == topRight.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>3</sup></code></li>
	<li><code>bottomLeft[i].length == topRight[i].length == 2</code></li>
	<li><code>1 &lt;= bottomLeft[i][0], bottomLeft[i][1] &lt;= 10<sup>7</sup></code></li>
	<li><code>1 &lt;= topRight[i][0], topRight[i][1] &lt;= 10<sup>7</sup></code></li>
	<li><code>bottomLeft[i][0] &lt; topRight[i][0]</code></li>
	<li><code>bottomLeft[i][1] &lt; topRight[i][1]</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n \le 10^3$ 个矩形，正方形必须完全落在某两个矩形的交集内。边长受交集宽高的较小者限制。
>
> 两矩形交集的宽高可 $O(1)$ 算出，枚举所有矩形对并取 $\min(w,h)^2$ 的最大值即可。
>
> 无正面积交集时贡献为 $0$。

我们可以枚举两个矩形，其中矩形 $1$ 的左下角和右上角坐标分别为 $(x_1, y_1)$ 和 $(x_2, y_2)$，矩形 $2$ 的左下角和右上角坐标分别为 $(x_3, y_3)$ 和 $(x_4, y_4)$。

如果矩形 $1$ 和矩形 $2$ 有交集，那么交集的坐标分别为：

- 左下角横坐标是两个矩形左下角横坐标的最大值，即 $\max(x_1, x_3)$；
- 左下角纵坐标是两个矩形左下角纵坐标的最大值，即 $\max(y_1, y_3)$；
- 右上角横坐标是两个矩形右上角横坐标的最小值，即 $\min(x_2, x_4)$；
- 右上角纵坐标是两个矩形右上角纵坐标的最小值，即 $\min(y_2, y_4)$。

那么交集的宽和高分别为 $w = \min(x_2, x_4) - \max(x_1, x_3)$ 和 $h = \min(y_2, y_4) - \max(y_1, y_3)$。我们取两者的最小值作为边长，即 $e = \min(w, h)$，如果 $e > 0$，那么我们就可以得到一个正方形，其面积为 $e^2$，我们取所有正方形的最大面积即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是矩形的数量。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> There are $n \le 10^3$ rectangles, and the square must lie in the intersection of some pair. Its side is limited by the smaller of that intersection’s width and height.
>
> The intersection’s width and height are $O(1)$, so we enumerate pairs and take the maximum of $\min(w,h)^2$.
>
> A non-positive intersection contributes $0$.

We can enumerate two rectangles, where the coordinates of the bottom left and top right corners of rectangle 1 are $(x_1, y_1)$ and $(x_2, y_2)$ respectively, and the coordinates of the bottom left and top right corners of rectangle 2 are $(x_3, y_3)$ and $(x_4, y_4)$ respectively.

If rectangle 1 and rectangle 2 intersect, then the coordinates of the intersection are:

- The x-coordinate of the bottom left corner is the maximum of the x-coordinates of the bottom left corners of the two rectangles, i.e., $\max(x_1, x_3)$;
- The y-coordinate of the bottom left corner is the maximum of the y-coordinates of the bottom left corners of the two rectangles, i.e., $\max(y_1, y_3)$;
- The x-coordinate of the top right corner is the minimum of the x-coordinates of the top right corners of the two rectangles, i.e., $\min(x_2, x_4)$;
- The y-coordinate of the top right corner is the minimum of the y-coordinates of the top right corners of the two rectangles, i.e., $\min(y_2, y_4)$.

Then the width and height of the intersection are $w = \min(x_2, x_4) - \max(x_1, x_3)$ and $h = \min(y_2, y_4) - \max(y_1, y_3)$ respectively. We take the minimum of the two as the side length, i.e., $e = \min(w, h)$. If $e > 0$, then we can get a square with an area of $e^2$. We take the maximum area of all squares.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the number of rectangles.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩形坐标 bottomLeft 与 topRight"]) --> A["初始化最大面积 ans = 0"]
    A --> B["枚举矩形对 (i, j), 计算交集宽 w 与高 h"]
    B --> C{"w 大于 0 且 h 大于 0?"}
    C -->|"是"| D["边长 side = min(w, h), 更新 ans = max(ans, side * side)"]
    C -->|"否"| E["两矩形无正交集"]
    D --> F{"枚举完所有矩形对?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3047 Find the Largest Area of Square Inside Two Rectangles.js](./3047%20Find%20the%20Largest%20Area%20of%20Square%20Inside%20Two%20Rectangles.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-largest-area-of-square-inside-two-rectangles/description/
 */

/**
 * @param {number[][]} bottomLeft
 * @param {number[][]} topRight
 * @return {number}
 */
function largestSquareArea(bottomLeft, topRight) {
    let ans = 0;
    for(let i = 0; i < bottomLeft.length; ++i){
        const [x1, y1] = bottomLeft[i];
        const [x2, y2] = topRight[i];
        for(let j = i + 1; j < bottomLeft.length; ++j){
            const [x3, y3] = bottomLeft[j];
            const [x4, y4] = topRight[j];
            const w = Math.min(x2, x4) - Math.max(x1, x3);
            const h = Math.min(y2, y4) - Math.max(y1, y3);
            const e = Math.min(w, h);
            if (e > 0) {
                ans = Math.max(ans, e * e);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3047 Find the Largest Area of Square Inside Two Rectangles.go](./3047%20Find%20the%20Largest%20Area%20of%20Square%20Inside%20Two%20Rectangles.go)

```go
// @desc see:https://leetcode.com/problems/find-the-largest-area-of-square-inside-two-rectangles/description/

func largestSquareArea(bottomLeft [][]int, topRight [][]int) (ans int64) {
	for i, b1 := range bottomLeft {
		t1 := topRight[i]
		x1, y1 := b1[0], b1[1]
		x2, y2 := t1[0], t1[1]
		for j := i + 1; j < len(bottomLeft); j++ {
			x3, y3 := bottomLeft[j][0], bottomLeft[j][1]
			x4, y4 := topRight[j][0], topRight[j][1]
			w := min(x2, x4) - max(x1, x3)
			h := min(y2, y4) - max(y1, y3)
			e := min(w, h)
			if e > 0 {
				ans = max(ans, int64(e)*int64(e))
			}
		}
	}
	return
}
```

### Rust

> 源码：[3047 Find the Largest Area of Square Inside Two Rectangles.rs](./3047%20Find%20the%20Largest%20Area%20of%20Square%20Inside%20Two%20Rectangles.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-largest-area-of-square-inside-two-rectangles/description/

impl Solution {
    pub fn largest_square_area(bottom_left: Vec<Vec<i32>>, top_right: Vec<Vec<i32>>) -> i64 {
        let mut ans: i64 = 0;
        let n = bottom_left.len();

        for i in 0..n {
            let x1 = bottom_left[i][0];
            let y1 = bottom_left[i][1];
            let x2 = top_right[i][0];
            let y2 = top_right[i][1];

            for j in (i + 1)..n {
                let x3 = bottom_left[j][0];
                let y3 = bottom_left[j][1];
                let x4 = top_right[j][0];
                let y4 = top_right[j][1];

                let w = (x2.min(x4) - x1.max(x3)) as i64;
                let h = (y2.min(y4) - y1.max(y3)) as i64;
                let e = w.min(h);

                if e > 0 {
                    ans = ans.max(e * e);
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3047](https://leetcode.cn/problems/find-the-largest-area-of-square-inside-two-rectangles/description/) · [LeetCode #3047](https://leetcode.com/problems/find-the-largest-area-of-square-inside-two-rectangles/description/)。
