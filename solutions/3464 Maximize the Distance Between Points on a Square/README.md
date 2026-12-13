# [3464. 正方形上的点之间的最大距离 (Maximize the Distance Between Points on a Square)](https://leetcode.cn/problems/maximize-the-distance-between-points-on-a-square/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-the-distance-between-points-on-a-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/description/) | 源码：[JavaScript](./3464%20Maximize%20the%20Distance%20Between%20Points%20on%20a%20Square.js) · [Go](./3464%20Maximize%20the%20Distance%20Between%20Points%20on%20a%20Square.go) · [Rust](./3464%20Maximize%20the%20Distance%20Between%20Points%20on%20a%20Square.rs)

## 题目描述

<p>给你一个整数 <code><font face="monospace">side</font></code>，表示一个正方形的边长，正方形的四个角分别位于笛卡尔平面的&nbsp;<code>(0, 0)</code>&nbsp;，<code>(0, side)</code>&nbsp;，<code>(side, 0)</code> 和 <code>(side, side)</code>&nbsp;处。</p>

<p>同时给你一个&nbsp;<strong>正整数</strong> <code>k</code> 和一个二维整数数组 <code>points</code>，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示一个点在正方形<strong>边界</strong>上的坐标。</p>

<p>你需要从 <code>points</code> 中选择 <code>k</code> 个元素，使得任意两个点之间的&nbsp;<strong>最小&nbsp;</strong>曼哈顿距离&nbsp;<strong>最大化&nbsp;</strong>。</p>

<p>返回选定的 <code>k</code> 个点之间的&nbsp;<strong>最小&nbsp;</strong>曼哈顿距离的 <strong>最大</strong>&nbsp;可能值。</p>

<p>两个点 <code>(x<sub>i</sub>, y<sub>i</sub>)</code> 和 <code>(x<sub>j</sub>, y<sub>j</sub>)</code> 之间的曼哈顿距离为&nbsp;<code>|x<sub>i</sub> - x<sub>j</sub>| + |y<sub>i</sub> - y<sub>j</sub>|</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">side = 2, points = [[0,2],[2,0],[2,2],[0,0]], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1740269079-gtqSpE-4080_example0_revised.png" style="width: 200px; height: 200px;" /></p>

<p>选择所有四个点。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">side = 2, points = [[0,0],[1,2],[2,0],[2,2],[2,1]], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1740269089-KXdOVN-4080_example1_revised.png" style="width: 211px; height: 200px;" /></p>

<p>选择点 <code>(0, 0)</code>&nbsp;，<code>(2, 0)</code> ，<code>(2, 2)</code> 和 <code>(2, 1)</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">side = 2, points = [[0,0],[0,1],[0,2],[1,2],[2,0],[2,2],[2,1]], k = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1740269096-PNkeev-4080_example2_revised.png" style="width: 200px; height: 200px;" /></p>

<p>选择点 <code>(0, 0)</code>&nbsp;，<code>(0, 1)</code>&nbsp;，<code>(0, 2)</code>&nbsp;，<code>(1, 2)</code> 和 <code>(2, 2)</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= side &lt;= 10<sup>9</sup></code></li>
	<li><code>4 &lt;= points.length &lt;= min(4 * side, 15 * 10<sup>3</sup>)</code></li>
	<li><code>points[i] == [x<sub>i</sub>, y<sub>i</sub>]</code></li>
	<li>输入产生方式如下：
	<ul>
		<li><code>points[i]</code> 位于正方形的边界上。</li>
		<li>所有 <code>points[i]</code> 都 <strong>互不相同</strong> 。</li>
	</ul>
	</li>
	<li><code>4 &lt;= k &lt;= min(25, points.length)</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分答案 + 坐标映射 + 贪心

> **思考**
>
> 在正方形边界上选 $k$ 个点，最大化两两相邻（含首尾）的最小弧长。边长很大，点至多 $1.5\times 10^4$， $k\le 25$。
>
> 最小化最大值的对偶适合二分。把边界展开成周长为 $4\cdot\textit{side}$ 的环，距离变成一维差。
>
> 对候选距离 $lo$，枚举起点并贪心二分跳 $k-1$ 次，同时限制终点不超过 $\textit{start}+4\textit{side}-lo$，保证闭环。可行则升高 $lo$。

由于题目要求最大化最小距离，我们可以通过二分答案的方式来寻找最优解。

首先，为了简化逻辑，我们将正方形边界上的二维坐标 $(x, y)$ 映射到一维数轴 $[0, 4 \times \textit{side})$ 上。映射规则如下：

- 若 $x = 0$，映射值为 $y$；
- 若 $y = \textit{side}$，映射值为 $\textit{side} + x$；
- 若 $x = \textit{side}$，映射值为 $3 \times \textit{side} - y$；
- 否则，映射值为 $4 \times \textit{side} - x$。

映射后，将所有坐标点排序得到数组 $\textit{nums}$。由于是在正方形周长上选取点，这本质上是一个环形问题。

在二分过程中，对于给定的最小距离 $lo$，我们通过 $\textit{check}$ 函数验证其可行性：

- 遍历 $\textit{nums}$ 中的每个点作为第一个点 $\textit{start}$。
- 限制选点范围的终点为 $\textit{end} = \textit{start} + 4 \times \textit{side} - lo$，确保选出的最后一个点回到起点 $\textit{start}$ 的环绕距离也至少为 $lo$。
- 随后贪心地进行 $k-1$ 次跳转，每次利用二分查找快速定位下一个距离当前位置至少为 $lo$ 的点。
- 如果能在满足 $\textit{end}$ 限制的情况下选够 $k$ 个点，则该距离 $lo$ 可行。

时间复杂度 $O(n^2 \log(\textit{side}) \log n)$，空间复杂度 $O(n)$。其中 $n$ 为点集 $\textit{points}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search + Coordinate Mapping + Greedy

> **Thinking**
>
> We pick $k$ points on the square boundary and maximize the minimum adjacent arc, including the wrap-around. The side is huge, there are at most $1.5\times 10^4$ points, and $k\le 25$.
>
> Maximizing a minimum is a binary search. Unfolding the boundary to a circle of length $4\cdot\textit{side}$ turns distances into one-dimensional gaps.
>
> For a candidate $lo$ we try each start and greedily jump $k-1$ times by binary search, keeping the last point at most $\textit{start}+4\textit{side}-lo$ so the cycle closes. Feasibility raises $lo$.

Since the problem asks to maximize the minimum distance, we can use binary search on the answer to find the optimal solution.

First, to simplify the logic, we map the 2D coordinates $(x, y)$ on the square's boundary to a 1D axis $[0, 4 \times \textit{side})$. The mapping rules are as follows:

- If $x = 0$, the mapped value is $y$;
- If $y = \textit{side}$, the mapped value is $\textit{side} + x$;
- If $x = \textit{side}$, the mapped value is $3 \times \textit{side} - y$;
- Otherwise, the mapped value is $4 \times \textit{side} - x$.

After mapping, sort all the points to obtain the array $\textit{nums}$. Since the points are selected on the perimeter of the square, this is essentially a circular (ring) problem.

During the binary search, for a given minimum distance $lo$, we use a $\textit{check}$ function to verify its feasibility:

- Iterate through each point in $\textit{nums}$ as the starting point $\textit{start}$.
- The endpoint for selecting points is $\textit{end} = \textit{start} + 4 \times \textit{side} - lo$, ensuring that the wrap-around distance from the last selected point back to $\textit{start}$ is at least $lo$.
- Then, greedily perform $k-1$ jumps, each time using binary search to quickly locate the next point that is at least $lo$ away from the current position.
- If it is possible to select $k$ points within the $\textit{end}$ limit, then the distance $lo$ is feasible.

The time complexity is $O(n^2 \log(\textit{side}) \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{points}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 squareSide、坐标与 k"]) --> A["将正方形边界顺时针展开为周长 4×side 一维有序点"]
    A --> B["二分最小相邻间距 mid"]
    B --> C["枚举起点并在有序数组贪心二分跳跃 k-1 次"]
    C --> D{"跳完 k 点且尾首环距 ≥ mid?"}
    D -->|"是"| E["方案可行，上调下界 l = mid"]
    D -->|"否"| F["不可行，下调上界 r = mid - 1"]
    E --> B
    F --> B
    B -->|"二分结束"| Z(["返回最大距离"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3464 Maximize the Distance Between Points on a Square.js](./3464%20Maximize%20the%20Distance%20Between%20Points%20on%20a%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/description/
 */

/**
 * @param {number} squareSide
 * @param {number[][]} coordinates
 * @param {number} pointsToPlace
 * @return {number}
 */
var maxDistance = function(squareSide, coordinates, pointsToPlace) {
  const pointCount = coordinates.length;
  const positions = new Array(pointCount);

  for (let i = 0; i < pointCount; i++) {
    const [x, y] = coordinates[i];
    positions[i] = y === 0 ? x : x === squareSide
      ? squareSide + y
      : y === squareSide
        ? 2 * squareSide + (squareSide - x)
        : 3 * squareSide + (squareSide - y);
  }
  positions.sort((a, b) => a - b);

  const perimeter = 4 * squareSide;
  const extendedPositions = new Array(pointCount * 2);
  for (let i = 0; i < pointCount; i++) {
    extendedPositions[i] = positions[i];
    extendedPositions[i + pointCount] = positions[i] + perimeter;
  }

  let result = 0;
  let maxDistance = 2 * squareSide;
  while (result < maxDistance) {
    const midDistance = Math.floor((result + maxDistance + 1) / 2);
    if (canPlaceAtDistance(midDistance)) result = midDistance;
    else maxDistance = midDistance - 1;
  }
  return result;

  function canPlaceAtDistance(distance) {
    for (let start = 0; start < pointCount; start++) {
      let current = start;
      let lastPos = extendedPositions[start];
      const limit = start + pointCount;
      let valid = true;

      for (let placed = 1; placed < pointsToPlace; placed++) {
        const nextTarget = lastPos + distance;
        let left = current + 1;
        let right = limit;

        while (left < right) {
          const mid = Math.floor((left + right) / 2);
          if (extendedPositions[mid] < nextTarget) left = mid + 1;
          else right = mid;
        }

        if (left === limit) {
          valid = false;
          break;
        }
        current = left;
        lastPos = extendedPositions[current];
      }

      if (valid && extendedPositions[start] + perimeter - lastPos >= distance) {
        return true;
      }
    }
    return false;
  }
};
```

### Go

> 源码：[3464 Maximize the Distance Between Points on a Square.go](./3464%20Maximize%20the%20Distance%20Between%20Points%20on%20a%20Square.go)

```go
// @desc see:https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/description/

func maxDistance(side int, points [][]int, k int) int {
	nums := make([]int64, 0, len(points))
	for _, p := range points {
		x, y := int64(p[0]), int64(p[1])
		s := int64(side)
		if x == 0 {
			nums = append(nums, y)
		} else if y == s {
			nums = append(nums, s+x)
		} else if x == s {
			nums = append(nums, s*3-y)
		} else {
			nums = append(nums, s*4-x)
		}
	}
	sort.Slice(nums, func(i, j int) bool {
		return nums[i] < nums[j]
	})

	check := func(lo int) bool {
		total := int64(side) * 4
		l64 := int64(lo)
		for _, start := range nums {
			end := start + total - l64
			cur := start
			ok := true
			for i := 0; i < k-1; i++ {
				target := cur + l64
				idx := sort.Search(len(nums), func(i int) bool {
					return nums[i] >= target
				})
				if idx == len(nums) || nums[idx] > end {
					ok = false
					break
				}
				cur = nums[idx]
			}
			if ok {
				return true
			}
		}
		return false
	}

	l, r := 1, side
	for l < r {
		mid := (l + r + 1) >> 1
		if check(mid) {
			l = mid
		} else {
			r = mid - 1
		}
	}
	return l
}
```

### Rust

> 源码：[3464 Maximize the Distance Between Points on a Square.rs](./3464%20Maximize%20the%20Distance%20Between%20Points%20on%20a%20Square.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/description/

impl Solution {
    pub fn max_distance(side: i32, points: Vec<Vec<i32>>, k: i32) -> i32 {
        let s = side as i64;
        let mut nums = Vec::with_capacity(points.len());
        for p in &points {
            let (x, y) = (p[0] as i64, p[1] as i64);
            if x == 0 {
                nums.push(y);
            } else if y == s {
                nums.push(s + x);
            } else if x == s {
                nums.push(s * 3 - y);
            } else {
                nums.push(s * 4 - x);
            }
        }
        nums.sort_unstable();

        let total = s * 4;
        let check = |lo: i32| -> bool {
            let l64 = lo as i64;
            for &start in &nums {
                let end = start + total - l64;
                let mut cur = start;
                let mut ok = true;
                for _ in 0..k - 1 {
                    let target = cur + l64;
                    let idx = nums.partition_point(|&v| v < target);
                    if idx == nums.len() || nums[idx] > end {
                        ok = false;
                        break;
                    }
                    cur = nums[idx];
                }
                if ok {
                    return true;
                }
            }
            false
        };

        let (mut l, mut r) = (1, side);
        while l < r {
            let mid = l + (r - l + 1) / 2;
            if check(mid) {
                l = mid;
            } else {
                r = mid - 1;
            }
        }
        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3464](https://leetcode.cn/problems/maximize-the-distance-between-points-on-a-square/description/) · [LeetCode #3464](https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/description/)。
