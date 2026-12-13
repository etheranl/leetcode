# [3056. 快照分析 (Snaps Analysis) 🔒](https://leetcode.cn/problems/snaps-analysis/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/snaps-analysis/description/) · [LeetCode 英文题面](https://leetcode.com/problems/snaps-analysis/description/) | 源码：[SQL](./3056%20Snaps%20Analysis.sql)

## 题目描述

<p>表：<code>Activities</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| activity_id   | int     |
| user_id       | int     |
| activity_type | enum    |
| time_spent    | decimal |
+---------------+---------+
activity_id 是这张表中值互不相同的列。
activity_type 是一个 ('send', 'open') 的 ENUM (category)。
这张表包含 activity id，user id，activity type 和 time spent。
</pre>

<p>表：<code>Age</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| user_id     | int  |
| age_bucket  | enum |
+-------------+------+
user_id 是这张表中有不同值的列。
age_bucket 是一个 ('21-25', '26-30', '31-35') 的 ENUM (category)。
这张表包含 user id 和 age 组。</pre>

<p>编写一个解决方案来计算 <strong>每个年龄组</strong> <strong>发送</strong> 和 <strong>打开快照</strong> 所花费的总时间 <strong>百分比</strong>。百分比应 <strong>四舍五入</strong> 至小数点后 <code>2</code> 位。</p>

<p>以 <strong>任何</strong> 顺序返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong> 
Activities 表：
+-------------+---------+---------------+------------+
| activity_id | user_id | activity_type | time_spent |
+-------------+---------+---------------+------------+
| 7274        | 123     | open          | 4.50       | 
| 2425        | 123     | send          | 3.50       | 
| 1413        | 456     | send          | 5.67       | 
| 2536        | 456     | open          | 3.00       | 
| 8564        | 456     | send          | 8.24       | 
| 5235        | 789     | send          | 6.24       | 
| 4251        | 123     | open          | 1.25       | 
| 1435        | 789     | open          | 5.25       | 
+-------------+---------+---------------+------------+
Age 表：
+---------+------------+
| user_id | age_bucket | 
+---------+------------+
| 123     | 31-35      | 
| 789     | 21-25      | 
| 456     | 26-30      | 
+---------+------------+
<strong>输出：</strong> 
+------------+-----------+-----------+
| age_bucket | send_perc | open_perc |
+------------+-----------+-----------+
| 31-35      | 37.84     | 62.16     |
| 26-30      | 82.26     | 17.74     |
| 21-25      | 54.31     | 45.69     |
+------------+-----------+-----------+
<strong>解释：</strong> 
对于年龄组 31-35：
  - 只有一个用户属于该组，用户 ID 为 123。
  - 该用户花费在发送快照上的总时间为 3.50，并且花费在打开快照上的时间为 4.50 + 1.25 = 5.75。
  - 用户花费的总时间为 3.50 + 5.75 = 9.25。
  - 因此，发送快照百分比为 (3.50 / 9.25) * 100 = 37.84，并且打开快照百分比为 (5.75 / 9.25) * 100 = 62.16。
对于年龄组 26-30：
  - 只有一个用户属于该组，用户 ID 为 456。
  - 该用户花费在发送快照上的总时间为 5.67 + 8.24 = 13.91，并且花费在打开快照上的时间为 3.00。
  - 用户花费的总时间为 13.91 + 3.00 = 16.91。
  - 因此，发送快照百分比为 (13.91 / 16.91) * 100 = 82.26，并且打开快照百分比为 (3.00 / 16.91) * 100 = 17.74。
对于年龄组 21-25：
  - 只有一个用户属于该组，用户 ID 为 789。
  - 该用户花费在发送快照上的总时间为 6.24，并且花费在打开快照上的时间为 5.25。
  - 用户花费的总时间为 6.24 + 5.25 = 11.49。
  - 因此，发送快照百分比为 (6.24 / 11.49) * 100 = 54.31，并且打开快照百分比为 (5.25 / 11.49) * 100 = 45.69。
输出表中的所有百分比舍入到两位。
</pre>

## 解题思路（中文）

### 方法一：等值连接 + 分组求和

> **思考**
>
> 按年龄段统计 send/open 时间占比。活动与年龄在两张表，需先对齐用户。
>
> 按 $(\textit{age\_bucket}, \textit{activity\_type})$ 求和后再透视成两列，避免对 send、open 分别写条件聚合。
>
> 合并、分组、透视后用两列之和作分母计算百分比。

我们可以通过等值连接，将 `Activities` 表和 `Age` 表按照 `user_id` 进行连接，然后再按照 $\textit{age\_bucket}$ 进行分组，最后计算每个年龄段的发送和打开的百分比。

## Solution Explanation (English)

### Solution 1: Equi-Join + Group By Summation

> **Thinking**
>
> We want send/open time shares per age bucket. Activity and age live in two tables, so users must be joined first.
>
> Summing by $(\textit{age\_bucket}, \textit{activity\_type})$ and pivoting to two columns avoids separate conditional aggregates.
>
> After the merge, group, and pivot, each percentage uses the sum of the two columns as the denominator.

We can perform an equi-join to connect the `Activities` table and the `Age` table based on `user_id`. Then, group by $\textit{age\_bucket}$ and finally calculate the percentage of sends and opens for each age group.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Activities 与 Age 表"]) --> A["按 user_id 等值内连接两表"]
    A --> B["GROUP BY age_bucket 按年龄段分组"]
    B --> C["条件求和计算 send 与 open 各自时间与总时间"]
    C --> D["计算占比并 ROUND 保留两位小数"]
    D --> Z(["输出各年龄段 send_perc 与 open_perc"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3056 Snaps Analysis.sql](./3056%20Snaps%20Analysis.sql)

```sql
-- @desc see:https://leetcode.com/problems/snaps-analysis/description/

# Write your MySQL query statement below
SELECT
    age_bucket,
    ROUND(100 * SUM(IF(activity_type = 'send', time_spent, 0)) / SUM(time_spent), 2) AS send_perc,
    ROUND(100 * SUM(IF(activity_type = 'open', time_spent, 0)) / SUM(time_spent), 2) AS open_perc
FROM Activities
JOIN Age USING (user_id)
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3056](https://leetcode.cn/problems/snaps-analysis/description/) · [LeetCode #3056](https://leetcode.com/problems/snaps-analysis/description/)。
