# [973. 最接近原点的 K 个点 (K Closest Points to Origin)](https://leetcode.cn/problems/k-closest-points-to-origin/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`分治`、`快速选择`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/k-closest-points-to-origin/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-closest-points-to-origin/description/) | 源码：[JavaScript](./973%20K%20Closest%20Points%20to%20Origin.js) · [Go](./973%20K%20Closest%20Points%20to%20Origin.go) · [Rust](./973%20K%20Closest%20Points%20to%20Origin.rs)

## 题目描述

<p>给定一个数组 <code>points</code>&nbsp;，其中&nbsp;<code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;表示 <strong>X-Y</strong> 平面上的一个点，并且是一个整数 <code>k</code> ，返回离原点 <code>(0,0)</code> 最近的 <code>k</code> 个点。</p>

<p>这里，平面上两点之间的距离是&nbsp;<strong>欧几里德距离</strong>（&nbsp;<code>√(x<sub>1</sub>&nbsp;- x<sub>2</sub>)<sup>2</sup>&nbsp;+ (y<sub>1</sub>&nbsp;- y<sub>2</sub>)<sup>2</sup></code>&nbsp;）。</p>

<p>你可以按 <strong>任何顺序</strong> 返回答案。除了点坐标的顺序之外，答案 <strong>确保</strong> 是 <strong>唯一</strong> 的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img src="./images/closestplane1.jpg" style="height: 400px; width: 400px;" /></p>

<pre>
<strong>输入：</strong>points = [[1,3],[-2,2]], k = 1
<strong>输出：</strong>[[-2,2]]
<strong>解释： </strong>
(1, 3) 和原点之间的距离为 sqrt(10)，
(-2, 2) 和原点之间的距离为 sqrt(8)，
由于 sqrt(8) &lt; sqrt(10)，(-2, 2) 离原点更近。
我们只需要距离原点最近的 K = 1 个点，所以答案就是 [[-2,2]]。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>points = [[3,3],[5,-1],[-2,4]], k = 2
<strong>输出：</strong>[[3,3],[-2,4]]
（答案 [[-2,4],[3,3]] 也会被接受。）
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= points.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup>&nbsp;&lt; x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt; 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：自定义排序

> **思考**
>
> 求距原点最近的 $k$ 个点。按欧氏距离排序后取前 $k$ 个即可， $n\le 10^4$ 时 $O(n \log n)$ 可接受。

我们将所有点按照与原点的距离从小到大排序，然后取前 $k$ 个点即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{points}$ 的长度。

## Solution Explanation (English)

### Solution 1: Custom Sorting

> **Thinking**
>
> Find the $k$ points closest to the origin. Sorting by Euclidean distance and taking the first $k$ is $O(n \log n)$, which is fine for $n\le 10^4$.

We sort all points by their distance from the origin in ascending order, and then take the first $k$ points.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{points}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 points 与整数 k"]) --> A["定义排序比较键: 欧氏距离平方 x^2 + y^2"]
    A --> B["调用排序按距离升序排列所有点"]
    B --> C["切片取出排序后的前 k 个坐标点"]
    C --> Z(["返回最近 k 个点结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[973 K Closest Points to Origin.js](./973%20K%20Closest%20Points%20to%20Origin.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-closest-points-to-origin/description/
 */

/**
 * @param {number[][]} points
 * @param {number} k
 * @return {number[][]}
 */
function kClosest(points, k) {
    points.sort((a, b)=>Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1]));
    return points.slice(0, k);
}
```

### Go

> 源码：[973 K Closest Points to Origin.go](./973%20K%20Closest%20Points%20to%20Origin.go)

```go
// @desc see:https://leetcode.com/problems/k-closest-points-to-origin/description/

func kClosest(points [][]int, k int) [][]int {
	sort.Slice(points, func(i, j int) bool {
		return math.Hypot(float64(points[i][0]), float64(points[i][1])) < math.Hypot(float64(points[j][0]), float64(points[j][1]))
	})
	return points[:k]
}
```

### Rust

> 源码：[973 K Closest Points to Origin.rs](./973%20K%20Closest%20Points%20to%20Origin.rs)

```rust
// @desc see:https://leetcode.com/problems/k-closest-points-to-origin/description/

impl Solution {
    pub fn k_closest(mut points: Vec<Vec<i32>>, k: i32) -> Vec<Vec<i32>> {
        points.sort_by(|a, b| {
            let dist_a = f64::hypot(a[0] as f64, a[1] as f64);
            let dist_b = f64::hypot(b[0] as f64, b[1] as f64);
            dist_a.partial_cmp(&dist_b).unwrap()
        });
        points.into_iter().take(k as usize).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #973](https://leetcode.cn/problems/k-closest-points-to-origin/description/) · [LeetCode #973](https://leetcode.com/problems/k-closest-points-to-origin/description/)。
