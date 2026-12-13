# [4068. 考虑空闲时间的会议最大收益 (Maximize Meeting Earnings with Idle Gaps)](https://leetcode.cn/problems/maximize-meeting-earnings-with-idle-gaps/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-meeting-earnings-with-idle-gaps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/description/) | 源码：[JavaScript](./4068%20Maximize%20Meeting%20Earnings%20with%20Idle%20Gaps.js) · [Go](./4068%20Maximize%20Meeting%20Earnings%20with%20Idle%20Gaps.go) · [Rust](./4068%20Maximize%20Meeting%20Earnings%20with%20Idle%20Gaps.rs)

## 题目描述

<p>给你一个二维整数数组 <code>meetings</code>，其中 <code>meetings[i] = [start<sub>i</sub>, end<sub>i</sub>, revenue<sub>i</sub>]</code> 表示一场会议从时间 <code>start<sub>i</sub></code> 开始，在时间 <code>end<sub>i</sub></code> 结束，并可获得 <code>revenue<sub>i</sub></code> 的收益。</p>

<p>所有会议均采用&nbsp;<strong>左闭右开区间</strong> <code>[start, end)</code> 表示，因此仅在端点处相接的会议<strong>&nbsp;不视为&nbsp;</strong>重叠。</p>

<p>你可以选择任意一个会议&nbsp;<strong>非空子集</strong> ，所选会议两两不重叠。每选择一场会议，你都可以获得该会议对应的收益。</p>

<p>将所选会议按照&nbsp;<strong>开始时间递增&nbsp;</strong>的顺序排列。对于该顺序中每一对相邻会议，你还可以根据它们之间的空闲时间获得额外收益，每单位空闲时间获得 1 单位收益。空闲时间等于后一场会议的开始时间减去前一场会议的结束时间。</p>

<p>最早一场所选会议开始之前，以及最晚一场所选会议结束之后的空闲时间不会产生收益。如果只选择一场会议，则不会获得任何空闲时间收益。</p>

<p>返回可以获得的&nbsp;<strong>最大总收益&nbsp;</strong>。</p>

<p>数组的<strong>&nbsp;子集&nbsp;</strong>是从数组中选择若干元素得到的集合。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">meetings = [[2,5,4],[6,8,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择两场会议。它们互不重叠，会议收益为 <code>4 + 3 = 7</code>。</li>
	<li>第一场会议在时间 5 结束，第二场会议在时间 6 开始，因此中间的空闲时间可额外获得 <code>6 - 5 = 1</code> 单位收益。</li>
	<li>最大总收益为 <code>7 + 1 = 8</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">meetings = [[3,5,4],[4,7,8],[8,10,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择下标为 1 和 2 的会议。它们互不重叠，会议收益为 <code>8 + 3 = 11</code>。</li>
	<li>按时间顺序，这两场会议分别从时间 4 到 7、从时间 8 到 10。中间的空闲时间可额外获得 <code>8 - 7 = 1</code> 单位收益。</li>
	<li>最大总收益为 <code>11 + 1 = 12</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">meetings = [[1,2,2],[4,5,2],[7,9,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">11</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择全部三场会议。它们互不重叠，会议收益为 <code>2 + 2 + 3 = 7</code>。</li>
	<li>从时间 2 到 4 的空闲时间可额外获得 <code>4 - 2 = 2</code> 单位收益。</li>
	<li>从时间 5 到 7 的空闲时间可额外获得 <code>7 - 5 = 2</code> 单位收益。</li>
	<li>最大总收益为 <code>7 + 2 + 2 = 11</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<h3><strong>提示</strong></h3>

<ul>
	<li><code>1 &lt;= meetings.length &lt;= 10<sup>5</sup></code></li>
	<li><code>meetings[i] = [start<sub>i</sub>, end<sub>i</sub>, revenue<sub>i</sub>]</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt; end<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= revenue<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分 + 动态规划

> **思考**
>
> 会议数量可以到 $10^5$，枚举子集不行。收益来自两部分：选中会议本身的收入，以及按开始时间排好后、相邻两场之间的空档。只选一场时没有空档。
>
> 把某场会议固定成方案里的最后一场。能排在它前面的会议，结束时间不能晚于它的开始时间，新增空档是 $\textit{start}$ 减去前一场的结束时间。需要最大化的量就是“以某场会议结尾的收益，再减去这场会议的结束时间”。
>
> 按结束时间排序之后，能接在当前会议前面的会议构成一个前缀，前缀最大值可以用二分定位。收益和空档都用 $64$ 位整数累加。

将会议按结束时间升序排序。记 $f[i]$ 为最后一场选第 $i$ 场会议时能得到的最大收益。任意非空方案都有一场结束最晚的会议，所以答案是所有 $f[i]$ 的最大值。

只选第 $i$ 场时， $f[i]=\textit{revenue}_i$。若在它前面再接一场满足 $\textit{end}_j\le\textit{start}_i$ 的会议 $j$，则

$$
f[i]=f[j]+\textit{revenue}_i+(\textit{start}_i-\textit{end}_j),
$$

也就是

$$
f[i]=\textit{revenue}_i+\textit{start}_i+\max_j(f[j]-\textit{end}_j).
$$

排序之后，这些 $j$ 是一个前缀。令

$$
\textit{preMax}[k]=\max_{j<k}(f[j]-\textit{end}_j),
$$

还没有任何会议时写成足够小的哨兵。处理第 $i$ 场时，在下标 $[0,i)$ 中二分第一个结束时间大于 $\textit{start}_i$ 的位置 $p$，则 $\textit{preMax}[p]$ 就是上式里的最大值。若 $\textit{start}_i$ 比全局最早的结束时间还小，这个前缀是空的，只能单选第 $i$ 场。

然后令 $\textit{preMax}[i+1]=\max(\textit{preMax}[i], f[i]-\textit{end}_i)$。结束时间相同的两场会议一定重叠，二分不会把它们接在一起。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Sort, Binary Search, and DP

> **Thinking**
>
> There can be $10^5$ meetings, so enumerating subsets does not work. Earnings come from two parts: the revenue of each selected meeting, and the idle gap between meetings that are adjacent after sorting by start time. A single meeting earns no idle revenue.
>
> Fix one meeting as the last meeting of a schedule. Every meeting placed before it must end no later than its start, and the new gap is $\textit{start}$ minus that previous end. The quantity to maximize is therefore the best earnings of a schedule ending at a meeting, minus that meeting's end time.
>
> After sorting by end time, the meetings that can precede the current one form a prefix, and the prefix maximum can be located by binary search. Revenues and gaps are accumulated in $64$-bit integers.

Sort the meetings by ascending end time. Let $f[i]$ be the maximum earnings of a schedule whose last meeting is meeting $i$. Every non-empty schedule has a meeting that ends last, so the answer is the maximum of all $f[i]$.

Selecting meeting $i$ alone gives $f[i]=\textit{revenue}_i$. If a meeting $j$ with $\textit{end}_j\le\textit{start}_i$ is placed before it, then

$$
f[i]=f[j]+\textit{revenue}_i+(\textit{start}_i-\textit{end}_j),
$$

which rearranges to

$$
f[i]=\textit{revenue}_i+\textit{start}_i+\max_j(f[j]-\textit{end}_j).
$$

After the sort, those indices $j$ form a prefix. Let

$$
\textit{preMax}[k]=\max_{j<k}(f[j]-\textit{end}_j),
$$

using a sentinel while no meeting has been processed. When handling meeting $i$, binary-search the first index $p$ in $[0,i)$ whose end time is greater than $\textit{start}_i$. Then $\textit{preMax}[p]$ is the maximum above. If $\textit{start}_i$ is smaller than the earliest end time, the prefix is empty and meeting $i$ must be taken alone.

Then set $\textit{preMax}[i+1]=\max(\textit{preMax}[i], f[i]-\textit{end}_i)$. Two meetings with the same end time overlap, so the binary search does not chain them.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入会议列表 [start, end, rev]"]) --> A["按会议结束时间升序排序并初始化 preMax"]
    A --> B["顺序遍历当前会议 i"]
    B --> C["二分查找结束时间 ≤ start 的最晚会议 idx"]
    C --> D["转移单选收益与前接空档收益并更新 preMax"]
    D --> E{"是否处理完所有会议?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最大总收益 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4068 Maximize Meeting Earnings with Idle Gaps.js](./4068%20Maximize%20Meeting%20Earnings%20with%20Idle%20Gaps.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/description/
 */

/**
 * @param {number[][]} meetings
 * @return {number}
 */
function maxEarnings(meetings) {
    const n = meetings.length;
    meetings.sort((a, b)=>a[1] - b[1]);
    const preMax = new Array(n + 1).fill(-Infinity);
    let ans = 0;
    for(let i = 0; i < n; i++){
        const start = meetings[i][0];
        const end = meetings[i][1];
        const revenue = meetings[i][2];
        let val = revenue;
        if (start >= meetings[0][1]) {
            let l = 0;
            let r = i;
            while(l < r){
                const m = l + r >> 1;
                if (meetings[m][1] <= start) {
                    l = m + 1;
                } else {
                    r = m;
                }
            }
            val += preMax[l] + start;
        }
        ans = Math.max(ans, val);
        preMax[i + 1] = Math.max(preMax[i], val - end);
    }
    return ans;
}
```

### Go

> 源码：[4068 Maximize Meeting Earnings with Idle Gaps.go](./4068%20Maximize%20Meeting%20Earnings%20with%20Idle%20Gaps.go)

```go
// @desc see:https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/description/

func maxEarnings(meetings [][]int) int64 {
	n := len(meetings)
	sort.Slice(meetings, func(i, j int) bool {
		return meetings[i][1] < meetings[j][1]
	})

	preMax := make([]int64, n+1)
	for i := range preMax {
		preMax[i] = -1 << 60
	}

	var ans int64

	for i, meeting := range meetings {
		start, end, revenue := meeting[0], meeting[1], meeting[2]

		val := int64(revenue)
		if start >= meetings[0][1] {
			j := sort.Search(i, func(j int) bool {
				return meetings[j][1] > start
			})
			val += preMax[j] + int64(start)
		}

		ans = max(ans, val)
		preMax[i+1] = max(preMax[i], val-int64(end))
	}

	return ans
}
```

### Rust

> 源码：[4068 Maximize Meeting Earnings with Idle Gaps.rs](./4068%20Maximize%20Meeting%20Earnings%20with%20Idle%20Gaps.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/description/

impl Solution {
    pub fn max_earnings(mut meetings: Vec<Vec<i32>>) -> i64 {
        let n = meetings.len();
        meetings.sort_unstable_by_key(|m| m[1]);

        let mut pre_max = vec![-1_i64 << 60; n + 1];
        let mut ans = 0_i64;

        for i in 0..n {
            let start = meetings[i][0];
            let end = meetings[i][1];
            let revenue = meetings[i][2];

            let mut val = revenue as i64;
            if start >= meetings[0][1] {
                let j = meetings[..i].partition_point(|m| m[1] <= start);
                val += pre_max[j] + start as i64;
            }

            ans = ans.max(val);
            pre_max[i + 1] = pre_max[i].max(val - end as i64);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4068](https://leetcode.cn/problems/maximize-meeting-earnings-with-idle-gaps/description/) · [LeetCode #4068](https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/description/)。
