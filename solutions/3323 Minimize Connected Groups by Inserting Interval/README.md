# [3323. 通过插入区间最小化连通组 (Minimize Connected Groups by Inserting Interval) 🔒](https://leetcode.cn/problems/minimize-connected-groups-by-inserting-interval/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-connected-groups-by-inserting-interval/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-connected-groups-by-inserting-interval/description/) | 源码：[JavaScript](./3323%20Minimize%20Connected%20Groups%20by%20Inserting%20Interval.js) · [Go](./3323%20Minimize%20Connected%20Groups%20by%20Inserting%20Interval.go) · [Rust](./3323%20Minimize%20Connected%20Groups%20by%20Inserting%20Interval.rs)

## 题目描述

<p>给定一个 2 维数组&nbsp;<code>intervals</code>，其中&nbsp;<code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code>&nbsp;表示区间&nbsp;<code>i</code>&nbsp;的开头和结尾。另外还给定一个整数&nbsp;<code>k</code>。</p>

<p>你必须向数组 <strong>恰好添加一个</strong>&nbsp;新的区间&nbsp;<code>[start<sub>new</sub>, end<sub>new</sub>]</code>&nbsp;使得：</p>

<ul>
	<li>新区间的长度，<code>end<sub>new</sub> - start<sub>new</sub></code>&nbsp;最多为&nbsp;<code>k</code>。</li>
	<li>在添加之后，<code>intervals</code>&nbsp;中 <strong>连通组</strong>&nbsp;的数量 <strong>最少</strong>。</li>
</ul>

<p>区间的 <strong>连通组</strong>&nbsp;是一起覆盖了从最小点到最大点的连续范围，中间没有间隙的区间的最大集合。下面是一些例子：</p>

<ul>
	<li>区间组&nbsp;<code>[[1, 2], [2, 5], [3, 3]]</code>&nbsp;是连通的，因为它们一起覆盖了 1 到 5 的范围，中间没有任何间隔。</li>
	<li>然而，区间组&nbsp;<code>[[1, 2], [3, 4]]</code>&nbsp;不是连通的，因为&nbsp;<code>(2, 3)</code>&nbsp;段没有被覆盖。</li>
</ul>

<p>返回在数组&nbsp;<strong>恰好添加一个</strong> 新区间后，连通组的 <strong>最小</strong> 数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>intervals = [[1,3],[5,6],[8,10]], k = 3</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>在添加区间&nbsp;<code>[3, 5]</code>&nbsp;后，我们有两个连通组：<code>[[1, 3], [3, 5], [5, 6]]</code> 和&nbsp;<code>[[8, 10]]</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>intervals = [[5,10],[1,1],[3,3]], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>在添加区间&nbsp;<code>[1, 1]</code>&nbsp;后，我们有三个连通组：<code>[[1, 1], [1, 1]]</code>，<code>[[3, 3]]</code>，和&nbsp;<code>[[5, 10]]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= intervals.length &lt;= 10<sup>5</sup></code></li>
	<li><code>intervals[i] == [start<sub>i</sub>, end<sub>i</sub>]</code></li>
	<li><code>1 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 插入一条长度至多为 $k$ 的区间，使合并后的连通块尽量少。 $n \le 10^5$，需先把相交区间合并，再考虑一次插入能「桥接」多少段。
>
> 合并后各段互不相交。以第 $i$ 段的右端 $e$ 为起点，第一条左端 $\ge e+k+1$ 的段之前都可以被这条长为 $k$ 的桥连上。
>
> 对每个 $i$ 二分该右端 $j$，连通块变为 $|\textit{merged}|-(j-i-1)$，取最小即可。

首先，我们对给定的区间集合 $\textit{intervals}$ 按照区间的左端点进行排序，然后合并所有相交的区间，得到一个新的区间集合 $\textit{merged}$。

那么我们可以将初始答案设为 $\textit{merged}$ 的长度。

接下来，我们枚举 $\textit{merged}$ 中的每一个区间 $[\_, e]$，我们可以通过二分查找，在 $\textit{merged}$ 中找到第一个左端点大于等于 $e + k + 1$ 的区间，设其下标为 $j$，那么我们可以将答案更新，即 $\textit{ans} = \min(\textit{ans}, |\textit{merged}| - (j - i - 1))$。

最终，我们返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为区间的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> We may insert one interval of length at most $k$ to minimize the number of connected groups. With $n \le 10^5$ we first merge overlaps, then ask how many merged pieces one bridge can join.
>
> After merging, pieces are disjoint. From the right end $e$ of piece $i$, every piece whose left end is less than $e+k+1$ can be covered by that bridge.
>
> Binary search finds the first index $j$ beyond the bridge; the new count is $|\textit{merged}|-(j-i-1)$, and we keep the minimum.

First, we sort the given set of intervals $\textit{intervals}$ by their left endpoints, then merge all overlapping intervals to obtain a new set of intervals $\textit{merged}$.

We can then set the initial answer to the length of $\textit{merged}$.

Next, we enumerate each interval $[\_, e]$ in $\textit{merged}$. Using binary search, we find the first interval in $\textit{merged}$ whose left endpoint is greater than or equal to $e + k + 1$, and let its index be $j$. We can then update the answer as $\textit{ans} = \min(\textit{ans}, |\textit{merged}| - (j - i - 1))$.

Finally, we return the answer $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of intervals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间列表 intervals 与桥长 k"]) --> A["按起点排序并合并重叠区间得到数组 merged"]
    A --> B["枚举每段区间 i，取其右端点 e"]
    B --> C["在 merged 中二分首个起点 ≥ e + k + 1 的区间下标 j"]
    C --> D["计算插入桥后剩余组数 len(merged) - (j - i - 1)"]
    D --> E["更新最小连通组数 ans"]
    E --> B
    B --> Z(["返回最小连通组数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3323 Minimize Connected Groups by Inserting Interval.js](./3323%20Minimize%20Connected%20Groups%20by%20Inserting%20Interval.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-connected-groups-by-inserting-interval/description/
 */

function minConnectedGroups(intervals, k) {
    intervals.sort((a, b)=>a[0] - b[0]);
    const merged = [];
    for (const interval of intervals){
        const [s, e] = interval;
        if (merged.length === 0 || merged.at(-1)[1] < s) {
            merged.push(interval);
        } else {
            merged.at(-1)[1] = Math.max(merged.at(-1)[1], e);
        }
    }
    const search = (x)=>{
        let [l, r] = [
            0,
            merged.length
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (merged[mid][0] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    let ans = merged.length;
    for(let i = 0; i < merged.length; ++i){
        const j = search(merged[i][1] + k + 1);
        ans = Math.min(ans, merged.length - (j - i - 1));
    }
    return ans;
}
```

### Go

> 源码：[3323 Minimize Connected Groups by Inserting Interval.go](./3323%20Minimize%20Connected%20Groups%20by%20Inserting%20Interval.go)

```go
// @desc see:https://leetcode.com/problems/minimize-connected-groups-by-inserting-interval/description/

func minConnectedGroups(intervals [][]int, k int) int {
	sort.Slice(intervals, func(i, j int) bool { return intervals[i][0] < intervals[j][0] })
	merged := [][]int{}
	for _, interval := range intervals {
		s, e := interval[0], interval[1]
		if len(merged) == 0 || merged[len(merged)-1][1] < s {
			merged = append(merged, interval)
		} else {
			merged[len(merged)-1][1] = max(merged[len(merged)-1][1], e)
		}
	}
	ans := len(merged)
	for i, interval := range merged {
		j := sort.Search(len(merged), func(j int) bool { return merged[j][0] >= interval[1]+k+1 })
		ans = min(ans, len(merged)-(j-i-1))
	}
	return ans
}
```

### Rust

> 源码：[3323 Minimize Connected Groups by Inserting Interval.rs](./3323%20Minimize%20Connected%20Groups%20by%20Inserting%20Interval.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-connected-groups-by-inserting-interval/description/

impl Solution {
    pub fn min_connected_groups(mut intervals: Vec<Vec<i32>>, k: i32) -> i32 {
        intervals.sort_unstable_by_key(|v| v[0]);
        let mut merged: Vec<[i32; 2]> = Vec::new();
        for interval in intervals {
            let (s, e) = (interval[0], interval[1]);
            if let Some(last) = merged.last_mut() {
                if last[1] >= s {
                    last[1] = last[1].max(e);
                    continue;
                }
            }
            merged.push([s, e]);
        }

        let k = k as i64;
        let mut ans = merged.len();
        for (i, &[_, end]) in merged.iter().enumerate() {
            let limit = end as i64 + k + 1;
            let j = merged.partition_point(|m| (m[0] as i64) < limit);
            ans = ans.min(merged.len() - (j - i - 1));
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3323](https://leetcode.cn/problems/minimize-connected-groups-by-inserting-interval/description/) · [LeetCode #3323](https://leetcode.com/problems/minimize-connected-groups-by-inserting-interval/description/)。
