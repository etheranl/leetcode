# [587. 安装栅栏 (Erect the Fence)](https://leetcode.cn/problems/erect-the-fence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`凸包`、`多边形`
>
> [力扣中文题面](https://leetcode.cn/problems/erect-the-fence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/erect-the-fence/description/) | 源码：[JavaScript](./587%20Erect%20the%20Fence.js) · [Go](./587%20Erect%20the%20Fence.go) · [Rust](./587%20Erect%20the%20Fence.rs)

## 题目描述

<p>给定一个数组 <code>trees</code>，其中 <code>trees[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示树在花园中的位置。</p>

<p>你被要求用最短长度的绳子把整个花园围起来，因为绳子很贵。只有把&nbsp;<strong>所有的树都围起来</strong>，花园才围得很好。</p>

<p>返回<em>恰好位于围栏周边的树木的坐标</em>。</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/erect2-plane.jpg" style="width: 400px;" /></p>

<pre>
<strong>输入:</strong> points = [[1,1],[2,2],[2,0],[2,4],[3,3],[4,2]]
<strong>输出:</strong> [[1,1],[2,0],[3,3],[2,4],[4,2]]</pre>

<p><strong>示例 2:</strong></p>

<p><img src="./images/erect1-plane.jpg" style="height: 393px; width: 400px;" /></p>

<pre>
<strong>输入:</strong> points = [[1,2],[2,2],[4,2]]
<strong>输出:</strong> [[4,2],[2,2],[1,2]]</pre>

<p>&nbsp;</p>

<p><strong>注意:</strong></p>

<ul>
	<li><code>1 &lt;= points.length &lt;= 3000</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt;= 100</code></li>
	<li>
	<p data-group="1-1">所有给定的点都是&nbsp;<strong>唯一&nbsp;</strong>的。</p>
	</li>
</ul>

## 解题思路（中文）

### 方法一：Andrew 算法

> **思考**
>
> 围栏是点集的凸包。 $n$ 不大时 Jarvis 可以，Andrew 扫描在排序后线性围一圈，更稳。边上的点也要留下，因此叉积用严格 $<0$ 才弹出，共线点保留。
>
> 按坐标排序后先走下凸壳，再用访问标记走上凸壳，避免重复。最后弹出起点。点数少于 $4$ 时全部返回。

原理：

利用夹角，让整个图形保持左转。先将最左边的前两个点加入栈中，每次加入新点时判断是否左拐（叉积大于 0），如果是就将新点直接加入；如果不是，就弹出栈顶，直到左拐，将新点加入栈中。

流程：

1. 将所有点 `(x, y)` 进行排序，以 x 为第一关键字，y 为第二关键字升序排序；
1. 先从左至右维护凸包的下半部分，然后再从右至左维护上半部分；
1. 将第一个点放入栈中，这个点一定时凸包的最左边的点了，是不会清理掉的，然后再将第二个点放入栈中。当栈中元素大于等于 2 的时候，就要判断栈顶元素是否还要保留：
    - 如果新点在栈顶元素和次栈顶元素所组成的直线的逆时针方向上，那么直接将新点加入栈中；
    - 否则，将栈顶元素不断弹出，直至新点的位置出现在栈顶元素与次栈顶元素所在直线的逆时针方向。

这个过程，是从左往右走的，并且得到的凸包是凸壳的下半部分。求上半部分的时候，从右往左遍历。

时间复杂度 $O(n \log n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The fence is the convex hull. Jarvis works for modest $n$; Andrew's monotone chain is linear after sorting. Colinear edge points must stay, so pop only on a strict right turn.
>
> Sort, build the lower hull, then the upper hull while skipping already-used vertices, and drop the duplicated start. Fewer than four points return as-is.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维点集 trees"]) --> A{"点数 ≤ 3?"}
    A -->|"是"| B(["直接返回全部点"])
    A -->|"否"| C["按 x 升序、y 升序排列点集"]
    C --> D["正序扫描用叉积维护下凸壳, 右拐则弹栈"]
    D --> E["逆序扫描维护上凸壳并去除重复起点"]
    E --> Z(["返回凸包顶点集"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[587 Erect the Fence.js](./587%20Erect%20the%20Fence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/erect-the-fence/description/
 */

/**
 * @param {number[][]} trees
 * @return {number[][]}
 */
var outerTrees = function (trees) {
  if (trees.length <= 3) return trees;
  trees.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const hull = [];
  for (const p of trees) {
    while (hull.length >= 2 && cross(hull[hull.length - 2], hull[hull.length - 1], p) < 0) hull.pop();
    hull.push(p);
  }
  const lowerSize = hull.length;
  for (let i = trees.length - 2; i >= 0; i--) {
    const p = trees[i];
    while (hull.length > lowerSize && cross(hull[hull.length - 2], hull[hull.length - 1], p) < 0) hull.pop();
    hull.push(p);
  }
  return [...new Set(hull)];
};
```

### Go

> 源码：[587 Erect the Fence.go](./587%20Erect%20the%20Fence.go)

```go
// @desc see:https://leetcode.com/problems/erect-the-fence/description/

func outerTrees(trees [][]int) [][]int {
	n := len(trees)
	if n < 4 {
		return trees
	}
	sort.Slice(trees, func(i, j int) bool {
		if trees[i][0] == trees[j][0] {
			return trees[i][1] < trees[j][1]
		}
		return trees[i][0] < trees[j][0]
	})
	cross := func(i, j, k int) int {
		a, b, c := trees[i], trees[j], trees[k]
		return (b[0]-a[0])*(c[1]-b[1]) - (b[1]-a[1])*(c[0]-b[0])
	}
	vis := make([]bool, n)
	stk := []int{0}
	for i := 1; i < n; i++ {
		for len(stk) > 1 && cross(stk[len(stk)-1], stk[len(stk)-2], i) < 0 {
			vis[stk[len(stk)-1]] = false
			stk = stk[:len(stk)-1]
		}
		vis[i] = true
		stk = append(stk, i)
	}
	m := len(stk)
	for i := n - 1; i >= 0; i-- {
		if vis[i] {
			continue
		}
		for len(stk) > m && cross(stk[len(stk)-1], stk[len(stk)-2], i) < 0 {
			stk = stk[:len(stk)-1]
		}
		stk = append(stk, i)
	}
	var ans [][]int
	for i := 0; i < len(stk)-1; i++ {
		ans = append(ans, trees[stk[i]])
	}
	return ans
}
```

### Rust

> 源码：[587 Erect the Fence.rs](./587%20Erect%20the%20Fence.rs)

```rust
// @desc see:https://leetcode.com/problems/erect-the-fence/description/

use std::cmp::Ordering;

impl Solution {
    fn vec_subtract((lhs_x, lhs_y): (i32, i32), (rhs_x, rhs_y): (i32, i32)) -> (i32, i32) {
        (lhs_x - rhs_x, lhs_y - rhs_y)
    }

    fn vec_squared_norm((x, y): (i32, i32)) -> i32 {
        x * x + y * y
    }

    fn compare_vec_direction((lhs_x, lhs_y): (i32, i32), (rhs_x, rhs_y): (i32, i32)) -> Ordering {
        (rhs_x * lhs_y).cmp(&(lhs_x * rhs_y))
    }

    fn sort_points(points: &[Vec<i32>]) -> Option<Vec<(i32, i32)>> {
        let mut points = points
            .iter()
            .map(|p| <(_, _)>::from(<[_; 2]>::try_from(p.as_slice()).ok().unwrap()))
            .collect::<Vec<_>>();

        // Find the left most point of the bottom row.

        let min_index = (0..points.len())
            .min_by_key(|&i| {
                let (x, y) = points[i];

                (y, x)
            })
            .unwrap();

        points.swap(0, min_index);

        //  Sort points by polar angle.

        let p_0 = points[0];

        points[1..].sort_unstable_by(|&lhs, &rhs| {
            let diff_lhs = Self::vec_subtract(lhs, p_0);
            let diff_rhs = Self::vec_subtract(rhs, p_0);

            Self::compare_vec_direction(diff_lhs, diff_rhs)
                .then_with(|| Self::vec_squared_norm(diff_lhs).cmp(&Self::vec_squared_norm(diff_rhs)))
        });

        // Fix point order on the returning direction.

        let last_point = *points.last().unwrap();
        let last_point_vec = Self::vec_subtract(last_point, p_0);

        let i = points[..points.len() - 1].iter().rposition(|&p| {
            Self::compare_vec_direction(Self::vec_subtract(p, p_0), last_point_vec) != Ordering::Equal
        })?;

        points[i + 1..].reverse();

        Some(points)
    }

    pub fn outer_trees(points: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut points = points;

        if points.len() >= 4
            && let Some(sorted_points) = Self::sort_points(&points)
        {
            let (left, right) = sorted_points.split_at(3);
            let mut stack = left.to_vec();

            for &p in right {
                while let Some(&[p_0, p_1]) = stack.get(stack.len().wrapping_sub(2)..) {
                    let d_1 = Self::vec_subtract(p_1, p_0);
                    let d = Self::vec_subtract(p, p_0);

                    if Self::compare_vec_direction(d_1, d) == Ordering::Greater {
                        stack.pop();
                    } else {
                        break;
                    }
                }

                stack.push(p);
            }

            points.truncate(stack.len());

            for (target, point) in points.iter_mut().zip(stack) {
                target.as_mut_slice().copy_from_slice(&<[_; 2]>::from(point));
            }
        }

        points
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #587](https://leetcode.cn/problems/erect-the-fence/description/) · [LeetCode #587](https://leetcode.com/problems/erect-the-fence/description/)。
