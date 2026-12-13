# [1853. 转换日期格式 (Convert Date Format) 🔒](https://leetcode.cn/problems/convert-date-format/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-date-format/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-date-format/description/) | 源码：[SQL](./1853%20Convert%20Date%20Format.sql)

## 题目描述

<p>表: <code>Days</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| day         | date |
+-------------+------+
day 是这个表的主键。
</pre>

<p>&nbsp;</p>

<p>给定一个<code>Days</code>表，请你编写SQL查询语句，将<code>Days</code>表中的每一个日期转化为<code>"day_name, month_name day, year"</code>格式的字符串。</p>

<p>返回的结果表 <strong>不计顺序</strong> 。</p>

<p>查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Days table:
+------------+
| day        |
+------------+
| 2022-04-12 |
| 2021-08-09 |
| 2020-06-26 |
+------------+
<strong>输出：</strong>
+-------------------------+
| day                     |
+-------------------------+
| Tuesday, April 12, 2022 |
| Monday, August 9, 2021  |
| Friday, June 26, 2020   |
+-------------------------+
<strong>解释：</strong>请注意，输出对大小写敏感。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要把日期格式化为「星期, 月份 日, 年」。无需表连接或过滤。
>
> $\textit{DATE\_FORMAT}$ 的格式串 `%W, %M %e, %Y` 分别对应星期全称、月份全称、不补零的日与四位年。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Dates must be printed as weekday, month day, year. No join or filter is required.
>
> $\textit{DATE\_FORMAT}$ with `%W, %M %e, %Y` yields the full weekday, full month, day without a leading zero, and a four-digit year.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Days 表"]) --> A["逐行提取日期列 day"]
    A --> B["调用 DATE_FORMAT(day, '%W, %M %e, %Y')"]
    B --> C["转为 '星期, 月份 日, 年' 格式"]
    C --> Z(["别名为 day 输出结果集"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1853 Convert Date Format.sql](./1853%20Convert%20Date%20Format.sql)

```sql
-- @desc see:https://leetcode.com/problems/convert-date-format/description/

# Write your MySQL query statement below
SELECT DATE_FORMAT(day, '%W, %M %e, %Y') AS day FROM Days;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1853](https://leetcode.cn/problems/convert-date-format/description/) · [LeetCode #1853](https://leetcode.com/problems/convert-date-format/description/)。
