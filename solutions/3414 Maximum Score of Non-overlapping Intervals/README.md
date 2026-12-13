# [3414. 不重叠区间的最大得分 (Maximum Score of Non-overlapping Intervals)](https://leetcode.cn/problems/maximum-score-of-non-overlapping-intervals/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-of-non-overlapping-intervals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-of-non-overlapping-intervals/description/) | 源码：[JavaScript](./3414%20Maximum%20Score%20of%20Non-overlapping%20Intervals.js) · [Go](./3414%20Maximum%20Score%20of%20Non-overlapping%20Intervals.go) · [Rust](./3414%20Maximum%20Score%20of%20Non-overlapping%20Intervals.rs)

## 题目描述

<p>给你一个二维整数数组 <code>intervals</code>，其中 <code>intervals[i] = [l<sub>i</sub>, r<sub>i</sub>, weight<sub>i</sub>]</code>。区间 <code>i</code> 的起点为 <code>l<sub>i</sub></code>，终点为 <code>r<sub>i</sub></code>，权重为 <code>weight<sub>i</sub></code>。你最多可以选择 <strong>4 个互不重叠&nbsp;</strong>的区间。所选择区间的&nbsp;<strong>得分&nbsp;</strong>定义为这些区间权重的总和。</p>

<p>返回一个至多包含 4 个下标且 <span data-keyword="lexicographically-smaller-array">字典序最小</span> 的数组，表示从 <code>intervals</code> 中选中的互不重叠且得分最大的区间。</p>

<p>如果两个区间没有任何重叠点，则称二者&nbsp;<strong>互不重叠&nbsp;</strong>。特别地，如果两个区间共享左边界或右边界，也认为二者重叠。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">intervals = [[1,3,2],[4,5,2],[1,5,5],[6,9,3],[6,7,1],[8,9,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,3]</span></p>

<p><strong>解释：</strong></p>

<p>可以选择下标为 2 和 3 的区间，其权重分别为 5 和 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">intervals = [[5,8,1],[6,7,7],[4,7,3],[9,10,6],[7,8,2],[11,14,3],[3,5,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,3,5,6]</span></p>

<p><strong>解释：</strong></p>

<p>可以选择下标为 1、3、5 和 6 的区间，其权重分别为 7、6、3 和 5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= intervals.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>intervals[i].length == 3</code></li>
	<li><code>intervals[i] = [l<sub>i</sub>, r<sub>i</sub>, weight<sub>i</sub>]</code></li>
	<li><code>1 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= weight<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找 + 动态规划

> **思考**
>
> 在加权区间中选出至多四个互不重叠的区间，使权重和最大，并在同分时取字典序最小的下标序列。 $n\le 5\times 10^4$，子集枚举不可行。
>
> 这是带「最多选 $4$ 个」限制的加权区间调度。按左端点排序后，下一个不冲突区间可用二分找到。
>
> 状态 $(i,k)$ 表示从第 $i$ 个区间起还能再选 $k$ 个。转移为「跳过」或「选中并跳到 $\textit{nxt}[i]$」。同时比较权重与下标序列，保证字典序最小。

我们先把区间复制出来并记下原始下标，再按左端点从小到大排序。对每个区间 $i$，用二分找到第一个左端点严格大于 $i$ 右端点的位置 $\textit{nxt}[i]$（端点重合视为重叠）。

令 $f[i][k]$ 表示从第 $i$ 个区间起最多再选 $k$ 个区间能得到的最大权重，并用 $g[i][k]$ 保存对应的字典序最小下标序列。从后往前转移：不选第 $i$ 个区间则继承 $f[i+1][k]$；选中则把原始下标插入 $g[\textit{nxt}[i]][k-1]$，并加上当前权重。取权重更大的方案，权重相同时取下标序列字典序更小者。答案为 $g[0][4]$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。最多选择 $4$ 个区间，插入与比较下标序列的代价可视为常数。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search + Dynamic Programming

> **Thinking**
>
> We pick at most four non-overlapping weighted intervals to maximize the total weight, breaking ties by the lexicographically smallest index tuple. $n\le 5\times 10^4$ forbids subset search.
>
> This is weighted interval scheduling with a cap of four. After sorting by left endpoint, the next non-overlapping interval is a binary search.
>
> State $(i,k)$ starts at interval $i$ with $k$ picks remaining. We either skip $i$ or take it and jump to $\textit{nxt}[i]$, comparing both weight and the index list so the lexicographically smallest optimum is kept.

Copy the intervals and record each original index, then sort by left endpoint. For each interval $i$, binary-search the first position $\textit{nxt}[i]$ whose left endpoint is strictly greater than $i$'s right endpoint (shared endpoints count as overlap).

Let $f[i][k]$ be the maximum weight obtainable from interval $i$ onward with at most $k$ picks, and let $g[i][k]$ store the corresponding lexicographically smallest index list. Transition from the back: skipping $i$ inherits $f[i+1][k]$; taking $i$ inserts its original index into $g[\textit{nxt}[i]][k-1]$ and adds the current weight. Keep the larger weight, or the lexicographically smaller index list on a tie. The answer is $g[0][4]$.

The time complexity is $O(n \log n)$ and the space complexity is $O(n)$. At most $4$ intervals are chosen, so inserting and comparing index lists is constant time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间列表 intervals"]) --> A["附带原始下标并按左端点升序排序"]
    A --> B["二分查找预处理每个区间的下一不冲突位置 nxt"]
    B --> C["按最多选 4 个状态做倒序 DP 转移"]
    C --> D["比较选择或不选的得分，同分取字典序更小下标"]
    D --> Z(["返回最优状态的原始下标数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3414 Maximum Score of Non-overlapping Intervals.js](./3414%20Maximum%20Score%20of%20Non-overlapping%20Intervals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-of-non-overlapping-intervals/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number[]}
 */
var maximumWeight = function(intervals) {
    const n = intervals.length;
    const arr = new Array(n);
    for (let i = 0; i < n; i++) {
        const e = intervals[i];
        arr[i] = [e[0], e[1], e[2], i];
    }
    arr.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

    const nxt = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        const target = arr[i][1];
        let l = i + 1;
        let r = n;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (arr[mid][0] > target) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        nxt[i] = l;
    }

    const insertSorted = (a, x) => {
        const m = a.length;
        const b = new Array(m + 1);
        let i = 0;
        while (i < m && a[i] < x) {
            b[i] = a[i];
            i++;
        }
        b[i] = x;
        while (i < m) {
            b[i + 1] = a[i];
            i++;
        }
        return b;
    };

    const less = (a, b) => {
        const m = a.length < b.length ? a.length : b.length;
        for (let i = 0; i < m; i++) {
            if (a[i] !== b[i]) return a[i] < b[i];
        }
        return a.length < b.length;
    };

    const empty = [];
    const f = Array.from({ length: n + 1 }, () => [0, 0, 0, 0, 0]);
    const g = Array.from({ length: n + 1 }, () => [empty, empty, empty, empty, empty]);

    for (let i = n - 1; i >= 0; i--) {
        const ni = nxt[i];
        const w = arr[i][2];
        const idx = arr[i][3];
        for (let k = 1; k <= 4; k++) {
            const s1 = f[i + 1][k];
            const a1 = g[i + 1][k];
            const s2 = f[ni][k - 1] + w;
            if (s2 > s1) {
                f[i][k] = s2;
                g[i][k] = insertSorted(g[ni][k - 1], idx);
            } else if (s2 === s1) {
                const a2 = insertSorted(g[ni][k - 1], idx);
                if (less(a2, a1)) {
                    f[i][k] = s2;
                    g[i][k] = a2;
                } else {
                    f[i][k] = s1;
                    g[i][k] = a1;
                }
            } else {
                f[i][k] = s1;
                g[i][k] = a1;
            }
        }
    }
    return g[0][4];
};
```

### Go

> 源码：[3414 Maximum Score of Non-overlapping Intervals.go](./3414%20Maximum%20Score%20of%20Non-overlapping%20Intervals.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-of-non-overlapping-intervals/description/

func maximumWeight(intervals [][]int) []int {
	n := len(intervals)
	arr := make([][4]int, n)
	for i, e := range intervals {
		arr[i] = [4]int{e[0], e[1], e[2], i}
	}
	sort.Slice(arr, func(i, j int) bool {
		if arr[i][0] != arr[j][0] {
			return arr[i][0] < arr[j][0]
		}
		return arr[i][1] < arr[j][1]
	})
	nxt := make([]int, n)
	for i := 0; i < n; i++ {
		l, r := i+1, n
		for l < r {
			mid := (l + r) >> 1
			if arr[mid][0] > arr[i][1] {
				r = mid
			} else {
				l = mid + 1
			}
		}
		nxt[i] = l
	}
	f := make([][5]int64, n+1)
	g := make([][5][]int, n+1)
	for i := n - 1; i >= 0; i-- {
		for k := 1; k < 5; k++ {
			s1, a1 := f[i+1][k], g[i+1][k]
			a2 := append([]int(nil), g[nxt[i]][k-1]...)
			x := arr[i][3]
			j := sort.SearchInts(a2, x)
			a2 = append(a2, 0)
			copy(a2[j+1:], a2[j:])
			a2[j] = x
			s2 := f[nxt[i]][k-1] + int64(arr[i][2])
			if s2 > s1 || (s2 == s1 && lessInts(a2, a1)) {
				f[i][k] = s2
				g[i][k] = a2
			} else {
				f[i][k] = s1
				g[i][k] = a1
			}
		}
	}
	return g[0][4]
}

func lessInts(a, b []int) bool {
	m := min(len(a), len(b))
	for i := 0; i < m; i++ {
		if a[i] != b[i] {
			return a[i] < b[i]
		}
	}
	return len(a) < len(b)
}
```

### Rust

> 源码：[3414 Maximum Score of Non-overlapping Intervals.rs](./3414%20Maximum%20Score%20of%20Non-overlapping%20Intervals.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-of-non-overlapping-intervals/description/

impl Solution {
    pub fn maximum_weight(intervals: Vec<Vec<i32>>) -> Vec<i32> {
        let n = intervals.len();
        let mut arr: Vec<[i32; 4]> = intervals
            .iter()
            .enumerate()
            .map(|(i, e)| [e[0], e[1], e[2], i as i32])
            .collect();
        arr.sort_unstable();
        let mut nxt = vec![0; n];
        for i in 0..n {
            let mut l = i + 1;
            let mut r = n;
            while l < r {
                let mid = (l + r) >> 1;
                if arr[mid][0] > arr[i][1] {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            nxt[i] = l;
        }
        let mut f = vec![[0i64; 5]; n + 1];
        let mut g: Vec<[Vec<i32>; 5]> = vec![Default::default(); n + 1];
        for i in (0..n).rev() {
            for k in 1..5 {
                let s1 = f[i + 1][k];
                let a1 = g[i + 1][k].clone();
                let mut a2 = g[nxt[i]][k - 1].clone();
                let x = arr[i][3];
                let j = a2.partition_point(|&v| v < x);
                a2.insert(j, x);
                let s2 = f[nxt[i]][k - 1] + arr[i][2] as i64;
                if s2 > s1 || (s2 == s1 && a2 < a1) {
                    f[i][k] = s2;
                    g[i][k] = a2;
                } else {
                    f[i][k] = s1;
                    g[i][k] = a1;
                }
            }
        }
        g[0][4].clone()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3414](https://leetcode.cn/problems/maximum-score-of-non-overlapping-intervals/description/) · [LeetCode #3414](https://leetcode.com/problems/maximum-score-of-non-overlapping-intervals/description/)。
