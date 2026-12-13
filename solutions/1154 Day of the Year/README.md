# [1154. 一年中的第几天 (Day of the Year)](https://leetcode.cn/problems/day-of-the-year/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/day-of-the-year/description/) · [LeetCode 英文题面](https://leetcode.com/problems/day-of-the-year/description/) | 源码：[JavaScript](./1154%20Day%20of%20the%20Year.js) · [Go](./1154%20Day%20of%20the%20Year.go) · [Rust](./1154%20Day%20of%20the%20Year.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>date</code> ，按 <code>YYYY-MM-DD</code> 格式表示一个 <a href="https://baike.baidu.com/item/公元/17855" target="_blank">现行公元纪年法</a> 日期。返回该日期是当年的第几天。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>date = "2019-01-09"
<strong>输出：</strong>9
<strong>解释：</strong>给定日期是2019年的第九天。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>date = "2019-02-10"
<strong>输出：</strong>41
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>date.length == 10</code></li>
	<li><code>date[4] == date[7] == '-'</code>，其他的&nbsp;<code>date[i]</code>&nbsp;都是数字</li>
	<li><code>date</code> 表示的范围从 1900 年 1 月 1 日至 2019 年 12 月 31 日</li>
</ul>

## 解题思路（中文）

### 方法一：直接计算

> **思考**
>
> 年内序号是此前各月天数之和再加日。拆出年、月、日后按闰年规则确定二月天数，累加 $\textit{days}[0..m-2]$ 与 $d$ 即可，不必构造完整日期对象。

根据题意，给定的日期是公元纪年法的日期，因此可以直接计算出该日期是当年的第几天。

首先，根据给定的日期计算出年月日，分别为 $y$, $m$, $d$。

然后，根据公元纪年法的闰年规则，计算出当年二月份的天数，闰年的二月份有 $29$ 天，平年的二月份有 $28$ 天。

> 闰年的计算规则是：年份能被 $400$ 整除，或者年份能被 $4$ 整除且不能被 $100$ 整除。

最后，根据给定的日期计算出当年的第几天，即把前面每个月的天数累加起来，再加上当月的天数即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Direct Calculation

> **Thinking**
>
> The day-of-year is the sum of previous month lengths plus the day. Split $y,m,d$, set February from the leap-year rule, and add $\textit{days}[0..m-2]$ and $d$. No full date object is required.

According to the problem, the given date is in the Gregorian calendar, so we can directly calculate which day of the year it is.

First, calculate the year, month, and day from the given date, denoted as $y$, $m$, $d$.

Then, calculate the number of days in February of that year according to the leap year rules of the Gregorian calendar. There are $29$ days in February of a leap year and $28$ days in a non-leap year.

> The leap year calculation rule is: the year can be divided by $400$, or the year can be divided by $4$ but not by $100$.

Finally, calculate which day of the year it is according to the given date, that is, add up the number of days in each previous month, and then add the number of days in the current month.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入日期字符串 YYYY-MM-DD"]) --> A["解析年 y, 月 m, 日 d"]
    A --> B{"y 能被 400 整除或被 4 整除不被 100 整除?"}
    B -->|"是"| C["二月天数设为 29"]
    B -->|"否"| D["二月天数设为 28"]
    C --> E["累加前 m-1 个月天数并加上 d"]
    D --> E
    E --> Z(["返回当年第几天"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1154 Day of the Year.js](./1154%20Day%20of%20the%20Year.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/day-of-the-year/description/
 */

/**
 * @param {string} date
 * @return {number}
 */
var dayOfYear = function (date) {
    const y = +date.slice(0, 4);
    const m = +date.slice(5, 7);
    const d = +date.slice(8);
    const v = y % 400 == 0 || (y % 4 == 0 && y % 100) ? 29 : 28;
    const days = [31, v, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return days.slice(0, m - 1).reduce((a, b) => a + b, d);
};
```

### Go

> 源码：[1154 Day of the Year.go](./1154%20Day%20of%20the%20Year.go)

```go
// @desc see:https://leetcode.com/problems/day-of-the-year/description/

func dayOfYear(date string) (ans int) {
	var y, m, d int
	fmt.Sscanf(date, "%d-%d-%d", &y, &m, &d)
	days := []int{31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31}
	if y%400 == 0 || (y%4 == 0 && y%100 != 0) {
		days[1] = 29
	}
	ans += d
	for _, v := range days[:m-1] {
		ans += v
	}
	return
}
```

### Rust

> 源码：[1154 Day of the Year.rs](./1154%20Day%20of%20the%20Year.rs)

```rust
// @desc see:https://leetcode.com/problems/day-of-the-year/description/

impl Solution {
    pub fn day_of_year(date: String) -> i32 {
        static COMMON_YEAR_DAYS: [i32; 12] = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
        static LEAP_YEAR_DAYS: [i32; 12] = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335];

        let [y1, y2, y3, y4, _, m1, m2, _, d1, d2] = date.into_bytes().try_into().unwrap();

        let year =
            1000 * u16::from(y1) + 100 * u16::from(y2) + 10 * u16::from(y3) + u16::from(y4) - (1111 * u16::from(b'0'));

        let month = 10 * usize::from(m1) + usize::from(m2) - (11 * usize::from(b'0') + 1);
        let day = 10 * i32::from(d1) + i32::from(d2) - 11 * i32::from(b'0');

        if year % (if year % 100 == 0 { 400 } else { 4 }) == 0 {
            LEAP_YEAR_DAYS[month] + day
        } else {
            COMMON_YEAR_DAYS[month] + day
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1154](https://leetcode.cn/problems/day-of-the-year/description/) · [LeetCode #1154](https://leetcode.com/problems/day-of-the-year/description/)。
