# [1637. 两点之间不包含任何点的最宽垂直区域 (Widest Vertical Area Between Two Points Containing No Points)](https://leetcode.cn/problems/widest-vertical-area-between-two-points-containing-no-points/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/widest-vertical-area-between-two-points-containing-no-points/description/) · [LeetCode 英文题面](https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/description/) | 源码：[JavaScript](./1637%20Widest%20Vertical%20Area%20Between%20Two%20Points%20Containing%20No%20Points.js) · [Go](./1637%20Widest%20Vertical%20Area%20Between%20Two%20Points%20Containing%20No%20Points.go) · [Rust](./1637%20Widest%20Vertical%20Area%20Between%20Two%20Points%20Containing%20No%20Points.rs)

## 题目描述

<p>给你&nbsp;<code>n</code>&nbsp;个二维平面上的点 <code>points</code> ，其中&nbsp;<code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;，请你返回两点之间内部不包含任何点的&nbsp;<strong>最宽垂直区域</strong> 的宽度。</p>

<p><strong>垂直区域</strong> 的定义是固定宽度，而 y 轴上无限延伸的一块区域（也就是高度为无穷大）。 <strong>最宽垂直区域</strong> 为宽度最大的一个垂直区域。</p>

<p>请注意，垂直区域&nbsp;<strong>边上</strong>&nbsp;的点&nbsp;<strong>不在</strong>&nbsp;区域内。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/points3.png" style="width: 276px; height: 371px;" />​
<pre>
<b>输入：</b>points = [[8,7],[9,9],[7,4],[9,7]]
<b>输出：</b>1
<b>解释：</b>红色区域和蓝色区域都是最优区域。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>points = [[3,1],[9,0],[1,0],[1,4],[5,3],[8,8]]
<b>输出：</b>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == points.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 竖直区域的宽度只取决于相邻点的横坐标之差， $n$ 达 $10^5$，按 $x$ 排序后扫一遍相邻差即可。
>
> 纵坐标不影响宽度，排序后取 $\max(x_{i+1}-x_i)$。

我们可以对数组 $\textit{points}$ 按照 $x$ 升序排列，获取相邻点之间 $x$ 的差值的最大值。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{points}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The width of a vertical gap depends only on consecutive $x$-coordinates. With $n$ up to $10^5$, sort by $x$ and scan adjacent differences.
>
> $y$ does not matter; the answer is $\max(x_{i+1}-x_i)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维点集 points"]) --> A["仅按横坐标 x 对 points 升序排序"]
    A --> B["初始化最大宽度 ans = 0, 前一点横坐标 px"]
    B --> C["遍历排序后的点计算相邻差 x - px"]
    C --> D["更新 ans = max(ans, x - px) 与 px = x"]
    D --> E{"所有点遍历完毕?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回最宽垂直区域宽度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1637 Widest Vertical Area Between Two Points Containing No Points.js](./1637%20Widest%20Vertical%20Area%20Between%20Two%20Points%20Containing%20No%20Points.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
var maxWidthOfVerticalArea = function (points) {
    points.sort((a, b) => a[0] - b[0]);
    let ans = 0;
    let px = points[0][0];
    for (const [x, _] of points) {
        ans = Math.max(ans, x - px);
        px = x;
    }
    return ans;
};
```

### Go

> 源码：[1637 Widest Vertical Area Between Two Points Containing No Points.go](./1637%20Widest%20Vertical%20Area%20Between%20Two%20Points%20Containing%20No%20Points.go)

```go
// @desc see:https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/description/

func maxWidthOfVerticalArea(points [][]int) (ans int) {
	sort.Slice(points, func(i, j int) bool { return points[i][0] < points[j][0] })
	for i, p := range points[1:] {
		ans = max(ans, p[0]-points[i][0])
	}
	return
}
```

### Rust

> 源码：[1637 Widest Vertical Area Between Two Points Containing No Points.rs](./1637%20Widest%20Vertical%20Area%20Between%20Two%20Points%20Containing%20No%20Points.rs)

```rust
// @desc see:https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/description/

impl Solution {
    pub fn max_width_of_vertical_area(points: Vec<Vec<i32>>) -> i32 {
        let mut xs = points
            .into_iter()
            .map(|point| point[0].cast_unsigned())
            .collect::<Box<_>>();

        xs.sort_unstable();

        let mut iter = xs.iter().copied();
        let mut prev: u32 = iter.next().unwrap();
        let mut result = 0;

        for x in iter {
            result = result.max(x - prev);
            prev = x;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1637](https://leetcode.cn/problems/widest-vertical-area-between-two-points-containing-no-points/description/) · [LeetCode #1637](https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/description/)。
