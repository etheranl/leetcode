# [2054. 两个最好的不重叠活动 (Two Best Non-Overlapping Events)](https://leetcode.cn/problems/two-best-non-overlapping-events/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/two-best-non-overlapping-events/description/) · [LeetCode 英文题面](https://leetcode.com/problems/two-best-non-overlapping-events/description/) | 源码：[JavaScript](./2054%20Two%20Best%20Non-Overlapping%20Events.js) · [Go](./2054%20Two%20Best%20Non-Overlapping%20Events.go) · [Rust](./2054%20Two%20Best%20Non-Overlapping%20Events.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>events</code>&nbsp;，其中&nbsp;<code>events[i] = [startTime<sub>i</sub>, endTime<sub>i</sub>, value<sub>i</sub>]</code>&nbsp;。第&nbsp;<code>i</code>&nbsp;个活动开始于&nbsp;<code>startTime<sub>i</sub></code>&nbsp;，结束于&nbsp;<code>endTime<sub>i</sub></code>&nbsp;，如果你参加这个活动，那么你可以得到价值&nbsp;<code>value<sub>i</sub></code>&nbsp;。你 <strong>最多</strong>&nbsp;可以参加&nbsp;<strong>两个时间不重叠</strong>&nbsp;活动，使得它们的价值之和 <strong>最大</strong>&nbsp;。</p>

<p>请你返回价值之和的 <strong>最大值</strong>&nbsp;。</p>

<p>注意，活动的开始时间和结束时间是 <strong>包括</strong>&nbsp;在活动时间内的，也就是说，你不能参加两个活动且它们之一的开始时间等于另一个活动的结束时间。更具体的，如果你参加一个活动，且结束时间为 <code>t</code>&nbsp;，那么下一个活动必须在&nbsp;<code>t + 1</code>&nbsp;或之后的时间开始。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img alt="" src="./images/untitled-diagramdrawio.png" style="width: 400px; height: 86px;" /></p>

<pre>
<b>输入：</b>events = [[1,3,2],[4,5,2],[2,4,3]]
<b>输出：</b>4
<strong>解释：</strong>选择绿色的活动 0 和 1 ，价值之和为 2 + 2 = 4 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="Example 1 Diagram" src="./images/2054b.png" style="width: 400px; height: 86px;" /></p>

<pre>
<b>输入：</b>events = [[1,3,2],[4,5,2],[1,5,5]]
<b>输出：</b>5
<strong>解释：</strong>选择活动 2 ，价值和为 5 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/2054c.png" style="width: 400px; height: 74px;" /></p>

<pre>
<b>输入：</b>events = [[1,5,3],[1,5,1],[6,6,5]]
<b>输出：</b>8
<strong>解释：</strong>选择活动 0 和 2 ，价值之和为 3 + 5 = 8 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= events.length &lt;= 10<sup>5</sup></code></li>
	<li><code>events[i].length == 3</code></li>
	<li><code>1 &lt;= startTime<sub>i</sub> &lt;= endTime<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= value<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 至多选两个不相交活动，价值最大。 $n \le 10^5$，枚举对会平方。按开始时间排序后，某个活动之后能接的活动构成后缀，其最大价值可预处理。
>
> $f[i]$ 为从 $i$ 起选一个活动的最大价值。枚举第一个活动，二分第一个开始时间大于其结束时间的下标，加上 $f[\textit{idx}]$（也可只选一个）。
>
> 排序加二分， $O(n \log n)$。

我们可以讲活动按照开始排序，然后预处理出以每个活动为作为开始的最大价值，即 $f[i]$ 表示从第 $i$ 个活动开始，到最后一个活动结束，选择其中一个活动的最大价值。

然后我们枚举每个活动，对于每个活动，我们使用二分查找找到第一个开始时间大于当前活动结束时间的活动，下标记为 $\textit{idx}$，那么以当前活动为开始的最大价值就是 $f[\textit{idx}]$，加上当前活动的价值，即为以当前活动为第一个活动，最终能获得的最大价值。求最大值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为活动的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> Pick at most two non-overlapping events of maximum value. Pairwise search is quadratic for $n \le 10^5$. After sorting by start, the best single event in a suffix is a static array.
>
> $f[i]$ is that suffix maximum. For each event as the first, binary-search the first start after its end and add $f[\textit{idx}]$ (or take the event alone).
>
> Sort plus binary search is $O(n \log n)$.

We can sort the events by their start times, and then preprocess the maximum value starting from each event, i.e., $f[i]$ represents the maximum value of choosing one event from the $i$-th event to the last event.

Then we enumerate each event. For each event, we use binary search to find the first event whose start time is greater than the end time of the current event, denoted as $\textit{idx}$. The maximum value starting from the current event is $f[\textit{idx}]$ plus the value of the current event, which is the maximum value that can be obtained by choosing the current event as the first event. We take the maximum value among all these values.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of events.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入活动数组 events"]) --> A["将活动按开始时间升序排序"]
    A --> B["倒序计算后缀最大价值数组 f[i]"]
    B --> C["遍历每个活动 [start, end, val]"]
    C --> D["二分查找首个开始时间大于 end 的下标 idx"]
    D --> E["用 val + f[idx] 更新最大总价值 ans"]
    E --> C
    C -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2054 Two Best Non-Overlapping Events.js](./2054%20Two%20Best%20Non-Overlapping%20Events.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/two-best-non-overlapping-events/description/
 */

/**
 * @param {number[][]} events
 * @return {number}
 */
function maxTwoEvents(events) {
    events.sort((a, b)=>a[0] - b[0]);
    const n = events.length;
    const f = Array(n + 1).fill(0);
    for(let i = n - 1; ~i; --i){
        f[i] = Math.max(f[i + 1], events[i][2]);
    }
    let ans = 0;
    for (const [_, end, v] of events){
        let [left, right] = [
            0,
            n
        ];
        while(left < right){
            const mid = left + right >> 1;
            if (events[mid][0] > end) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        const t = left < n ? f[left] : 0;
        ans = Math.max(ans, t + v);
    }
    return ans;
}
```

### Go

> 源码：[2054 Two Best Non-Overlapping Events.go](./2054%20Two%20Best%20Non-Overlapping%20Events.go)

```go
// @desc see:https://leetcode.com/problems/two-best-non-overlapping-events/description/

func maxTwoEvents(events [][]int) int {
	sort.Slice(events, func(i, j int) bool {
		return events[i][0] < events[j][0]
	})
	n := len(events)
	f := make([]int, n+1)
	for i := n - 1; i >= 0; i-- {
		f[i] = max(f[i+1], events[i][2])
	}
	ans := 0
	for _, e := range events {
		v := e[2]
		left, right := 0, n
		for left < right {
			mid := (left + right) >> 1
			if events[mid][0] > e[1] {
				right = mid
			} else {
				left = mid + 1
			}
		}
		if left < n {
			v += f[left]
		}
		ans = max(ans, v)
	}
	return ans
}
```

### Rust

> 源码：[2054 Two Best Non-Overlapping Events.rs](./2054%20Two%20Best%20Non-Overlapping%20Events.rs)

```rust
// @desc see:https://leetcode.com/problems/two-best-non-overlapping-events/description/

impl Solution {
    pub fn max_two_events(mut events: Vec<Vec<i32>>) -> i32 {
        events.sort_by(|a, b| a[0].cmp(&b[0]));

        let n: usize = events.len();
        let mut f: Vec<i32> = vec![0; n + 1];

        for i in (0..n).rev() {
            f[i] = f[i + 1].max(events[i][2]);
        }

        let mut ans: i32 = 0;

        for e in &events {
            let mut v: i32 = e[2];

            let mut left: usize = 0;
            let mut right: usize = n;
            while left < right {
                let mid = (left + right) >> 1;
                if events[mid][0] > e[1] {
                    right = mid;
                } else {
                    left = mid + 1;
                }
            }

            if left < n {
                v += f[left];
            }

            ans = ans.max(v);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2054](https://leetcode.cn/problems/two-best-non-overlapping-events/description/) · [LeetCode #2054](https://leetcode.com/problems/two-best-non-overlapping-events/description/)。
