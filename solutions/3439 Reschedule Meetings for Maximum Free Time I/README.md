# [3439. 重新安排会议得到最多空余时间 I (Reschedule Meetings for Maximum Free Time I)](https://leetcode.cn/problems/reschedule-meetings-for-maximum-free-time-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/reschedule-meetings-for-maximum-free-time-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/description/) | 源码：[JavaScript](./3439%20Reschedule%20Meetings%20for%20Maximum%20Free%20Time%20I.js) · [Go](./3439%20Reschedule%20Meetings%20for%20Maximum%20Free%20Time%20I.go) · [Rust](./3439%20Reschedule%20Meetings%20for%20Maximum%20Free%20Time%20I.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>eventTime</code>&nbsp;表示一个活动的总时长，这个活动开始于&nbsp;<code>t = 0</code>&nbsp;，结束于&nbsp;<code>t = eventTime</code>&nbsp;。</p>

<p>同时给你两个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>startTime</code> 和&nbsp;<code>endTime</code>&nbsp;。它们表示这次活动中 <code>n</code>&nbsp;个时间&nbsp;<strong>没有重叠</strong>&nbsp;的会议，其中第&nbsp;<code>i</code>&nbsp;个会议的时间为&nbsp;<code>[startTime[i], endTime[i]]</code>&nbsp;。</p>

<p>你可以重新安排 <strong>至多</strong>&nbsp;<code>k</code>&nbsp;个会议，安排的规则是将会议时间平移，且保持原来的 <strong>会议时长</strong>&nbsp;，你的目的是移动会议后 <strong>最大化</strong>&nbsp;相邻两个会议之间的 <strong>最长</strong> 连续空余时间。</p>

<p>移动前后所有会议之间的 <strong>相对</strong>&nbsp;顺序需要保持不变，而且会议时间也需要保持互不重叠。</p>

<p>请你返回重新安排会议以后，可以得到的 <strong>最大</strong>&nbsp;空余时间。</p>

<p><b>注意</b>，会议 <strong>不能</strong>&nbsp;安排到整个活动的时间以外。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>eventTime = 5, k = 1, startTime = [1,3], endTime = [2,5]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/example0_rescheduled.png" style="width: 375px; height: 123px;" /></p>

<p>将&nbsp;<code>[1, 2]</code>&nbsp;的会议安排到&nbsp;<code>[2, 3]</code>&nbsp;，得到空余时间&nbsp;<code>[0, 2]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>eventTime = 10, k = 1, startTime = [0,2,9], endTime = [1,4,10]</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/example1_rescheduled.png" style="width: 375px; height: 125px;" /></p>

<p>将&nbsp;<code>[2, 4]</code>&nbsp;的会议安排到&nbsp;<code>[1, 3]</code>&nbsp;，得到空余时间&nbsp;<code>[3, 9]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>eventTime = 5, k = 2, startTime = [0,1,2,3,4], endTime = [1,2,3,4,5]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>活动中的所有时间都被会议安排满了。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= eventTime &lt;= 10<sup>9</sup></code></li>
	<li><code>n == startTime.length == endTime.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li><code>0 &lt;= startTime[i] &lt; endTime[i] &lt;= eventTime</code></li>
	<li><code>endTime[i] &lt;= startTime[i + 1]</code> 其中&nbsp;<code>i</code>&nbsp;在范围&nbsp;<code>[0, n - 2]</code>&nbsp;之间。</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 会议已按时间排好且互不重叠。重排至多 $k$ 个会议，等价于把它们挤到一边，从而合并两侧的空闲段。
>
> $n\le 10^5$，不能枚举被移动的子集。相邻空闲段有 $n+1$ 个，移动 $k$ 个会议最多把连续 $k+1$ 段空闲拼在一起。
>
> 先算出各空闲长度放入 $\textit{nums}$，再对长度为 $k+1$ 的窗口求和取最大。窗口和即一次合法重排能得到的最长空闲。

题目相当于把相邻的空闲时间段合并成一个更长的空闲时间段。一共有 $n + 1$ 个空闲时间段，分别是：

- 第一个空闲时间段是从活动开始到第一个会议开始的时间段；
- 中间的 $n - 1$ 个空闲时间段是相邻两个会议之间的时间段；
- 最后一个空闲时间段是最后一个会议结束到活动结束的时间段。

题目最多可以重新安排 $k$ 个会议，等价于最多可以合并 $k + 1$ 个空闲时间段。我们需要找到这 $k + 1$ 个空闲时间段的最大长度。

我们可以将这些空闲时间段的长度存储在一个数组中 $\textit{nums}$ 中。然后，我们一个长度为 $k + 1$ 的滑动窗口，遍历这个数组，计算每个窗口的和，找到最大的和，即为所求的最大空闲时间。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是会议的数量。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Meetings are already sorted and disjoint. Rescheduling at most $k$ of them packs those meetings together and merges the free gaps on both sides.
>
> $n\le 10^5$ forbids choosing the moved subset explicitly. There are $n+1$ adjacent gaps, and moving $k$ meetings concatenates at most $k+1$ consecutive gaps.
>
> We store gap lengths in $\textit{nums}$ and take the maximum sum of a window of length $k+1$. That sum is the longest free time a legal reschedule can create.

The problem is essentially about merging adjacent free time intervals into a longer free interval. There are $n + 1$ free intervals in total:

- The first free interval is from the start of the event to the start of the first meeting;
- The middle $n - 1$ free intervals are between each pair of adjacent meetings;
- The last free interval is from the end of the last meeting to the end of the event.

At most $k$ meetings can be rescheduled, which is equivalent to merging up to $k + 1$ free intervals. We need to find the maximum length among all possible merged $k + 1$ free intervals.

We can store the lengths of these free intervals in an array $\textit{nums}$. Then, we use a sliding window of length $k + 1$ to traverse this array, calculate the sum for each window, and find the maximum sum, which is the maximum free time we are looking for.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of meetings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 eventTime、k 与起止数组"]) --> A["算出 n+1 段相邻空闲长度存入 nums"]
    A --> B["初始化窗口大小 k+1 并计算初始窗口和"]
    B --> C{"滑动窗口向右移动?"}
    C -->|"是"| D["加上新入段并减去滑出段，更新最大和"]
    D --> C
    C -->|"否"| Z(["返回最大空闲窗口和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3439 Reschedule Meetings for Maximum Free Time I.js](./3439%20Reschedule%20Meetings%20for%20Maximum%20Free%20Time%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/description/
 */

/**
 * @param {number} eventTime
 * @param {number} k
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @return {number}
 */
function maxFreeTime(eventTime, k, startTime, endTime) {
    const n = endTime.length;
    const nums = new Array(n + 1);
    nums[0] = startTime[0];
    for(let i = 1; i < n; i++){
        nums[i] = startTime[i] - endTime[i - 1];
    }
    nums[n] = eventTime - endTime[n - 1];
    let [ans, s] = [
        0,
        0
    ];
    for(let i = 0; i <= n; i++){
        s += nums[i];
        if (i >= k) {
            ans = Math.max(ans, s);
            s -= nums[i - k];
        }
    }
    return ans;
}
```

### Go

> 源码：[3439 Reschedule Meetings for Maximum Free Time I.go](./3439%20Reschedule%20Meetings%20for%20Maximum%20Free%20Time%20I.go)

```go
// @desc see:https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/description/

func maxFreeTime(eventTime int, k int, startTime []int, endTime []int) int {
	n := len(endTime)
	nums := make([]int, n+1)
	nums[0] = startTime[0]
	for i := 1; i < n; i++ {
		nums[i] = startTime[i] - endTime[i-1]
	}
	nums[n] = eventTime - endTime[n-1]

	ans, s := 0, 0
	for i := 0; i <= n; i++ {
		s += nums[i]
		if i >= k {
			ans = max(ans, s)
			s -= nums[i-k]
		}
	}
	return ans
}
```

### Rust

> 源码：[3439 Reschedule Meetings for Maximum Free Time I.rs](./3439%20Reschedule%20Meetings%20for%20Maximum%20Free%20Time%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/description/

impl Solution {
    pub fn max_free_time(event_time: i32, k: i32, start_time: Vec<i32>, end_time: Vec<i32>) -> i32 {
        let n = end_time.len();
        let mut nums = vec![0; n + 1];
        nums[0] = start_time[0];
        for i in 1..n {
            nums[i] = start_time[i] - end_time[i - 1];
        }
        nums[n] = event_time - end_time[n - 1];

        let mut ans = 0;
        let mut s = 0;
        for i in 0..=n {
            s += nums[i];
            if i as i32 >= k {
                ans = ans.max(s);
                s -= nums[i - k as usize];
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3439](https://leetcode.cn/problems/reschedule-meetings-for-maximum-free-time-i/description/) · [LeetCode #3439](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/description/)。
