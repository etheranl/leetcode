# [1828. 统计一个圆中点的数目 (Queries on Number of Points Inside a Circle)](https://leetcode.cn/problems/queries-on-number-of-points-inside-a-circle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/queries-on-number-of-points-inside-a-circle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/description/) | 源码：[JavaScript](./1828%20Queries%20on%20Number%20of%20Points%20Inside%20a%20Circle.js) · [Go](./1828%20Queries%20on%20Number%20of%20Points%20Inside%20a%20Circle.go) · [Rust](./1828%20Queries%20on%20Number%20of%20Points%20Inside%20a%20Circle.rs)

## 题目描述

<p>给你一个数组 <code>points</code> ，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> ，表示第 <code>i</code> 个点在二维平面上的坐标。多个点可能会有 <strong>相同</strong> 的坐标。</p>

<p>同时给你一个数组 <code>queries</code> ，其中 <code>queries[j] = [x<sub>j</sub>, y<sub>j</sub>, r<sub>j</sub>]</code> ，表示一个圆心在 <code>(x<sub>j</sub>, y<sub>j</sub>)</code> 且半径为 <code>r<sub>j</sub></code><sub> </sub>的圆。</p>

<p>对于每一个查询 <code>queries[j]</code> ，计算在第 <code>j</code> 个圆 <strong>内</strong> 点的数目。如果一个点在圆的 <strong>边界上</strong> ，我们同样认为它在圆 <strong>内</strong> 。</p>

<p>请你返回一个数组<em> </em><code>answer</code> ，其中<em> </em><code>answer[j]</code>是第 <code>j</code> 个查询的答案。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/chrome_2021-03-25_22-34-16.png" style="width: 500px; height: 418px;">
<pre><b>输入：</b>points = [[1,3],[3,3],[5,3],[2,2]], queries = [[2,3,1],[4,3,1],[1,1,2]]
<b>输出：</b>[3,2,2]
<b>解释：</b>所有的点和圆如上图所示。
queries[0] 是绿色的圆，queries[1] 是红色的圆，queries[2] 是蓝色的圆。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/chrome_2021-03-25_22-42-07.png" style="width: 500px; height: 390px;">
<pre><b>输入：</b>points = [[1,1],[2,2],[3,3],[4,4],[5,5]], queries = [[1,2,2],[2,2,2],[4,3,2],[4,3,3]]
<b>输出：</b>[2,3,2,4]
<b>解释：</b>所有的点和圆如上图所示。
queries[0] 是绿色的圆，queries[1] 是红色的圆，queries[2] 是蓝色的圆，queries[3] 是紫色的圆。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= points.length &lt;= 500</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>​​​​​​i</sub>, y<sub>​​​​​​i</sub> &lt;= 500</code></li>
	<li><code>1 &lt;= queries.length &lt;= 500</code></li>
	<li><code>queries[j].length == 3</code></li>
	<li><code>0 &lt;= x<sub>j</sub>, y<sub>j</sub> &lt;= 500</code></li>
	<li><code>1 &lt;= r<sub>j</sub> &lt;= 500</code></li>
	<li>所有的坐标都是整数。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 对每个询问圆统计有多少给定点落在圆内。点数与询问数均不超过 $500$，平方距离判断为 $O(1)$，双重枚举即可。
>
> 不必建空间索引：对每个圆遍历全部点，用 $dx^2+dy^2\le r^2$ 避免开方。总时间 $O(mn)$ 符合约束。

枚举所有的圆点 $(x, y, r)$，对于每个圆点，计算在圆内的点的个数，即可得到答案。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为数组 $\textit{queries}$ 的长度和 $\textit{points}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Each query asks how many given points lie in a circle. Both arrays have size at most $500$, and a squared-distance test is $O(1)$, so nested enumeration is enough.
>
> No spatial index is required: for every circle scan every point and test $dx^2+dy^2\le r^2$ to avoid square roots. The $O(mn)$ cost fits the limits.

Enumerate all the circles $(x, y, r)$. For each circle, calculate the number of points within the circle to get the answer.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the arrays $\textit{queries}$ and $\textit{points}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 points 与 queries"]) --> A["遍历查询圆 (cx, cy, r)"]
    A --> B["初始化计数 res = 0, 遍历点 (px, py)"]
    B --> C{"(cx - px)² + (cy - py)² ≤ r²?"}
    C -->|"是"| D["计数 res++"]
    C -->|"否"| E["跳过该点"]
    D --> B
    E --> B
    B -->|"点遍历完"| F["记录 res 并继续下一圆"]
    F --> Z(["返回各圆点数数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1828 Queries on Number of Points Inside a Circle.js](./1828%20Queries%20on%20Number%20of%20Points%20Inside%20a%20Circle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/description/
 */

/**
 * @param {number[][]} points
 * @param {number[][]} queries
 * @return {number[]}
 */
function countPoints(points, queries) {
    return queries.map(([cx, cy, r])=>{
        let res = 0;
        for (const [px, py] of points){
            if (Math.sqrt((cx - px) ** 2 + (cy - py) ** 2) <= r) {
                res++;
            }
        }
        return res;
    });
}
```

### Go

> 源码：[1828 Queries on Number of Points Inside a Circle.go](./1828%20Queries%20on%20Number%20of%20Points%20Inside%20a%20Circle.go)

```go
// @desc see:https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/description/

func countPoints(points [][]int, queries [][]int) (ans []int) {
	for _, q := range queries {
		x, y, r := q[0], q[1], q[2]
		cnt := 0
		for _, p := range points {
			i, j := p[0], p[1]
			dx, dy := i-x, j-y
			if dx*dx+dy*dy <= r*r {
				cnt++
			}
		}
		ans = append(ans, cnt)
	}
	return
}
```

### Rust

> 源码：[1828 Queries on Number of Points Inside a Circle.rs](./1828%20Queries%20on%20Number%20of%20Points%20Inside%20a%20Circle.rs)

```rust
// @desc see:https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/description/

impl Solution {
    pub fn count_points(points: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        queries
            .iter()
            .map(|v| {
                let cx = v[0];
                let cy = v[1];
                let r = v[2].pow(2);
                let mut count = 0;
                for p in points.iter() {
                    if (p[0] - cx).pow(2) + (p[1] - cy).pow(2) <= r {
                        count += 1;
                    }
                }
                count
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1828](https://leetcode.cn/problems/queries-on-number-of-points-inside-a-circle/description/) · [LeetCode #1828](https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/description/)。
