# [963. 最小面积矩形 II (Minimum Area Rectangle II)](https://leetcode.cn/problems/minimum-area-rectangle-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-area-rectangle-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-area-rectangle-ii/description/) | 源码：[JavaScript](./963%20Minimum%20Area%20Rectangle%20II.js) · [Go](./963%20Minimum%20Area%20Rectangle%20II.go) · [Rust](./963%20Minimum%20Area%20Rectangle%20II.rs)

## 题目描述

<p>给你一个&nbsp;<strong>X-Y&nbsp;</strong>平面上的点数组 <code>points</code>，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>。</p>

<p>返回由这些点形成的任意矩形的最小面积，矩形的边&nbsp;<strong>不一定 </strong>平行于 X 轴和 Y 轴。如果不存在这样的矩形，则返回 <code>0</code>。</p>

<p>答案只需在<code>10<sup>-5</sup></code> 的误差范围内即可被视作正确答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/1a.png" style="width: 398px; height: 400px;" />
<pre>
<strong>输入：</strong> points = [[1,2],[2,1],[1,0],[0,1]]
<strong>输出：</strong> 2.00000
<strong>解释：</strong> 最小面积矩形由 [1,2]、[2,1]、[1,0]、[0,1] 组成，其面积为 2。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/2.png" style="width: 400px; height: 251px;" />
<pre>
<strong>输入：</strong> points = [[0,1],[2,1],[1,1],[1,0],[2,0]]
<strong>输出：</strong> 1.00000
<strong>解释：</strong> 最小面积矩形由 [1,0]、[1,1]、[2,1]、[2,0] 组成，其面积为 1。
</pre>

<p><strong class="example">示例 3：</strong></p>
<img alt="" src="./images/3.png" style="width: 383px; height: 400px;" />
<pre>
<strong>输入：</strong> points = [[0,3],[1,2],[3,1],[1,3],[2,1]]
<strong>输出：</strong> 0
<strong>解释：</strong> 无法由这些点组成任何矩形。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= points.length &lt;= 50</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 4 * 10<sup>4</sup></code></li>
	<li>所有给定的点都是&nbsp;<strong>唯一&nbsp;</strong>的。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 求任意方向矩形的最小面积， $n\le 50$，枚举三个顶点即可。以 $p_1$ 为直角顶点时，第四个顶点由两条边的向量和确定。
>
> 打包键 $x \times 40001 + y$ 在坐标越出 $[0, 4 \times 10^4]$ 后会与范围内的点重合，两条边的平方和也会超过 $2^{31}-1$。
>
> 坐标落在这个正方形内时键是唯一的，平方和放进 64 位整数才不会回绕。
>
> 因此第四点要同时落在范围内且键已存在，再用 64 位整数累加两条边的平方，最后开方得到面积。

我们用哈希表存放所有的点，然后枚举三个点 $p_1 = (x_1, y_1)$, $p_2 = (x_2, y_2)$, $p_3 = (x_3, y_3)$。若 $\overrightarrow{p_1p_2}$ 与 $\overrightarrow{p_1p_3}$ 垂直，第四个顶点为 $(x_4, y_4)=(x_2 - x_1 + x_3, y_2 - y_1 + y_3)$。坐标落在 $[0, 4 \times 10^4]$ 内，打包键 $x \times 40001 + y$ 只在这个正方形里唯一，因此该点要同时落在范围内且键已存在。两条边的平方和可能超过 $2^{31}-1$，用 64 位整数累加后再开方，得到面积并更新答案。

最后，如果找到满足条件的矩形，返回其中面积的最小值。否则，返回 $0$。

时间复杂度 $O(n^3)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{points}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> The smallest area of a (possibly rotated) rectangle, $n\le 50$, allows enumerating three vertices. With a right angle at $p_1$, the fourth corner is the vector sum of the two edges.
>
> The packed key $x \times 40001 + y$ repeats once a coordinate leaves $[0, 4 \times 10^4]$, and the sum of two squared edges exceeds $2^{31}-1$.
>
> Inside that square the key is unique, and those squares fit in a 64-bit integer.
>
> The fourth corner is accepted only when both coordinates lie in range and the key is present. Squared edge lengths are accumulated in 64 bits before the square root.

We use a hash table to store all the points, then enumerate three points $p_1 = (x_1, y_1)$, $p_2 = (x_2, y_2)$, $p_3 = (x_3, y_3)$. If $\overrightarrow{p_1p_2}$ and $\overrightarrow{p_1p_3}$ are perpendicular, the fourth corner is $(x_4, y_4)=(x_2 - x_1 + x_3, y_2 - y_1 + y_3)$. Coordinates lie in $[0, 4 \times 10^4]$, and the packed key $x \times 40001 + y$ is unique only inside that square, so this corner counts only when both coordinates fall in range and the key is present. The squared edge lengths are summed in 64-bit integers, since each sum can exceed $2^{31}-1$, and the area is the square root of their product.

Finally, if a rectangle that satisfies the conditions is found, return the minimum area among them. Otherwise, return $0$.

The time complexity is $O(n^3)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{points}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 points"]) --> A["将所有点编码存入哈希集合 s"]
    A --> B["三重循环枚举直角顶点 p1 与相邻两顶点 p2, p3"]
    B --> C{"向量 p1p2 与 p1p3 点积为 0?"}
    C -->|"否"| B
    C -->|"是"| D["由向量和计算第四顶点 (x4, y4)"]
    D --> E{"(x4, y4) 在范围内且存在于集合 s?"}
    E -->|"是"| F["计算两直角边积更新最小面积 ans"]
    E -->|"否"| B
    F --> Z(["返回 ans (无矩形则 0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[963 Minimum Area Rectangle II.js](./963%20Minimum%20Area%20Rectangle%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-area-rectangle-ii/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function minAreaFreeRect(points) {
    const n = points.length;
    const f = (x, y)=>x * 40001 + y;
    const s = new Set();
    for (const [x, y] of points){
        s.add(f(x, y));
    }
    let ans = Number.MAX_VALUE;
    for(let i = 0; i < n; ++i){
        const [x1, y1] = points[i];
        for(let j = 0; j < n; ++j){
            if (j !== i) {
                const [x2, y2] = points[j];
                for(let k = j + 1; k < n; ++k){
                    if (k !== i) {
                        const [x3, y3] = points[k];
                        const x4 = x2 - x1 + x3;
                        const y4 = y2 - y1 + y3;
                        if (x4 >= 0 && x4 <= 40000 && y4 >= 0 && y4 <= 40000 && s.has(f(x4, y4))) {
                            if ((x2 - x1) * (x3 - x1) + (y2 - y1) * (y3 - y1) === 0) {
                                const ww = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
                                const hh = (x3 - x1) * (x3 - x1) + (y3 - y1) * (y3 - y1);
                                ans = Math.min(ans, Math.sqrt(ww * hh));
                            }
                        }
                    }
                }
            }
        }
    }
    return ans === Number.MAX_VALUE ? 0 : ans;
}
```

### Go

> 源码：[963 Minimum Area Rectangle II.go](./963%20Minimum%20Area%20Rectangle%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-area-rectangle-ii/description/

func minAreaFreeRect(points [][]int) float64 {
	n := len(points)
	f := func(x, y int) int {
		return x*40001 + y
	}
	s := map[int]bool{}
	for _, p := range points {
		s[f(p[0], p[1])] = true
	}
	ans := 1e20
	for i := 0; i < n; i++ {
		x1, y1 := points[i][0], points[i][1]
		for j := 0; j < n; j++ {
			if j != i {
				x2, y2 := points[j][0], points[j][1]
				for k := j + 1; k < n; k++ {
					if k != i {
						x3, y3 := points[k][0], points[k][1]
						x4, y4 := x2-x1+x3, y2-y1+y3
						if x4 >= 0 && x4 <= 40000 && y4 >= 0 && y4 <= 40000 && s[f(x4, y4)] {
							if (x2-x1)*(x3-x1)+(y2-y1)*(y3-y1) == 0 {
								ww := (x2-x1)*(x2-x1) + (y2-y1)*(y2-y1)
								hh := (x3-x1)*(x3-x1) + (y3-y1)*(y3-y1)
								ans = math.Min(ans, math.Sqrt(float64(ww*hh)))
							}
						}
					}
				}
			}
		}
	}
	if ans == 1e20 {
		return 0
	}
	return ans
}
```

### Rust

> 源码：[963 Minimum Area Rectangle II.rs](./963%20Minimum%20Area%20Rectangle%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-area-rectangle-ii/description/

use std::collections::HashSet;

impl Solution {
    pub fn min_area_free_rect(points: Vec<Vec<i32>>) -> f64 {
        let mut iter = points
            .into_iter()
            .map(|point| <(_, _)>::from(<[_; 2]>::try_from(point).ok().unwrap()));

        let points = iter.clone().collect::<HashSet<_>>();
        let mut result = i32::MAX;

        while let Some((x_1, y_1)) = iter.next() {
            let mut iter_2 = iter.clone();

            while let Some((x_2, y_2)) = iter_2.next() {
                for (x_3, y_3) in iter_2.clone() {
                    let candidate_area = (x_1 * (y_2 - y_3) + x_2 * (y_3 - y_1) + x_3 * (y_1 - y_2)).abs();

                    if candidate_area < result {
                        let squared_distance_12 = (x_2 - x_1).pow(2) + (y_2 - y_1).pow(2);
                        let squared_distance_13 = (x_3 - x_1).pow(2) + (y_3 - y_1).pow(2);
                        let squared_distance_23 = (x_3 - x_2).pow(2) + (y_3 - y_2).pow(2);

                        let (p1, p2, p3) = if squared_distance_12 + squared_distance_13 == squared_distance_23 {
                            ((x_1, y_1), (x_2, y_2), (x_3, y_3))
                        } else if squared_distance_12 + squared_distance_23 == squared_distance_13 {
                            ((x_2, y_2), (x_1, y_1), (x_3, y_3))
                        } else if squared_distance_13 + squared_distance_23 == squared_distance_12 {
                            ((x_3, y_3), (x_1, y_1), (x_2, y_2))
                        } else {
                            continue;
                        };

                        if points.contains(&(p3.0 + p2.0 - p1.0, p3.1 + p2.1 - p1.1)) {
                            result = candidate_area;
                        }
                    }
                }
            }
        }

        f64::from(if result == i32::MAX { 0 } else { result })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #963](https://leetcode.cn/problems/minimum-area-rectangle-ii/description/) · [LeetCode #963](https://leetcode.com/problems/minimum-area-rectangle-ii/description/)。
