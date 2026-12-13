# [2613. 美数对 (Beautiful Pairs) 🔒](https://leetcode.cn/problems/beautiful-pairs/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`分治`、`有序集合`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/beautiful-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/beautiful-pairs/description/) | 源码：[JavaScript](./2613%20Beautiful%20Pairs.js) · [Go](./2613%20Beautiful%20Pairs.go) · [Rust](./2613%20Beautiful%20Pairs.rs)

## 题目描述

<p>给定两个长度相同的 <strong>下标从 0 开始</strong> 的整数数组 <code>nums1</code> 和 <code>nums2</code>&nbsp;，如果 <code>|nums1[i] - nums1[j]| + |nums2[i] - nums2[j]|</code> 在所有可能的下标对中是最小的，其中 <code>i &lt; j</code> ，则称下标对 <code>(i,j)</code> 为 <strong>美</strong> 数对，</p>

<p>返回美数对。如果有多个美数对，则返回字典序最小的美数对。</p>

<p>注意：</p>

<ul>
	<li><code>|x|</code> 表示 <code>x</code> 的绝对值。</li>
	<li>一对索引 <code>(i1, j1)</code> 在字典序意义下小于 <code>(i2, j2)</code> ，当且仅当 <code>i1 &lt; i2</code> 或 <code>i1 == i2</code> 且 <code>j1 &lt; j2</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>

<pre>
<b>输入：</b>nums1 = [1,2,3,2,4], nums2 = [2,3,1,2,3]
<b>输出：</b>[0,3]
<b>解释：</b>取下标为 0 和下标为 3 的数对，计算出 |nums1[0]-nums1[3]| + |nums2[0]-nums2[3]| 的值为 1 ，这是我们能够得到的最小值。
</pre>

<p><strong class="example">示例 2 ：</strong></p>

<pre>
<b>输入：</b>nums1 = [1,2,4,3,2,5], nums2 = [1,4,2,3,5,1]
<b>输出：</b>[1,4]
<b>解释：</b>取下标为 1 和下标为 4 的数对，计算出 |nums1[1]-nums1[4]| + |nums2[1]-nums2[4]| 的值为 1，这是我们可以达到的最小值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums1.length, nums2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums1.length == nums2.length</code></li>
	<li><code>0 &lt;= nums1<sub>i</sub><sub>&nbsp;</sub>&lt;= nums1.length</code></li>
	<li><code>0 &lt;= nums2<sub>i</sub>&nbsp;&lt;= nums2.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 分治

> **思考**
>
> 要在平面上找曼哈顿距离最小的下标对，并列时取字典序最小。两两枚举 $n \le 10^5$ 不可行。重合点距离为 $0$，若存在直接返回其最小下标对。
>
> 无重点时，经典最近点对分治适用：按 $x$ 排序后左右递归，再用宽 $d$ 的带状区域按 $y$ 扫描跨越中线的点对，同时用下标比较打破平局。

本题相当于找出平面中两个点，使得它们的曼哈顿距离最小，如果有多个点满足条件，则返回下标字典序最小的点。

我们先处理重复点的情况，找出每个点对应的下标列表，如果某个点的下标列表长度大于 $1$，那么它的前两个下标可作为候选答案，我们找出最小的下标对即可。

如果没有重复点，我们将所有点按照 $x$ 坐标排序，然后分治求解。

对于每个区间 $[l, r]$，我们先求出 $x$ 坐标的中位数 $m$，然后递归求解左右两个区间，分别得到 $d_1, (pi_1, pj_1)$ 和 $d_2, (pi_2, pj_2)$，其中 $d_1$ 和 $d_2$ 分别表示左右两个区间的最小曼哈顿距离，而 $(pi_1, pj_1)$ 和 $(pi_2, pj_2)$ 分别表示左右两个区间的最小曼哈顿距离的两个点的下标。我们取 $d_1$ 和 $d_2$ 中较小的一个，如果 $d_1 = d_2$，则取下标字典序较小的一个，将其作为当前区间的最小曼哈顿距离，同时将对应的两个点的下标作为答案。

以上考虑的是两个点位于同一侧的情况，如果两个点位于不同侧，那么我们以中间点，即下标为 $m = \lfloor (l + r) / 2 \rfloor$ 的点为标准，划分出一个新的区域，区域的范围为中间点向左右两侧分别扩展 $d_1$ 的范围。然后我们将这些范围内的点按照 $y$ 坐标排序，然后遍历排序后的每个点对，如果两个点的 $y$ 坐标之差大于当前的最小曼哈顿距离，那么后面的点对都不用考虑了，因为它们的 $y$ 坐标之差更大，所以曼哈顿距离更大，不会比当前的最小曼哈顿距离更小。否则，我们更新最小曼哈顿距离，同时更新答案。

最后，我们返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Divide and Conquer

> **Thinking**
>
> We need the closest Manhattan pair of points, breaking ties by index lexicographic order. Pairwise search fails for $n \le 10^5$. Coincident points have distance $0$ and yield the smallest index pair immediately.
>
> Otherwise the classic closest-pair divide-and-conquer applies: sort by $x$, recurse on both halves, then scan the strip of width $d$ by $y$ for cross pairs, using indices to break ties.

This problem is equivalent to finding two points in the plane, such that the Manhattan distance between them is the smallest. If there are multiple points satisfying the condition, return the one with the smallest index.

First, we handle the case where there are duplicate points. For each point, we record the corresponding indices in a list. If the length of the index list is greater than $1$, then the first two indices in the index list can be used as candidates, and we find the smallest index pair.

If there are no duplicate points, we sort all the points by $x$ coordinates, and then use the divide and conquer to solve the problem.

For each interval $[l, r]$, we first calculate the median of the $x$ coordinates $m$, and then recursively solve the left and right intervals, and get $d_1, (pi_1, pj_1)$ and $d_2, (pi_2, pj_2)$ respectively, where $d_1$ and $d_2$ are the minimum Manhattan distances of the left and right intervals respectively, and $(pi_1, pj_1)$ and $(pi_2, pj_2)$ are the index pairs of the two points of the minimum Manhattan distance of the left and right intervals respectively. We take the smaller one of $d_1$ and $d_2$ as the minimum Manhattan distance of the current interval, and if $d_1 = d_2$, we take the one with the smaller index as the answer. The corresponding two points of the index are taken as the answer.

The above considers the case where the two points are on the same side. If the two points are on different sides, we take the middle point, i.e. the point with the index of $m = \lfloor (l + r) / 2 \rfloor$ as the standard, and divide a new region. The range of this region is to expand the range of $d_1$ from the middle point to the left and right sides respectively. Then we sort these points in the range by $y$ coordinates, and then traverse each point pair in the sorted order. If the difference of the $y$ coordinates of the two points is greater than the current minimum Manhattan distance, then the following point pairs do not need to be considered, because their $y$ coordinate differences are larger, so the Manhattan distance is larger, and it will not be smaller than the current minimum Manhattan distance. Otherwise, we update the minimum Manhattan distance, and update the answer.

Finally, we return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入坐标数组 nums1, nums2"]) --> A["哈希表统计重合点, 存在则返回最小下标对"]
    A --> B["按 x 坐标排序所有点后分治递归左右区间"]
    B --> C["合并得当前最小距离 d 与最优对"]
    C --> D["筛选距中线 x 差 ≤ d 的带状点并按 y 排序"]
    D --> E["扫描 y 差 ≤ d 的跨线点对更新最小距离与字典序"]
    E --> Z(["返回美数对下标"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2613 Beautiful Pairs.js](./2613%20Beautiful%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/beautiful-pairs/description/
 */

function beautifulPair(nums1, nums2) {
    const pl = new Map();
    const n = nums1.length;
    for(let i = 0; i < n; ++i){
        const z = f(nums1[i], nums2[i]);
        if (!pl.has(z)) {
            pl.set(z, []);
        }
        pl.get(z).push(i);
    }
    const points = [];
    for(let i = 0; i < n; ++i){
        const z = f(nums1[i], nums2[i]);
        if (pl.get(z).length > 1) {
            return [
                i,
                pl.get(z)[1]
            ];
        }
        points.push([
            nums1[i],
            nums2[i],
            i
        ]);
    }
    points.sort((a, b)=>a[0] - b[0]);
    const dfs = (l, r)=>{
        if (l >= r) {
            return [
                1 << 30,
                -1,
                -1
            ];
        }
        const m = l + r >> 1;
        const x = points[m][0];
        let t1 = dfs(l, m);
        let t2 = dfs(m + 1, r);
        if (t1[0] > t2[0] || t1[0] == t2[0] && (t1[1] > t2[1] || t1[1] == t2[1] && t1[2] > t2[2])) {
            t1 = t2;
        }
        const t = [];
        for(let i = l; i <= r; ++i){
            if (Math.abs(points[i][0] - x) <= t1[0]) {
                t.push(points[i]);
            }
        }
        t.sort((a, b)=>a[1] - b[1]);
        for(let i = 0; i < t.length; ++i){
            for(let j = i + 1; j < t.length; ++j){
                if (t[j][1] - t[i][1] > t1[0]) {
                    break;
                }
                const pi = Math.min(t[i][2], t[j][2]);
                const pj = Math.max(t[i][2], t[j][2]);
                const d = dist(t[i][0], t[i][1], t[j][0], t[j][1]);
                if (d < t1[0] || d == t1[0] && (pi < t1[1] || pi == t1[1] && pj < t1[2])) {
                    t1 = [
                        d,
                        pi,
                        pj
                    ];
                }
            }
        }
        return t1;
    };
    return dfs(0, n - 1).slice(1);
}
function dist(x1, y1, x2, y2) {
    return Math.abs(x1 - x2) + Math.abs(y1 - y2);
}
function f(x, y) {
    return x * 100001 + y;
}
```

### Go

> 源码：[2613 Beautiful Pairs.go](./2613%20Beautiful%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/beautiful-pairs/description/

func beautifulPair(nums1 []int, nums2 []int) []int {
	n := len(nums1)
	pl := map[[2]int][]int{}
	for i := 0; i < n; i++ {
		k := [2]int{nums1[i], nums2[i]}
		pl[k] = append(pl[k], i)
	}
	points := [][3]int{}
	for i := 0; i < n; i++ {
		k := [2]int{nums1[i], nums2[i]}
		if len(pl[k]) > 1 {
			return []int{pl[k][0], pl[k][1]}
		}
		points = append(points, [3]int{nums1[i], nums2[i], i})
	}
	sort.Slice(points, func(i, j int) bool { return points[i][0] < points[j][0] })

	var dfs func(l, r int) [3]int
	dfs = func(l, r int) [3]int {
		if l >= r {
			return [3]int{1 << 30, -1, -1}
		}
		m := (l + r) >> 1
		x := points[m][0]
		t1 := dfs(l, m)
		t2 := dfs(m+1, r)
		if t1[0] > t2[0] || (t1[0] == t2[0] && (t1[1] > t2[1] || (t1[1] == t2[1] && t1[2] > t2[2]))) {
			t1 = t2
		}
		t := [][3]int{}
		for i := l; i <= r; i++ {
			if abs(points[i][0]-x) <= t1[0] {
				t = append(t, points[i])
			}
		}
		sort.Slice(t, func(i, j int) bool { return t[i][1] < t[j][1] })
		for i := 0; i < len(t); i++ {
			for j := i + 1; j < len(t); j++ {
				if t[j][1]-t[i][1] > t1[0] {
					break
				}
				pi := min(t[i][2], t[j][2])
				pj := max(t[i][2], t[j][2])
				d := dist(t[i][0], t[i][1], t[j][0], t[j][1])
				if d < t1[0] || (d == t1[0] && (pi < t1[1] || (pi == t1[1] && pj < t1[2]))) {
					t1 = [3]int{d, pi, pj}
				}
			}
		}
		return t1
	}
	ans := dfs(0, n-1)
	return []int{ans[1], ans[2]}
}

func dist(x1, y1, x2, y2 int) int {
	return abs(x1-x2) + abs(y1-y2)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2613 Beautiful Pairs.rs](./2613%20Beautiful%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/beautiful-pairs/description/

use std::collections::HashMap;

impl Solution {
    pub fn beautiful_pair(nums1: Vec<i32>, nums2: Vec<i32>) -> Vec<i32> {
        let n = nums1.len();
        let mut seen: HashMap<(i32, i32), Vec<usize>> = HashMap::with_capacity(n);
        for i in 0..n {
            seen.entry((nums1[i], nums2[i])).or_default().push(i);
        }
        let mut points = Vec::with_capacity(n);
        for i in 0..n {
            let key = (nums1[i], nums2[i]);
            if let Some(indices) = seen.get(&key)
                && indices.len() > 1
            {
                return vec![indices[0] as i32, indices[1] as i32];
            }
            points.push((nums1[i] as i64, nums2[i] as i64, i));
        }
        points.sort_unstable_by_key(|p| p.0);

        fn dfs(points: &[(i64, i64, usize)], l: usize, r: usize) -> (i64, usize, usize) {
            if l >= r {
                return (i64::MAX / 4, usize::MAX, usize::MAX);
            }
            let m = l + ((r - l) >> 1);
            let x = points[m].0;
            let mut best = dfs(points, l, m).min(dfs(points, m + 1, r));
            let mut strip: Vec<(i64, i64, usize)> = points[l..=r]
                .iter()
                .copied()
                .filter(|p| (p.0 - x).abs() <= best.0)
                .collect();
            strip.sort_unstable_by_key(|p| p.1);
            for i in 0..strip.len() {
                for j in (i + 1)..strip.len() {
                    if strip[j].1 - strip[i].1 > best.0 {
                        break;
                    }
                    let pi = strip[i].2.min(strip[j].2);
                    let pj = strip[i].2.max(strip[j].2);
                    let d = (strip[i].0 - strip[j].0).abs() + (strip[i].1 - strip[j].1).abs();
                    best = best.min((d, pi, pj));
                }
            }
            best
        }

        let ans = dfs(&points, 0, n - 1);
        vec![ans.1 as i32, ans.2 as i32]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2613](https://leetcode.cn/problems/beautiful-pairs/description/) · [LeetCode #2613](https://leetcode.com/problems/beautiful-pairs/description/)。
