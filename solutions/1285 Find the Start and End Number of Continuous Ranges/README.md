# [1285. 找到连续区间的开始和结束数字 (Find the Start and End Number of Continuous Ranges) 🔒](https://leetcode.cn/problems/find-the-start-and-end-number-of-continuous-ranges/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-start-and-end-number-of-continuous-ranges/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-start-and-end-number-of-continuous-ranges/description/) | 源码：[SQL](./1285%20Find%20the%20Start%20and%20End%20Number%20of%20Continuous%20Ranges.sql)

## 题目描述

<p>表：<code>Logs</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| log_id        | int     |
+---------------+---------+
log_id 是上表具有唯一值的列。
上表的每一行包含日志表中的一个 ID。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，得到&nbsp;<code>Logs</code>&nbsp;表中的连续区间的开始数字和结束数字。</p>

<p>返回结果表按照 <code>start_id</code>&nbsp;排序。</p>

<p>结果格式如下面的例子。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Logs 表：
+------------+
| log_id     |
+------------+
| 1          |
| 2          |
| 3          |
| 7          |
| 8          |
| 10         |
+------------+
<strong>输出：</strong>
+------------+--------------+
| start_id   | end_id       |
+------------+--------------+
| 1          | 3            |
| 7          | 8            |
| 10         | 10           |
+------------+--------------+
<strong>解释：</strong>
结果表应包含 Logs 表中的所有区间。
从 1 到 3 在表中。
从 4 到 6 不在表中。
从 7 到 8 在表中。
9 不在表中。
10 在表中。</pre>

## 解题思路（中文）

### 方法一：分组 + 窗口函数

> **思考**
>
> 连续日志的编号相差 $1$。用与前一行的差是否为 $1$ 得到 $0/1$，再求前缀和，相同前缀和的行落在同一段。按该标识分组取最小、最大 $\textit{log\_id}$。

我们需要想办法将一段连续的日志分到同一组，然后对每一组进行聚合操作，得到每一组的开始日志和结束日志。

分组可以用以下两种方法实现：

1. 通过计算每个日志与前一个日志的差值，如果差值为 $1$，则说明这两个日志是连续的，我们设置 $\textit{delta}$ 为 $0$，否则设置为 $1$。然后我们对 $\textit{delta}$ 求前缀和，得到的结果就是每一行的分组的标识符。
2. 通过计算当前行的日志减去当前行的行号，得到的结果就是每一行的分组的标识符。

## Solution Explanation (English)

### Solution 1: Group By + Window Function

> **Thinking**
>
> Consecutive logs differ by $1$. A $0/1$ from “difference from the previous row is $1$”, then a prefix sum, puts a run in one group. $\textit{MIN}$/$\textit{MAX}$ $\textit{log\_id}$ per that id are the range ends.

We need to find a way to group a continuous sequence of logs into the same group, and then aggregate each group to obtain the start and end logs of each group.

There are two ways to implement grouping:

1. By calculating the difference between each log and the previous log, if the difference is $1$, then the two logs are continuous, and we set $\textit{delta}$ to $0$, otherwise we set it to $1$. Then we take the prefix sum of $\textit{delta}$ to obtain the grouping identifier for each row.
2. By calculating the difference between the current log and its row number, we obtain the grouping identifier for each row.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Logs 表"]) --> A["LAG 取前一行 log_id 计算相邻差"]
    A --> B["差为 1 置 delta=0, 否则置 1"]
    B --> C["窗口 SUM(delta) 生成连续段编号 pid"]
    C --> D["按 pid 分组取 MIN 与 MAX(log_id)"]
    D --> Z(["输出每段 start_id 与 end_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1285 Find the Start and End Number of Continuous Ranges.sql](./1285%20Find%20the%20Start%20and%20End%20Number%20of%20Continuous%20Ranges.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-the-start-and-end-number-of-continuous-ranges/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            log_id,
            SUM(delta) OVER (ORDER BY log_id) AS pid
        FROM (
            SELECT
                log_id,
                IF((log_id - LAG(log_id) OVER (ORDER BY log_id)) = 1, 0, 1) AS delta
            FROM Logs
        ) AS t
    )
SELECT MIN(log_id) AS start_id, MAX(log_id) AS end_id
FROM T
GROUP BY pid;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1285](https://leetcode.cn/problems/find-the-start-and-end-number-of-continuous-ranges/description/) · [LeetCode #1285](https://leetcode.com/problems/find-the-start-and-end-number-of-continuous-ranges/description/)。
