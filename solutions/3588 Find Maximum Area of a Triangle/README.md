# [3588. 找到最大三角形面积 (Find Maximum Area of a Triangle)](https://leetcode.cn/problems/find-maximum-area-of-a-triangle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`几何`、`数组`、`哈希表`、`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/find-maximum-area-of-a-triangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-maximum-area-of-a-triangle/description/) | 源码：[JavaScript](./3588%20Find%20Maximum%20Area%20of%20a%20Triangle.js) · [Go](./3588%20Find%20Maximum%20Area%20of%20a%20Triangle.go) · [Rust](./3588%20Find%20Maximum%20Area%20of%20a%20Triangle.rs)

## 题目描述

<p>给你一个二维数组 <code>coords</code>，大小为 <code>n x 2</code>，表示一个无限笛卡尔平面上 <code>n</code> 个点的坐标。</p>

<p>找出一个 <strong>最大</strong>&nbsp;三角形的 <strong>两倍&nbsp;</strong>面积，其中三角形的三个顶点来自 <code>coords</code> 中的任意三个点，并且该三角形至少有一条边与 x 轴或 y 轴平行。严格地说，如果该三角形的最大面积为 <code>A</code>，则返回 <code>2 * A</code>。</p>

<p>如果不存在这样的三角形，返回 -1。</p>

<p><strong>注意</strong>，三角形的面积 <strong>不能</strong> 为零。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">coords = [[1,1],[1,2],[3,2],[3,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3588.Find%20Maximum%20Area%20of%20a%20Triangle/images/image-20250420010047-1.png" style="width: 300px; height: 289px;" /></p>

<p>图中的三角形的底边为 1，高为 2。因此，它的面积为 <code>1/2 * 底边 * 高 = 1</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">coords = [[1,1],[2,2],[3,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>唯一可能的三角形的顶点是 <code>(1, 1)</code>、<code>(2, 2)</code> 和 <code>(3, 3)</code>。它的任意边都不与 x 轴或 y 轴平行。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == coords.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= coords[i][0], coords[i][1] &lt;= 10<sup>6</sup></code></li>
	<li>所有 <code>coords[i]</code> 都是 <strong>唯一</strong> 的。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 哈希表

> **思考**
>
> 三角形须有一边平行于坐标轴，面积的两倍是底乘高。枚举竖直底边：同一 $x$ 上最大最小 $y$ 之差为底，高为该 $x$ 到全局最左或最右 $x$ 的水平距离。
>
> 用哈希表维护每个 $x$ 的 $y$ 最值。交换坐标后再算一遍，覆盖水平底边。面积为 $0$ 则返回 $-1$。

题目要求三角形的两倍面积，因此我们可以直接计算三角形的底边和高的乘积。

又因为三角形至少有一条边与 $x$ 轴或 $y$ 轴平行，我们可以枚举与 $x$ 轴平行的边，计算所有可能的三角形的两倍面积，然后将 $\textit{coords}$ 横纵坐标交换后，重复上述过程，计算与 $y$ 轴平行的边的所有可能的三角形的两倍面积。

因此，我们设计一个函数 $\textit{calc}$ 来计算与 $y$轴平行的边的所有可能的三角形的两倍面积。

我们用两个哈希表 $f$ 和 $g$ 来记录每个横坐标对应的最小纵坐标和最大纵坐标。然后我们遍历 $\textit{coords}$，更新哈希表 $f$ 和 $g$，同时记录横坐标的最小值和最大值。最后，我们遍历哈希表 $f$，计算每个横坐标对应的三角形的两倍面积，并更新答案。

在主函数中，我们先调用 $\textit{calc}$ 函数计算与 $y$ 轴平行的边的所有可能的三角形的两倍面积，然后将 $\textit{coords}$ 横纵坐标交换后，重复上述过程，计算与 $x$ 轴平行的边的所有可能的三角形的两倍面积。最后返回答案，如果答案为 0，则返回 -1。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是 $\textit{coords}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Hash Map

> **Thinking**
>
> One side must be axis-aligned; twice the area is base times height. For a vertical base, the span of $y$ at a fixed $x$ is the base, and the height is the horizontal distance to the global minimum or maximum $x$.
>
> Hash maps store the $y$ extrema per $x$. Swap coordinates and repeat for horizontal bases. Return $-1$ when the area stays $0$.

The problem asks for twice the area of the triangle, so we can directly calculate the product of the base and height of the triangle.

Since the triangle must have at least one side parallel to the $x$-axis or $y$-axis, we can enumerate sides parallel to the $x$-axis and calculate the double area for all possible triangles, then swap the coordinates in $\textit{coords}$ and repeat the process to calculate the double area for triangles with sides parallel to the $y$-axis.

Therefore, we design a function $\textit{calc}$ to calculate the double area for all possible triangles with sides parallel to the $y$-axis.

We use two hash maps $f$ and $g$ to record the minimum and maximum $y$-coordinates for each $x$-coordinate. Then we iterate through $\textit{coords}$, updating $f$ and $g$, and also record the minimum and maximum $x$-coordinates. Finally, we iterate through $f$, calculate the double area for each $x$-coordinate, and update the answer.

In the main function, we first call the $\textit{calc}$ function to calculate the double area for triangles with sides parallel to the $y$-axis, then swap the coordinates in $\textit{coords}$ and repeat the process to calculate the double area for triangles with sides parallel to the $x$-axis. Finally, we return the answer; if the answer is 0, we return -1.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{coords}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维坐标点集 coords"]) --> A["定义 calc 求水平或竖直底边下的最大两倍面积"]
    A --> B["哈希表统计每个 x 的最小 y、最大 y 及全局 x 极值"]
    B --> C["枚举 x 算 (maxY - minY) * max(x - minX, maxX - x)"]
    C --> D["交换所有点的 x, y 坐标再次调用 calc"]
    D --> E{"最大两倍面积 大于 0?"}
    E -->|"是"| Z(["返回最大两倍面积"])
    E -->|"否"| F(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3588 Find Maximum Area of a Triangle.js](./3588%20Find%20Maximum%20Area%20of%20a%20Triangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-maximum-area-of-a-triangle/description/
 */

/**
 * @param {number[][]} coords
 * @return {number}
 */
function maxArea(coords) {
    function calc() {
        let [mn, mx] = [
            Infinity,
            0
        ];
        const f = new Map();
        const g = new Map();
        for (const [x, y] of coords){
            mn = Math.min(mn, x);
            mx = Math.max(mx, x);
            if (f.has(x)) {
                f.set(x, Math.min(f.get(x), y));
                g.set(x, Math.max(g.get(x), y));
            } else {
                f.set(x, y);
                g.set(x, y);
            }
        }
        let ans = 0;
        for (const [x, y] of f){
            const d = g.get(x) - y;
            ans = Math.max(ans, d * Math.max(mx - x, x - mn));
        }
        return ans;
    }
    let ans = calc();
    for (const c of coords){
        [c[0], c[1]] = [
            c[1],
            c[0]
        ];
    }
    ans = Math.max(ans, calc());
    return ans > 0 ? ans : -1;
}
```

### Go

> 源码：[3588 Find Maximum Area of a Triangle.go](./3588%20Find%20Maximum%20Area%20of%20a%20Triangle.go)

```go
// @desc see:https://leetcode.com/problems/find-maximum-area-of-a-triangle/description/

func maxArea(coords [][]int) int64 {
	calc := func() int64 {
		mn, mx := int(1e9), 0
		f := make(map[int]int)
		g := make(map[int]int)
		for _, c := range coords {
			x, y := c[0], c[1]
			mn = min(mn, x)
			mx = max(mx, x)
			if _, ok := f[x]; ok {
				f[x] = min(f[x], y)
				g[x] = max(g[x], y)
			} else {
				f[x] = y
				g[x] = y
			}
		}
		var ans int64
		for x, y := range f {
			d := g[x] - y
			ans = max(ans, int64(d)*int64(max(mx-x, x-mn)))
		}
		return ans
	}

	ans := calc()
	for _, c := range coords {
		c[0], c[1] = c[1], c[0]
	}
	ans = max(ans, calc())
	if ans > 0 {
		return ans
	}
	return -1
}
```

### Rust

> 源码：[3588 Find Maximum Area of a Triangle.rs](./3588%20Find%20Maximum%20Area%20of%20a%20Triangle.rs)

```rust
// @desc see:https://leetcode.com/problems/find-maximum-area-of-a-triangle/description/

use std::collections::HashMap;
use std::mem;

impl Solution {
    fn min_max(mut iter: impl Iterator<Item = u32>) -> Option<(u32, u32)> {
        iter.next().and_then(|mut min| {
            iter.next().map(|mut max| {
                if max < min {
                    mem::swap(&mut min, &mut max);
                }

                while let Some(mut first) = iter.next() {
                    if let Some(mut second) = iter.next() {
                        if second < first {
                            mem::swap(&mut first, &mut second);
                        }

                        if first < min {
                            min = first;
                        }

                        if second > max {
                            max = second;
                        }
                    } else {
                        if first < min {
                            min = first;
                        } else if first > max {
                            max = first;
                        }

                        break;
                    }
                }

                (min, max)
            })
        })
    }

    fn check(buckets: &HashMap<u32, Vec<u32>>) -> Option<u64> {
        Self::min_max(buckets.keys().copied()).and_then(|(major_min, major_max)| {
            buckets
                .iter()
                .filter_map(|(major, minors)| {
                    Self::min_max(minors.iter().copied()).map(|(minor_min, minor_max)| {
                        u64::from(minor_max - minor_min)
                            * u64::from(u32::max(major.abs_diff(major_min), major.abs_diff(major_max)))
                    })
                })
                .max()
        })
    }

    pub fn max_area(coords: Vec<Vec<i32>>) -> i64 {
        let mut buckets = HashMap::<u32, Vec<_>>::new();

        let coords = coords
            .into_iter()
            .map(|coord| {
                let [x, y] = coord.try_into().ok().unwrap();
                let x = x.cast_unsigned();
                let y = y.cast_unsigned();

                buckets
                    .entry(x)
                    .and_modify(|values| values.push(y))
                    .or_insert_with(|| vec![y]);

                (x, y)
            })
            .collect::<Vec<_>>();

        let candidate_1 = Self::check(&buckets);

        let mut recycled = buckets
            .drain()
            .map(|(_, mut values)| {
                values.clear();
                values
            })
            .collect::<Vec<_>>();

        for (x, y) in coords {
            buckets.entry(y).and_modify(|values| values.push(x)).or_insert_with(|| {
                recycled.pop().map_or_else(
                    || vec![x],
                    |mut buffer| {
                        buffer.push(x);

                        buffer
                    },
                )
            });
        }

        let candidate_2 = Self::check(&buckets);

        drop(buckets);

        candidate_1.max(candidate_2).unwrap_or(u64::MAX).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3588](https://leetcode.cn/problems/find-maximum-area-of-a-triangle/description/) · [LeetCode #3588](https://leetcode.com/problems/find-maximum-area-of-a-triangle/description/)。
