# [3380. 用点构造面积最大的矩形 I (Maximum Area Rectangle With Point Constraints I)](https://leetcode.cn/problems/maximum-area-rectangle-with-point-constraints-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`几何`、`数组`、`数学`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-area-rectangle-with-point-constraints-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-i/description/) | 源码：[JavaScript](./3380%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20I.js) · [Go](./3380%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20I.go) · [Rust](./3380%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20I.rs)

## 题目描述

<p>给你一个数组 <code>points</code>，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示无限平面上一点的坐标。</p>

<p>你的任务是找出满足以下条件的矩形可能的&nbsp;<strong>最大&nbsp;</strong>面积：</p>

<ul>
	<li>矩形的四个顶点必须是数组中的&nbsp;<strong>四个&nbsp;</strong>点。</li>
	<li>矩形的内部或边界上&nbsp;<strong>不能&nbsp;</strong>包含任何其他点。</li>
	<li>矩形的边与坐标轴&nbsp;<strong>平行&nbsp;</strong>。</li>
</ul>

<p>返回可以获得的&nbsp;<strong>最大面积&nbsp;</strong>，如果无法形成这样的矩形，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[1,1],[1,3],[3,1],[3,3]]</span></p>

<p><strong>输出：</strong>4</p>

<p><strong>解释：</strong></p>

<p><strong class="example"><img alt="Example 1 diagram" src="./images/3380_ex0.png" style="width: 250px; height: 250px;" /></strong></p>

<p>我们可以用这 4 个点作为顶点构成一个矩形，并且矩形内部或边界上没有其他点。因此，最大面积为 4 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[1,1],[1,3],[3,1],[3,3],[2,2]]</span></p>

<p><strong>输出：</strong>-1</p>

<p><strong>解释：</strong></p>

<p><strong class="example"><img alt="Example 2 diagram" src="./images/3380_ex1.png" style="width: 230px; height: 230px;" /></strong></p>

<p>唯一一组可能构成矩形的点为 <code>[1,1], [1,3], [3,1]</code> 和 <code>[3,3]</code>，但点 <code>[2,2]</code> 总是位于矩形内部。因此，返回 -1 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[1,1],[1,3],[3,1],[3,3],[1,2],[3,2]]</span></p>

<p><strong>输出：</strong>2</p>

<p><strong>解释：</strong></p>

<p><strong class="example"><img alt="Example 3 diagram" src="./images/3380_ex2.png" style="width: 230px; height: 230px;" /></strong></p>

<p>点 <code>[1,3], [1,2], [3,2], [3,3]</code>&nbsp;可以构成面积最大的矩形，面积为 2。此外，点 <code>[1,1], [1,2], [3,1], [3,2]</code> 也可以构成一个符合题目要求的矩形，面积相同。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= points.length &lt;= 10</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 100</code></li>
	<li>给定的所有点都是 <strong>唯一</strong> 的。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 轴对齐矩形由两点作对角，内部与边界上不能有别的点（四角除外）。 $n \le 10$，枚举对角再检查其余点。
>
> 对每对点取 $\min/\max$ 得到矩形，统计落在边界四角的点数；若有点落在内部或边上非角处则非法。
>
> 恰有四个角点时更新面积。没有合法矩形则返回 $-1$。

我们可以枚举矩形的左下角下标 $(x_3, y_3)$ 和右上角下标 $(x_4, y_4)$，然后枚举所有的点 $(x, y)$，判断点是否在矩形的内部或边界上，如果是，说明不满足条件，否则，我们排除掉在矩形外部的点，然后判断剩下的点是否有 4 个，如果有，说明这 4 个点可以构成一个矩形，计算矩形的面积，取最大值即可。

时间复杂度 $O(n^3)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{points}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> An axis-aligned rectangle is two opposite corners, and no other point may lie inside or on the boundary except the four corners. With $n \le 10$ we try every pair and scan the rest.
>
> The pair yields a box via $\min/\max$. A point on a non-corner boundary or in the interior rejects the box; we count corner hits.
>
> Exactly four corners update the area. If none succeed, return $-1$.

We can enumerate the bottom-left corner $(x_3, y_3)$ and the top-right corner $(x_4, y_4)$ of the rectangle. Then, we enumerate all points $(x, y)$ and check if the point is inside or on the boundary of the rectangle. If it is, it does not meet the condition. Otherwise, we exclude the points outside the rectangle and check if there are 4 remaining points. If there are, these 4 points can form a rectangle. We calculate the area of the rectangle and take the maximum value.

The time complexity is $O(n^3)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{points}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维点集 points"]) --> A["双重循环枚举两对角点构成边界"]
    A --> B["遍历所有点检查边界与内部"]
    B --> C{"落在矩形内或边上非角处?"}
    C -->|"是"| D["标记当前矩形非法并跳过"]
    C -->|"否"| E["统计命中四角顶点的数量 cnt"]
    E --> F{"cnt 恰为 4 且矩形合法?"}
    F -->|"是"| G["更新最大面积 ans"]
    F -->|"否"| A
    G --> Z(["返回最大面积或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3380 Maximum Area Rectangle With Point Constraints I.js](./3380%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-i/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function maxRectangleArea(points) {
    const check = (x1, y1, x2, y2)=>{
        let cnt = 0;
        for (const point of points){
            const [x, y] = point;
            if (x < x1 || x > x2 || y < y1 || y > y2) {
                continue;
            }
            if ((x === x1 || x === x2) && (y === y1 || y === y2)) {
                cnt++;
                continue;
            }
            return false;
        }
        return cnt === 4;
    };
    let ans = -1;
    for(let i = 0; i < points.length; i++){
        const [x1, y1] = points[i];
        for(let j = 0; j < i; j++){
            const [x2, y2] = points[j];
            const [x3, y3] = [
                Math.min(x1, x2),
                Math.min(y1, y2)
            ];
            const [x4, y4] = [
                Math.max(x1, x2),
                Math.max(y1, y2)
            ];
            if (check(x3, y3, x4, y4)) {
                ans = Math.max(ans, (x4 - x3) * (y4 - y3));
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3380 Maximum Area Rectangle With Point Constraints I.go](./3380%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-i/description/

func maxRectangleArea(points [][]int) int {
	check := func(x1, y1, x2, y2 int) bool {
		cnt := 0
		for _, point := range points {
			x, y := point[0], point[1]
			if x < x1 || x > x2 || y < y1 || y > y2 {
				continue
			}
			if (x == x1 || x == x2) && (y == y1 || y == y2) {
				cnt++
				continue
			}
			return false
		}
		return cnt == 4
	}

	ans := -1
	for i := 0; i < len(points); i++ {
		x1, y1 := points[i][0], points[i][1]
		for j := 0; j < i; j++ {
			x2, y2 := points[j][0], points[j][1]
			x3, y3 := min(x1, x2), min(y1, y2)
			x4, y4 := max(x1, x2), max(y1, y2)
			if check(x3, y3, x4, y4) {
				ans = max(ans, (x4-x3)*(y4-y3))
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3380 Maximum Area Rectangle With Point Constraints I.rs](./3380%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-i/description/

impl Solution {
    pub fn max_rectangle_area(points: Vec<Vec<i32>>) -> i32 {
        let check = |x1: i32, y1: i32, x2: i32, y2: i32| -> bool {
            let mut cnt = 0;
            for p in &points {
                let (x, y) = (p[0], p[1]);
                if x < x1 || x > x2 || y < y1 || y > y2 {
                    continue;
                }
                if (x == x1 || x == x2) && (y == y1 || y == y2) {
                    cnt += 1;
                } else {
                    return false;
                }
            }
            cnt == 4
        };

        let mut ans = -1;
        for i in 0..points.len() {
            let (x1, y1) = (points[i][0], points[i][1]);
            for j in 0..i {
                let (x2, y2) = (points[j][0], points[j][1]);
                let (x3, y3) = (x1.min(x2), y1.min(y2));
                let (x4, y4) = (x1.max(x2), y1.max(y2));
                if check(x3, y3, x4, y4) {
                    ans = ans.max((x4 - x3) * (y4 - y3));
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
- 题目来源：[力扣中文 #3380](https://leetcode.cn/problems/maximum-area-rectangle-with-point-constraints-i/description/) · [LeetCode #3380](https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-i/description/)。
