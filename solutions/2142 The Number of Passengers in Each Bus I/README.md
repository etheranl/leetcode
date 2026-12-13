# [2142. 每辆车的乘客人数 I (The Number of Passengers in Each Bus I) 🔒](https://leetcode.cn/problems/the-number-of-passengers-in-each-bus-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/the-number-of-passengers-in-each-bus-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-number-of-passengers-in-each-bus-i/description/) | 源码：[SQL](./2142%20The%20Number%20of%20Passengers%20in%20Each%20Bus%20I.sql)

## 题目描述

<p>表: <code>Buses</code></p>

<pre>
+--------------+------+
| Column Name  | Type |
+--------------+------+
| bus_id       | int  |
| arrival_time | int  |
+--------------+------+
bus_id 是该表的主键。
该表的每一行都包含关于 LeetCode 站点的公交车到达时间的信息。
不会出现两辆公交车会同时到达。</pre>

<p>&nbsp;</p>

<p>表: <code>Passengers</code></p>

<pre>
+--------------+------+
| Column Name  | Type |
+--------------+------+
| passenger_id | int  |
| arrival_time | int  |
+--------------+------+
passenger_id 是该表的主键。
该表的每一行都包含乘客到达 LeetCode 站的时间信息。
</pre>

<p>&nbsp;</p>

<p>公交车和乘客到达 LeetCode 站。如果一辆公交车在时间 <code>t<sub>bus</sub></code> 到站，乘客在时间 <code>t<sub>passenger</sub></code> 到站，其中 <code>t<sub>passenger</sub> &lt;= t<sub>bus</sub></code>，该乘客之前没有赶上任何公交车，则该乘客将搭乘该公交车。</p>

<p>编写一个 SQL 来查询使用每辆公交车的用户数量。</p>

<p>返回按 <code>bus_id</code> <strong>升序排序&nbsp;</strong>的结果表。</p>

<p>查询结果格式如下所示。</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Buses 表:
+--------+--------------+
| bus_id | arrival_time |
+--------+--------------+
| 1      | 2            |
| 2      | 4            |
| 3      | 7            |
+--------+--------------+
Passengers 表:
+--------------+--------------+
| passenger_id | arrival_time |
+--------------+--------------+
| 11           | 1            |
| 12           | 5            |
| 13           | 6            |
| 14           | 7            |
+--------------+--------------+
<strong>输出:</strong> 
+--------+----------------+
| bus_id | passengers_cnt |
+--------+----------------+
| 1      | 1              |
| 2      | 0              |
| 3      | 3              |
+--------+----------------+
<strong>解释:</strong> 
- 11 号乘客在时间 1 到达。
- 1 号公交车到达时间为 2，搭载 11 号乘客。

- 2 号公交车车在时间 4 到达，没有乘客。

- 12 号乘客在时间 5 到达。
- 13 号乘客在时间 6 到达。
- 14 号乘客在时间 7 到达。
- 3 号车在时间 7 到达，搭载 12、13、14 号乘客。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每辆车带走到达时间不超过该车、且尚未上车的乘客。若对每辆车扫描全部乘客，在数据较大时偏慢，也难在 SQL 中表达「上一辆车之后」。
>
> 将乘客按到达时间接到所有不晚于该时刻的车上，再按车辆到达时间排序，累计人数的差分即为本车新上车的人数。
>
> 左连接后按车分组，用 $\texttt{LAG}$ 减去前一辆车的累计人数，按 $\textit{bus\_id}$ 输出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each bus takes passengers who arrived no later than it and have not boarded yet. Scanning every passenger per bus is awkward in SQL and repeats work.
>
> Join every passenger to every bus that does not leave before the passenger arrives; the difference of running counts along bus arrival time is the number of new riders.
>
> After a left join and a per-bus count, $\texttt{LAG}$ subtracts the previous cumulative total, ordered by $\textit{bus\_id}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Buses 表 b 与 Passengers 表 p"]) --> A["b LEFT JOIN p, 条件为 p.arrival_time ≤ b.arrival_time"]
    A --> B["按 bus_id 分组统计到站累计乘客数 COUNT(passenger_id)"]
    B --> C["窗口函数 LAG 按发车时间取前一辆车的累计乘客数"]
    C --> D["用当前累计减去前车累计得本车上车人数 passengers_cnt"]
    D --> Z(["按 bus_id 升序输出每车乘客数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2142 The Number of Passengers in Each Bus I.sql](./2142%20The%20Number%20of%20Passengers%20in%20Each%20Bus%20I.sql)

```sql
-- @desc see:https://leetcode.com/problems/the-number-of-passengers-in-each-bus-i/description/

# Write your MySQL query statement below
SELECT
    bus_id,
    COUNT(passenger_id) - LAG(COUNT(passenger_id), 1, 0) OVER (
        ORDER BY b.arrival_time
    ) AS passengers_cnt
FROM Buses AS b
LEFT JOIN Passengers AS p ON p.arrival_time <= b.arrival_time
GROUP BY 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2142](https://leetcode.cn/problems/the-number-of-passengers-in-each-bus-i/description/) · [LeetCode #2142](https://leetcode.com/problems/the-number-of-passengers-in-each-bus-i/description/)。
