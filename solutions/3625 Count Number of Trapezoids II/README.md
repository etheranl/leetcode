# [3625. 统计梯形的数目 II (Count Number of Trapezoids II)](https://leetcode.cn/problems/count-number-of-trapezoids-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-trapezoids-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-trapezoids-ii/description/) | 源码：[JavaScript](./3625%20Count%20Number%20of%20Trapezoids%20II.js) · [Go](./3625%20Count%20Number%20of%20Trapezoids%20II.go) · [Rust](./3625%20Count%20Number%20of%20Trapezoids%20II.rs)

## 题目描述

<p data-end="189" data-start="146">给你一个二维整数数组 <code>points</code>，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示第 <code>i</code> 个点在笛卡尔平面上的坐标。</p>

<p data-end="189" data-start="146">返回可以从 <code>points</code> 中任意选择四个不同点组成的梯形的数量。</p>

<p data-end="579" data-start="405"><strong>梯形</strong> 是一种凸四边形，具有&nbsp;<strong data-end="496" data-start="475">至少一对&nbsp;</strong>平行边。两条直线平行当且仅当它们的斜率相同。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[-3,2],[3,0],[2,3],[3,2],[2,-3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/desmos-graph-4.png" style="width: 250px; height: 250px;" /> <img alt="" src="./images/desmos-graph-3.png" style="width: 250px; height: 250px;" /></p>

<p>有两种不同方式选择四个点组成一个梯形：</p>

<ul>
	<li>点 <code>[-3,2], [2,3], [3,2], [2,-3]</code> 组成一个梯形。</li>
	<li>点 <code>[2,3], [3,2], [3,0], [2,-3]</code> 组成另一个梯形。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[0,0],[1,0],[0,1],[2,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/desmos-graph-5.png" style="width: 250px; height: 250px;" /></p>

<p>只有一种方式可以组成一个梯形。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= points.length &lt;= 500</code></li>
	<li><code>–1000 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 1000</code></li>
	<li>所有点两两不同。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 一般梯形由两对平行但长度不同的边确定， $n\le 500$，枚举四点为 $O(n^4)$，而枚举点对为 $O(n^2)$ 可接受。
>
> 同一直线由斜率 $k$ 与截距 $b$ 标识。斜率相同、截距不同的线段两两可组成梯形；平行四边形的两组对边会被各计一次，须再减去。
>
> 平行四边形的对角线中点重合。用 $\textit{cnt1}[k][b]$ 统计点对所在直线，用 $\textit{cnt2}[p][k]$ 统计中点与斜率。对同一 $k$ 下不同 $b$ 的计数两两相乘累加，再对同一中点下不同斜率的计数两两相乘从答案中扣除。

我们可以把所有点两两组合，计算出每一对点所对应的直线的斜率和截距，并使用哈希表进行记录，计算斜率相同且截距不同的直线两两组合得到的数量之和。注意，对于平行四边形，我们在上述计算中会被重复计算两次，因此我们需要将其减去。

平行四边形的对角线中点重合，因此我们同样把所有点两两组合，计算出每一对点的中点坐标和斜率，并使用哈希表进行记录，计算斜率相同且中点坐标相同的点对两两组合得到的数量之和。

具体地，我们使用两个哈希表 $\textit{cnt1}$ 和 $\textit{cnt2}$ 分别记录以下信息：

- 其中 $\textit{cnt1}$ 记录斜率 $k$ 和截距 $b$ 出现的次数，键为斜率 $k$，值为另一个哈希表，记录截距 $b$ 出现的次数；
- 其中 $\textit{cnt2}$ 记录点对的中点坐标和斜率 $k$ 出现的次数，键为点对的中点坐标 $p$，值为另一个哈希表，记录斜率 $k$ 出现的次数。

对于点对 $(x_1, y_1)$ 和 $(x_2, y_2)$，我们记 $dx = x_2 - x_1$，并且 $dy = y_2 - y_1$。如果 $dx = 0$，则说明两点在同一条垂直线上，我们记斜率 $k = +\infty$，截距 $b = x_1$；否则斜率 $k = \frac{dy}{dx}$，截距 $b = \frac{y_1 \cdot dx - x_1 \cdot dy}{dx}$。点对的中点坐标 $p$ 可以表示为 $p = (x_1 + x_2 + 2000) \cdot 4001 + (y_1 + y_2 + 2000)$。加上偏移量是为了避免负数。两个平移后的和都落在 $[0, 4000]$，因此步长必须是 $4001$；步长取 $4000$ 时， $(s_x, 4000)$ 与 $(s_x + 1, 0)$ 会得到同一个键。

接下来，我们遍历所有点对，计算出对应的斜率 $k$、截距 $b$ 和中点坐标 $p$，并更新哈希表 $\textit{cnt1}$ 和 $\textit{cnt2}$。

然后，我们遍历哈希表 $\textit{cnt1}$，对于每一个斜率 $k$，我们计算所有截距 $b$ 出现次数的两两组合之和，并累加到答案中。最后，我们遍历哈希表 $\textit{cnt2}$，对于每一个中点坐标 $p$，我们计算所有斜率 $k$ 出现次数的两两组合之和，并从答案中减去。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是点的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> A general trapezoid is two pairs of parallel sides. Four-point enumeration is $O(n^4)$; pairing points is $O(n^2)$ and acceptable for $n\le 500$.
>
> A line is identified by slope $k$ and intercept $b$. Pairs of segments with the same $k$ and distinct $b$ form trapezoids; each parallelogram is counted twice, once per pair of sides, and must be subtracted.
>
> A parallelogram has coinciding diagonal midpoints. $\textit{cnt1}[k][b]$ stores lines through point pairs; $\textit{cnt2}[p][k]$ stores midpoint and slope. Multiply counts of distinct $b$ for each $k$, then subtract products of distinct slopes that share a midpoint.

We can combine all points pairwise, calculate the slope and intercept of the line corresponding to each pair of points, record them using a hash table, and calculate the sum of the number of pairs formed by lines with the same slope but different intercepts. Note that for parallelograms, we will count them twice in the above calculation, so we need to subtract them.

The diagonals of a parallelogram share the same midpoint. Therefore, we also combine all points pairwise, calculate the midpoint coordinates and slope of each pair of points, record them using a hash table, and calculate the sum of the number of pairs formed by point pairs with the same slope and the same midpoint coordinates.

Specifically, we use two hash tables $\textit{cnt1}$ and $\textit{cnt2}$ to record the following information:

- $\textit{cnt1}$ records the number of occurrences of slope $k$ and intercept $b$, with the key being the slope $k$ and the value being another hash table that records the number of occurrences of intercept $b$;
- $\textit{cnt2}$ records the number of occurrences of the midpoint coordinates and slope $k$ of point pairs, with the key being the midpoint coordinates $p$ of the point pair and the value being another hash table that records the number of occurrences of slope $k$.

For a point pair $(x_1, y_1)$ and $(x_2, y_2)$, we denote $dx = x_2 - x_1$ and $dy = y_2 - y_1$. If $dx = 0$, it means the two points are on the same vertical line, and we denote the slope $k = +\infty$ and the intercept $b = x_1$; otherwise, the slope $k = \frac{dy}{dx}$ and the intercept $b = \frac{y_1 \cdot dx - x_1 \cdot dy}{dx}$. The midpoint coordinates $p$ of the point pair can be expressed as $p = (x_1 + x_2 + 2000) \cdot 4001 + (y_1 + y_2 + 2000)$. The offset avoids negative numbers. Both shifted sums lie in $[0, 4000]$, so the stride must be $4001$; a stride of $4000$ identifies $(s_x, 4000)$ with $(s_x + 1, 0)$.

Next, we iterate through all point pairs, calculate the corresponding slope $k$, intercept $b$, and midpoint coordinates $p$, and update the hash tables $\textit{cnt1}$ and $\textit{cnt2}$.

Then, we iterate through the hash table $\textit{cnt1}$. For each slope $k$, we calculate the sum of all pairwise combinations of the occurrence counts of intercept $b$ and add it to the answer. Finally, we iterate through the hash table $\textit{cnt2}$. For each midpoint coordinate $p$, we calculate the sum of all pairwise combinations of the occurrence counts of slope $k$ and subtract it from the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of points.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 points"]) --> A["二重循环枚举点对求斜率 k、截距 b 与中点 p"]
    A --> B["用 cnt1[k][b] 统计直线点数 用 cnt2[p][k] 统计中点同斜率数"]
    B --> C["按相同斜率 k 枚举不同截距的边对乘积累加一般梯形"]
    C --> D["按相同中点 p 统计斜率不同边对乘积扣去重复的平行四边形"]
    D --> Z(["返回精确的梯形总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3625 Count Number of Trapezoids II.js](./3625%20Count%20Number%20of%20Trapezoids%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-trapezoids-ii/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function countTrapezoids(points) {
    const n = points.length;
    const cnt1 = new Map();
    const cnt2 = new Map();
    for(let i = 0; i < n; i++){
        const [x1, y1] = points[i];
        for(let j = 0; j < i; j++){
            const [x2, y2] = points[j];
            const [dx, dy] = [
                x2 - x1,
                y2 - y1
            ];
            const k = dx === 0 ? 1e9 : dy / dx;
            const b = dx === 0 ? x1 : (y1 * dx - x1 * dy) / dx;
            if (!cnt1.has(k)) {
                cnt1.set(k, new Map());
            }
            const mapB = cnt1.get(k);
            mapB.set(b, (mapB.get(b) || 0) + 1);
            const p = (x1 + x2 + 2000) * 4001 + (y1 + y2 + 2000);
            if (!cnt2.has(p)) {
                cnt2.set(p, new Map());
            }
            const mapK = cnt2.get(p);
            mapK.set(k, (mapK.get(k) || 0) + 1);
        }
    }
    let ans = 0;
    for (const e of cnt1.values()){
        let s = 0;
        for (const t of e.values()){
            ans += s * t;
            s += t;
        }
    }
    for (const e of cnt2.values()){
        let s = 0;
        for (const t of e.values()){
            ans -= s * t;
            s += t;
        }
    }
    return ans;
}
```

### Go

> 源码：[3625 Count Number of Trapezoids II.go](./3625%20Count%20Number%20of%20Trapezoids%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-trapezoids-ii/description/

func countTrapezoids(points [][]int) int {
	n := len(points)
	cnt1 := make(map[float64]map[float64]int, n*n)
	cnt2 := make(map[int]map[float64]int, n*n)

	for i := 0; i < n; i++ {
		x1, y1 := points[i][0], points[i][1]
		for j := 0; j < i; j++ {
			x2, y2 := points[j][0], points[j][1]
			dx, dy := x2-x1, y2-y1

			var k, b float64
			if dx == 0 {
				k = 1e9
				b = float64(x1)
			} else {
				k = float64(dy) / float64(dx)
				b = float64(int64(y1)*int64(dx)-int64(x1)*int64(dy)) / float64(dx)
			}

			if cnt1[k] == nil {
				cnt1[k] = make(map[float64]int)
			}
			cnt1[k][b]++

			p := (x1+x2+2000)*4001 + (y1 + y2 + 2000)
			if cnt2[p] == nil {
				cnt2[p] = make(map[float64]int)
			}
			cnt2[p][k]++
		}
	}

	ans := 0
	for _, e := range cnt1 {
		s := 0
		for _, t := range e {
			ans += s * t
			s += t
		}
	}
	for _, e := range cnt2 {
		s := 0
		for _, t := range e {
			ans -= s * t
			s += t
		}
	}
	return ans
}
```

### Rust

> 源码：[3625 Count Number of Trapezoids II.rs](./3625%20Count%20Number%20of%20Trapezoids%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-trapezoids-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_trapezoids(points: Vec<Vec<i32>>) -> i32 {
        fn gcd(mut a: i64, mut b: i64) -> i64 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        let n = points.len();
        let mut cnt1: HashMap<(i64, i64), HashMap<i64, i64>> = HashMap::new();
        let mut cnt2: HashMap<(i32, i32), HashMap<(i64, i64), i64>> = HashMap::new();

        for i in 0..n {
            let (x1, y1) = (points[i][0] as i64, points[i][1] as i64);
            for j in 0..i {
                let (x2, y2) = (points[j][0] as i64, points[j][1] as i64);
                let mut dx = x2 - x1;
                let mut dy = y2 - y1;
                if dx == 0 {
                    dy = 1;
                } else if dy == 0 {
                    dx = 1;
                } else {
                    if dx < 0 {
                        dx = -dx;
                        dy = -dy;
                    }
                    let g = gcd(dx, dy.abs());
                    dx /= g;
                    dy /= g;
                }

                let slope = (dx, dy);
                let intercept = dy * x1 - dx * y1;
                *cnt1.entry(slope).or_default().entry(intercept).or_insert(0) += 1;

                let mid = ((x1 + x2) as i32, (y1 + y2) as i32);
                *cnt2.entry(mid).or_default().entry(slope).or_insert(0) += 1;
            }
        }

        let mut ans = 0i64;
        for e in cnt1.values() {
            let mut s = 0i64;
            for &t in e.values() {
                ans += s * t;
                s += t;
            }
        }
        for e in cnt2.values() {
            let mut s = 0i64;
            for &t in e.values() {
                ans -= s * t;
                s += t;
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3625](https://leetcode.cn/problems/count-number-of-trapezoids-ii/description/) · [LeetCode #3625](https://leetcode.com/problems/count-number-of-trapezoids-ii/description/)。
