# [1507. 转变日期格式 (Reformat Date)](https://leetcode.cn/problems/reformat-date/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reformat-date/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reformat-date/description/) | 源码：[JavaScript](./1507%20Reformat%20Date.js) · [Go](./1507%20Reformat%20Date.go) · [Rust](./1507%20Reformat%20Date.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>date</code>&nbsp;，它的格式为&nbsp;<code>Day Month Year</code>&nbsp;，其中：</p>

<ul>
	<li><code>Day</code>&nbsp;是集合&nbsp;<code>{&quot;1st&quot;, &quot;2nd&quot;, &quot;3rd&quot;, &quot;4th&quot;, ..., &quot;30th&quot;, &quot;31st&quot;}</code>&nbsp;中的一个元素。</li>
	<li><code>Month</code>&nbsp;是集合&nbsp;<code>{&quot;Jan&quot;, &quot;Feb&quot;, &quot;Mar&quot;, &quot;Apr&quot;, &quot;May&quot;, &quot;Jun&quot;, &quot;Jul&quot;, &quot;Aug&quot;, &quot;Sep&quot;, &quot;Oct&quot;, &quot;Nov&quot;, &quot;Dec&quot;}</code>&nbsp;中的一个元素。</li>
	<li><code>Year</code>&nbsp;的范围在 ​<code>[1900, 2100]</code>&nbsp;之间。</li>
</ul>

<p>请你将字符串转变为&nbsp;<code>YYYY-MM-DD</code>&nbsp;的格式，其中：</p>

<ul>
	<li><code>YYYY</code>&nbsp;表示 4 位的年份。</li>
	<li><code>MM</code>&nbsp;表示 2 位的月份。</li>
	<li><code>DD</code>&nbsp;表示 2 位的天数。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>date = &quot;20th Oct 2052&quot;
<strong>输出：</strong>&quot;2052-10-20&quot;
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>date = &quot;6th Jun 1933&quot;
<strong>输出：</strong>&quot;1933-06-06&quot;
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>date = &quot;26th May 1960&quot;
<strong>输出：</strong>&quot;1960-05-26&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>给定日期保证是合法的，所以不需要处理异常输入。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 输入日期格式固定为「日 月 年」，输出为 $\textit{YYYY}$-$\textit{MM}$-$\textit{DD}$，无需搜索或动态规划，按字段改写即可。
>
> 按空格拆成三年、月、日三段后倒序，使年份就位。月份用连续拼接的英文缩写定位，下标整除 $3$ 再加一得到月序号；日期去掉序数后缀并补零。三段用短横线连接即得标准日期。

将字符串按空格分割为三个部分，分别为 `day`、`month` 和 `year`，然后拼接为 `YYYY-MM-DD` 的格式。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The input is always “day month year” and the output is $\textit{YYYY}$-$\textit{MM}$-$\textit{DD}$. There is no search or DP; we only rewrite the three fields.
>
> Split on spaces and reverse so the year sits first. Locate the month in a concatenated abbreviation string; the index divided by $3$, plus one, is the month number. Strip the day suffix and pad both month and day. Joining with hyphens yields the canonical date.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入日期字符串 date"]) --> A["按空格拆分为 day, month, year"]
    A --> B["去除 day 末尾两字符后缀并左侧补零至两位"]
    B --> C["查英文月份缩写表定位月份编号并补零"]
    C --> Z(["拼接返回 YYYY-MM-DD"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1507 Reformat Date.js](./1507%20Reformat%20Date.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reformat-date/description/
 */

/**
 * @param {string} date
 * @return {string}
 */
function reformatDate(date) {
    const s = date.split(' ');
    const months = ' JanFebMarAprMayJunJulAugSepOctNovDec';
    const day = parseInt(s[0].substring(0, s[0].length - 2));
    const month = Math.floor(months.indexOf(s[1]) / 3) + 1;
    return `${s[2]}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
}
```

### Go

> 源码：[1507 Reformat Date.go](./1507%20Reformat%20Date.go)

```go
// @desc see:https://leetcode.com/problems/reformat-date/description/

func reformatDate(date string) string {
	s := strings.Split(date, " ")
	day, _ := strconv.Atoi(s[0][:len(s[0])-2])
	months := " JanFebMarAprMayJunJulAugSepOctNovDec"
	month := strings.Index(months, s[1])/3 + 1
	year, _ := strconv.Atoi(s[2])
	return fmt.Sprintf("%d-%02d-%02d", year, month, day)
}
```

### Rust

> 源码：[1507 Reformat Date.rs](./1507%20Reformat%20Date.rs)

```rust
// @desc see:https://leetcode.com/problems/reformat-date/description/

impl Solution {
    fn parse_month(m1: u8, m2: u8) -> [u8; 2] {
        match m2 {
            b'b' => *b"02",
            b'c' => *b"12",
            b'g' => *b"08",
            b'l' => *b"07",
            b'n' => match m1 {
                b'a' => *b"01",
                _ => *b"06",
            },
            b'p' => *b"09",
            b'r' => match m1 {
                b'a' => *b"03",
                _ => *b"04",
            },
            b't' => *b"10",
            b'v' => *b"11",
            _ => *b"05",
        }
    }

    pub fn reformat_date(date: String) -> String {
        let mut date = date.into_bytes();
        let s = date.as_slice();

        let ([y0, y1, y2, y3], [m1, m2], [d0, d1]) = if let [d, _, _, _, _, m1, m2, _, y0, y1, y2, y3] = *s {
            ([y0, y1, y2, y3], [m1, m2], [b'0', d])
        } else {
            let [d0, d1, _, _, _, _, m1, m2, _, y0, y1, y2, y3] = s.try_into().unwrap();

            ([y0, y1, y2, y3], [m1, m2], [d0, d1])
        };

        let [m0, m1] = Self::parse_month(m1, m2);

        date.clear();
        date.extend([y0, y1, y2, y3, b'-', m0, m1, b'-', d0, d1]);

        String::from_utf8(date).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1507](https://leetcode.cn/problems/reformat-date/description/) · [LeetCode #1507](https://leetcode.com/problems/reformat-date/description/)。
