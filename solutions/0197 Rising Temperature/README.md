# [197. 上升的温度 (Rising Temperature)](https://leetcode.cn/problems/rising-temperature/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/rising-temperature/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rising-temperature/description/) | 源码：[SQL](./197%20Rising%20Temperature.sql)

## 题目描述

<div class="original__bRMd">
<div>
<p>表：&nbsp;<code>Weather</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| recordDate    | date    |
| temperature   | int     |
+---------------+---------+
id 是该表具有唯一值的列。
没有具有相同 recordDate 的不同行。
该表包含特定日期的温度信息</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出与之前（昨天的）日历日期相比温度更高的所有日期的 <code>id</code> 。</p>

<p>返回结果 <strong>无顺序要求</strong> 。</p>

<p>结果格式如下例子所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Weather 表：
+----+------------+-------------+
| id | recordDate | Temperature |
+----+------------+-------------+
| 1  | 2015-01-01 | 10          |
| 2  | 2015-01-02 | 25          |
| 3  | 2015-01-03 | 20          |
| 4  | 2015-01-04 | 30          |
+----+------------+-------------+
<strong>输出：</strong>
+----+
| id |
+----+
| 2  |
| 4  |
+----+
<strong>解释：</strong>
2015-01-02 的温度比前一天高（10 -&gt; 25）
2015-01-04 的温度比前一天高（20 -&gt; 30）</pre>
</div>
</div>

## 解题思路（中文）

### 方法一：自连接 + DATEDIFF/SUBDATE 函数

> **思考**
>
> 找出比「前一天」更热的日期，要求日期恰好相差一天，而不是表中的上一行。自连接两行天气，用 $\textit{DATEDIFF}$ 或日期差约束为 $1$，再比较温度。

我们可以通过自连接的方式，将 `Weather` 表中的每一行与它的前一行进行比较，如果温度更高，并且日期相差一天，那么就是我们要找的结果。

## Solution Explanation (English)

### Solution 1: Self-Join + DATEDIFF/SUBDATE Function

> **Thinking**
>
> Days hotter than the previous calendar day — not merely the previous row. Self-join two weather rows, require a date difference of $1$, and compare temperatures.

We can use self-join to compare each row in the `Weather` table with its previous row. If the temperature is higher and the date difference is one day, then it is the result we are looking for.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Weather 天气表"]) --> A["将 Weather 自连接为 w1 与 w2"]
    A --> B["条件 DATEDIFF(w1.recordDate, w2.recordDate) = 1"]
    B --> C["条件 w1.temperature 大于 w2.temperature"]
    C --> D["筛选出严格前一天更凉爽的当日行"]
    D --> Z(["投影输出 w1.id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[197 Rising Temperature.sql](./197%20Rising%20Temperature.sql)

```sql
-- @desc see:https://leetcode.com/problems/rising-temperature/description/

# Write your MySQL query statement below
SELECT w1.id
FROM Weather AS w1
JOIN Weather AS w2
    ON DATEDIFF(w1.recordDate, w2.recordDate) = 1 AND w1.temperature > w2.temperature;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #197](https://leetcode.cn/problems/rising-temperature/description/) · [LeetCode #197](https://leetcode.com/problems/rising-temperature/description/)。
