# [2112. 最繁忙的机场 (The Airport With the Most Traffic) 🔒](https://leetcode.cn/problems/the-airport-with-the-most-traffic/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/the-airport-with-the-most-traffic/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-airport-with-the-most-traffic/description/) | 源码：[SQL](./2112%20The%20Airport%20With%20the%20Most%20Traffic.sql)

## 题目描述

<p>表: <code>Flights</code></p>

<pre>
+-------------------+------+
| Column Name       | Type |
+-------------------+------+
| departure_airport | int  |
| arrival_airport   | int  |
| flights_count     | int  |
+-------------------+------+
(departure_airport, arrival_airport) 是该表的主键列。
该表的每一行都表示从 departure_airport 出发并到达 arrival_airport 的 flights_count 航班。
</pre>

<p>&nbsp;</p>

<p>编写一个 SQL 来查询&nbsp;<strong>流量最大&nbsp;</strong>的机场的 ID。客流量最大的机场是指从该机场起飞或抵达该机场的航班总数最多的机场。如果有多个机场流量最大，请全部查询出来。</p>

<p data-group="1-1">以&nbsp;<strong>任意顺序&nbsp;</strong>返回结果表。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Flights 表:
+-------------------+-----------------+---------------+
| departure_airport | arrival_airport | flights_count |
+-------------------+-----------------+---------------+
| 1                 | 2               | 4             |
| 2                 | 1               | 5             |
| 2                 | 4               | 5             |
+-------------------+-----------------+---------------+
<strong>输出:</strong> 
+------------+
| airport_id |
+------------+
| 2          |
+------------+
<strong>解释:</strong> 
1 号机场有 9 个航班 (4 个出发, 5 个到达).
2 号机场有 14 个航班 (10 个出发, 4 个到达).
4 号机场有 5 个航班 (5 个到达).
客流量最大的机场是 2 号机场。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> 
Flights 表:
+-------------------+-----------------+---------------+
| departure_airport | arrival_airport | flights_count |
+-------------------+-----------------+---------------+
| 1                 | 2               | 4             |
| 2                 | 1               | 5             |
| 3                 | 4               | 5             |
| 4                 | 3               | 4             |
| 5                 | 6               | 7             |
+-------------------+-----------------+---------------+
<strong>输出:</strong> 
+------------+
| airport_id |
+------------+
| 1          |
| 2          |
| 3          |
| 4          |
+------------+
<strong>解释:</strong> 
1 号机场有 9 个航班 (4 个出发, 5 个到达).
2 号机场有 9 个航班 (5 个出发, 4 个到达).
3 号机场有 9 个航班 (5 个出发, 4 个到达).
4 号机场有 9 个航班 (5 个出发, 4 个到达).
5 号机场有 7 个航班 (7 个出发).
6 号机场有 7 个航班 (7 个到达).
流量最大的机场是机场 1、2、3 和 4。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每条航班同时增加出发与到达机场的流量，而表中只存单向记录。若只按 $\textit{departure\_airport}$ 聚合，则会漏掉作为目的地的流量。
>
> 将 $\textit{Flights}$ 与对调起降后的副本求并，再按出发机场求和，即可把每个机场的出入流量都算到同一列上。
>
> 最后在聚合结果中筛选流量等于全局最大值的机场编号。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each flight adds traffic to both endpoints, but the table stores one directed row. Aggregating only $\textit{departure\_airport}$ misses inbound traffic.
>
> Union $\textit{Flights}$ with a copy that swaps the two airports, then sum by departure airport so every airport’s in- and out-counts sit in one column.
>
> Filter the aggregated rows whose count equals the global maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Flights 表"]) --> A["原表与起降互换副本 UNION 合并为临时表 T"]
    A --> B["按 departure_airport 分组求和 SUM(flights_count) 得表 P"]
    B --> C["子查询求表 P 中最大航班总量 MAX(cnt)"]
    C --> D["筛选 P 中总流量等于 MAX(cnt) 的机场"]
    D --> Z(["输出最繁忙机场 airport_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2112 The Airport With the Most Traffic.sql](./2112%20The%20Airport%20With%20the%20Most%20Traffic.sql)

```sql
-- @desc see:https://leetcode.com/problems/the-airport-with-the-most-traffic/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT * FROM Flights
        UNION
        SELECT arrival_airport, departure_airport, flights_count FROM Flights
    ),
    P AS (
        SELECT departure_airport, SUM(flights_count) AS cnt
        FROM T
        GROUP BY 1
    )
SELECT departure_airport AS airport_id
FROM P
WHERE cnt = (SELECT MAX(cnt) FROM P);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2112](https://leetcode.cn/problems/the-airport-with-the-most-traffic/description/) · [LeetCode #2112](https://leetcode.com/problems/the-airport-with-the-most-traffic/description/)。
