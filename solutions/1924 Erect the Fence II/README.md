# [1924. 安装栅栏 II (Erect the Fence II) 🔒](https://leetcode.cn/problems/erect-the-fence-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`最小圆覆盖`
>
> [力扣中文题面](https://leetcode.cn/problems/erect-the-fence-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/erect-the-fence-ii/description/) | 源码：[JavaScript](./1924%20Erect%20the%20Fence%20II.js) · [Go](./1924%20Erect%20the%20Fence%20II.go) · [Rust](./1924%20Erect%20the%20Fence%20II.rs)

## 题目描述

<p>给你一个二维整数数组&nbsp;<code>trees</code>，其中 <code>trees[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示花园中第 <code>i</code> 棵树的坐标。</p>

<p>你需要用最少的原材料给花园安装一个 <strong>圆形</strong> 的栅栏，使花园中所有的树都在被 <strong>围在栅栏内部</strong>（在栅栏边界上的树也算在内）。</p>

<p>正式地说，你需要求出栅栏的圆心坐标 <code>(x,y)</code> 和半径 <code>r</code>，使花园中所有的树都在圆的内部或边界上，并且让半径 <code>r</code> <strong>最小</strong>。</p>

<p>请用一个长度为 3 的数组 <code>[x,y,r]</code> 来返回圆心坐标和半径。如果答案与正确答案的误差不超过&nbsp;<code>10<sup>-5</sup></code>，则该答案将被视为正确答案通过。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><strong><img alt="" src="./images/trees1.png" style="width: 510px; height: 501px;"></strong></p>

<pre><strong>输入:</strong> trees = [[1,1],[2,2],[2,0],[2,4],[3,3],[4,2]]
<strong>输出:</strong> [2.00000,2.00000,2.00000]
<strong>解释:</strong> 栅栏的圆心应当在 (2, 2) 处，半径为 2。
</pre>

<p><strong>示例 2:</strong></p>

<p><strong><img alt="" src="./images/trees2.png" style="width: 510px; height: 501px;"></strong></p>

<pre><strong>输入:</strong> trees = [[1,2],[2,2],[4,2]]
<strong>输出:</strong> [2.50000,2.00000,1.50000]
<strong>解释:</strong> 栅栏的圆心应当在 (2.5, 2) 处，半径为 1.5。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= trees.length &lt;= 3000</code></li>
	<li><code>trees[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 3000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 所求为覆盖全部点的最小圆。枚举直径或三点定圆可达 $O(n^3)$， $n\le 3000$ 偏紧。
>
> 最小覆盖圆由边界上两点（直径）或三点确定，Welzl 随机增量算法在期望线性时间内求出：若新点已在当前圆内则不变，否则该点必在新圆边界上，于是递归缩小点集。
>
> 实现时打乱点序并维护当前圆心与半径，误差按题面允许的 $10^{-5}$ 控制。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The fence is the minimum enclosing circle of the points. Trying every pair or triple is $O(n^3)$ and tight for $n\le 3000$.
>
> The circle is defined by two diametral points or three boundary points. Welzl's randomized incremental construction is expected linear: a new point inside the current circle changes nothing, otherwise it must lie on the next boundary and the instance shrinks.
>
> Shuffle the points, maintain the current center and radius, and keep the error within the allowed $10^{-5}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维树坐标数组 trees"]) --> A["随机打乱点集顺序，调用 Welzl 最小覆盖圆算法"]
    A --> B["初始化圆心与半径为首个点 (r=0)，逐点扫描"]
    B --> C{"当前点 i 是否在现覆盖圆之外?"}
    C -->|"否"| D["保持当前圆不变，继续下一点"]
    C -->|"是"| E["固定点 i 在圆周，对其前缀点递归确定两点直径或三点定圆"]
    D --> F{"扫描完所有点?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最小圆 [圆心x, 圆心y, 半径r]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1924 Erect the Fence II.js](./1924%20Erect%20the%20Fence%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/erect-the-fence-ii/description/
 */

/**
 * @param {number[][]} trees
 * @return {number[]}
 */
var outerTrees = function(trees) {
  const n = trees.length;

  if (n === 1) {
    return [trees[0][0], trees[0][1], 0];
  }

  const shuffled = [...trees];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return getMinimumEnclosingCircle(shuffled, []);

  function distance(p1, p2) {
    return Math.sqrt((p1[0] - p2[0]) ** 2 + (p1[1] - p2[1]) ** 2);
  }

  function getCircleFromTwoPoints(p1, p2) {
    const x = (p1[0] + p2[0]) / 2;
    const y = (p1[1] + p2[1]) / 2;
    const r = distance(p1, p2) / 2;
    return [x, y, r];
  }

  function getCircleFromThreePoints(p1, p2, p3) {
    const [x1, y1] = p1;
    const [x2, y2] = p2;
    const [x3, y3] = p3;

    const d = 2 * (x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));

    if (Math.abs(d) < 1e-10) {
      return null;
    }

    const ux = ((x1 ** 2 + y1 ** 2) * (y2 - y3) + (x2 ** 2 + y2 ** 2) * (y3 - y1)
      + (x3 ** 2 + y3 ** 2) * (y1 - y2)) / d;
    const uy = ((x1 ** 2 + y1 ** 2) * (x3 - x2) + (x2 ** 2 + y2 ** 2) * (x1 - x3)
      + (x3 ** 2 + y3 ** 2) * (x2 - x1)) / d;
    const r = distance([ux, uy], p1);

    return [ux, uy, r];
  }

  function isInsideCircle(point, circle) {
    const [x, y, r] = circle;
    return distance(point, [x, y]) <= r + 1e-7;
  }

  function getMinimumEnclosingCircle(points, boundary) {
    if (boundary.length === 3 || points.length === 0) {
      if (boundary.length === 0) return [0, 0, 0];
      if (boundary.length === 1) return [boundary[0][0], boundary[0][1], 0];
      if (boundary.length === 2) return getCircleFromTwoPoints(boundary[0], boundary[1]);
      return getCircleFromThreePoints(boundary[0], boundary[1], boundary[2]);
    }

    const point = points[0];
    const circle = getMinimumEnclosingCircle(points.slice(1), boundary);
    if (isInsideCircle(point, circle)) {
      return circle;
    }

    return getMinimumEnclosingCircle(points.slice(1), boundary.concat([point]));
  }
};
```

### Go

> 源码：[1924 Erect the Fence II.go](./1924%20Erect%20the%20Fence%20II.go)

```go
// @desc see:https://leetcode.com/problems/erect-the-fence-ii/description/

import (
	"math"
	"math/rand"
)

func outerTrees(trees [][]int) []float64 {
	n := len(trees)
	if n == 1 {
		return []float64{float64(trees[0][0]), float64(trees[0][1]), 0}
	}

	pts := make([][2]float64, n)
	for i, t := range trees {
		pts[i] = [2]float64{float64(t[0]), float64(t[1])}
	}
	rand.Shuffle(n, func(i, j int) {
		pts[i], pts[j] = pts[j], pts[i]
	})

	distance := func(p1, p2 [2]float64) float64 {
		dx := p1[0] - p2[0]
		dy := p1[1] - p2[1]
		return math.Sqrt(dx*dx + dy*dy)
	}

	circleFromTwo := func(p1, p2 [2]float64) [3]float64 {
		return [3]float64{(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2, distance(p1, p2) / 2}
	}

	circleFromThree := func(p1, p2, p3 [2]float64) [3]float64 {
		x1, y1 := p1[0], p1[1]
		x2, y2 := p2[0], p2[1]
		x3, y3 := p3[0], p3[1]
		d := 2 * (x1*(y2-y3) + x2*(y3-y1) + x3*(y1-y2))
		if math.Abs(d) < 1e-10 {
			c12 := circleFromTwo(p1, p2)
			c13 := circleFromTwo(p1, p3)
			c23 := circleFromTwo(p2, p3)
			best := c12
			if c13[2] > best[2] {
				best = c13
			}
			if c23[2] > best[2] {
				best = c23
			}
			return best
		}
		s1 := x1*x1 + y1*y1
		s2 := x2*x2 + y2*y2
		s3 := x3*x3 + y3*y3
		ux := (s1*(y2-y3) + s2*(y3-y1) + s3*(y1-y2)) / d
		uy := (s1*(x3-x2) + s2*(x1-x3) + s3*(x2-x1)) / d
		return [3]float64{ux, uy, distance([2]float64{ux, uy}, p1)}
	}

	isInside := func(p [2]float64, c [3]float64) bool {
		return distance(p, [2]float64{c[0], c[1]}) <= c[2]+1e-7
	}

	var welzl func(points [][2]float64, boundary [][2]float64) [3]float64
	welzl = func(points [][2]float64, boundary [][2]float64) [3]float64 {
		if len(boundary) == 3 || len(points) == 0 {
			switch len(boundary) {
			case 0:
				return [3]float64{0, 0, 0}
			case 1:
				return [3]float64{boundary[0][0], boundary[0][1], 0}
			case 2:
				return circleFromTwo(boundary[0], boundary[1])
			default:
				return circleFromThree(boundary[0], boundary[1], boundary[2])
			}
		}
		p := points[0]
		c := welzl(points[1:], boundary)
		if isInside(p, c) {
			return c
		}
		nextBoundary := make([][2]float64, len(boundary)+1)
		copy(nextBoundary, boundary)
		nextBoundary[len(boundary)] = p
		return welzl(points[1:], nextBoundary)
	}

	res := welzl(pts, nil)
	return []float64{res[0], res[1], res[2]}
}
```

### Rust

> 源码：[1924 Erect the Fence II.rs](./1924%20Erect%20the%20Fence%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/erect-the-fence-ii/description/

impl Solution {
    pub fn outer_trees(trees: Vec<Vec<i32>>) -> Vec<f64> {
        #[inline]
        fn dist(a: [f64; 2], b: [f64; 2]) -> f64 {
            (a[0] - b[0]).hypot(a[1] - b[1])
        }

        #[inline]
        fn in_circle(p: [f64; 2], c: [f64; 3]) -> bool {
            dist(p, [c[0], c[1]]) <= c[2] + 1e-9
        }

        #[inline]
        fn circle_two(a: [f64; 2], b: [f64; 2]) -> [f64; 3] {
            [(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, dist(a, b) * 0.5]
        }

        fn circle_three(a: [f64; 2], b: [f64; 2], c: [f64; 2]) -> [f64; 3] {
            let (x1, y1) = (a[0], a[1]);
            let (x2, y2) = (b[0], b[1]);
            let (x3, y3) = (c[0], c[1]);
            let d = 2.0 * (x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));
            if d.abs() < 1e-12 {
                let c1 = circle_two(a, b);
                let c2 = circle_two(b, c);
                let c3 = circle_two(a, c);
                return [c1, c2, c3]
                    .into_iter()
                    .max_by(|u, v| u[2].total_cmp(&v[2]))
                    .unwrap();
            }
            let a2 = x1 * x1 + y1 * y1;
            let b2 = x2 * x2 + y2 * y2;
            let c2 = x3 * x3 + y3 * y3;
            let ux = (a2 * (y2 - y3) + b2 * (y3 - y1) + c2 * (y1 - y2)) / d;
            let uy = (a2 * (x3 - x2) + b2 * (x1 - x3) + c2 * (x2 - x1)) / d;
            [ux, uy, dist([ux, uy], a)]
        }

        let mut pts: Vec<[f64; 2]> = trees
            .into_iter()
            .map(|t| [t[0] as f64, t[1] as f64])
            .collect();
        let mut rng: u64 = 0x9e37_79b9_7f4a_7c15;
        for i in (1..pts.len()).rev() {
            rng ^= rng << 13;
            rng ^= rng >> 7;
            rng ^= rng << 17;
            let j = (rng as usize) % (i + 1);
            pts.swap(i, j);
        }

        let mut c = [pts[0][0], pts[0][1], 0.0];
        for i in 1..pts.len() {
            if !in_circle(pts[i], c) {
                c = [pts[i][0], pts[i][1], 0.0];
                for j in 0..i {
                    if !in_circle(pts[j], c) {
                        c = circle_two(pts[i], pts[j]);
                        for k in 0..j {
                            if !in_circle(pts[k], c) {
                                c = circle_three(pts[i], pts[j], pts[k]);
                            }
                        }
                    }
                }
            }
        }
        c.to_vec()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1924](https://leetcode.cn/problems/erect-the-fence-ii/description/) · [LeetCode #1924](https://leetcode.com/problems/erect-the-fence-ii/description/)。
