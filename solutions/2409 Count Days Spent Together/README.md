# [2409. 统计共同度过的日子数 (Count Days Spent Together)](https://leetcode.cn/problems/count-days-spent-together/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-days-spent-together/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-days-spent-together/description/) | 源码：[JavaScript](./2409%20Count%20Days%20Spent%20Together.js) · [Go](./2409%20Count%20Days%20Spent%20Together.go) · [Rust](./2409%20Count%20Days%20Spent%20Together.rs)

## 题目描述

<p>Alice 和 Bob 计划分别去罗马开会。</p>

<p>给你四个字符串&nbsp;<code>arriveAlice</code>&nbsp;，<code>leaveAlice</code>&nbsp;，<code>arriveBob</code>&nbsp;和&nbsp;<code>leaveBob</code>&nbsp;。Alice 会在日期&nbsp;<code>arriveAlice</code>&nbsp;到&nbsp;<code>leaveAlice</code>&nbsp;之间在城市里（<strong>日期为闭区间</strong>），而 Bob 在日期&nbsp;<code>arriveBob</code>&nbsp;到&nbsp;<code>leaveBob</code>&nbsp;之间在城市里（<strong>日期为闭区间</strong>）。每个字符串都包含 5 个字符，格式为&nbsp;<code>"MM-DD"</code>&nbsp;，对应着一个日期的月和日。</p>

<p>请你返回 Alice和 Bob 同时在罗马的天数。</p>

<p>你可以假设所有日期都在 <strong>同一个</strong>&nbsp;自然年，而且 <strong>不是</strong>&nbsp;闰年。每个月份的天数分别为：<code>[31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>arriveAlice = "08-15", leaveAlice = "08-18", arriveBob = "08-16", leaveBob = "08-19"
<b>输出：</b>3
<b>解释：</b>Alice 从 8 月 15 号到 8 月 18 号在罗马。Bob 从 8 月 16 号到 8 月 19 号在罗马，他们同时在罗马的日期为 8 月 16、17 和 18 号。所以答案为 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>arriveAlice = "10-01", leaveAlice = "10-31", arriveBob = "11-01", leaveBob = "12-31"
<b>输出：</b>0
<b>解释：</b>Alice 和 Bob 没有同时在罗马的日子，所以我们返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>所有日期的格式均为&nbsp;<code>"MM-DD"</code>&nbsp;。</li>
	<li>Alice 和 Bob 的到达日期都 <strong>早于或等于</strong> 他们的离开日期。</li>
	<li>题目测试用例所给出的日期均为 <strong>非闰年</strong> 的有效日期。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 共同天数是两段闭区间的交集长度。逐日枚举全年可以做完，日期却是 $\texttt{MM-DD}$，比较和计数都要先落到同一个序号上。
>
> 现场把前面各月天数加起来，每次转换都重复同一段常数工作。该格式的字典序与日历顺序一致，交集由较晚的到达日和较早的离开日决定；非闰年各月长度固定，预先求前缀和 $f$ 后，第 $m$ 月 $d$ 日直接对应年内第 $f_{m-1}+d$ 天。
>
> 两端日期经 $f$ 换成序号后相减加一，即得交集长度；左端晚于右端则为空。

我们将两个到达日与离开日分别取较晚者和较早者，再用月份天数的前缀和换成当年的第几天，最后计算闭区间长度。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> Days together are the length of the intersection of two closed intervals. Scanning every day of the year fits the constraints, but the inputs are $\texttt{MM-DD}$ strings, so both comparison and counting need one shared index.
>
> Adding the preceding month lengths on each conversion repeats the same constant work. Lexicographic order of this format matches the calendar, so the overlap runs from the later arrival to the earlier departure. Month lengths in a non-leap year are fixed; once their prefix sums $f$ are known, month $m$ and day $d$ is day $f_{m-1}+d$ of the year.
>
> The two endpoints are converted through $f$, then subtracted and adjusted by one. If the start falls after the end, the intersection is empty.

We take the later arrival and the earlier departure, map both dates to a day of the year with the month-length prefix, and return the length of that closed interval.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Alice 与 Bob 的到达和离开日期"]) --> A["预计算非闰年每月累积天数前缀和数组 f"]
    A --> B["字符串字典序比较取较晚到达日 start 与较早离开日 end"]
    B --> C{"start 晚于 end?"}
    C -->|"是"| D(["两人日期无交集，返回 0"])
    C -->|"否"| E["通过 f[m - 1] + d 将 start 与 end 转为年内第几天"]
    E --> Z(["返回交集天数 endDay - startDay + 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2409 Count Days Spent Together.js](./2409%20Count%20Days%20Spent%20Together.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-days-spent-together/description/
 */

const f = [
    0,
    31,
    59,
    90,
    120,
    151,
    181,
    212,
    243,
    273,
    304,
    334
];
/**
 * @param {string} arriveAlice
 * @param {string} leaveAlice
 * @param {string} arriveBob
 * @param {string} leaveBob
 * @return {number}
 */
function countDaysTogether(arriveAlice, leaveAlice, arriveBob, leaveBob) {
    const start = arriveAlice > arriveBob ? arriveAlice : arriveBob;
    const end = leaveAlice < leaveBob ? leaveAlice : leaveBob;
    const d1 = f[Number(start.slice(0, 2)) - 1] + Number(start.slice(3));
    const d2 = f[Number(end.slice(0, 2)) - 1] + Number(end.slice(3));
    return Math.max(d2 - d1 + 1, 0);
}
```

### Go

> 源码：[2409 Count Days Spent Together.go](./2409%20Count%20Days%20Spent%20Together.go)

```go
// @desc see:https://leetcode.com/problems/count-days-spent-together/description/

var f = [12]int{0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334}

func countDaysTogether(arriveAlice string, leaveAlice string, arriveBob string, leaveBob string) int {
	start := arriveAlice
	if arriveBob > start {
		start = arriveBob
	}
	end := leaveAlice
	if leaveBob < end {
		end = leaveBob
	}
	d1 := f[int(start[0]-'0')*10+int(start[1]-'0')-1] + int(start[3]-'0')*10 + int(start[4]-'0')
	d2 := f[int(end[0]-'0')*10+int(end[1]-'0')-1] + int(end[3]-'0')*10 + int(end[4]-'0')
	return max(d2-d1+1, 0)
}
```

### Rust

> 源码：[2409 Count Days Spent Together.rs](./2409%20Count%20Days%20Spent%20Together.rs)

```rust
// @desc see:https://leetcode.com/problems/count-days-spent-together/description/

impl Solution {
    pub fn count_days_together(
        arrive_alice: String,
        leave_alice: String,
        arrive_bob: String,
        leave_bob: String,
    ) -> i32 {
        let f = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
        let start = arrive_alice.max(arrive_bob);
        let end = leave_alice.min(leave_bob);
        let d1 = f[start[..2].parse::<usize>().unwrap() - 1] + start[3..].parse::<i32>().unwrap();
        let d2 = f[end[..2].parse::<usize>().unwrap() - 1] + end[3..].parse::<i32>().unwrap();
        (d2 - d1 + 1).max(0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2409](https://leetcode.cn/problems/count-days-spent-together/description/) · [LeetCode #2409](https://leetcode.com/problems/count-days-spent-together/description/)。
