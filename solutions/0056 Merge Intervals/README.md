# [56. 合并区间 (Merge Intervals)](https://leetcode.cn/problems/merge-intervals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`、`快速排序`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-intervals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-intervals/description/) | 源码：[JavaScript](./56%20Merge%20Intervals.js) · [Go](./56%20Merge%20Intervals.go) · [Rust](./56%20Merge%20Intervals.rs)

## 题目描述

<p>以数组 <code>intervals</code> 表示若干个区间的集合，其中单个区间为 <code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 。请你合并所有重叠的区间，并返回&nbsp;<em>一个不重叠的区间数组，该数组需恰好覆盖输入中的所有区间</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[1,3],[2,6],[8,10],[15,18]]
<strong>输出：</strong>[[1,6],[8,10],[15,18]]
<strong>解释：</strong>区间 [1,3] 和 [2,6] 重叠, 将它们合并为 [1,6].
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[1,4],[4,5]]
<strong>输出：</strong>[[1,5]]
<strong>解释：</strong>区间 [1,4] 和 [4,5] 可被视为重叠区间。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>intervals = [[4,7],[1,4]]
<b>输出：</b>[[1,7]]
<b>解释：</b>区间 [1,4] 和 [4,7] 可被视为重叠区间。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= intervals.length &lt;= 10<sup>4</sup></code></li>
	<li><code>intervals[i].length == 2</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 一次遍历

> **思考**
>
> 重叠关系在无序时难以定位。若反复任取区间与其余区间两两合并，最坏时间 $O(n^2)$，且合并顺序杂乱。 $n \le 10^4$ 偏紧。
>
> 按左端点排序后，一个区间只会与「当前尚未闭合的那段」重叠：后续区间的起点更大，不可能跳过中间再叠回来。
>
> 因此排序后扫一遍，用一对端点维护正在合并的区间，一旦与下一个断开就写入答案。

我们可以将区间按照左端点升序排列，然后遍历区间进行合并操作。

具体的合并操作如下。

我们先将第一个区间加入答案，然后依次考虑之后的每个区间：

- 如果答案数组中最后一个区间的右端点小于当前考虑区间的左端点，说明两个区间不会重合，因此我们可以直接将当前区间加入答案数组末尾；
- 否则，说明两个区间重合，我们需要用当前区间的右端点更新答案数组中最后一个区间的右端点，将其置为二者的较大值。

最后，我们返回答案数组即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为区间个数。

## Solution Explanation (English)

### Solution 1: Sorting + One-pass Traversal

> **Thinking**
>
> The first idea is to pick an interval and scan the rest for overlaps, merging until nothing changes. Correct, but worst-case $O(n^2)$ with a messy merge order. $n \le 10^4$ is tight.
>
> The waste is locating overlaps in unsorted input. After sorting by left endpoint, an interval can overlap only the interval we have not closed yet—later starts are larger, so they cannot skip over the middle and overlap again.
>
> So we sort, then scan once, keeping $st, ed$ as the interval under merge.

We can sort the intervals in ascending order by the left endpoint, and then traverse the intervals for merging operations.

The specific merging operation is as follows.

First, we add the first interval to the answer. Then, we consider each subsequent interval in turn:

- If the right endpoint of the last interval in the answer array is less than the left endpoint of the current interval, it means that the two intervals will not overlap, so we can directly add the current interval to the end of the answer array;
- Otherwise, it means that the two intervals overlap. We need to use the right endpoint of the current interval to update the right endpoint of the last interval in the answer array, setting it to the larger of the two.

Finally, we return the answer array.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of intervals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间数组 intervals"]) --> A["按区间左端点升序排序"]
    A --> B["将首区间加入结果集 result"]
    B --> C["遍历后续区间 cur"]
    C --> D{"cur[0] ≤ 末区间右端 last[1]?"}
    D -->|"是"| E["合并更新 last[1] = max(last[1], cur[1])"]
    D -->|"否"| F["将 cur 作为新区间追加到 result"]
    E --> C
    F --> C
    C -->|"遍历结束"| Z(["返回合并区间列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[56 Merge Intervals.js](./56%20Merge%20Intervals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-intervals/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function (intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const result = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = result[result.length - 1];
    if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
    else result.push(intervals[i]);
  }
  return result;
};
```

### Go

> 源码：[56 Merge Intervals.go](./56%20Merge%20Intervals.go)

```go
// @desc see:https://leetcode.com/problems/merge-intervals/description/

func merge(intervals [][]int) (ans [][]int) {
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})
	st, ed := intervals[0][0], intervals[0][1]
	for _, e := range intervals[1:] {
		if ed < e[0] {
			ans = append(ans, []int{st, ed})
			st, ed = e[0], e[1]
		} else if ed < e[1] {
			ed = e[1]
		}
	}
	ans = append(ans, []int{st, ed})
	return ans
}
```

### Rust

> 源码：[56 Merge Intervals.rs](./56%20Merge%20Intervals.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-intervals/description/

impl Solution {
    pub fn merge(mut intervals: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        intervals.sort_unstable_by(|a, b| a[0].cmp(&b[0]));
        let n = intervals.len();
        let mut res = vec![];
        let mut i = 0;
        while i < n {
            let l = intervals[i][0];
            let mut r = intervals[i][1];
            i += 1;
            while i < n && r >= intervals[i][0] {
                r = r.max(intervals[i][1]);
                i += 1;
            }
            res.push(vec![l, r]);
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #56](https://leetcode.cn/problems/merge-intervals/description/) · [LeetCode #56](https://leetcode.com/problems/merge-intervals/description/)。
