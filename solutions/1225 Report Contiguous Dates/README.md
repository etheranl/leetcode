# [1225. 报告系统状态的连续日期 (Report Contiguous Dates) 🔒](https://leetcode.cn/problems/report-contiguous-dates/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/report-contiguous-dates/description/) · [LeetCode 英文题面](https://leetcode.com/problems/report-contiguous-dates/description/) | 源码：[SQL](./1225%20Report%20Contiguous%20Dates.sql)

## 题目描述

<p>表：<code>Failed</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| fail_date    | date    |
+--------------+---------+
该表主键为 fail_date (具有唯一值的列)。
该表包含失败任务的天数.
</pre>

<p>&nbsp;</p>

<p>表：&nbsp;<code>Succeeded</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| success_date | date    |
+--------------+---------+
该表主键为 success_date (具有唯一值的列)。
该表包含成功任务的天数.
</pre>

<p>&nbsp;</p>

<p>系统 <strong>每天</strong> 运行一个任务。每个任务都独立于先前的任务。任务的状态可以是失败或是成功。</p>

<p>编写解决方案找出&nbsp;<strong>2019-01-01</strong>&nbsp;到&nbsp;<strong>2019-12-31</strong> 期间任务连续同状态&nbsp;<code>period_state</code>&nbsp;的起止日期（<code>start_date</code> 和 <code>end_date</code>）。即如果任务失败了，就是失败状态的起止日期，如果任务成功了，就是成功状态的起止日期。</p>

<p>最后结果按照起始日期&nbsp;<code>start_date</code>&nbsp;排序</p>

<p>返回结果样例如下所示:</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Failed table:
+-------------------+
| fail_date         |
+-------------------+
| 2018-12-28        |
| 2018-12-29        |
| 2019-01-04        |
| 2019-01-05        |
+-------------------+
Succeeded table:
+-------------------+
| success_date      |
+-------------------+
| 2018-12-30        |
| 2018-12-31        |
| 2019-01-01        |
| 2019-01-02        |
| 2019-01-03        |
| 2019-01-06        |
+-------------------+
<strong>输出：</strong>
+--------------+--------------+--------------+
| period_state | start_date   | end_date     |
+--------------+--------------+--------------+
| succeeded    | 2019-01-01   | 2019-01-03   |
| failed       | 2019-01-04   | 2019-01-05   |
| succeeded    | 2019-01-06   | 2019-01-06   |
+--------------+--------------+--------------+
<strong>解释：</strong>
结果忽略了 2018 年的记录，因为我们只关心从 2019-01-01 到 2019-12-31 的记录
从 2019-01-01 到 2019-01-03 所有任务成功，系统状态为 "succeeded"。
从 2019-01-04 到 2019-01-05 所有任务失败，系统状态为 "failed"。
从 2019-01-06 到 2019-01-06 所有任务成功，系统状态为 "succeeded"。
</pre>

## 解题思路（中文）

### 方法一：合并 + 窗口函数 + 分组求最大最小值

> **思考**
>
> 成功与失败分属两表，连续区间却要按同一时间轴拼接。先把 $2019$ 年的失败、成功日期并成带状态的事件流。
>
> 同一状态的连续日期与其组内名次之差为常数，该差可作为岛标识。按状态与该标识分组，取最小、最大日期即一段连续区间。
>
> $\textit{UNION ALL}$ 对齐两表， $\textit{RANK}$ 制造岛键， $\textit{GROUP BY}$ 收成区间。

我们可以将两个表合并，用一个字段 $st$ 表示状态，其中 `failed` 表示失败，`succeeded` 表示成功。然后我们可以使用窗口函数，将相同状态的记录分到一组，求出每个日期与其所在组排名的差值 $pt$，作为同一个连续状态的标识。最后我们可以按照 $st$ 和 $pt$ 分组，求出每组的最小日期和最大日期，然后按照最小日期排序即可。

## Solution Explanation (English)

### Solution 1: Union + Window Function + Group By

> **Thinking**
>
> Success and failure live in two tables, yet contiguous ranges share one timeline. We union $2019$ fail and success dates into a single event stream with a state flag.
>
> For a run of the same state, date minus in-group rank is constant, and that difference labels the island. Grouping by state and that label, $\textit{MIN}$/$\textit{MAX}$ dates form each range.
>
> $\textit{UNION ALL}$ aligns the tables, $\textit{RANK}$ builds the island key, and $\textit{GROUP BY}$ collapses each range.

We can merge the two tables into one table with a field `st` representing the status, where `failed` indicates failure and `succeeded` indicates success. Then, we can use a window function to group the records with the same status into one group, and calculate the difference between each date and its rank within the group as `pt`, which serves as the identifier for the same continuous status. Finally, we can group by `st` and `pt`, and calculate the minimum and maximum dates for each group, and sort by the minimum date.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Failed 与 Succeeded 表"]) --> A["筛选 2019 年记录并打上状态标签 UNION ALL"]
    A --> B["按状态分区依日期排序计算 RANK 名次"]
    B --> C["用日期减名次生成连续区间岛标识"]
    C --> D["按状态与岛标识分组求 MIN 与 MAX 日期"]
    D --> Z(["按起始日期升序输出连续状态区间"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1225 Report Contiguous Dates.sql](./1225%20Report%20Contiguous%20Dates.sql)

```sql
-- @desc see:https://leetcode.com/problems/report-contiguous-dates/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT fail_date AS dt, 'failed' AS st
        FROM Failed
        WHERE YEAR(fail_date) = 2019
        UNION ALL
        SELECT success_date AS dt, 'succeeded' AS st
        FROM Succeeded
        WHERE YEAR(success_date) = 2019
    )
SELECT
    st AS period_state,
    MIN(dt) AS start_date,
    MAX(dt) AS end_date
FROM (
    SELECT
        *,
        SUBDATE(
            dt,
            RANK() OVER (
                PARTITION BY st
                ORDER BY dt
            )
        ) AS pt
    FROM T
) AS t
GROUP BY 1, pt
ORDER BY 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1225](https://leetcode.cn/problems/report-contiguous-dates/description/) · [LeetCode #1225](https://leetcode.com/problems/report-contiguous-dates/description/)。
