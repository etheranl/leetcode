# [3166. 计算停车费与时长 (Calculate Parking Fees and Duration) 🔒](https://leetcode.cn/problems/calculate-parking-fees-and-duration/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/calculate-parking-fees-and-duration/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculate-parking-fees-and-duration/description/) | 源码：[SQL](./3166%20Calculate%20Parking%20Fees%20and%20Duration.sql)

## 题目描述

<p>表：<code>ParkingTransactions</code></p>

<pre>
+--------------+-----------+
| Column Name  | Type      |
+--------------+-----------+
| lot_id       | int       |
| car_id       | int       |
| entry_time   | datetime  |
| exit_time    | datetime  |
| fee_paid     | decimal   |
+--------------+-----------+
(lot_id, car_id, entry_time) 是这张表的主键（有不同值的列的组合）。
这张表的每一行包含停车场的 ID，车的 ID，入场和出场时间，以及停车时长的支付费用。
</pre>

<p>编写一个解决方案来找到 <strong>所有停车场</strong>&nbsp;中每辆车支付的 <strong>总停车费</strong>，以及 <strong>每</strong> 辆车支付的&nbsp;<strong>每小时平均费用</strong>（舍入到&nbsp;<code>2</code> 位小数）。同时，找到每辆车 <strong>总花费时间</strong> 最多的 <strong>停车场</strong>。</p>

<p>返回结果表以<em>&nbsp;</em><code>car_id</code><em><b>&nbsp;升序 </b>排序。</em></p>

<p><strong>注意：</strong>测试用例的生成方式使得单辆汽车不能同时位于多个停车场。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>ParkingTransactions 表：</p>

<pre class="example-io">
+--------+--------+---------------------+---------------------+----------+
| lot_id | car_id | entry_time          | exit_time           | fee_paid |
+--------+--------+---------------------+---------------------+----------+
| 1      | 1001   | 2023-06-01 08:00:00 | 2023-06-01 10:30:00 | 5.00     |
| 1      | 1001   | 2023-06-02 11:00:00 | 2023-06-02 12:45:00 | 3.00     |
| 2      | 1001   | 2023-06-01 10:45:00 | 2023-06-01 12:00:00 | 6.00     |
| 2      | 1002   | 2023-06-01 09:00:00 | 2023-06-01 11:30:00 | 4.00     |
| 3      | 1001   | 2023-06-03 07:00:00 | 2023-06-03 09:00:00 | 4.00     |
| 3      | 1002   | 2023-06-02 12:00:00 | 2023-06-02 14:00:00 | 2.00     |
+--------+--------+---------------------+---------------------+----------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+--------+----------------+----------------+---------------+
| car_id | total_fee_paid | avg_hourly_fee | most_time_lot |
+--------+----------------+----------------+---------------+
| 1001   | 18.00          | 2.40           | 1             |
| 1002   | 6.00           | 1.33           | 2             |
+--------+----------------+----------------+---------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>对于汽车 ID 1001：
	<ul>
		<li>从 2023-06-01 08:00:00 到 2023-06-01 10:30:00 在停车场&nbsp;1：2.5 小时，费用&nbsp;5.00</li>
		<li>从 2023-06-02 11:00:00 到 2023-06-02 12:45:00 在停车场 1：1.75 小时，费用 3.00</li>
		<li>从 2023-06-01 10:45:00 到 2023-06-01 12:00:00 在停车场 2：1.25 小时，费用 6.00</li>
		<li>从 2023-06-03 07:00:00 到 2023-06-03 09:00:00 在停车场 3：2 小时，费用 4.00</li>
	</ul>
	总共支付费用：18.00，总小时：7.5，每小时平均费用：2.40，停车场 1 总花费时间最长：4.25&nbsp;小时。</li>
	<li>对于汽车 ID 1002：
	<ul>
		<li>从 2023-06-01 09:00:00 到 2023-06-01 11:30:00 在停车场 2：2.5 小时，费用 4.00</li>
		<li>从 2023-06-02 12:00:00 到 2023-06-02 14:00:00 在停车场 3：2 小时，费用 2.00</li>
	</ul>
	总共支付费用：6.00，总小时：4.5，每小时平均费用：1.33，停车场 2 总花费时间最长：2.5 小时。</li>
</ul>

<p><b>注意：</b>&nbsp;输出表以 car_id 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：分组 + 连接

> **思考**
>
> 需要每辆车的总费用、小时均价，以及停留最久的停车场。按车再按场手写聚合后还要二次比较时长。
>
> 先按 $(\textit{car\_id},\textit{lot\_id})$ 汇总秒数，再用窗口按车对时长排名，即可标出最久车场。
>
> 将原交易表按车汇总费用与总秒数，左连排名为 $1$ 的车场，均价用总费用除以小时数并保留两位。

我们可以先按照 $\textit{car\_id}$ 和 $\textit{lot\_id}$ 进行分组，计算每辆车在每个停车场的停车时长，然后利用 `ROW_NUMBER()` 函数对每辆车在每个停车场的停车时长进行排名，找到每辆车在停车时长最长的停车场。

最后，我们可以根据 $\textit{car\_id}$ 进行分组，计算每辆车的总停车费、每小时平均费用和停车时长最长的停车场。

## Solution Explanation (English)

### Solution 1: Grouping + Joining

> **Thinking**
>
> Each car needs total fees, an hourly average, and the lot where it stayed longest. A second pass would be required after a naive group-by.
>
> Sum durations by $(\textit{car\_id},\textit{lot\_id})$, then rank lots per car by that duration to mark the longest stay.
>
> Aggregate fees and seconds from the raw table, left-join the rank-$1$ lot, and divide fee by hours rounded to two decimals.

We can first group by $\textit{car\_id}$ and $\textit{lot\_id}$ to calculate the parking duration for each car in each parking lot. Then, we use the `ROW_NUMBER()` function to rank the parking duration of each car in each parking lot to find the parking lot where each car has the longest parking duration.

Finally, we can group by $\textit{car\_id}$ to calculate the total parking fee, average hourly fee, and the parking lot with the longest parking duration for each car.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 ParkingTransactions 表"]) --> A["按 (car_id, lot_id) 聚合停车秒数 T"]
    A --> B["按车分组 ROW_NUMBER 降序排时长得 P"]
    B --> C["按 car_id 聚合总费用与总秒数得 C"]
    C --> D["C 左连 P 中 rn = 1 的最久车场"]
    D --> E["计算小时均价 ROUND(fee / (dur / 3600), 2)"]
    E --> Z(["按 car_id 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3166 Calculate Parking Fees and Duration.sql](./3166%20Calculate%20Parking%20Fees%20and%20Duration.sql)

```sql
-- @desc see:https://leetcode.com/problems/calculate-parking-fees-and-duration/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            car_id,
            lot_id,
            SUM(TIMESTAMPDIFF(SECOND, entry_time, exit_time)) AS duration
        FROM ParkingTransactions
        GROUP BY 1, 2
    ),
    P AS (
        SELECT
            *,
            ROW_NUMBER() OVER (
                PARTITION BY car_id
                ORDER BY duration DESC
            ) AS rn
        FROM T
    ),
    C AS (
        SELECT
            car_id,
            SUM(fee_paid) AS total_fee_paid,
            SUM(TIMESTAMPDIFF(SECOND, entry_time, exit_time)) AS total_seconds
        FROM ParkingTransactions
        GROUP BY car_id
    )
SELECT
    C.car_id,
    C.total_fee_paid,
    ROUND(C.total_fee_paid / (C.total_seconds / 3600), 2) AS avg_hourly_fee,
    P.lot_id AS most_time_lot
FROM C
LEFT JOIN P ON C.car_id = P.car_id AND P.rn = 1
ORDER BY C.car_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3166](https://leetcode.cn/problems/calculate-parking-fees-and-duration/description/) · [LeetCode #3166](https://leetcode.com/problems/calculate-parking-fees-and-duration/description/)。
