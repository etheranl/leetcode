# [3288. 最长上升路径的长度 (Length of the Longest Increasing Path)](https://leetcode.cn/problems/length-of-the-longest-increasing-path/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/length-of-the-longest-increasing-path/description/) · [LeetCode 英文题面](https://leetcode.com/problems/length-of-the-longest-increasing-path/description/) | 源码：[JavaScript](./3288%20Length%20of%20the%20Longest%20Increasing%20Path.js) · [Go](./3288%20Length%20of%20the%20Longest%20Increasing%20Path.go) · [Rust](./3288%20Length%20of%20the%20Longest%20Increasing%20Path.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的二维整数数组&nbsp;<code>coordinates</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，其中&nbsp;<code>0 &lt;= k &lt; n</code>&nbsp;。</p>

<p><code>coordinates[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;表示二维平面里一个点&nbsp;<code>(x<sub>i</sub>, y<sub>i</sub>)</code>&nbsp;。</p>

<p>如果一个点序列&nbsp;<code>(x<sub>1</sub>, y<sub>1</sub>)</code>, <code>(x<sub>2</sub>, y<sub>2</sub>)</code>, <code>(x<sub>3</sub>, y<sub>3</sub>)</code>, ..., <code>(x<sub>m</sub>, y<sub>m</sub>)</code>&nbsp;满足以下条件，那么我们称它是一个长度为 <code>m</code>&nbsp;的 <strong>上升序列</strong>&nbsp;：</p>

<ul>
	<li>对于所有满足&nbsp;<code>1 &lt;= i &lt; m</code> 的&nbsp;<code>i</code>&nbsp;都有&nbsp;<code>x<sub>i</sub> &lt; x<sub>i + 1</sub></code>&nbsp;且&nbsp;<code>y<sub>i</sub> &lt; y<sub>i + 1</sub></code>&nbsp;。</li>
	<li>对于所有&nbsp;<code>1 &lt;= i &lt;= m</code>&nbsp;的&nbsp;<code>i</code>&nbsp;对应的点&nbsp;<code>(x<sub>i</sub>, y<sub>i</sub>)</code>&nbsp;都在给定的坐标数组里。</li>
</ul>

<p>请你返回包含坐标 <code>coordinates[k]</code>&nbsp;的 <strong>最长上升路径</strong>&nbsp;的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>coordinates = [[3,1],[2,2],[4,1],[0,0],[5,3]], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p><code>(0, 0)</code>&nbsp;，<code>(2, 2)</code>&nbsp;，<code>(5, 3)</code><!-- notionvc: 082cee9e-4ce5-4ede-a09d-57001a72141d -->&nbsp;是包含坐标 <code>(2, 2)</code>&nbsp;的最长上升路径。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>coordinates = [[2,1],[7,0],[5,6]], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p><code>(2, 1)</code>&nbsp;，<code>(5, 6)</code>&nbsp;是包含坐标 <code>(5, 6)</code>&nbsp;的最长上升路径。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == coordinates.length &lt;= 10<sup>5</sup></code></li>
	<li><code>coordinates[i].length == 2</code></li>
	<li><code>0 &lt;= coordinates[i][0], coordinates[i][1] &lt;= 10<sup>9</sup></code></li>
	<li><code>coordinates</code>&nbsp;中的元素 <strong>互不相同</strong>&nbsp;。<!-- notionvc: 6e412fc2-f9dd-4ba2-b796-5e802a2b305a --><!-- notionvc: c2cf5618-fe99-4909-9b4c-e6b068be22a6 --></li>
	<li><code>0 &lt;= k &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 二维点要严格 $x$、 $y$ 都递增，且必须经过给定点 $k$。 $n\le 10^5$，对点做 $O(n^2)$ 的 LIS 不可行。路径是「 $k$ 左侧的 LIS」加「 $k$ 右侧的 LIS」减一。
>
> 按 $x$ 排序、 $y$ 用树状数组或二分维护 LIS；左侧只看严格小于 $k$ 的点，右侧只看严格大于 $k$ 的点。题面暂无实现代码，思考依此拆成两段二维 LIS。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Points must increase in both $x$ and $y$ and the path must contain $\textit{coordinates}[k]$. $n\le 10^5$ forbids an $O(n^2)$ LIS. The answer is the LIS to the left of $k$ plus the LIS to the right, minus one.
>
> Sort by $x$ and maintain LIS on $y$ with a Fenwick tree or binary search; the left side only uses points strictly below $k$, the right side strictly above. There is no implementation in the tree yet; the reasoning is this split two-dimensional LIS.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 coordinates 与必经点下标 k"]) --> A["与 (tx, ty) 比较，划分左下集合 left 与右上集合 right"]
    A --> B["left 与 right 分别按 x 升序、y 降序排序"]
    B --> C["分别对两集合的 y 序列求二分最长上升子序列 LIS"]
    C --> D["将两段 LIS 长度相加并包含必经点 k (+1)"]
    D --> Z(["返回经过点 k 的最长上升路径长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3288 Length of the Longest Increasing Path.js](./3288%20Length%20of%20the%20Longest%20Increasing%20Path.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/length-of-the-longest-increasing-path/description/
 */

/**
 * @param {number[][]} coordinates
 * @param {number} k
 * @return {number}
 */
var maxPathLength = function(coordinates, k) {
  const tx = coordinates[k][0];
  const ty = coordinates[k][1];
  const left = [];
  const right = [];
  for (let i = 0; i < coordinates.length; i++) {
    const p = coordinates[i];
    if (p[0] < tx && p[1] < ty) {
      left.push(p);
    } else if (p[0] > tx && p[1] > ty) {
      right.push(p);
    }
  }

  const cmp = (a, b) => (a[0] !== b[0] ? a[0] - b[0] : b[1] - a[1]);
  left.sort(cmp);
  right.sort(cmp);

  function lis(pts) {
    const tails = [];
    for (let i = 0; i < pts.length; i++) {
      const y = pts[i][1];
      let lo = 0;
      let hi = tails.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (tails[mid] < y) lo = mid + 1;
        else hi = mid;
      }
      if (lo === tails.length) tails.push(y);
      else tails[lo] = y;
    }
    return tails.length;
  }

  return lis(left) + 1 + lis(right);
};
```

### Go

> 源码：[3288 Length of the Longest Increasing Path.go](./3288%20Length%20of%20the%20Longest%20Increasing%20Path.go)

```go
// @desc see:https://leetcode.com/problems/length-of-the-longest-increasing-path/description/

import (
	"cmp"
	"slices"
	"sort"
)
func maxPathLength(coordinates [][]int, k int) int {
	kx, ky := coordinates[k][0], coordinates[k][1]
	slices.SortFunc(coordinates, func(a, b []int) int { return cmp.Or(a[0]-b[0], b[1]-a[1]) })

	g := []int{}
	for _, p := range coordinates {
		x, y := p[0], p[1]
		if x < kx && y < ky || x > kx && y > ky {
			j := sort.SearchInts(g, y)
			if j < len(g) {
				g[j] = y
			} else {
				g = append(g, y)
			}
		}
	}
	return len(g) + 1 // 算上 coordinates[k]
}
```

### Rust

> 源码：[3288 Length of the Longest Increasing Path.rs](./3288%20Length%20of%20the%20Longest%20Increasing%20Path.rs)

```rust
// @desc see:https://leetcode.com/problems/length-of-the-longest-increasing-path/description/

impl Solution {
    pub fn max_path_length(mut coordinates: Vec<Vec<i32>>, k: i32) -> i32 {
        let k = k as usize;
        let (kx, ky) = (coordinates[k][0], coordinates[k][1]);
        coordinates.sort_unstable_by(|a, b| a[0].cmp(&b[0]).then_with(|| b[1].cmp(&a[1])));

        let mut g: Vec<i32> = Vec::new();
        for p in coordinates {
            let (x, y) = (p[0], p[1]);
            if (x < kx && y < ky) || (x > kx && y > ky) {
                let j = g.partition_point(|&v| v < y);
                if j < g.len() {
                    g[j] = y;
                } else {
                    g.push(y);
                }
            }
        }
        (g.len() + 1) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3288](https://leetcode.cn/problems/length-of-the-longest-increasing-path/description/) · [LeetCode #3288](https://leetcode.com/problems/length-of-the-longest-increasing-path/description/)。
