# [1344. 时钟指针的夹角 (Angle Between Hands of a Clock)](https://leetcode.cn/problems/angle-between-hands-of-a-clock/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/angle-between-hands-of-a-clock/description/) · [LeetCode 英文题面](https://leetcode.com/problems/angle-between-hands-of-a-clock/description/) | 源码：[JavaScript](./1344%20Angle%20Between%20Hands%20of%20a%20Clock.js) · [Go](./1344%20Angle%20Between%20Hands%20of%20a%20Clock.go) · [Rust](./1344%20Angle%20Between%20Hands%20of%20a%20Clock.rs)

## 题目描述

<p>给你两个数&nbsp;<code>hour</code>&nbsp;和&nbsp;<code>minutes</code>&nbsp;。请你返回在时钟上，由给定时间的时针和分针组成的较小角的角度（60 单位制）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_1_1673.png" style="height: 225px; width: 230px;"></p>

<pre><strong>输入：</strong>hour = 12, minutes = 30
<strong>输出：</strong>165
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/sample_2_1673.png" style="height: 225px; width: 230px;"></p>

<pre><strong>输入：</strong>hour = 3, minutes = 30
<strong>输出；</strong>75
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/sample_3_1673.png" style="height: 231px; width: 230px;"></strong></p>

<pre><strong>输入：</strong>hour = 3, minutes = 15
<strong>输出：</strong>7.5
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>hour = 4, minutes = 50
<strong>输出：</strong>155
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>hour = 12, minutes = 0
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= hour &lt;= 12</code></li>
	<li><code>0 &lt;= minutes &lt;= 59</code></li>
	<li>与标准答案误差在&nbsp;<code>10^-5</code>&nbsp;以内的结果都被视为正确结果。</li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 时钟上时针、分针的较小夹角。时针同时受小时与分钟影响：每小时 $30^\circ$，每分钟再偏 $0.5^\circ$；分针每分钟 $6^\circ$。两者差的绝对值与 $360^\circ$ 减去该差取较小者，即为劣角。

时针每小时移动 30 度，每分钟移动 0.5 度。分针每分钟移动 6 度。如果指针之间的夹角大于 180 度，则取其与 360 度的差值，以确保获得最小的夹角。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The smaller angle between the hour and minute hands. The hour hand moves $30^\circ$ per hour and an extra $0.5^\circ$ per minute; the minute hand moves $6^\circ$ per minute. The answer is the minimum of the absolute difference and $360^\circ$ minus that difference.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 hour 与 minutes"]) --> A["计算时针角度 h = 30*hour + 0.5*minutes"]
    A --> B["计算分针角度 m = 6*minutes"]
    B --> C["求绝对差值 diff = |h - m|"]
    C --> D(["返回 min(diff, 360 - diff)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1344 Angle Between Hands of a Clock.js](./1344%20Angle%20Between%20Hands%20of%20a%20Clock.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/angle-between-hands-of-a-clock/description/
 */

/**
 * @param {number} hour
 * @param {number} minutes
 * @return {number}
 */
function angleClock(hour, minutes) {
    const h = 30 * hour + 0.5 * minutes;
    const m = 6 * minutes;
    const diff = Math.abs(h - m);
    return Math.min(diff, 360 - diff);
}
```

### Go

> 源码：[1344 Angle Between Hands of a Clock.go](./1344%20Angle%20Between%20Hands%20of%20a%20Clock.go)

```go
// @desc see:https://leetcode.com/problems/angle-between-hands-of-a-clock/description/

func angleClock(hour int, minutes int) float64 {
	h := 30*float64(hour) + 0.5*float64(minutes)
	m := 6 * float64(minutes)
	diff := math.Abs(h - m)
	return math.Min(diff, 360-diff)
}
```

### Rust

> 源码：[1344 Angle Between Hands of a Clock.rs](./1344%20Angle%20Between%20Hands%20of%20a%20Clock.rs)

```rust
// @desc see:https://leetcode.com/problems/angle-between-hands-of-a-clock/description/

impl Solution {
    pub fn angle_clock(hour: i32, minutes: i32) -> f64 {
        let doubled_result = (60 * hour - 11 * minutes).abs();

        f64::from(doubled_result.min(720 - doubled_result)) / 2.0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1344](https://leetcode.cn/problems/angle-between-hands-of-a-clock/description/) · [LeetCode #1344](https://leetcode.com/problems/angle-between-hands-of-a-clock/description/)。
