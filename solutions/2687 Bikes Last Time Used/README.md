# [2687. 自行车的最后使用时间 (Bikes Last Time Used ) 🔒](https://leetcode.cn/problems/bikes-last-time-used/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/bikes-last-time-used/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bikes-last-time-used/description/) | 源码：[SQL](./2687%20Bikes%20Last%20Time%20Used.sql)

## 题目描述

<p>表：<code>Bikes</code>&nbsp;</p>

<pre>
+-------------+----------+ 
| 列名        | 类型     | 
+-------------+----------+ 
| ride_id     | int      | 
| bike_number | int      | 
| start_time  | datetime |
| end_time    | datetime |
+-------------+----------+
ride_id 是该表的主键。
每行包含一个骑行信息，包括 ride_id、自行车编号、骑行的起始和结束时间。
输入保证 start_time 和 end_time 是有效的日期值。
</pre>

<p>编写一个解决方案，找出每辆自行车 <strong>最近一次被使用</strong> 的时间。</p>

<p>返回结果表按 <strong>最近被使用</strong>&nbsp;的自行车进行排序。</p>

<p>返回结果的格式如下所示：</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<strong>输入：
</strong><code>Bikes</code> 表:
+---------+-------------+---------------------+---------------------+ 
| ride_id | bike_number | start_time          | end_time            |  
+---------+-------------+---------------------+---------------------+
| 1       | W00576      | 2012-03-25 11:30:00 | 2012-03-25 12:40:00 |
| 2       | W00300      | 2012-03-25 10:30:00 | 2012-03-25 10:50:00 |
| 3       | W00455      | 2012-03-26 14:30:00 | 2012-03-26 17:40:00 |
| 4       | W00455      | 2012-03-25 12:30:00 | 2012-03-25 13:40:00 |
| 5       | W00576      | 2012-03-25 08:10:00 | 2012-03-25 09:10:00 |
| 6       | W00576      | 2012-03-28 02:30:00 | 2012-03-28 02:50:00 |
+---------+-------------+---------------------+---------------------+ 
<b>输出：</b>
+-------------+---------------------+ 
| bike_number | end_time            |  
+-------------+---------------------+
| W00576      | 2012-03-28 02:50:00 |
| W00455      | 2012-03-26 17:40:00 |
| W00300      | 2012-03-25 10:50:00 |
+-------------+---------------------+ 
<b>解释：</b>
编号为 W00576 的自行车有三次骑行记录，其中最近的骑行记录是 ride_id 为 6，于 2012-03-28 02:50:00结束。
编号为 W00300 的自行车只有一次骑行记录，所以我们直接在输出中包含结束时间。
编号为 W00455 的自行车有两次骑行记录，其中最近的骑行记录是 ride_id 为 3，于 2012-03-26 17:40:00结束。
按照最近使用的自行车顺序返回输出。</pre>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每辆车可能有多段租期，只要最后归还时刻。按 `bike_number` 分组取 `MAX(end_time)`，再按该时间降序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A bike may have many rentals; only the latest return time is needed. `GROUP BY bike_number` with `MAX(end_time)`, then order that time descending.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Bikes 租借记录表"]) --> A["按车辆编号 bike_number 分组"]
    A --> B["每组计算 MAX(end_time) 作最后归还时间"]
    B --> C["按 end_time DESC 降序排序"]
    C --> Z(["输出各自行车最后使用时间"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2687 Bikes Last Time Used.sql](./2687%20Bikes%20Last%20Time%20Used.sql)

```sql
-- @desc see:https://leetcode.com/problems/bikes-last-time-used/description/

# Write your MySQL query statement below
SELECT
    bike_number,
    MAX(end_time) AS end_time
FROM Bikes
GROUP BY bike_number
ORDER BY end_time DESC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2687](https://leetcode.cn/problems/bikes-last-time-used/description/) · [LeetCode #2687](https://leetcode.com/problems/bikes-last-time-used/description/)。
