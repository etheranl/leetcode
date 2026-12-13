# [2984. 找到每座城市的高峰通话小时 (Find Peak Calling Hours for Each City) 🔒](https://leetcode.cn/problems/find-peak-calling-hours-for-each-city/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-peak-calling-hours-for-each-city/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-peak-calling-hours-for-each-city/description/) | 源码：[SQL](./2984%20Find%20Peak%20Calling%20Hours%20for%20Each%20City.sql)

## 题目描述

<p>表：&nbsp;<code>Calls</code></p>

<pre>
+--------------+----------+
| Column Name  | Type     |
+--------------+----------+
| caller_id    | int      |
| recipient_id | int      |
| call_time    | datetime |
| city         | varchar  |
+--------------+----------+
(caller_id, recipient_id, call_time) 是该表的主键(具有唯一值的列)。
每一行包含 caller id, recipient id, call time,和 city。
</pre>

<p>编写一个查询，找到每个 <code>city</code>&nbsp;的 <strong>高峰</strong> 通话 <b>小时</b>。如果 <strong>多个小时</strong>&nbsp;有 <strong>相同</strong> 数量的通话，则所有这些小时都将被视为该特定城市的 <strong>高峰小时</strong>。</p>

<p>按照 <strong>高峰小时</strong>&nbsp;和<em> </em><code>city</code><em> </em>按 <strong>降序</strong> 排序返回结果表。</p>

<p>结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b>
Calls table:
+-----------+--------------+---------------------+----------+
| caller_id | recipient_id | call_time           | city     |
+-----------+--------------+---------------------+----------+
| 8         | 4            | 2021-08-24 22:46:07 | Houston  |
| 4         | 8            | 2021-08-24 22:57:13 | Houston  |  
| 5         | 1            | 2021-08-11 21:28:44 | Houston  |  
| 8         | 3            | 2021-08-17 22:04:15 | Houston  |
| 11        | 3            | 2021-08-17 13:07:00 | New York |
| 8         | 11           | 2021-08-17 14:22:22 | New York |
+-----------+--------------+---------------------+----------+
<b>输出：</b>
+----------+-------------------+-----------------+
| city     | peak_calling_hour | number_of_calls |
+----------+-------------------+-----------------+
| Houston  | 22                | 3               |
| New York | 14                | 1               |
| New York | 13                | 1               |
+----------+-------------------+-----------------+
<b>解释：</b>
对于 Houston：
  - 高峰小时是 22:00，总共记录了 3 次通话。 
对于 New York：
  - 13:00 和 14:00 都有相同数量的通话，因此这两个小时都被视为高峰小时。
输出表按照高峰小时和城市按降序排序。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个城市要求通话次数最多的小时，并列则都保留。先按城市与 $\textit{HOUR}(\textit{call}_\textit{time})$ 分组计数，再用窗口 $\textit{RANK}$ 按次数降序编号，取出 $rk=1$。
>
> 外层按小时、城市降序排列。无需自连接求最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each city needs the hour(s) with the most calls, keeping ties. Group by city and $\textit{HOUR}(\textit{call}_\textit{time})$, then $\textit{RANK}$ by count descending and keep $rk=1$.
>
> Order by hour and city descending. A self-join for the maximum is unnecessary.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Calls 通话表"]) --> A["按 city 与 HOUR(call_time) 分组计数 cnt"]
    A --> B["窗口函数 RANK() 按 city 分区、cnt 降序生成排名 rk"]
    B --> C["筛选 rk = 1 的每城高峰时段记录"]
    C --> D["按高峰小时降序、city 降序排序"]
    D --> Z(["输出各城高峰通话小时与次数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2984 Find Peak Calling Hours for Each City.sql](./2984%20Find%20Peak%20Calling%20Hours%20for%20Each%20City.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-peak-calling-hours-for-each-city/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            *,
            RANK() OVER (
                PARTITION BY city
                ORDER BY cnt DESC
            ) AS rk
        FROM (
            SELECT
                city,
                HOUR(call_time) AS h,
                COUNT(1) AS cnt
            FROM Calls
            GROUP BY 1, 2
        ) AS t
    )
SELECT city, h AS peak_calling_hour, cnt AS number_of_calls
FROM T
WHERE rk = 1
ORDER BY 2 DESC, 1 DESC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2984](https://leetcode.cn/problems/find-peak-calling-hours-for-each-city/description/) · [LeetCode #2984](https://leetcode.com/problems/find-peak-calling-hours-for-each-city/description/)。
