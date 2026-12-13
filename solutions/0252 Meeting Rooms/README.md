# [252. 会议室 (Meeting Rooms) 🔒](https://leetcode.cn/problems/meeting-rooms/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`、`快速排序`
>
> [力扣中文题面](https://leetcode.cn/problems/meeting-rooms/description/) · [LeetCode 英文题面](https://leetcode.com/problems/meeting-rooms/description/) | 源码：[JavaScript](./252%20Meeting%20Rooms.js) · [Go](./252%20Meeting%20Rooms.go) · [Rust](./252%20Meeting%20Rooms.rs)

## 题目描述

<p>给定一个会议时间安排的数组 <code>intervals</code> ，其中&nbsp;<code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code>。</p>

<p>一个人可以参加所有会议，只要没有两个会议的时间段重叠。在时间 <code>t</code> 结束的会议和在时间 <code>t</code> 开始的会议不重叠。</p>

<p>如果一个人能够参加这里面的全部会议，返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[0,30],[5,10],[15,20]]
<strong>输出</strong>：false
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[7,10],[2,4]]
<strong>输出</strong>：true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= intervals.length &lt;= 10<sup>4</sup></code></li>
	<li><code>intervals[i].length == 2</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;&nbsp;end<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 一人无法同时参加两场重叠会议。按开始时间排序后，只需检查相邻会议是否满足前一场结束不晚于后一场开始。

我们将会议按照开始时间进行排序，然后遍历排序后的会议，如果当前会议的开始时间小于前一个会议的结束时间，则说明两个会议有重叠，返回 $\textit{false}$，否则继续遍历。

如果遍历结束都没有发现重叠的会议，则返回 $\textit{true}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为会议数量。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> One person cannot attend two overlapping meetings. After sorting by start time, it is enough that each meeting ends no later than the next one starts.

We sort the meetings based on their start times, and then iterate through the sorted meetings. If the start time of the current meeting is less than the end time of the previous meeting, it indicates that there is an overlap between the two meetings, and we return `false`. Otherwise, we continue iterating.

If no overlap is found by the end of the iteration, we return `true`.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of meetings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入会议区间列表 intervals"]) --> A["按开始时间 intervals[i][0] 升序排序"]
    A --> B["从第 2 场会议起顺序遍历"]
    B --> C{"当前开始时间 小于 前场结束时间?"}
    C -->|"是"| D(["存在时间冲突, 返回 false"])
    C -->|"否"| E{"是否已查完所有会议?"}
    E -->|"否"| B
    E -->|"是"| Z(["无冲突, 返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[252 Meeting Rooms.js](./252%20Meeting%20Rooms.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/meeting-rooms/description/
 */

function canAttendMeetings(intervals) {
    intervals.sort((a, b)=>a[0] - b[0]);
    for(let i = 1; i < intervals.length; ++i){
        if (intervals[i][0] < intervals[i - 1][1]) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[252 Meeting Rooms.go](./252%20Meeting%20Rooms.go)

```go
// @desc see:https://leetcode.com/problems/meeting-rooms/description/

func canAttendMeetings(intervals [][]int) bool {
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})
	for i := 1; i < len(intervals); i++ {
		if intervals[i][0] < intervals[i-1][1] {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[252 Meeting Rooms.rs](./252%20Meeting%20Rooms.rs)

```rust
// @desc see:https://leetcode.com/problems/meeting-rooms/description/

impl Solution {
    pub fn can_attend_meetings(mut intervals: Vec<Vec<i32>>) -> bool {
        intervals.sort_by(|a, b| a[0].cmp(&b[0]));
        for i in 1..intervals.len() {
            if intervals[i - 1][1] > intervals[i][0] {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #252](https://leetcode.cn/problems/meeting-rooms/description/) · [LeetCode #252](https://leetcode.com/problems/meeting-rooms/description/)。
