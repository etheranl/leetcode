# [3025. 人员站位的方案数 I (Find the Number of Ways to Place People I)](https://leetcode.cn/problems/find-the-number-of-ways-to-place-people-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-number-of-ways-to-place-people-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-number-of-ways-to-place-people-i/description/) | 源码：[JavaScript](./3025%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20I.js) · [Go](./3025%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20I.go) · [Rust](./3025%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20I.rs)

## 题目描述

<p>给你一个&nbsp;&nbsp;<code>n x 2</code>&nbsp;的二维数组 <code>points</code>&nbsp;，它表示二维平面上的一些点坐标，其中&nbsp;<code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;。</p>

<p>&nbsp;</p>

<p>计算点对&nbsp;<code>(A, B)</code>&nbsp;的数量，其中</p>

<ul>
	<li><code>A</code> 在 <code>B</code> 的左上角，并且</li>
	<li>它们形成的长方形中（或直线上）没有其它点（<strong>包括边界</strong>），除了点&nbsp;<code>A</code> 和点 <code>B</code>。</li>
</ul>

<p>返回数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>points = [[1,1],[2,2],[3,3]]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/example1alicebob.png" style="width: 427px; height: 350px;" /></p>

<p>没有办法选择&nbsp;<code>A</code> 和&nbsp;<code>B</code>，使得&nbsp;<code>A</code>&nbsp;在&nbsp;<code>B</code>&nbsp;的左上角。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">points = [[6,2],[4,4],[2,6]]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img height="365" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3000-3099/3025.Find%20the%20Number%20of%20Ways%20to%20Place%20People%20I/images/t2.jpg" width="1321" /></p>

<ul>
	<li>左边的是点对&nbsp;<code>(points[1], points[0])</code>，其中&nbsp;<code>points[1]</code>&nbsp;在&nbsp;<code>points[0]</code>&nbsp;的左上角，并且形成的长方形内部是空的。</li>
	<li>中间的是点对&nbsp;<code>(points[2], points[1])</code>，和左边的一样是合法的点对。</li>
	<li>右边的是点对 <code>(points[2], points[0])</code>，其中 <code>points[2]</code> 在 <code>points[0]</code>&nbsp;的左上角，但&nbsp;<code>points[1]</code>&nbsp;在长方形内部，所以不是一个合法的点对。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">points = [[3,1],[1,3],[1,1]]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3000-3099/3025.Find%20the%20Number%20of%20Ways%20to%20Place%20People%20I/images/t3.jpg" style="width: 1269px; height: 350px;" /></p>

<ul>
	<li>左边的是点对 <code>(points[2], points[0])</code>，其中&nbsp;<code>points[2]</code>&nbsp;在&nbsp;<code>points[0]</code>&nbsp;的左上角并且在它们形成的直线上没有其它点。注意两个点形成一条线的情况是合法的。</li>
	<li>中间的是点对 <code>(points[1], points[2])</code>，和左边一样也是合法的点对。</li>
	<li>右边的是点对 <code>(points[1], points[0])</code>，它不是合法的点对，因为&nbsp;<code>points[2]</code>&nbsp;在长方形的边上。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 50</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>0 &lt;= points[i][0], points[i][1] &lt;= 50</code></li>
	<li><code>points[i]</code>&nbsp;点对两两不同。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 枚举

> **思考**
>
> $n \le 50$，枚举左上角与右下角后检查矩形内是否有其它点，最坏 $O(n^3)$ 可过，但重复检查较多。
>
> 将点按 $x$ 升序、 $x$ 相同时按 $y$ 降序排列后，从左到右扫描时候选右下角的 $y$ 必须严格递增，否则会落入已形成的矩形内部。
>
> 为此对每个左上角维护已选用的最大 $y_2$，仅当 $\textit{maxY} < y_2 \le y_1$ 时计一对并更新 $\textit{maxY}$。

我们不妨考虑枚举矩形左上角的点 $(x_1, y_1)$，那么根据题目，右下角的点 $(x_2, y_2)$ 随着 $x$ 的增大，纵坐标 $y$ 也会要严格增大，才符合题意。

因此，我们对所有点按照 $x$ 坐标升序排序，如果 $x$ 坐标相同，按照 $y$ 坐标降序排序。

然后我们枚举左上角的点 $(x_1, y_1)$，并且维护一个最大的 $y_2$，记为 $\textit{maxY}$，表示所有右下角的点的纵坐标的最大值。然后我们枚举右下角的点 $(x_2, y_2)$，如果 $y_2$ 大于 $\textit{maxY}$ 并且小于等于 $y_1$，那么我们就找到了一个合法的方案，将答案加一，然后更新 $\textit{maxY}$ 为 $y_2$。

枚举完所有的点对后，我们就得到了答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(\log n)$。其中 $n$ 是点的数量。

## Solution Explanation (English)

### Solution 1: Sorting and Enumeration

> **Thinking**
>
> $n \le 50$. Enumerating an upper-left and a lower-right corner and scanning the box is $O(n^3)$ and would pass, but repeats a lot of work.
>
> After sorting by increasing $x$ and, on ties, decreasing $y$, a valid lower-right $y$ must strictly increase as $x$ grows, or the new point would sit inside an earlier rectangle.
>
> For each upper-left point we keep the largest chosen $y_2$ and count a pair only when $\textit{maxY} < y_2 \le y_1$.

Enumerate the upper-left point $(x_1, y_1)$. A later point $(x_2, y_2)$ is a valid lower-right corner only when its $y$ is strictly larger than the $y$ of every lower-right point already accepted; otherwise it lies inside a rectangle that has already been formed.

Sort the points by increasing $x$. When two points share $x$, sort them by decreasing $y$.

For each upper-left point $(x_1, y_1)$, maintain $\textit{maxY}$, the largest $y$ among accepted lower-right points. Scan the following points $(x_2, y_2)$. If $\textit{maxY} < y_2 \le y_1$, the pair is valid: add one to the answer and set $\textit{maxY} = y_2$.

After every upper-left point has been scanned, the answer is complete.

The time complexity is $O(n^2)$, and the space complexity is $O(\log n)$, where $n$ is the number of points.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 points"]) --> A["按 x 升序、同 x 按 y 降序排序"]
    A --> B["枚举左上角 i, 令 maxY = 负无穷"]
    B --> C["向后枚举右下角 j, 取纵坐标 y2"]
    C --> D{"maxY 小于 y2 且 y2 ≤ y1?"}
    D -->|"是"| E["方案数 ans 加 1, 更新 maxY = y2"]
    D -->|"否"| F["跳过当前点 j"]
    E --> G{"枚举完所有 i 与 j?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3025 Find the Number of Ways to Place People I.js](./3025%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-ways-to-place-people-i/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function numberOfPairs(points) {
    points.sort((a, b)=>a[0] === b[0] ? b[1] - a[1] : a[0] - b[0]);
    const n = points.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const [_, y1] = points[i];
        let maxY = -Infinity;
        for(let j = i + 1; j < n; ++j){
            const [_, y2] = points[j];
            if (maxY < y2 && y2 <= y1) {
                maxY = y2;
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3025 Find the Number of Ways to Place People I.go](./3025%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-the-number-of-ways-to-place-people-i/description/

func numberOfPairs(points [][]int) (ans int) {
	sort.Slice(points, func(i, j int) bool {
		return points[i][0] < points[j][0] || points[i][0] == points[j][0] && points[j][1] < points[i][1]
	})
	for i, p1 := range points {
		y1 := p1[1]
		maxY := math.MinInt32
		for _, p2 := range points[i+1:] {
			y2 := p2[1]
			if maxY < y2 && y2 <= y1 {
				maxY = y2
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[3025 Find the Number of Ways to Place People I.rs](./3025%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-number-of-ways-to-place-people-i/description/

impl Solution {
    pub fn number_of_pairs(mut points: Vec<Vec<i32>>) -> i32 {
        points.sort_by(|a, b| {
            if a[0] == b[0] {
                b[1].cmp(&a[1])
            } else {
                a[0].cmp(&b[0])
            }
        });

        let n = points.len();
        let mut ans = 0;
        for i in 0..n {
            let y1 = points[i][1];
            let mut max_y = i32::MIN;
            for j in (i + 1)..n {
                let y2 = points[j][1];
                if max_y < y2 && y2 <= y1 {
                    max_y = y2;
                    ans += 1;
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
- 题目来源：[力扣中文 #3025](https://leetcode.cn/problems/find-the-number-of-ways-to-place-people-i/description/) · [LeetCode #3025](https://leetcode.com/problems/find-the-number-of-ways-to-place-people-i/description/)。
