# [452. 用最少数量的箭引爆气球 (Minimum Number of Arrows to Burst Balloons)](https://leetcode.cn/problems/minimum-number-of-arrows-to-burst-balloons/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-arrows-to-burst-balloons/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/description/) | 源码：[JavaScript](./452%20Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.js) · [Go](./452%20Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.go) · [Rust](./452%20Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.rs)

## 题目描述

<p>有一些球形气球贴在一堵用 XY 平面表示的墙面上。墙面上的气球记录在整数数组&nbsp;<code>points</code>&nbsp;，其中<code>points[i] = [x<sub>start</sub>, x<sub>end</sub>]</code>&nbsp;表示水平直径在&nbsp;<code>x<sub>start</sub></code>&nbsp;和&nbsp;<code>x<sub>end</sub></code>之间的气球。你不知道气球的确切 y 坐标。</p>

<p>一支弓箭可以沿着 x 轴从不同点 <strong>完全垂直</strong> 地射出。在坐标 <code>x</code> 处射出一支箭，若有一个气球的直径的开始和结束坐标为 <code>x<sub>start</sub></code><sub>，</sub><code>x<sub>end</sub></code><sub>，</sub> 且满足 &nbsp;<code>x<sub>start</sub>&nbsp;≤ x ≤ x<sub>end</sub></code><sub>，</sub>则该气球会被 <strong>引爆</strong>&nbsp;<sub>。</sub>可以射出的弓箭的数量 <strong>没有限制</strong> 。 弓箭一旦被射出之后，可以无限地前进。</p>

<p>给你一个数组 <code>points</code> ，<em>返回引爆所有气球所必须射出的 <strong>最小</strong> 弓箭数&nbsp;</em>。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>points = [[10,16],[2,8],[1,6],[7,12]]
<strong>输出：</strong>2
<strong>解释：</strong>气球可以用2支箭来爆破:
-在x = 6处射出箭，击破气球[2,8]和[1,6]。
-在x = 11处发射箭，击破气球[10,16]和[7,12]。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>points = [[1,2],[3,4],[5,6],[7,8]]
<strong>输出：</strong>4
<strong>解释：</strong>每个气球需要射出一支箭，总共需要4支箭。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>points = [[1,2],[2,3],[3,4],[4,5]]
<strong>输出：</strong>2
解释：气球可以用2支箭来爆破:
- 在x = 2处发射箭，击破气球[1,2]和[2,3]。
- 在x = 4处射出箭，击破气球[3,4]和[4,5]。</pre>

<p>&nbsp;</p>

<p><meta charset="UTF-8" /></p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= points.length &lt;= 10<sup>5</sup></code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>-2<sup>31</sup>&nbsp;&lt;= x<sub>start</sub>&nbsp;&lt; x<sub>end</sub>&nbsp;&lt;= 2<sup>31</sup>&nbsp;- 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 一支箭射穿所有覆盖该点的气球，求最少箭数。这与「用最少点刺穿所有区间」相同。
>
> 按右端升序：当前箭钉在上一个被射中气球的右端；下一个左端若超过该点，必须新射一箭并更新钉点。
>
> 钉在已选区间的右端，能覆盖尽可能多的后续气球；按右端排序保证这一贪心最优。

我们可以将所有气球按照右端点升序排序，然后从左到右遍历气球，维护当前的箭所能覆盖的最右端点 $\textit{last}$，如果当前气球的左端点 $a$ 大于 $\textit{last}$，说明当前箭无法覆盖当前气球，需要额外射出一支箭，那么答案加一，同时更新 $\textit{last}$ 为当前气球的右端点 $b$。

遍历结束后，即可得到答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为气球的数量。

相似题目：

- [757. 设置交集大小至少为 2](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0757.Set%20Intersection%20Size%20At%20Least%20Two/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> One arrow bursts every balloon covering that $x$-coordinate; we want the fewest arrows. This is piercing all intervals with the fewest points.
>
> Sort by the right end. The current arrow sits on the last burst balloon's right end; if the next left end is past that point, shoot again and move the pin.
>
> Pinning the rightmost point of a kept interval covers as many later balloons as possible; sorting by the right end makes that greedy choice optimal.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入气球区间数组 points"]) --> A["按区间右端点 finish 升序排序"]
    A --> B["初始化箭数 arrows = 0 与当前箭位 end = 负无穷"]
    B --> C["遍历气球区间 [start, finish]"]
    C --> D{"start 大于 end?"}
    D -->|"是"| E["需新增一箭 arrows 加 1 且 end = finish"]
    D -->|"否"| F["当前箭已覆盖该气球直接跳过"]
    E --> C
    F --> C
    C -->|"遍历结束"| Z(["返回最少箭数 arrows"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[452 Minimum Number of Arrows to Burst Balloons.js](./452%20Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
var findMinArrowShots = function (points) {
  points.sort((a, b) => a[1] - b[1]);
  let arrows = 0, end = -Infinity;
  for (const [start, finish] of points) {
    if (start > end) {
      arrows++;
      end = finish;
    }
  }
  return arrows;
};
```

### Go

> 源码：[452 Minimum Number of Arrows to Burst Balloons.go](./452%20Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/description/

func findMinArrowShots(points [][]int) (ans int) {
	sort.Slice(points, func(i, j int) bool { return points[i][1] < points[j][1] })
	last := -(1 << 60)
	for _, p := range points {
		a, b := p[0], p[1]
		if a > last {
			ans++
			last = b
		}
	}
	return
}
```

### Rust

> 源码：[452 Minimum Number of Arrows to Burst Balloons.rs](./452%20Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/description/

impl Solution {
    pub fn find_min_arrow_shots(points: Vec<Vec<i32>>) -> i32 {
        let mut points = points;

        points.sort_unstable_by_key(|point| point[1]);

        points.split_first().map_or(0, |(first, rest)| {
            let mut result = 1;
            let mut prev = first[1];

            for point in rest {
                let [start, end] = point.as_slice().try_into().unwrap();

                if start > prev {
                    result += 1;
                    prev = end;
                }
            }

            result
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #452](https://leetcode.cn/problems/minimum-number-of-arrows-to-burst-balloons/description/) · [LeetCode #452](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/description/)。
