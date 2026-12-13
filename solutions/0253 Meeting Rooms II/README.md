# [253. 会议室 II (Meeting Rooms II) 🔒](https://leetcode.cn/problems/meeting-rooms-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`前缀和`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/meeting-rooms-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/meeting-rooms-ii/description/) | 源码：[JavaScript](./253%20Meeting%20Rooms%20II.js) · [Go](./253%20Meeting%20Rooms%20II.go) · [Rust](./253%20Meeting%20Rooms%20II.rs)

## 题目描述

<p>给你一个会议时间安排的数组 <code>intervals</code> ，每个会议时间都会包括开始和结束的时间 <code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> ，返回 <em>所需会议室的最小数量</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[0,30],[5,10],[15,20]]
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[7,10],[2,4]]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;intervals.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt; end<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 所需会议室数等于同一时刻正在进行的会议数的最大值。在开始处 $+1$、结束处 $-1$，前缀和即当前占用。
>
> 用差分数组覆盖到最大结束时间，再扫一遍取前缀和的峰值。

我们可以用差分数组来实现。

我们首先找到所有会议的最大结束时间，记为 $m$，然后创建一个长度为 $m + 1$ 的差分数组 $d$，将每个会议的开始时间和结束时间分别加到差分数组的对应位置上，即 $d[l] = d[l] + 1$，而 $d[r] = d[r] - 1$。

然后，我们计算差分数组的前缀和，找出前缀和的最大值，即为所需会议室的最小数量。

时间复杂度 $O(n + m)$，空间复杂度 $O(m)$。其中 $n$ 和 $m$ 分别为会议数量和最大结束时间。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> The number of rooms is the peak number of meetings underway. Add $1$ at each start and $-1$ at each end; the prefix sum is the occupancy.
>
> A difference array up to the latest end time, then one scan, yields that peak.

We can implement this using a difference array.

First, we find the maximum end time of all the meetings, denoted as $m$. Then, we create a difference array $d$ of length $m + 1$. For each meeting, we add to the corresponding positions in the difference array: $d[l] = d[l] + 1$ for the start time, and $d[r] = d[r] - 1$ for the end time.

Next, we calculate the prefix sum of the difference array and find the maximum value of the prefix sum, which represents the minimum number of meeting rooms required.

The time complexity is $O(n + m)$, and the space complexity is $O(m)$, where $n$ is the number of meetings and $m$ is the maximum end time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入会议区间列表 intervals"]) --> A["求最大结束时间 m 并建长度 m+1 差分数组 d"]
    A --> B["对每个会议 [l, r], 令 d[l] 加 1, d[r] 减 1"]
    B --> C["初始化前缀和 s = 0, 最大并发 ans = 0"]
    C --> D["顺序累加 s += d[t] 并更新 ans = max(ans, s)"]
    D --> Z(["返回最少会议室数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[253 Meeting Rooms II.js](./253%20Meeting%20Rooms%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/meeting-rooms-ii/description/
 */

function minMeetingRooms(intervals) {
    const m = Math.max(...intervals.map(([_, r])=>r));
    const d = Array(m + 1).fill(0);
    for (const [l, r] of intervals){
        d[l]++;
        d[r]--;
    }
    let [ans, s] = [
        0,
        0
    ];
    for (const v of d){
        s += v;
        ans = Math.max(ans, s);
    }
    return ans;
}
```

### Go

> 源码：[253 Meeting Rooms II.go](./253%20Meeting%20Rooms%20II.go)

```go
// @desc see:https://leetcode.com/problems/meeting-rooms-ii/description/

func minMeetingRooms(intervals [][]int) (ans int) {
	m := 0
	for _, e := range intervals {
		m = max(m, e[1])
	}

	d := make([]int, m+1)
	for _, e := range intervals {
		d[e[0]]++
		d[e[1]]--
	}

	s := 0
	for _, v := range d {
		s += v
		ans = max(ans, s)
	}
	return
}
```

### Rust

> 源码：[253 Meeting Rooms II.rs](./253%20Meeting%20Rooms%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/meeting-rooms-ii/description/

impl Solution {
    pub fn min_meeting_rooms(intervals: Vec<Vec<i32>>) -> i32 {
        let mut m = 0;
        for e in &intervals {
            m = m.max(e[1]);
        }

        let mut d = vec![0; (m + 1) as usize];
        for e in intervals {
            d[e[0] as usize] += 1;
            d[e[1] as usize] -= 1;
        }

        let mut ans = 0;
        let mut s = 0;
        for v in d {
            s += v;
            ans = ans.max(s);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #253](https://leetcode.cn/problems/meeting-rooms-ii/description/) · [LeetCode #253](https://leetcode.com/problems/meeting-rooms-ii/description/)。
