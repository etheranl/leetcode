# [1266. 访问所有点的最小时间 (Minimum Time Visiting All Points)](https://leetcode.cn/problems/minimum-time-visiting-all-points/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-visiting-all-points/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-visiting-all-points/description/) | 源码：[JavaScript](./1266%20Minimum%20Time%20Visiting%20All%20Points.js) · [Go](./1266%20Minimum%20Time%20Visiting%20All%20Points.go) · [Rust](./1266%20Minimum%20Time%20Visiting%20All%20Points.rs)

## 题目描述

<p>平面上有 <code>n</code> 个点，点的位置用整数坐标表示 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 。请你计算访问所有这些点需要的 <strong>最小时间</strong>（以秒为单位）。</p>

<p>你需要按照下面的规则在平面上移动：</p>

<ul>
	<li>每一秒内，你可以：
	<ul>
		<li>沿水平方向移动一个单位长度，或者</li>
		<li>沿竖直方向移动一个单位长度，或者</li>
		<li>跨过对角线移动 <code>sqrt(2)</code> 个单位长度（可以看作在一秒内向水平和竖直方向各移动一个单位长度）。</li>
	</ul>
	</li>
	<li>必须按照数组中出现的顺序来访问这些点。</li>
	<li>在访问某个点时，可以经过该点后面出现的点，但经过的那些点不算作有效访问。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1626_example_1.png" style="height: 428px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>points = [[1,1],[3,4],[-1,0]]
<strong>输出：</strong>7
<strong>解释：</strong>一条最佳的访问路径是： <strong>[1,1]</strong> -> [2,2] -> [3,3] -> <strong>[3,4] </strong>-> [2,3] -> [1,2] -> [0,1] -> <strong>[-1,0]</strong>   
从 [1,1] 到 [3,4] 需要 3 秒 
从 [3,4] 到 [-1,0] 需要 4 秒
一共需要 7 秒</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>points = [[3,2],[-2,2]]
<strong>输出：</strong>5
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>points.length == n</code></li>
	<li><code>1 <= n <= 100</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>-1000 <= points[i][0], points[i][1] <= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 平面上每秒可走八个方向，相邻点之间最短时间是切比雪夫距离 $\max(|\Delta x|,|\Delta y|)$：对角一步同时消耗两个方向的差距。点按给定顺序访问，总时间即相邻切比雪夫距离之和。 $n \le 100$，线性累加即可。

对于两个点 $p_1=(x_1, y_1)$ 和 $p_2=(x_2, y_2)$，横坐标和纵坐标分别移动的距离分别为 $d_x = |x_1 - x_2|$ 和 $d_y = |y_1 - y_2|$。

如果 $d_x \ge d_y$，则沿对角线移动 $d_y$，再沿水平方向移动 $d_x - d_y$；如果 $d_x < d_y$，则沿对角线移动 $d_x$，再沿竖直方向移动 $d_y - d_x$。因此，两个点之间的最短距离为 $\max(d_x, d_y)$。

我们可以遍历所有的点对，计算出每个点对之间的最短距离，然后求和即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为点的个数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We may step in eight directions each second, so the time between adjacent points is the Chebyshev distance $\max(|\Delta x|,|\Delta y|)$: a diagonal step spends both gaps at once. Points are visited in order, so the total is the sum of those distances. $n \le 100$ is one linear pass.

For two points $p_1=(x_1, y_1)$ and $p_2=(x_2, y_2)$, the distances moved in the horizontal and vertical directions are $d_x = |x_1 - x_2|$ and $d_y = |y_1 - y_2|$ respectively.

If $d_x \ge d_y$, we move diagonally for $d_y$ steps, then move horizontally for $d_x - d_y$ steps; if $d_x < d_y$, we move diagonally for $d_x$ steps, then move vertically for $d_y - d_x$ steps. Therefore, the shortest distance between two points is $\max(d_x, d_y)$.

We can iterate through all pairs of points, calculate the shortest distance between each pair, and sum them up.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of points.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点序列 points"]) --> A["初始化总时间 ans = 0"]
    A --> B["遍历相邻两点 p[i-1] 与 p[i]"]
    B --> C["计算 dx = |x1-x2| 与 dy = |y1-y2|"]
    C --> D["ans 累加 max(dx, dy)"]
    D --> E{"遍历完所有点?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回总时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1266 Minimum Time Visiting All Points.js](./1266%20Minimum%20Time%20Visiting%20All%20Points.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-visiting-all-points/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function minTimeToVisitAllPoints(points) {
    let ans = 0;
    for(let i = 1; i < points.length; i++){
        const dx = Math.abs(points[i][0] - points[i - 1][0]);
        const dy = Math.abs(points[i][1] - points[i - 1][1]);
        ans += Math.max(dx, dy);
    }
    return ans;
}
```

### Go

> 源码：[1266 Minimum Time Visiting All Points.go](./1266%20Minimum%20Time%20Visiting%20All%20Points.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-visiting-all-points/description/

func minTimeToVisitAllPoints(points [][]int) (ans int) {
	for i, p := range points[1:] {
		dx := abs(p[0] - points[i][0])
		dy := abs(p[1] - points[i][1])
		ans += max(dx, dy)
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1266 Minimum Time Visiting All Points.rs](./1266%20Minimum%20Time%20Visiting%20All%20Points.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-visiting-all-points/description/

impl Solution {
    pub fn min_time_to_visit_all_points(points: Vec<Vec<i32>>) -> i32 {
        let mut ans = 0;
        for i in 1..points.len() {
            let dx = (points[i][0] - points[i - 1][0]).abs();
            let dy = (points[i][1] - points[i - 1][1]).abs();
            ans += dx.max(dy);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1266](https://leetcode.cn/problems/minimum-time-visiting-all-points/description/) · [LeetCode #1266](https://leetcode.com/problems/minimum-time-visiting-all-points/description/)。
