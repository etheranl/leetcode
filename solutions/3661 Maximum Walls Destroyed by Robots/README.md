# [3661. 可以被机器人摧毁的最大墙壁数目 (Maximum Walls Destroyed by Robots)](https://leetcode.cn/problems/maximum-walls-destroyed-by-robots/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-walls-destroyed-by-robots/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-walls-destroyed-by-robots/description/) | 源码：[JavaScript](./3661%20Maximum%20Walls%20Destroyed%20by%20Robots.js) · [Go](./3661%20Maximum%20Walls%20Destroyed%20by%20Robots.go) · [Rust](./3661%20Maximum%20Walls%20Destroyed%20by%20Robots.rs)

## 题目描述

<div data-docx-has-block-data="false" data-lark-html-role="root" data-page-id="Rax8d6clvoFeVtx7bzXcvkVynwf">
<div class="old-record-id-Y5dGdSKIMoNTttxGhHLccrpEnaf">一条无限长的直线上分布着一些机器人和墙壁。给你整数数组 <code>robots</code>&nbsp;，<code>distance</code> 和 <code>walls</code>：</div>
</div>

<ul>
	<li><code>robots[i]</code> 是第 <code>i</code>&nbsp;个机器人的位置。</li>
	<li><code>distance[i]</code> 是第 <code>i</code>&nbsp;个机器人的子弹可以行进的&nbsp;<strong>最大&nbsp;</strong>距离。</li>
	<li><code>walls[j]</code> 是第 <code>j</code>&nbsp;堵墙的位置。</li>
</ul>

<p>每个机器人有&nbsp;<strong>一颗&nbsp;</strong>子弹，可以向左或向右发射，最远距离为 <code>distance[i]</code> 米。</p>

<p>子弹会摧毁其射程内路径上的每一堵墙。机器人是固定的障碍物：如果子弹在到达墙壁前击中另一个机器人，它会&nbsp;<strong>立即&nbsp;</strong>在该机器人处停止，无法继续前进。</p>

<p>返回机器人可以摧毁墙壁的&nbsp;<strong>最大&nbsp;</strong>数量。</p>

<p>注意：</p>

<ul>
	<li>墙壁和机器人可能在同一位置；该位置的墙壁可以被该位置的机器人摧毁。</li>
	<li>机器人不会被子弹摧毁。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">robots = [4], distance = [3], walls = [1,10]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>robots[0] = 4</code> 向&nbsp;<strong>左&nbsp;</strong>发射，<code>distance[0] = 3</code>，覆盖范围 <code>[1, 4]</code>，摧毁了 <code>walls[0] = 1</code>。</li>
	<li>因此，答案是 1。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">robots = [10,2], distance = [5,1], walls = [5,2,7]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>robots[0] = 10</code> 向&nbsp;<strong>左&nbsp;</strong>发射，<code>distance[0] = 5</code>，覆盖范围 <code>[5, 10]</code>，摧毁了 <code>walls[0] = 5</code> 和 <code>walls[2] = 7</code>。</li>
	<li><code>robots[1] = 2</code> 向&nbsp;<strong>左&nbsp;</strong>发射，<code>distance[1] = 1</code>，覆盖范围 <code>[1, 2]</code>，摧毁了 <code>walls[1] = 2</code>。</li>
	<li>因此，答案是 3。</li>
</ul>
</div>
<strong class="example">示例 3:</strong>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">robots = [1,2], distance = [100,1], walls = [10]</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p>在这个例子中，只有 <code>robots[0]</code> 能够到达墙壁，但它向&nbsp;<strong>右&nbsp;</strong>的射击被 <code>robots[1]</code> 挡住了，因此答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= robots.length == distance.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= walls.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= robots[i], walls[j] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= distance[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>robots</code> 中的所有值都是 <strong>互不相同&nbsp;</strong>的</li>
	<li><code>walls</code> 中的所有值都是 <strong>互不相同&nbsp;</strong>的</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每个机器人射向左或向右，射程受自身 $\textit{distance}$ 与相邻机器人阻挡。枚举方向为 $2^n$，不可行。
>
> 按位置排序后，第 $i$ 个的选择只与第 $i+1$ 个的方向有关。令 $\textit{dfs}(i,j)$ 为考虑完 $i$ 且下一个方向为 $j$ 时的最大摧毁数。
>
> 向左时左端被上一机器人挡住；向右时右端被下一机器人（及其若向左射出的射程）挡住。墙上二分统计区间内的墙数，记忆化避免重复状态。

我们首先将每个机器人与其射程一起存储在一个数组中，并按照机器人的位置进行排序。同时，我们对墙壁的位置进行排序。接下来，我们使用深度优先搜索（DFS）来计算每个机器人可以摧毁的墙壁数量，并使用记忆化搜索来避免重复计算。

我们设计一个函数 $\textit{dfs}(i, j)$，其中 $i$ 表示当前考虑的机器人索引，而 $j$ 表示下一个机器人的发射方向（0 表示左，1 表示右）的时候，所能摧毁的墙壁数量。答案为 $\textit{dfs}(n - 1, 1)$，边界状态下的 $j$ 可以取 0 或 1。

函数 $\textit{dfs}(i, j)$ 的执行逻辑如下：

如果 $i \lt 0$，表示所有机器人都已经考虑过，返回 0。

否则，对于当前机器人，有两种发射方向可供选择。

如果选择**向左**发射，我们需要计算左侧的射程范围 $[\textit{left}, \textit{robot}[i][0]]$，并通过二分查找，计算此范围内可以摧毁的墙壁数量。这种情况下一共可以摧毁 $\textit{dfs}(i - 1, 0) + \textit{count}$ 墙壁，其中 $\textit{count}$ 是当前机器人向左发射时摧毁的墙壁数量。

如果选择**向右**发射，我们需要计算右侧的射程范围 $[\textit{robot}[i][0], \textit{right}]$，并通过二分查找，计算此范围内可以摧毁的墙壁数量。这种情况下一共可以摧毁 $\textit{dfs}(i - 1, 1) + \textit{count}$ 墙壁，其中 $\textit{count}$ 是当前机器人向右发射时摧毁的墙壁数量。

函数的返回值为两种发射方向所能摧毁墙壁数量的最大值。

时间复杂度 $O(n \log n + m \log m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是机器人和墙壁的数量。

## Solution Explanation (English)

### Solution 1: Memoized Search

> **Thinking**
>
> Each robot fires left or right, clipped by its $\textit{distance}$ and by neighbors. $2^n$ assignments are impossible.
>
> After sorting by position, robot $i$'s choice depends only on robot $i+1$'s direction. $\textit{dfs}(i,j)$ is the best destruction after deciding $i$ with the next direction equal to $j$.
>
> A left shot is blocked by the previous robot; a right shot is blocked by the next robot and, if that one also fires left, by its range. Binary search counts walls in the surviving interval; memoization removes duplicate states.

We first store each robot with its range in an array and sort them by robot position. We also sort the wall positions. Next, we use depth-first search (DFS) to calculate the number of walls each robot can destroy, and use memoized search to avoid redundant calculations.

We design a function $\textit{dfs}(i, j)$, where $i$ represents the index of the current robot being considered, and $j$ represents the firing direction of the next robot (0 for left, 1 for right), and returns the number of walls that can be destroyed. The answer is $\textit{dfs}(n - 1, 1)$, where $j$ can be 0 or 1 in the boundary state.

The execution logic of function $\textit{dfs}(i, j)$ is as follows:

If $i \lt 0$, it means all robots have been considered, return 0.

Otherwise, for the current robot, there are two firing directions to choose from.

If choosing to fire **left**, we need to calculate the left range $[\textit{left}, \textit{robot}[i][0]]$, and use binary search to calculate the number of walls that can be destroyed in this range. In this case, a total of $\textit{dfs}(i - 1, 0) + \textit{count}$ walls can be destroyed, where $\textit{count}$ is the number of walls destroyed when the current robot fires left.

If choosing to fire **right**, we need to calculate the right range $[\textit{robot}[i][0], \textit{right}]$, and use binary search to calculate the number of walls that can be destroyed in this range. In this case, a total of $\textit{dfs}(i - 1, 1) + \textit{count}$ walls can be destroyed, where $\textit{count}$ is the number of walls destroyed when the current robot fires right.

The return value of the function is the maximum number of walls that can be destroyed by the two firing directions.

The time complexity is $O(n \log n + m \log m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the numbers of robots and walls respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 robots, distance, walls"]) --> A["将机器人按位置升序排序并排序 walls"]
    A --> B["定义记忆化搜索 dfs(i, j): 下一个方向为 j"]
    B --> C["计算机器人 i 向左射出受前一个阻挡的区间"]
    C --> D["计算机器人 i 向右射出受下一个及方向 j 阻挡的区间"]
    D --> E["在 walls 上二分统计两区间墙数并转移"]
    E --> Z(["返回 dfs(n - 1, 0) 最大摧毁墙数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3661 Maximum Walls Destroyed by Robots.js](./3661%20Maximum%20Walls%20Destroyed%20by%20Robots.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-walls-destroyed-by-robots/description/
 */

/**
 * @param {number[]} robots
 * @param {number[]} distance
 * @param {number[]} walls
 * @return {number}
 */
function maxWalls(robots, distance, walls) {
    const n = robots.length;
    const arr = robots.map((r, i)=>[
            r,
            distance[i]
        ]);
    _sortBy(arr, (p)=>p[0]).forEach((p, i)=>arr[i] = p);
    walls.sort((a, b)=>a - b);
    const f = Array.from({
        length: n
    }, ()=>Array(2).fill(-1));
    function dfs(i, j) {
        if (i < 0) {
            return 0;
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        let left = arr[i][0] - arr[i][1];
        if (i > 0) left = Math.max(left, arr[i - 1][0] + 1);
        let l = _sortedIndex(walls, left);
        let r = _sortedIndex(walls, arr[i][0] + 1);
        let ans = dfs(i - 1, 0) + (r - l);
        let right = arr[i][0] + arr[i][1];
        if (i + 1 < n) {
            if (j === 0) {
                right = Math.min(right, arr[i + 1][0] - arr[i + 1][1] - 1);
            } else {
                right = Math.min(right, arr[i + 1][0] - 1);
            }
        }
        l = _sortedIndex(walls, arr[i][0]);
        r = _sortedIndex(walls, right + 1);
        ans = Math.max(ans, dfs(i - 1, 1) + (r - l));
        f[i][j] = ans;
        return ans;
    }
    return dfs(n - 1, 1);
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
function _sortBy(a, fn) { return a.slice().sort((x, y) => { const vx = fn ? fn(x) : x, vy = fn ? fn(y) : y; return vx < vy ? -1 : vx > vy ? 1 : 0; }); }
```

### Go

> 源码：[3661 Maximum Walls Destroyed by Robots.go](./3661%20Maximum%20Walls%20Destroyed%20by%20Robots.go)

```go
// @desc see:https://leetcode.com/problems/maximum-walls-destroyed-by-robots/description/

func maxWalls(robots []int, distance []int, walls []int) int {
	type pair struct {
		x, d int
	}
	n := len(robots)
	arr := make([]pair, n)
	for i := 0; i < n; i++ {
		arr[i] = pair{robots[i], distance[i]}
	}
	sort.Slice(arr, func(i, j int) bool {
		return arr[i].x < arr[j].x
	})
	sort.Ints(walls)

	f := make(map[[2]int]int)

	var dfs func(int, int) int
	dfs = func(i, j int) int {
		if i < 0 {
			return 0
		}
		key := [2]int{i, j}
		if v, ok := f[key]; ok {
			return v
		}

		left := arr[i].x - arr[i].d
		if i > 0 {
			left = max(left, arr[i-1].x+1)
		}
		l := sort.SearchInts(walls, left)
		r := sort.SearchInts(walls, arr[i].x+1)
		ans := dfs(i-1, 0) + (r - l)

		right := arr[i].x + arr[i].d
		if i+1 < n {
			if j == 0 {
				right = min(right, arr[i+1].x-arr[i+1].d-1)
			} else {
				right = min(right, arr[i+1].x-1)
			}
		}
		l = sort.SearchInts(walls, arr[i].x)
		r = sort.SearchInts(walls, right+1)
		ans = max(ans, dfs(i-1, 1)+(r-l))

		f[key] = ans
		return ans
	}

	return dfs(n-1, 1)
}
```

### Rust

> 源码：[3661 Maximum Walls Destroyed by Robots.rs](./3661%20Maximum%20Walls%20Destroyed%20by%20Robots.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-walls-destroyed-by-robots/description/

impl Solution {
    pub fn max_walls(robots: Vec<i32>, distance: Vec<i32>, walls: Vec<i32>) -> i32 {
        let n = robots.len();
        if n == 0 {
            return 0;
        }
        let mut arr: Vec<(i64, i64)> = robots
            .into_iter()
            .zip(distance.into_iter())
            .map(|(x, d)| (x as i64, d as i64))
            .collect();
        arr.sort_unstable_by_key(|p| p.0);

        let mut walls: Vec<i64> = walls.into_iter().map(|w| w as i64).collect();
        walls.sort_unstable();

        let mut memo = vec![[-1i32; 2]; n];

        fn count_walls(walls: &[i64], lo: i64, hi: i64) -> i32 {
            if lo > hi {
                return 0;
            }
            let l = walls.partition_point(|&w| w < lo);
            let r = walls.partition_point(|&w| w <= hi);
            (r - l) as i32
        }

        fn dfs(
            i: isize,
            j: usize,
            arr: &[(i64, i64)],
            walls: &[i64],
            memo: &mut [[i32; 2]],
        ) -> i32 {
            if i < 0 {
                return 0;
            }
            let iu = i as usize;
            if memo[iu][j] >= 0 {
                return memo[iu][j];
            }

            let mut left = arr[iu].0 - arr[iu].1;
            if iu > 0 {
                left = left.max(arr[iu - 1].0 + 1);
            }
            let mut ans = dfs(i - 1, 0, arr, walls, memo) + count_walls(walls, left, arr[iu].0);

            let mut right = arr[iu].0 + arr[iu].1;
            if iu + 1 < arr.len() {
                if j == 0 {
                    right = right.min(arr[iu + 1].0 - arr[iu + 1].1 - 1);
                } else {
                    right = right.min(arr[iu + 1].0 - 1);
                }
            }
            ans = ans.max(dfs(i - 1, 1, arr, walls, memo) + count_walls(walls, arr[iu].0, right));

            memo[iu][j] = ans;
            ans
        }

        dfs(n as isize - 1, 1, &arr, &walls, &mut memo)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3661](https://leetcode.cn/problems/maximum-walls-destroyed-by-robots/description/) · [LeetCode #3661](https://leetcode.com/problems/maximum-walls-destroyed-by-robots/description/)。
