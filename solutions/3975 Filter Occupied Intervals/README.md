# [3975. 筛选忙碌区间 (Filter Occupied Intervals)](https://leetcode.cn/problems/filter-occupied-intervals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/filter-occupied-intervals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/filter-occupied-intervals/description/) | 源码：[JavaScript](./3975%20Filter%20Occupied%20Intervals.js) · [Go](./3975%20Filter%20Occupied%20Intervals.go) · [Rust](./3975%20Filter%20Occupied%20Intervals.rs)

## 题目描述

<p>给你一个二维整数数组 <code>occupiedIntervals</code>，其中 <code>occupiedIntervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 表示你处于忙碌状态的一个时间区间。每个区间从 <code>start<sub>i</sub></code> <strong>开始</strong>，到 <code>end<sub>i</sub></code> <strong>结束</strong>，并且&nbsp;<strong>包含&nbsp;</strong>两个端点。这些区间可能会&nbsp;<strong>重叠</strong>。</p>

<p>此外，另给你两个整数 <code>freeStart</code> 和 <code>freeEnd</code>，它们定义了一个你空闲的时间区间。该空闲区间从 <code>freeStart</code> 开始，到 <code>freeEnd</code> 结束，并且&nbsp;<strong>包含&nbsp;</strong>两个端点。</p>

<p>你的任务是先将所有重叠或相接的忙碌区间&nbsp;<strong>合并</strong>&nbsp;，然后从合并后的忙碌区间中<strong>&nbsp;移除</strong>&nbsp;空闲区间内的&nbsp;<strong>所有&nbsp;</strong>整数点。</p>

<p>如果第二个区间正好从第一个区间结束后的下一个位置开始，则称这两个区间相接。例如，<code>[1, 1]</code> 和 <code>[2, 2]</code> 相接，应合并为 <code>[1, 2]</code>。</p>

<p>返回按&nbsp;<strong>升序&nbsp;</strong>排列的<strong>&nbsp;剩余</strong>&nbsp;忙碌区间。返回的区间必须<strong>&nbsp;互不重叠</strong>&nbsp;，并且区间数量应尽可能&nbsp;<strong>最少&nbsp;</strong>。如果没有剩余的忙碌整数点，则返回<strong>&nbsp;空列表</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">occupiedIntervals = [[2,6],[4,8],[10,10],[10,12],[14,16]], freeStart = 7, freeEnd = 11</span></p>

<p><strong>输出：</strong> <span class="example-io">[[2,6],[12,12],[14,16]]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>合并后，忙碌区间为 <code>[2, 8]</code>、<code>[10, 12]</code> 和 <code>[14, 16]</code>。</li>
	<li>排除空闲区间 <code>[7, 11]</code> 后，得到 <code>[2, 6]</code>、<code>[12, 12]</code> 和 <code>[14, 16]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">occupiedIntervals = [[1,5],[2,3]], freeStart = 3, freeEnd = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">[[1,2]]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>合并后，忙碌区间为 <code>[1, 5]</code>。</li>
	<li>排除空闲区间 <code>[3, 8]</code> 后，得到 <code>[1, 2]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= occupiedIntervals.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>occupiedIntervals[i].length == 2</code></li>
	<li><code>1 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= freeStart &lt;= freeEnd &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：区间合并

> **思考**
>
> 先把占用区间按左端排序并合并重叠，得到互不相交的忙碌段。再与空闲窗口 $[\textit{freeStart},\textit{freeEnd}]$ 求交：完全落在窗口外的段丢弃，与窗口相交的段被裁成窗口内的部分。
>
> 合并保证后续裁剪线性。

我们首先将所有忙碌区间按照左端点排序，然后遍历所有区间，如果当前区间的左端点大于上一个区间的右端点加 $1$，则将当前区间加入到结果中。否则，我们合并当前区间和上一个区间，更新上一个区间的右端点为当前区间和上一个区间的右端点的较大值。

接下来，我们遍历所有忙碌区间，如果当前区间的右端点小于空闲区间的左端点或当前区间的左端点大于空闲区间的右端点，说明当前区间与空闲区间没有交集，直接将当前区间加入到结果中。否则，我们判断当前区间的左端点是否小于空闲区间的左端点，如果是，则将当前区间的左端点更新为空闲区间的左端点减 $1$，并将其加入到结果中。然后，我们判断当前区间的右端点是否大于空闲区间的右端点，如果是，则将当前区间的右端点更新为空闲区间的右端点加 $1$，并将其加入到结果中。

最后，我们返回结果即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{occupiedIntervals}$ 的长度。

## Solution Explanation (English)

### Solution 1: Merge Intervals

> **Thinking**
>
> Sort occupied intervals by left endpoint and merge overlaps into disjoint busy segments. Intersect those with $[\textit{freeStart},\textit{freeEnd}]$: drop segments outside the window and clip those that cross it.
>
> Merging keeps the clipping pass linear.

We first sort all occupied intervals by their left endpoints, and then traverse all intervals. If the left endpoint of the current interval is greater than the right endpoint of the last interval plus $1$, we add the current interval to the result. Otherwise, we merge the current interval with the last interval, and update the right endpoint of the last interval to the larger value of the current interval and the last interval.

Next, we traverse all occupied intervals. If the right endpoint of the current interval is less than the left endpoint of the free interval or the left endpoint of the current interval is greater than the right endpoint of the free interval, we add the current interval to the result. Otherwise, we check if the left endpoint of the current interval is less than the left endpoint of the free interval. If it is, we update the left endpoint of the current interval to the left endpoint of the free interval minus $1$, and add it to the result. Then, we check if the right endpoint of the current interval is greater than the right endpoint of the free interval. If it is, we update the right endpoint of the current interval to the right endpoint of the free interval plus $1$, and add it to the result.

Finally, we return the result.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{occupiedIntervals}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入忙碌区间与空闲窗口 [freeStart, freeEnd]"]) --> A["按左端点升序排序忙碌区间"]
    A --> B["合并重叠或连续整数相接的忙碌段至列表 busy"]
    B --> C["遍历 busy 丢弃完全在空闲窗口外的区间"]
    C --> D["与窗口相交的区间裁剪两端到窗口边界内"]
    D --> C
    C -->|"处理结束"| Z(["返回窗口内的忙碌区间列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3975 Filter Occupied Intervals.js](./3975%20Filter%20Occupied%20Intervals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/filter-occupied-intervals/description/
 */

/**
 * @param {number[][]} occupiedIntervals
 * @param {number} freeStart
 * @param {number} freeEnd
 * @return {number[][]}
 */
function filterOccupiedIntervals(occupiedIntervals, freeStart, freeEnd) {
    occupiedIntervals.sort((a, b)=>a[0] - b[0]);
    const busy = [
        occupiedIntervals[0]
    ];
    for(let i = 1; i < occupiedIntervals.length; i++){
        const cur = occupiedIntervals[i];
        const last = busy[busy.length - 1];
        if (last[1] + 1 < cur[0]) {
            busy.push(cur);
        } else {
            last[1] = Math.max(last[1], cur[1]);
        }
    }
    const ans = [];
    for (const [s, e] of busy){
        if (e < freeStart || s > freeEnd) {
            ans.push([
                s,
                e
            ]);
        } else {
            if (s < freeStart) {
                ans.push([
                    s,
                    freeStart - 1
                ]);
            }
            if (e > freeEnd) {
                ans.push([
                    freeEnd + 1,
                    e
                ]);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3975 Filter Occupied Intervals.go](./3975%20Filter%20Occupied%20Intervals.go)

```go
// @desc see:https://leetcode.com/problems/filter-occupied-intervals/description/

func filterOccupiedIntervals(occupiedIntervals [][]int, freeStart int, freeEnd int) [][]int {
    sort.Slice(occupiedIntervals, func(i, j int) bool {
        return occupiedIntervals[i][0] < occupiedIntervals[j][0]
    })

    busy := [][]int{occupiedIntervals[0]}

    for i := 1; i < len(occupiedIntervals); i++ {
        cur := occupiedIntervals[i]
        last := &busy[len(busy)-1]

        if (*last)[1]+1 < cur[0] {
            busy = append(busy, cur)
        } else {
            if cur[1] > (*last)[1] {
                (*last)[1] = cur[1]
            }
        }
    }

    ans := [][]int{}

    for _, it := range busy {
        s, e := it[0], it[1]

        if e < freeStart || s > freeEnd {
            ans = append(ans, []int{s, e})
        } else {
            if s < freeStart {
                ans = append(ans, []int{s, freeStart - 1})
            }
            if e > freeEnd {
                ans = append(ans, []int{freeEnd + 1, e})
            }
        }
    }

    return ans
}
```

### Rust

> 源码：[3975 Filter Occupied Intervals.rs](./3975%20Filter%20Occupied%20Intervals.rs)

```rust
// @desc see:https://leetcode.com/problems/filter-occupied-intervals/description/

impl Solution {
    pub fn filter_occupied_intervals(
        mut occupied_intervals: Vec<Vec<i32>>,
        free_start: i32,
        free_end: i32,
    ) -> Vec<Vec<i32>> {
        if occupied_intervals.is_empty() {
            return Vec::new();
        }
        occupied_intervals.sort_unstable_by_key(|v| v[0]);

        let mut busy: Vec<[i32; 2]> = vec![[occupied_intervals[0][0], occupied_intervals[0][1]]];
        for cur in occupied_intervals.into_iter().skip(1) {
            let last = busy.last_mut().unwrap();
            if last[1] + 1 < cur[0] {
                busy.push([cur[0], cur[1]]);
            } else {
                last[1] = last[1].max(cur[1]);
            }
        }

        let mut ans = Vec::new();
        for [s, e] in busy {
            if e < free_start || s > free_end {
                ans.push(vec![s, e]);
            } else {
                if s < free_start {
                    ans.push(vec![s, free_start - 1]);
                }
                if e > free_end {
                    ans.push(vec![free_end + 1, e]);
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3975](https://leetcode.cn/problems/filter-occupied-intervals/description/) · [LeetCode #3975](https://leetcode.com/problems/filter-occupied-intervals/description/)。
