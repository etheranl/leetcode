# [2314. 每个城市最高气温的第一天 (The First Day of the Maximum Recorded Degree in Each City) 🔒](https://leetcode.cn/problems/the-first-day-of-the-maximum-recorded-degree-in-each-city/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/the-first-day-of-the-maximum-recorded-degree-in-each-city/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-first-day-of-the-maximum-recorded-degree-in-each-city/description/) | 源码：[SQL](./2314%20The%20First%20Day%20of%20the%20Maximum%20Recorded%20Degree%20in%20Each%20City.sql)

## 题目描述

<p>表: <code>Weather</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| city_id     | int  |
| day         | date |
| degree      | int  |
+-------------+------+
(city_id, day) 是该表的主键（具有唯一值的列的组合）。
该表中的每一行都包含某一天某个城市的天气程度。
所有的学位都是在 2022 年获得的。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出每个城市中有最高温度记录的日子。如果同一城市多次记录最高气温，则返回其中最早的一天。</p>

<p>返回按 <code>city_id</code> <strong>升序排序&nbsp;</strong>的结果表。</p>

<p>查询结果格式示例如下。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Weather 表:
+---------+------------+--------+
| city_id | day        | degree |
+---------+------------+--------+
| 1       | 2022-01-07 | -12    |
| 1       | 2022-03-07 | 5      |
| 1       | 2022-07-07 | 24     |
| 2       | 2022-08-07 | 37     |
| 2       | 2022-08-17 | 37     |
| 3       | 2022-02-07 | -7     |
| 3       | 2022-12-07 | -6     |
+---------+------------+--------+
<strong>输出:</strong> 
+---------+------------+--------+
| city_id | day        | degree |
+---------+------------+--------+
| 1       | 2022-07-07 | 24     |
| 2       | 2022-08-07 | 37     |
| 3       | 2022-12-07 | -6     |
+---------+------------+--------+
<strong>解释:</strong> 
城市 1 的最高气温出现在 2022-07-07，为24度。
城市 2 的最高气温出现在 2022-08-07 和 2022-08-17，为37度。我们选择较早的日期 (2022-08-07)。
城市 3 的最高气温记录在 2022-12-07 年，为-6 度。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个城市需要气温最高的那天；若并列则取日期最早者。分组后排序可以完成，但窗口函数一次即可同时比较气温与日期。
>
> 按 $\textit{city\_id}$ 分区，以气温降序、日期升序编号，名次为 $1$ 的行即所求。最后按城市编号输出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each city needs the day of its highest temperature, breaking ties by the earliest date. A sort per group works, but a window ranks temperature and date together.
>
> Partition by $\textit{city\_id}$, order by degree descending and day ascending, and keep rank $1$. Output cities in increasing id.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Weather 表"]) --> A["按 city_id 分区"]
    A --> B["按 degree 降序, day 升序计算 RANK() 记为 rk"]
    B --> C{"筛选 rk = 1 的记录?"}
    C -->|"是"| D["投影 city_id, day, degree"]
    D --> E["按 city_id 升序排列"]
    E --> Z(["输出各城市最高温首日"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2314 The First Day of the Maximum Recorded Degree in Each City.sql](./2314%20The%20First%20Day%20of%20the%20Maximum%20Recorded%20Degree%20in%20Each%20City.sql)

```sql
-- @desc see:https://leetcode.com/problems/the-first-day-of-the-maximum-recorded-degree-in-each-city/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            *,
            RANK() OVER (
                PARTITION BY city_id
                ORDER BY degree DESC, day
            ) AS rk
        FROM Weather
    )
SELECT city_id, day, degree
FROM T
WHERE rk = 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2314](https://leetcode.cn/problems/the-first-day-of-the-maximum-recorded-degree-in-each-city/description/) · [LeetCode #2314](https://leetcode.com/problems/the-first-day-of-the-maximum-recorded-degree-in-each-city/description/)。
