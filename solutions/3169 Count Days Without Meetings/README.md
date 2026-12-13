# [3169. 无需开会的工作日 (Count Days Without Meetings)](https://leetcode.cn/problems/count-days-without-meetings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-days-without-meetings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-days-without-meetings/description/) | 源码：[JavaScript](./3169%20Count%20Days%20Without%20Meetings.js) · [Go](./3169%20Count%20Days%20Without%20Meetings.go) · [Rust](./3169%20Count%20Days%20Without%20Meetings.rs)

## 题目描述

<p>给你一个正整数 <code>days</code>，表示员工可工作的总天数（从第 1 天开始）。另给你一个二维数组 <code>meetings</code>，长度为 <code>n</code>，其中 <code>meetings[i] = [start_i, end_i]</code> 表示第 <code>i</code> 次会议的开始和结束天数（包含首尾）。</p>

<p>返回员工可工作且没有安排会议的天数。</p>

<p><strong>注意：</strong>会议时间可能会有重叠。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">days = 10, meetings = [[5,7],[1,3],[9,10]]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>第 4 天和第 8 天没有安排会议。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">days = 5, meetings = [[2,4],[1,3]]</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>第 5 天没有安排会议。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">days = 6, meetings = [[1,6]]</span></p>

<p><strong>输出：</strong>0</p>

<p><strong>解释：</strong></p>

<p>所有工作日都安排了会议。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= days &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= meetings.length &lt;= 10<sup>5</sup></code></li>
	<li><code>meetings[i].length == 2</code></li>
	<li><code>1 &lt;= meetings[i][0] &lt;= meetings[i][1] &lt;= days</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 统计 $[1,\textit{days}]$ 中未被任何会议覆盖的天数。会议可重叠，逐日标记在 $\textit{days}$ 很大时不可行。
>
> 按开始时间排序后合并区间，相邻间隙即为空闲。维护已覆盖的最右端 $\textit{last}$。
>
> 若 $\textit{last}<st$ 则加上 $st-\textit{last}-1$ 天空，并更新 $\textit{last}=\max(\textit{last},ed)$。最后补上 $\textit{days}-\textit{last}$。

我们不妨将所有会议按照开始时间排序，用一个变量 $\textit{last}$ 记录此前会议的最晚结束时间。

然后我们遍历所有会议，对于每一个会议 $(st, ed)$，如果 $\textit{last} < st$，说明 $\textit{last}$ 到 $st$ 之间的时间段是员工可以工作且没有安排会议的时间，我们将这段时间加入答案。然后我们更新 $\textit{last} = \max(\textit{last}, ed)$。

最后，如果 $\textit{last} < \textit{days}$，说明最后一次会议结束后还有时间段是员工可以工作且没有安排会议的时间，我们将这段时间加入答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为会议的数量。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Count days in $[1,\textit{days}]$ that no meeting covers. Marking each day fails when $\textit{days}$ is huge and meetings overlap.
>
> Sort by start and merge, so gaps between the running right end $\textit{last}$ and the next start are free.
>
> When $\textit{last}<st$ add $st-\textit{last}-1$, then $\textit{last}=\max(\textit{last},ed)$. After the last meeting add $\textit{days}-\textit{last}$.

We can sort all the meetings by their start time, and use a variable $\textit{last}$ to record the latest end time of the previous meetings.

Then we traverse all the meetings. For each meeting $(st, ed)$, if `last < st`, it means that the time period from $\textit{last}$ to `st` is a time period when employees can work and no meetings are scheduled. We add this time period to the answer. Then we update `last = max(last, ed)`.

Finally, if `last < days`, it means that there is a time period after the end of the last meeting when employees can work and no meetings are scheduled. We add this time period to the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of meetings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 days 与会议区间 meetings"]) --> A["按开始时间 st 升序排序会议"]
    A --> B["初始化 ans = 0 与已覆盖右端 last = 0"]
    B --> C{"遍历 [st, ed]: last 小于 st?"}
    C -->|"是"| D["累加空闲天数 st - last - 1"]
    C -->|"否"| E["更新 last = max(last, ed)"]
    D --> E
    E --> C
    C --> Z(["补加尾部 days - last 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3169 Count Days Without Meetings.js](./3169%20Count%20Days%20Without%20Meetings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-days-without-meetings/description/
 */

/**
 * @param {number} days
 * @param {number[][]} meetings
 * @return {number}
 */
function countDays(days, meetings) {
    meetings.sort((a, b)=>a[0] - b[0]);
    let [ans, last] = [
        0,
        0
    ];
    for (const [st, ed] of meetings){
        if (last < st) {
            ans += st - last - 1;
        }
        last = Math.max(last, ed);
    }
    ans += days - last;
    return ans;
}
```

### Go

> 源码：[3169 Count Days Without Meetings.go](./3169%20Count%20Days%20Without%20Meetings.go)

```go
// @desc see:https://leetcode.com/problems/count-days-without-meetings/description/

func countDays(days int, meetings [][]int) (ans int) {
	sort.Slice(meetings, func(i, j int) bool { return meetings[i][0] < meetings[j][0] })
	last := 0
	for _, e := range meetings {
		st, ed := e[0], e[1]
		if last < st {
			ans += st - last - 1
		}
		last = max(last, ed)
	}
	ans += days - last
	return
}
```

### Rust

> 源码：[3169 Count Days Without Meetings.rs](./3169%20Count%20Days%20Without%20Meetings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-days-without-meetings/description/

impl Solution {
    pub fn count_days(days: i32, mut meetings: Vec<Vec<i32>>) -> i32 {
        meetings.sort_by_key(|m| m[0]);
        let mut ans = 0;
        let mut last = 0;

        for e in meetings {
            let st = e[0];
            let ed = e[1];
            if last < st {
                ans += st - last - 1;
            }
            last = last.max(ed);
        }

        ans + (days - last)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3169](https://leetcode.cn/problems/count-days-without-meetings/description/) · [LeetCode #3169](https://leetcode.com/problems/count-days-without-meetings/description/)。
