# [1972. 同一天的第一个电话和最后一个电话 (First and Last Call On the Same Day) 🔒](https://leetcode.cn/problems/first-and-last-call-on-the-same-day/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/first-and-last-call-on-the-same-day/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-and-last-call-on-the-same-day/description/) | 源码：[SQL](./1972%20First%20and%20Last%20Call%20On%20the%20Same%20Day.sql)

## 题目描述

<p>表: <code>Calls</code></p>

<pre>
+--------------+----------+
| Column Name  | Type     |
+--------------+----------+
| caller_id    | int      |
| recipient_id | int      |
| call_time    | datetime |
+--------------+----------+
(caller_id, recipient_id, call_time) 是这个表的主键。
每一行所含的时间信息都是关于caller_id 和recipient_id的。
</pre>

<p>&nbsp;</p>

<p>编写一个 SQL 查询来找出那些ID们在<strong>任意一天</strong>的第一个电话和最后一个电话都是和同一个人的。这些电话不论是拨打者还是接收者都会被记录。</p>

<p>结果请放在一个<strong>任意次序</strong>约束的表中。</p>

<p>查询结果格式如下所示：</p>

<pre>
<strong>输入：</strong>
Calls table:
+-----------+--------------+---------------------+
| caller_id | recipient_id | call_time           |
+-----------+--------------+---------------------+
| 8         | 4            | 2021-08-24 17:46:07 |
| 4         | 8            | 2021-08-24 19:57:13 |
| 5         | 1            | 2021-08-11 05:28:44 |
| 8         | 3            | 2021-08-17 04:04:15 |
| 11        | 3            | 2021-08-17 13:07:00 |
| 8         | 11           | 2021-08-17 22:22:22 |
+-----------+--------------+---------------------+
<strong>输出：</strong>
+---------+
| user_id |
+---------+
| 1       |
| 4       |
| 5       |
| 8       |
+---------+
<strong>解释：</strong>
在 2021-08-24，这天的第一个电话和最后一个电话都是在user 8和user 4之间。user8应该被包含在答案中。
同样的，user 4在2 021-08-24 的第一个电话和最后一个电话都是和user 8的。user 4也应该被包含在答案中。
在 2021-08-11，user 1和5有一个电话。这个电话是他们彼此当天的唯一一个电话。因此这个电话是他们当天的第一个电话也是最后一个电话，他们都应该被包含在答案中。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 用户在同一天的第一通与最后一通电话若是同一人则入选。通话无向，只保留 $\texttt{caller\_id}$ 会漏掉作为接收方的记录。
>
> 先把通话按双向展开，再按日期与用户用窗口函数取最早、最晚的对方，两者相等则去重输出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A user qualifies if the first and last calls of a day share the other party. The table is directed; keeping only $\texttt{caller\_id}$ misses inbound legs.
>
> Union the reversed calls, then $\texttt{FIRST\_VALUE}$ over each (day, user) ordered by time ascending and descending. Equal endpoints, taken distinctly, are the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入通话表 Calls"]) --> A["通过 UNION ALL 将 caller 与 recipient 双向展开"]
    A --> B["按日期与 user_id 分区，按 call_time 排序"]
    B --> C["窗口函数 FIRST_VALUE 取当日首通对象"]
    B --> D["窗口函数 FIRST_VALUE 倒序取当日末通对象"]
    C --> E["筛选首通与末通为同一对象的记录"]
    D --> E
    E --> Z(["去重输出 user_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1972 First and Last Call On the Same Day.sql](./1972%20First%20and%20Last%20Call%20On%20the%20Same%20Day.sql)

```sql
-- @desc see:https://leetcode.com/problems/first-and-last-call-on-the-same-day/description/

# Write your MySQL query statement below
WITH
    s AS (
        SELECT *
        FROM Calls
        UNION ALL
        SELECT
            recipient_id,
            caller_id,
            call_time
        FROM Calls
    ),
    t AS (
        SELECT
            caller_id AS user_id,
            FIRST_VALUE(recipient_id) OVER (
                PARTITION BY DATE_FORMAT(call_time, '%Y-%m-%d'), caller_id
                ORDER BY call_time ASC
            ) AS first,
            FIRST_VALUE(recipient_id) OVER (
                PARTITION BY DATE_FORMAT(call_time, '%Y-%m-%d'), caller_id
                ORDER BY call_time DESC
            ) AS last
        FROM s
    )
SELECT DISTINCT user_id
FROM t
WHERE first = last;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1972](https://leetcode.cn/problems/first-and-last-call-on-the-same-day/description/) · [LeetCode #1972](https://leetcode.com/problems/first-and-last-call-on-the-same-day/description/)。
