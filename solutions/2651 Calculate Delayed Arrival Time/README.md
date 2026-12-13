# [2651. 计算列车到站时间 (Calculate Delayed Arrival Time)](https://leetcode.cn/problems/calculate-delayed-arrival-time/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/calculate-delayed-arrival-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculate-delayed-arrival-time/description/) | 源码：[JavaScript](./2651%20Calculate%20Delayed%20Arrival%20Time.js) · [Go](./2651%20Calculate%20Delayed%20Arrival%20Time.go) · [Rust](./2651%20Calculate%20Delayed%20Arrival%20Time.rs)

## 题目描述

<p>给你一个正整数 <code>arrivalTime</code> 表示列车正点到站的时间（单位：小时），另给你一个正整数 <code>delayedTime</code> 表示列车延误的小时数。</p>

<p>返回列车实际到站的时间。</p>

<p>注意，该问题中的时间采用 24 小时制。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arrivalTime = 15, delayedTime = 5 
<strong>输出：</strong>20 
<strong>解释：</strong>列车正点到站时间是 15:00 ，延误 5 小时，所以列车实际到站的时间是 15 + 5 = 20（20:00）。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arrivalTime = 13, delayedTime = 11
<strong>输出：</strong>0
<strong>解释：</strong>列车正点到站时间是 13:00 ，延误 11 小时，所以列车实际到站的时间是 13 + 11 = 24（在 24 小时制中表示为 00:00 ，所以返回 0）。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arrivaltime &lt;&nbsp;24</code></li>
	<li><code>1 &lt;= delayedTime &lt;= 24</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 到站时刻在二十四小时制下循环。直接相加可能超过 $23$，对 $24$ 取模即回到合法钟面，无需枚举进位。

我们直接计算列车实际到站的时间，即为 $\textit{arrivalTime} + \textit{delayedTime}$，但是由于时间采用 24 小时制，所以我们需要对结果取模，即 $(\textit{arrivalTime} + \textit{delayedTime}) \bmod 24$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Arrival wraps on a 24-hour clock. The raw sum may exceed $23$; reduction modulo $24$ restores a valid hour without simulating carry.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arrivalTime 与 delayedTime"]) --> A["计算总时刻 sum = arrivalTime + delayedTime"]
    A --> B["按 24 小时制对总时刻取模 ans = sum % 24"]
    B --> C["确保结果落在 [0, 23] 合法钟面区间"]
    C --> Z(["返回实际到站时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2651 Calculate Delayed Arrival Time.js](./2651%20Calculate%20Delayed%20Arrival%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/calculate-delayed-arrival-time/description/
 */

/**
 * @param {number} arrivalTime
 * @param {number} delayedTime
 * @return {number}
 */
function findDelayedArrivalTime(arrivalTime, delayedTime) {
    return (arrivalTime + delayedTime) % 24;
}
```

### Go

> 源码：[2651 Calculate Delayed Arrival Time.go](./2651%20Calculate%20Delayed%20Arrival%20Time.go)

```go
// @desc see:https://leetcode.com/problems/calculate-delayed-arrival-time/description/

func findDelayedArrivalTime(arrivalTime int, delayedTime int) int {
	return (arrivalTime + delayedTime) % 24
}
```

### Rust

> 源码：[2651 Calculate Delayed Arrival Time.rs](./2651%20Calculate%20Delayed%20Arrival%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/calculate-delayed-arrival-time/description/

impl Solution {
    pub fn find_delayed_arrival_time(arrival_time: i32, delayed_time: i32) -> i32 {
        (arrival_time + delayed_time) % 24
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2651](https://leetcode.cn/problems/calculate-delayed-arrival-time/description/) · [LeetCode #2651](https://leetcode.com/problems/calculate-delayed-arrival-time/description/)。
