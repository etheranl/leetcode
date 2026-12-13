# [3308. 寻找表现最佳的司机 (Find Top Performing Driver) 🔒](https://leetcode.cn/problems/find-top-performing-driver/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-top-performing-driver/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-top-performing-driver/description/) | 源码：[SQL](./3308%20Find%20Top%20Performing%20Driver.sql)

## 题目描述

<p>表：<font face="monospace"><code>Drivers</code></font></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| driver_id    | int     |
| name         | varchar |
| age          | int     |
| experience   | int     |
| accidents    | int     |
+--------------+---------+
(driver_id) 是这张表的唯一主键。
每一行包含一个司机 ID，他们的名字，年龄，驾龄年数，以及事故数。
</pre>

<p>表：<font face="monospace"><code>Vehicles</code></font></p>

<pre>
+--------------+---------+
| vehicle_id   | int     |
| driver_id    | int     |
| model        | varchar |
| fuel_type    | varchar |
| mileage      | int     |
+--------------+---------+
(vehicle_id, driver_id, fuel_type) 是这张表的唯一主键。
每一行包含机动车 ID，驾驶员，车型，动力类型和里程数。
</pre>

<p>表：<font face="monospace"><code>Trips</code></font></p>

<pre>
+--------------+---------+
| trip_id      | int     |
| vehicle_id   | int     |
| distance     | int     |
| duration     | int     |
| rating       | int     |
+--------------+---------+
(trip_id) 是这张表的唯一主键。
每一行包含行程 ID，使用的机动车，覆盖的距离（以米计），行程市场（以分钟计），以及乘客评分（1-5）。
</pre>

<p>优步正在基于司机的行程分析他们的情况。编写一个解决方案，根据下列标准来找到 <strong>每种动力类型</strong> 中&nbsp;<strong>表现最好的司机</strong>：</p>

<ol>
	<li>一个司机的表现由他们行程的 <strong>平均评分</strong>&nbsp;计算。平均评分应该舍入到&nbsp;<code>2</code>&nbsp;位小数。</li>
	<li>如果两个司机有相同的平均评分，<strong>里程数更多</strong>&nbsp;的司机评分更高。</li>
	<li>如果 <strong>依旧持平</strong>，选择 <strong>事故数最少</strong>&nbsp;的司机。</li>
</ol>

<p>返回结果表以&nbsp;<code>fuel_type</code> <strong>升序&nbsp;</strong>排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p><code>Drivers</code> 表：</p>

<pre class="example-io">
+-----------+----------+-----+------------+-----------+
| driver_id | name     | age | experience | accidents |
+-----------+----------+-----+------------+-----------+
| 1         | Alice    | 34  | 10         | 1         |
| 2         | Bob      | 45  | 20         | 3         |
| 3         | Charlie  | 28  | 5          | 0         |
+-----------+----------+-----+------------+-----------+
</pre>

<p><code>Vehicles</code> 表：</p>

<pre class="example-io">
+------------+-----------+---------+-----------+---------+
| vehicle_id | driver_id | model   | fuel_type | mileage |
+------------+-----------+---------+-----------+---------+
| 100        | 1         | Sedan   | Gasoline  | 20000   |
| 101        | 2         | SUV     | Electric  | 30000   |
| 102        | 3         | Coupe   | Gasoline  | 15000   |
+------------+-----------+---------+-----------+---------+
</pre>

<p><code>Trips</code> 表：</p>

<pre class="example-io">
+---------+------------+----------+----------+--------+
| trip_id | vehicle_id | distance | duration | rating |
+---------+------------+----------+----------+--------+
| 201     | 100        | 50       | 30       | 5      |
| 202     | 100        | 30       | 20       | 4      |
| 203     | 101        | 100      | 60       | 4      |
| 204     | 101        | 80       | 50       | 5      |
| 205     | 102        | 40       | 30       | 5      |
| 206     | 102        | 60       | 40       | 5      |
+---------+------------+----------+----------+--------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-----------+-----------+--------+----------+
| fuel_type | driver_id | rating | distance |
+-----------+-----------+--------+----------+
| Electric  | 2         | 4.50   | 180      |
| Gasoline  | 3         | 5.00   | 100      |
+-----------+-----------+--------+----------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>对于动力类型&nbsp;<code>Gasoline</code>，Alice（司机 1）和&nbsp;Charlie（司机 3）有行程。Charlie 平均评分为 5.0，而 Alice 为 4.5。因此，选择 Charlie。</li>
	<li>对于动力类型&nbsp;<code>Electric</code>，Bob（司机 2）是唯一的司机，评分为 4.5，因此选择他。</li>
</ul>

<p>输出表以&nbsp;<code>fuel_type</code>&nbsp;升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：等值连接 + 分组 + 窗口函数

> **思考**
>
> 每种燃料类型需要评分最高、里程最大、事故最少的司机；并列时全部保留。连接 $\textit{Drivers}$、 $\textit{Vehicles}$、 $\textit{Trips}$ 后按燃料与司机聚合，即可得到三项指标。
>
> 仅用 $\textit{GROUP BY}$ 加 $\textit{MAX}$ 无法在并列时同时带出 $\textit{driver\_id}$。
>
> 因此对聚合结果按评分降序、里程降序、事故升序做 $\textit{RANK}$，筛 $rk=1$，再按燃料类型排序输出。

我们可以使用等值连接，将 $\textit{Drivers}$ 表和 $\textit{Vehicles}$ 表按照 $\textit{driver\_id}$ 连接，再与 $\textit{Trips}$ 表按照 `vehicle_id` 连接，然后按照 `fuel_type`、 $\textit{driver\_id}$ 分组，计算每个司机的平均评分、总行驶里程、总事故次数，然后使用 `RANK()` 窗口函数，将每种燃料类型的司机按照评分降序、总行驶里程降序、总事故次数升序排名，最后筛选出每种燃料类型的排名为 1 的司机。

## Solution Explanation (English)

### Solution 1: Equi-join + Grouping + Window Function

> **Thinking**
>
> For each fuel type we need the driver with the best rating, then the largest distance, then the fewest accidents, keeping ties. Joining $\textit{Drivers}$, $\textit{Vehicles}$, and $\textit{Trips}$ and grouping by fuel type and driver yields those three aggregates.
>
> A plain $\textit{GROUP BY}$ with $\textit{MAX}$ cannot return every tied $\textit{driver\_id}$.
>
> We therefore rank the aggregates by rating descending, distance descending, and accidents ascending, keep $rk=1$, and order by fuel type.

We can use equi-join to join the $\textit{Drivers}$ table with the $\textit{Vehicles}$ table on $\textit{driver\_id}$, and then join with the $\textit{Trips}$ table on `vehicle_id`. Next, we group by `fuel_type` and $\textit{driver\_id}$ to calculate each driver's average rating, total mileage, and total accident count. Then, using the `RANK()` window function, we rank the drivers of each fuel type in descending order of rating, descending order of total mileage, and ascending order of total accident count. Finally, we filter out the driver ranked 1 for each fuel type.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Drivers, Vehicles, Trips 表"]) --> A["按 driver_id 与 vehicle_id 执行内连接"]
    A --> B["按 fuel_type, driver_id 分组算均分、总里程、总事故"]
    B --> C["按 fuel_type 分区执行 RANK() OVER 排序"]
    C --> D["排序规则：评分降序、里程降序、事故升序"]
    D --> Z(["筛选排名 rk = 1 的司机按 fuel_type 排序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3308 Find Top Performing Driver.sql](./3308%20Find%20Top%20Performing%20Driver.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-top-performing-driver/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            fuel_type,
            driver_id,
            ROUND(AVG(rating), 2) rating,
            SUM(distance) distance,
            SUM(accidents) accidents
        FROM Drivers
        JOIN Vehicles USING (driver_id)
        JOIN Trips USING (vehicle_id)
        GROUP BY fuel_type, driver_id
    ),
    P AS (
        SELECT
            *,
            RANK() OVER (
                PARTITION BY fuel_type
                ORDER BY rating DESC, distance DESC, accidents
            ) rk
        FROM T
    )
SELECT fuel_type, driver_id, rating, distance
FROM P
WHERE rk = 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3308](https://leetcode.cn/problems/find-top-performing-driver/description/) · [LeetCode #3308](https://leetcode.com/problems/find-top-performing-driver/description/)。
