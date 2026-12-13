# [1185. 一周中的第几天 (Day of the Week)](https://leetcode.cn/problems/day-of-the-week/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/day-of-the-week/description/) · [LeetCode 英文题面](https://leetcode.com/problems/day-of-the-week/description/) | 源码：[JavaScript](./1185%20Day%20of%20the%20Week.js) · [Go](./1185%20Day%20of%20the%20Week.go) · [Rust](./1185%20Day%20of%20the%20Week.rs)

## 题目描述

<p>给你一个日期，请你设计一个算法来判断它是对应一周中的哪一天。</p>

<p>输入为三个整数：<code>day</code>、<code>month</code> 和&nbsp;<code>year</code>，分别表示日、月、年。</p>

<p>您返回的结果必须是这几个值中的一个&nbsp;<code>{"Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"}</code>。</p>

<p><strong>注意</strong>：1971 年 1 月 1 日是星期五。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>day = 31, month = 8, year = 2019
<strong>输出：</strong>"Saturday"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>day = 18, month = 7, year = 1999
<strong>输出：</strong>"Sunday"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>day = 15, month = 8, year = 1993
<strong>输出：</strong>"Sunday"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>给出的日期一定是在&nbsp;<code>1971</code> 到&nbsp;<code>2100</code>&nbsp;年之间的有效日期。</li>
</ul>

## 解题思路（中文）

### 方法一：库函数

> **思考**
>
> 公历日期到星期的换算已有标准库。构造对应日期对象并格式化为星期名称即可，无需自行处理闰年与月长。

最简单的做法是直接调用语言提供的日期库，根据给定的年、月、日得到对应的星期几。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Library Functions

> **Thinking**
>
> Mapping a Gregorian date to a weekday is already in the standard library. Build the date and format its weekday name, without hand-rolled leap-year or month-length logic.

The simplest approach is to use the date library provided by the language to get the day of the week for the given year, month, and day.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入年月日 day, month, year"]) --> A{"月份小于 3 月?"}
    A -->|"是"| B["月加 12, 年减 1 以对齐蔡勒公式"]
    A -->|"否"| C["保持当前年月不变"]
    B --> D["代入公式计算星期索引 w mod 7"]
    C --> D
    D --> Z(["映射星期名称数组返回字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1185 Day of the Week.js](./1185%20Day%20of%20the%20Week.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/day-of-the-week/description/
 */

/**
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @return {string}
 */
function dayOfTheWeek(d, m, y) {
    if (m < 3) {
        m += 12;
        y -= 1;
    }
    const c = y / 100 | 0;
    y %= 100;
    const w = ((c / 4 | 0) - 2 * c + y + (y / 4 | 0) + (13 * (m + 1) / 5 | 0) + d - 1) % 7;
    const weeks = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
    ];
    return weeks[(w + 7) % 7];
}
```

### Go

> 源码：[1185 Day of the Week.go](./1185%20Day%20of%20the%20Week.go)

```go
// @desc see:https://leetcode.com/problems/day-of-the-week/description/

func dayOfTheWeek(d int, m int, y int) string {
	if m < 3 {
		m += 12
		y -= 1
	}
	c := y / 100
	y %= 100
	w := (c/4 - 2*c + y + y/4 + 13*(m+1)/5 + d - 1) % 7
	weeks := []string{"Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"}
	return weeks[(w+7)%7]
}
```

### Rust

> 源码：[1185 Day of the Week.rs](./1185%20Day%20of%20the%20Week.rs)

```rust
// @desc see:https://leetcode.com/problems/day-of-the-week/description/

// See <https://en.wikipedia.org/wiki/Determination_of_the_day_of_the_week#Sakamoto's_methods>.

impl Solution {
    pub fn day_of_the_week(day: i32, month: i32, year: i32) -> String {
        const WEEK_DAYS: [&str; 7] = [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
        ];

        const MONTH_DAYS: [u32; 12] = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];

        let day = day.cast_unsigned();
        let month = month.cast_unsigned();
        let mut year = year.cast_unsigned();

        year -= u32::from(month < 3);

        let week_day = (year + (year / 4 - year / 100 + year / 400) + MONTH_DAYS[month as usize - 1] + day) % 7;

        WEEK_DAYS[week_day as usize].to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1185](https://leetcode.cn/problems/day-of-the-week/description/) · [LeetCode #1185](https://leetcode.com/problems/day-of-the-week/description/)。
