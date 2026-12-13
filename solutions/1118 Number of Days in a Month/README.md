# [1118. 一月有多少天 (Number of Days in a Month) 🔒](https://leetcode.cn/problems/number-of-days-in-a-month/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-days-in-a-month/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-days-in-a-month/description/) | 源码：[JavaScript](./1118%20Number%20of%20Days%20in%20a%20Month.js) · [Go](./1118%20Number%20of%20Days%20in%20a%20Month.go) · [Rust](./1118%20Number%20of%20Days%20in%20a%20Month.rs)

## 题目描述

<p>指定年份&nbsp;<code>year</code> 和月份&nbsp;<code>month</code>，返回 <em>该月天数&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>year = 1992, month = 7
<strong>输出：</strong>31
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>year = 2000, month = 2
<strong>输出：</strong>29
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>year = 1900, month = 2
<strong>输出：</strong>28
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1583 &lt;= year &lt;= 2100</code></li>
	<li><code>1 &lt;= month &lt;= 12</code></li>
</ul>

## 解题思路（中文）

### 方法一：判断闰年

> **思考**
>
> 各月天数固定，唯一随年份变化的是二月。用「能被 $4$ 整除但不能被 $100$ 整除，或能被 $400$ 整除」判定闰年，据此写入二月天数后查表即可，无需枚举该月每一天。

我们可以先判断给定的年份是否为闰年，如果年份能被 $4$ 整除但不能被 $100$ 整除，或者能被 $400$ 整除，那么这一年就是闰年。

闰年的二月有 $29$ 天，平年的二月有 $28$ 天。

我们可以用一个数组 $\textit{days}$ 存储当前年份每个月的天数，其中 $\textit{days}[0]=0$， $\textit{days}[i]$ 表示当前年份第 $i$ 个月的天数。那么答案就是 $\textit{days}[\textit{month}]$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Determine Leap Year

> **Thinking**
>
> Month lengths are fixed except February. The usual leap-year rule ($\div 4$ but not $\div 100$, or $\div 400$) sets February to $29$ or $28$; a table lookup then returns $\textit{days}[\textit{month}]$ without enumerating the month.

We can first determine whether the given year is a leap year. If the year can be divided by $4$ but not by $100$, or can be divided by $400$, then this year is a leap year.

February has $29$ days in a leap year and $28$ days in a common year.

We can use an array $\textit{days}$ to store the number of days in each month of the current year, where $\textit{days}[0]=0$, $\textit{days}[i]$ represents the number of days in the $i$th month of the current year. Then the answer is $\textit{days}[\textit{month}]$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 year 与 month"]) --> A{"满足闰年条件（4 的倍数且非百年，或 400 的倍数）?"}
    A -->|"是"| B["设定 2 月天数为 29"]
    A -->|"否"| C["设定 2 月天数为 28"]
    B --> D["构建 1 至 12 月天数映射表 days"]
    C --> D
    D --> Z(["查表返回 days[month]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1118 Number of Days in a Month.js](./1118%20Number%20of%20Days%20in%20a%20Month.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-days-in-a-month/description/
 */

function numberOfDays(year, month) {
    const leap = year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
    const days = [
        0,
        31,
        leap ? 29 : 28,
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
    return days[month];
}
```

### Go

> 源码：[1118 Number of Days in a Month.go](./1118%20Number%20of%20Days%20in%20a%20Month.go)

```go
// @desc see:https://leetcode.com/problems/number-of-days-in-a-month/description/

func numberOfDays(year int, month int) int {
	leap := (year%4 == 0 && year%100 != 0) || (year%400 == 0)
	x := 28
	if leap {
		x = 29
	}
	days := []int{0, 31, x, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31}
	return days[month]
}
```

### Rust

> 源码：[1118 Number of Days in a Month.rs](./1118%20Number%20of%20Days%20in%20a%20Month.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-days-in-a-month/description/

impl Solution {
    pub fn number_of_days(y: i32, m: i32) -> i32 {
        let days = vec![31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        if m == 2 {
            if y % 4 == 0 && y % 100 != 0 || y % 400 == 0 {
                1 + days[1]
            } else {
                days[1]
            }
        } else {
            days[m as usize - 1]
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1118](https://leetcode.cn/problems/number-of-days-in-a-month/description/) · [LeetCode #1118](https://leetcode.com/problems/number-of-days-in-a-month/description/)。
