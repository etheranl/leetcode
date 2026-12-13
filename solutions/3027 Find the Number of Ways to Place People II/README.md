# [3027. 人员站位的方案数 II (Find the Number of Ways to Place People II)](https://leetcode.cn/problems/find-the-number-of-ways-to-place-people-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-number-of-ways-to-place-people-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-number-of-ways-to-place-people-ii/description/) | 源码：[JavaScript](./3027%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20II.js) · [Go](./3027%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20II.go) · [Rust](./3027%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20II.rs)

## 题目描述

<p>给你一个&nbsp;&nbsp;<code>n x 2</code>&nbsp;的二维数组 <code>points</code>&nbsp;，它表示二维平面上的一些点坐标，其中&nbsp;<code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;。</p>

<p>我们定义 x 轴的正方向为 <strong>右</strong>&nbsp;（<strong>x 轴递增的方向</strong>），x 轴的负方向为 <strong>左</strong>&nbsp;（<strong>x 轴递减的方向</strong>）。类似的，我们定义 y 轴的正方向为 <strong>上</strong>&nbsp;（<strong>y 轴递增的方向</strong>），y 轴的负方向为 <strong>下</strong>&nbsp;（<strong>y 轴递减的方向</strong>）。</p>

<p>你需要安排这 <code>n</code>&nbsp;个人的站位，这 <code>n</code>&nbsp;个人中包括 Alice 和 Bob 。你需要确保每个点处&nbsp;<strong>恰好</strong>&nbsp;有&nbsp;<strong>一个</strong>&nbsp;人。同时，Alice 想跟 Bob 单独玩耍，所以&nbsp;Alice 会以 Alice<b>&nbsp;</b>的坐标为 <strong>左上角</strong>&nbsp;，Bob 的坐标为 <strong>右下角</strong>&nbsp;建立一个矩形的围栏（<strong>注意</strong>，围栏可能&nbsp;<strong>不</strong> 包含任何区域，也就是说围栏可能是一条线段）。如果围栏的 <strong>内部</strong>&nbsp;或者 <strong>边缘</strong>&nbsp;上有任何其他人，Alice 都会难过。</p>

<p>请你在确保 Alice&nbsp;<strong>不会</strong> 难过的前提下，返回 Alice 和 Bob 可以选择的 <strong>点对</strong>&nbsp;数目。</p>

<p><b>注意</b>，Alice 建立的围栏必须确保 Alice 的位置是矩形的左上角，Bob 的位置是矩形的右下角。比方说，以&nbsp;<code>(1, 1)</code>&nbsp;，<code>(1, 3)</code>&nbsp;，<code>(3, 1)</code>&nbsp;和&nbsp;<code>(3, 3)</code>&nbsp;为矩形的四个角，给定下图的两个输入，Alice 都不能建立围栏，原因如下：</p>

<ul>
	<li>图一中，Alice 在&nbsp;<code>(3, 3)</code>&nbsp;且 Bob 在&nbsp;<code>(1, 1)</code>&nbsp;，Alice 的位置不是左上角且 Bob 的位置不是右下角。</li>
	<li>图二中，Alice 在&nbsp;<code>(1, 3)</code>&nbsp;且 Bob 在&nbsp;<code>(1, 1)</code>（如图所示，用矩形代替线条），Bob 的位置不是在围栏的右下角。</li>
</ul>
<img alt="" src="./images/example0alicebob-1.png" style="width: 750px; height: 308px;padding: 10px; background: #fff; border-radius: .5rem;" />
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/example1alicebob.png" style="width: 376px; height: 308px; padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem;" /></p>

<pre>
<b>输入：</b>points = [[1,1],[2,2],[3,3]]
<b>输出：</b>0
<strong>解释：</strong>没有办法可以让 Alice 的围栏以 Alice 的位置为左上角且 Bob 的位置为右下角。所以我们返回 0 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><strong class="example"><a href="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3000-3099/3027.Find%20the%20Number%20of%20Ways%20to%20Place%20People%20II/images/1708226715-CxjXKb-20240218-112338.jpeg"><img alt="" src="./images/1708226715-CxjXKb-20240218-112338.jpeg" style="width: 900px; height: 248px;" /></a></strong></p>

<pre>
<b>输入：</b>points = [[6,2],[4,4],[2,6]]
<b>输出：</b>2
<b>解释：</b>总共有 2 种方案安排 Alice 和 Bob 的位置，使得 Alice 不会难过：
- Alice 站在 (4, 4) ，Bob 站在 (6, 2) 。
- Alice 站在 (2, 6) ，Bob 站在 (4, 4) 。
不能安排 Alice 站在 (2, 6) 且 Bob 站在 (6, 2) ，因为站在 (4, 4) 的人处于围栏内。
</pre>

<p><strong class="example">示例 3：</strong></p>

<p><strong class="example"><a href="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3000-3099/3027.Find%20the%20Number%20of%20Ways%20to%20Place%20People%20II/images/1708226721-wTbEuK-20240218-112351.jpeg"><img alt="" src="./images/1708226721-wTbEuK-20240218-112351.jpeg" style="width: 911px; height: 250px;" /></a></strong></p>

<pre>
<b>输入：</b>points = [[3,1],[1,3],[1,1]]
<b>输出：</b>2
<b>解释：</b>总共有 2 种方案安排 Alice 和 Bob 的位置，使得 Alice 不会难过：
- Alice 站在 (1, 1) ，Bob 站在 (3, 1) 。
- Alice 站在 (1, 3) ，Bob 站在 (1, 1) 。
不能安排 Alice 站在 (1, 3) 且 Bob 站在 (3, 1) ，因为站在 (1, 1) 的人处于围栏内。
注意围栏是可以不包含任何面积的，上图中第一和第二个围栏都是合法的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 1000</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>-10<sup>9</sup> &lt;= points[i][0], points[i][1] &lt;= 10<sup>9</sup></code></li>
	<li><code>points[i]</code>&nbsp;点对两两不同。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 枚举

> **思考**
>
> 题意与 I 相同，但 $n \le 1000$，原先若采用 $O(n^3)$ 检查矩形内部则会超时。
>
> I 中「排序后 $y$ 严格递增」的观察与 $n$ 无关，枚举点对已是 $O(n^2)$，恰好落在本约束可接受的范围内。
>
> 因此沿用同一排序与 $\textit{maxY}$ 扫描，无需再检查矩形内部的其它点。

我们不妨考虑枚举矩形左上角的点 $(x_1, y_1)$，那么根据题目，右下角的点 $(x_2, y_2)$ 随着 $x$ 的增大，纵坐标 $y$ 也会要严格增大，才符合题意。

因此，我们对所有点按照 $x$ 坐标升序排序，如果 $x$ 坐标相同，按照 $y$ 坐标降序排序。

然后我们枚举左上角的点 $(x_1, y_1)$，并且维护一个最大的 $y_2$，记为 $\textit{maxY}$，表示所有右下角的点的纵坐标的最大值。然后我们枚举右下角的点 $(x_2, y_2)$，如果 $y_2$ 大于 $\textit{maxY}$ 并且小于等于 $y_1$，那么我们就找到了一个合法的方案，将答案加一，然后更新 $\textit{maxY}$ 为 $y_2$。

枚举完所有的点对后，我们就得到了答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(\log n)$。其中 $n$ 是点的数量。

## Solution Explanation (English)

### Solution 1: Sorting and Enumeration

> **Thinking**
>
> The statement matches part I, but $n \le 1000$, so an $O(n^3)$ interior check would time out.
>
> The observation that a sorted scan needs a strictly increasing $y$ does not depend on $n$. Pair enumeration is $O(n^2)$ and fits the new limit.
>
> We keep the same sort and $\textit{maxY}$ scan and never test other points inside the rectangle.

Enumerate the upper-left point $(x_1, y_1)$. A later point $(x_2, y_2)$ is a valid lower-right corner only when its $y$ is strictly larger than the $y$ of every lower-right point already accepted; otherwise it lies inside a rectangle that has already been formed.

Sort the points by increasing $x$. When two points share $x$, sort them by decreasing $y$.

For each upper-left point $(x_1, y_1)$, maintain $\textit{maxY}$, the largest $y$ among accepted lower-right points. Scan the following points $(x_2, y_2)$. If $\textit{maxY} < y_2 \le y_1$, the pair is valid: add one to the answer and set $\textit{maxY} = y_2$.

After every upper-left point has been scanned, the answer is complete.

The time complexity is $O(n^2)$, and the space complexity is $O(\log n)$, where $n$ is the number of points.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 points"]) --> A["按 x 升序、同 x 按 y 降序排列"]
    A --> B["固定左上角 i (纵坐标 y1), 初始化 maxY = 负无穷"]
    B --> C["扫描右侧点 j (纵坐标 y2)"]
    C --> D{"y2 ≤ y1 且 y2 大于 maxY?"}
    D -->|"是"| E["矩形内部无其它点, ans 加 1, maxY = y2"]
    D -->|"否"| F["继续下一个 j"]
    E --> G{"所有点对扫描结束?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3027 Find the Number of Ways to Place People II.js](./3027%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-ways-to-place-people-ii/description/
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

> 源码：[3027 Find the Number of Ways to Place People II.go](./3027%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-number-of-ways-to-place-people-ii/description/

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

> 源码：[3027 Find the Number of Ways to Place People II.rs](./3027%20Find%20the%20Number%20of%20Ways%20to%20Place%20People%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-number-of-ways-to-place-people-ii/description/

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
- 题目来源：[力扣中文 #3027](https://leetcode.cn/problems/find-the-number-of-ways-to-place-people-ii/description/) · [LeetCode #3027](https://leetcode.com/problems/find-the-number-of-ways-to-place-people-ii/description/)。
