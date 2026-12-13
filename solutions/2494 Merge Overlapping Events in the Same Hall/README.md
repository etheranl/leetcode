# [2494. 合并在同一个大厅重叠的活动 (Merge Overlapping Events in the Same Hall) 🔒](https://leetcode.cn/problems/merge-overlapping-events-in-the-same-hall/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-overlapping-events-in-the-same-hall/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-overlapping-events-in-the-same-hall/description/) | 源码：[SQL](./2494%20Merge%20Overlapping%20Events%20in%20the%20Same%20Hall.sql)

## 题目描述

<p>表: <code>HallEvents</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| hall_id     | int  |
| start_day   | date |
| end_day     | date |
+-------------+------+
该表可能包含重复字段。
该表的每一行表示活动的开始日期和结束日期，以及活动举行的大厅。
</pre>

<p><br />
编写解决方案，合并在&nbsp;<strong>同一个大厅举行&nbsp;</strong>的所有重叠活动。如果两个活动&nbsp;<strong>至少有一天&nbsp;</strong>相同，那么它们就是重叠的。</p>

<p data-group="1-1">以<strong>任意顺序</strong>返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
HallEvents 表:
+---------+------------+------------+
| hall_id | start_day  | end_day    |
+---------+------------+------------+
| 1       | 2023-01-13 | 2023-01-14 |
| 1       | 2023-01-14 | 2023-01-17 |
| 1       | 2023-01-18 | 2023-01-25 |
| 2       | 2022-12-09 | 2022-12-23 |
| 2       | 2022-12-13 | 2022-12-17 |
| 3       | 2022-12-01 | 2023-01-30 |
+---------+------------+------------+
<strong>输出:</strong> 
+---------+------------+------------+
| hall_id | start_day  | end_day    |
+---------+------------+------------+
| 1       | 2023-01-13 | 2023-01-17 |
| 1       | 2023-01-18 | 2023-01-25 |
| 2       | 2022-12-09 | 2022-12-23 |
| 3       | 2022-12-01 | 2023-01-30 |
+---------+------------+------------+
<strong>解释:</strong> 有三个大厅。
大厅 1:
- 两个活动 ["2023-01-13", "2023-01-14"] 和 ["2023-01-14", "2023-01-17"] 重叠。我们将它们合并到一个活动中 ["2023-01-13", "2023-01-17"]。
- 活动 ["2023-01-18", "2023-01-25"] 不与任何其他活动重叠，所以我们保持原样。
大厅 2:
- 两个活动 ["2022-12-09", "2022-12-23"] 和 ["2022-12-13", "2022-12-17"] 重叠。我们将它们合并到一个活动中 ["2022-12-09", "2022-12-23"]。
大厅 3:
- 大厅只有一个活动，所以我们返回它。请注意，我们只分别考虑每个大厅的活动。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 同一大厅内按开始日排序后合并重叠或相接的活动。窗口 $\textit{MAX}(\textit{end}_\textit{day})$ 得到扫到当前行时的最晚结束日；再与上一行该值比较，若当前开始日仍不超过它则属于同一段。
>
> $\textit{LAG}$ 标记段首， $\textit{SUM}$ 得到段号，最后按大厅与段号取最小开始日与最大结束日。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Per hall, merge events that overlap or touch after ordering by start day. A running $\textit{MAX}(\textit{end}_\textit{day})$ is the latest end so far; if the next start is still $\le$ that value, it belongs to the same run.
>
> $\textit{LAG}$ flags a new run, $\textit{SUM}$ assigns a group id, then $\textit{MIN}$/$\textit{MAX}$ close each group.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 HallEvents 活动表"]) --> A["按 hall_id 分区、start_day 排序计算前缀最大 end_day"]
    A --> B["用 LAG 取上一行最大 end_day 比较当前 start_day"]
    B --> C["若当前活动不与前面重叠则标记新段起点 start = 1"]
    C --> D["窗口求和 SUM(start) 生成连续合并段号"]
    D --> E["按大厅与段号聚合 MIN(start_day) 与 MAX(end_day)"]
    E --> Z(["输出合并后的活动区间"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2494 Merge Overlapping Events in the Same Hall.sql](./2494%20Merge%20Overlapping%20Events%20in%20the%20Same%20Hall.sql)

```sql
-- @desc see:https://leetcode.com/problems/merge-overlapping-events-in-the-same-hall/description/

# Write your MySQL query statement below
WITH
    S AS (
        SELECT
            hall_id,
            start_day,
            end_day,
            MAX(end_day) OVER (
                PARTITION BY hall_id
                ORDER BY start_day
            ) AS cur_max_end_day
        FROM HallEvents
    ),
    T AS (
        SELECT
            *,
            IF(
                start_day <= LAG(cur_max_end_day) OVER (
                    PARTITION BY hall_id
                    ORDER BY start_day
                ),
                0,
                1
            ) AS start
        FROM S
    ),
    P AS (
        SELECT
            *,
            SUM(start) OVER (
                PARTITION BY hall_id
                ORDER BY start_day
            ) AS gid
        FROM T
    )
SELECT hall_id, MIN(start_day) AS start_day, MAX(end_day) AS end_day
FROM P
GROUP BY hall_id, gid;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2494](https://leetcode.cn/problems/merge-overlapping-events-in-the-same-hall/description/) · [LeetCode #2494](https://leetcode.com/problems/merge-overlapping-events-in-the-same-hall/description/)。
