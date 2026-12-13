# [469. 凸多边形 (Convex Polygon) 🔒](https://leetcode.cn/problems/convex-polygon/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`多边形`
>
> [力扣中文题面](https://leetcode.cn/problems/convex-polygon/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convex-polygon/description/) | 源码：[JavaScript](./469%20Convex%20Polygon.js) · [Go](./469%20Convex%20Polygon.go) · [Rust](./469%20Convex%20Polygon.rs)

## 题目描述

<p>给定 <strong>X-Y</strong> 平面上的一组点&nbsp;<code>points</code>&nbsp;，其中&nbsp;<code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 。这些点按顺序连成一个多边形。</p>

<p>如果该多边形为&nbsp;<strong>凸</strong>&nbsp;多边形<a href="https://baike.baidu.com/item/凸多边形/">（凸多边形的定义）</a>则返回 <code>true</code> ，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>你可以假设由给定点构成的多边形总是一个 简单的多边形<a href="https://baike.baidu.com/item/%E7%AE%80%E5%8D%95%E5%A4%9A%E8%BE%B9%E5%BD%A2">（简单多边形的定义）</a>。换句话说，我们要保证每个顶点处恰好是两条边的汇合点，并且这些边&nbsp;<strong>互不相交&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/covpoly1-plane.jpg" style="height: 294px; width: 300px;" /></p>

<pre>
<strong>输入:</strong> points = [[0,0],[0,5],[5,5],[5,0]]
<strong>输出:</strong> true</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/covpoly2-plane.jpg" style="height: 303px; width: 300px;" /></p>

<pre>
<strong>输入:</strong> points = [[0,0],[0,10],[10,10],[10,0],[5,5]]
<strong>输出:</strong> false</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>3 &lt;= points.length &lt;= 10<sup>4</sup></code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt;= 10<sup>4</sup></code></li>
	<li>所有点都 <strong>不同</strong></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：数学（向量叉积）

> **思考**
>
> 凸多边形要求所有转向同号。枚举每三个顶点的夹角方向即可，不必求凸包。
>
> 对顶点 $i$，算 $\overrightarrow{p_i p_{i+1}}\times \overrightarrow{p_i p_{i+2}}$。叉积非零时若与上一次非零叉积异号，则出现凹角。共线（叉积为 $0$）不更新方向。
>
> 下标对 $n$ 取模封闭多边形。只在转向真正发生时比较符号，共线点不会误判。

假设当前连续的三个顶点分别为 $p_1, p_2, p_3$，我们可以计算向量 $\overrightarrow{p_1p_2}$ 和 $\overrightarrow{p_1p_3}$ 的叉积，记为 $\textit{cur}$。如果 $\textit{cur}$ 的方向与之前的 $\textit{pre}$ 方向不一致，说明多边形不是凸多边形 🔒。否则，我们更新 $\textit{pre} = \textit{cur}$，继续遍历下一个顶点。

遍历结束，如果没有发现不一致的情况，说明多边形是凸多边形 🔒。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是顶点的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A convex polygon turns the same way at every vertex. Checking the orientation of each triple is enough; we need not build a hull.
>
> At vertex $i$ compute $\overrightarrow{p_i p_{i+1}}\times \overrightarrow{p_i p_{i+2}}$. A nonzero cross that disagrees in sign with the previous nonzero cross is a reflex turn. A zero cross (collinear) leaves the remembered direction unchanged.
>
> Indices wrap modulo $n$. Comparing signs only when a real turn occurs keeps collinear vertices from failing the test.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入顶点数组 points"]) --> A["初始化前次非零转向符号 prevSign = 0"]
    A --> B["枚举连续三个顶点 p1 p2 p3 并计算向量叉积 cross"]
    B --> C{"cross 等于 0?"}
    C -->|"是"| B
    C -->|"否"| D{"prevSign ≠ 0 且与 cross 异号?"}
    D -->|"是"| Z(["出现凹角返回 false"])
    D -->|"否"| E["更新 prevSign = cross 符号后继续"]
    E --> B
    B -->|"全部顶点同向"| F(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[469 Convex Polygon.js](./469%20Convex%20Polygon.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convex-polygon/description/
 */

/**
 * @param {number[][]} points
 * @return {boolean}
 */
var isConvex = function(points) {
  const n = points.length;
  let prevSign = 0;

  for (let i = 0; i < n; i++) {
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const dx1 = p2[0] - p1[0];
    const dy1 = p2[1] - p1[1];
    const dx2 = p3[0] - p2[0];
    const dy2 = p3[1] - p2[1];
    const crossProduct = dx1 * dy2 - dy1 * dx2;
    const currentSign = Math.sign(crossProduct);

    if (currentSign !== 0) {
      if (prevSign !== 0 && currentSign !== prevSign) {
        return false;
      }
      prevSign = currentSign;
    }
  }

  return true;
};
```

### Go

> 源码：[469 Convex Polygon.go](./469%20Convex%20Polygon.go)

```go
// @desc see:https://leetcode.com/problems/convex-polygon/description/

func isConvex(points [][]int) bool {
	n := len(points)
	pre, cur := 0, 0
	for i := range points {
		x1 := points[(i+1)%n][0] - points[i][0]
		y1 := points[(i+1)%n][1] - points[i][1]
		x2 := points[(i+2)%n][0] - points[i][0]
		y2 := points[(i+2)%n][1] - points[i][1]
		cur = x1*y2 - x2*y1
		if cur != 0 {
			if cur*pre < 0 {
				return false
			}
			pre = cur
		}
	}
	return true
}
```

### Rust

> 源码：[469 Convex Polygon.rs](./469%20Convex%20Polygon.rs)

```rust
// @desc see:https://leetcode.com/problems/convex-polygon/description/

impl Solution {
    pub fn is_convex(points: Vec<Vec<i32>>) -> bool {
        let n = points.len();
        let mut positive = 0;
        let mut negative = 0;
        for i in 0..n {
            let sign = Self::cross(&points[i], &points[(i + 1) % n], &points[(i + 2) % n]);
            if sign >= 0 {
                positive += 1;
            }
            if sign <= 0 {
                negative += 1;
            }
        }
        positive == n || negative == n
    }

    fn cross(a: &[i32], b: &[i32], c: &[i32]) -> i32 {
        (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #469](https://leetcode.cn/problems/convex-polygon/description/) · [LeetCode #469](https://leetcode.com/problems/convex-polygon/description/)。
