# [1360. 日期之间隔几天 (Number of Days Between Two Dates)](https://leetcode.cn/problems/number-of-days-between-two-dates/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-days-between-two-dates/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-days-between-two-dates/description/) | 源码：[JavaScript](./1360%20Number%20of%20Days%20Between%20Two%20Dates.js) · [Go](./1360%20Number%20of%20Days%20Between%20Two%20Dates.go) · [Rust](./1360%20Number%20of%20Days%20Between%20Two%20Dates.rs)

## 题目描述

<p>请你编写一个程序来计算两个日期之间隔了多少天。</p>

<p>日期以字符串形式给出，格式为&nbsp;<code>YYYY-MM-DD</code>，如示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>date1 = &quot;2019-06-29&quot;, date2 = &quot;2019-06-30&quot;
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>date1 = &quot;2020-01-15&quot;, date2 = &quot;2019-12-31&quot;
<strong>输出：</strong>15
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>给定的日期是&nbsp;<code>1971</code>&nbsp;年到 <code>2100</code>&nbsp;年之间的有效日期。</li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 两个合法日期相差的天数。直接按月累加容易漏闰年。把两天都换成距 $1971$-$01$-$01$ 的天数：先按年累加 $365$ 或 $366$，再按月查表（二月视闰年），最后加日，两者相减取绝对。

我们先定义一个函数 `isLeapYear(year)` 来判断给定的年份 `year` 是否是闰年，如果是闰年则返回 `true`，否则返回 `false`。

接下来，我们再定义一个函数 `daysInMonth(year, month)` 来计算给定的年份 `year` 和月份 `month` 一共有多少天，我们可以使用一个数组 `days` 来存储每个月份的天数，其中 `days[1]` 表示二月份的天数，如果是闰年则为 $29$ 天，否则为 $28$ 天。

然后，我们再定义一个函数 `calcDays(date)` 来计算给定的日期 `date` 距离 `1971-01-01` 有多少天，我们可以使用 `date.split("-")` 来将日期 `date` 按照 `-` 分割成年份 `year`、月份 `month` 和日期 `day`，然后我们可以使用一个循环来计算从 `1971` 年到 `year` 年一共有多少天，然后再计算从 `1` 月到 `month` 月一共有多少天，最后再加上 `day` 天即可。

最后，我们只需要返回 `calcDays(date1) - calcDays(date2)` 的绝对值即可。

时间复杂度 $O(y + m)$，空间复杂度 $O(1)$。其中 $y$ 表示给定的日期距离 `1971-01-01` 的年数，而 $m$ 表示给定的日期的月数。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> The number of days between two valid dates. Adding month lengths by hand misses leap years. Convert each date to days since $1971$-$01$-$01$: add $365$ or $366$ per year, then a month table (February depends on the leap rule), then the day of month. The absolute difference is the answer.

First, we define a function `isLeapYear(year)` to determine whether the given year `year` is a leap year. If it is a leap year, return `true`, otherwise return `false`.

Next, we define another function `daysInMonth(year, month)` to calculate the total number of days in the given year `year` and month `month`. We can use an array `days` to store the number of days in each month, where `days[1]` represents the number of days in February. If it is a leap year, it is $29$ days, otherwise it is $28$ days.

Then, we define another function `calcDays(date)` to calculate the number of days from the given date `date` to `1971-01-01`. We can use `date.split("-")` to split the date `date` into year `year`, month `month`, and day `day` by `-`. Then we can use a loop to calculate the total number of days from `1971` to `year`, then calculate the total number of days from January to `month`, and finally add `day` days.

Finally, we only need to return the absolute value of `calcDays(date1) - calcDays(date2)`.

The time complexity is $O(y + m)$, and the space complexity is $O(1)$, where $y$ represents the number of years from the given date to `1971-01-01`, and $m$ represents the number of months of the given date.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两个日期字符串 date1 与 date2"]) --> A["分别计算日期距 1971-01-01 的总天数"]
    A --> B["按年累加 365 或闰年 366 天"]
    B --> C["按月累加每月天数（闰年二月取 29）并加上日"]
    C --> D["计算两日期天数差的绝对值"]
    D --> Z(["返回间隔天数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1360 Number of Days Between Two Dates.js](./1360%20Number%20of%20Days%20Between%20Two%20Dates.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-days-between-two-dates/description/
 */

/**
 * @param {string} date1
 * @param {string} date2
 * @return {number}
 */
function daysBetweenDates(date1, date2) {
    return Math.abs(calcDays(date1) - calcDays(date2));
}
function isLeapYear(year) {
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}
function daysOfMonth(year, month) {
    const days = [
        31,
        isLeapYear(year) ? 29 : 28,
        31,
        30,
        31,
        30,
        31,
        31,
        30,
        31,
        30,
        31
    ];
    return days[month - 1];
}
function calcDays(date) {
    let days = 0;
    const [year, month, day] = date.split('-').map(Number);
    for(let y = 1971; y < year; ++y){
        days += isLeapYear(y) ? 366 : 365;
    }
    for(let m = 1; m < month; ++m){
        days += daysOfMonth(year, m);
    }
    days += day - 1;
    return days;
}
```

### Go

> 源码：[1360 Number of Days Between Two Dates.go](./1360%20Number%20of%20Days%20Between%20Two%20Dates.go)

```go
// @desc see:https://leetcode.com/problems/number-of-days-between-two-dates/description/

func daysBetweenDates(date1 string, date2 string) int {
	return abs(calcDays(date1) - calcDays(date2))
}

func isLeapYear(year int) bool {
	return year%4 == 0 && (year%100 != 0 || year%400 == 0)
}

func daysInMonth(year, month int) int {
	days := [12]int{31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31}
	if isLeapYear(year) {
		days[1] = 29
	}
	return days[month-1]
}

func calcDays(date string) int {
	year, _ := strconv.Atoi(date[:4])
	month, _ := strconv.Atoi(date[5:7])
	day, _ := strconv.Atoi(date[8:])
	days := 0
	for y := 1971; y < year; y++ {
		days += 365
		if isLeapYear(y) {
			days++
		}
	}
	for m := 1; m < month; m++ {
		days += daysInMonth(year, m)
	}
	days += day
	return days
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1360 Number of Days Between Two Dates.rs](./1360%20Number%20of%20Days%20Between%20Two%20Dates.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-days-between-two-dates/description/

impl Solution {
    fn parse_date(date: &str) -> u32 {
        static COMMON_YEAR_DAYS: [u32; 11] = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304];
        static LEAP_YEAR_DAYS: [u32; 11] = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305];

        let [y1, y2, y3, y4, _, m1, m2, _, d1, d2] = date.as_bytes().try_into().ok().unwrap();

        let year =
            1000 * u32::from(y1) + 100 * u32::from(y2) + 10 * u32::from(y3) + u32::from(y4) - u32::from(b'0') * 1111;

        let month = 10 * u32::from(m1) + u32::from(m2) - (u32::from(b'0') * 11 + 1);
        let day = 10 * u32::from(d1) + u32::from(d2) - (u32::from(b'0') * 11 + 1);
        let leap_years_before_this_year = year.div_ceil(4) - year.div_ceil(100) + year.div_ceil(400);
        let days_before_this_year = 365 * year + leap_years_before_this_year;
        let is_this_year_leap_year = year % 4 == 0 && (year % 100 != 0 || year % 400 == 0);

        let days_before_this_month = if is_this_year_leap_year {
            LEAP_YEAR_DAYS.get(month as usize).copied().unwrap_or(335)
        } else {
            COMMON_YEAR_DAYS.get(month as usize).copied().unwrap_or(334)
        };

        days_before_this_year + days_before_this_month + day
    }

    pub fn days_between_dates(date1: String, date2: String) -> i32 {
        let date1 = Self::parse_date(&date1);
        let date2 = Self::parse_date(&date2);

        date1.abs_diff(date2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1360](https://leetcode.cn/problems/number-of-days-between-two-dates/description/) · [LeetCode #1360](https://leetcode.com/problems/number-of-days-between-two-dates/description/)。
