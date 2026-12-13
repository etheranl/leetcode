# [1661. 每台机器的进程平均运行时间 (Average Time of Process per Machine)](https://leetcode.cn/problems/average-time-of-process-per-machine/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/average-time-of-process-per-machine/description/) · [LeetCode 英文题面](https://leetcode.com/problems/average-time-of-process-per-machine/description/) | 源码：[SQL](./1661%20Average%20Time%20of%20Process%20per%20Machine.sql)

## 题目描述

<p>表: <code>Activity</code></p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| machine_id     | int     |
| process_id     | int     |
| activity_type  | enum    |
| timestamp      | float   |
+----------------+---------+
该表展示了一家工厂网站的用户活动。
(machine_id, process_id, activity_type) 是当前表的主键（具有唯一值的列的组合）。
machine_id 是一台机器的ID号。
process_id 是运行在各机器上的进程ID号。
activity_type 是枚举类型 ('start', 'end')。
timestamp 是浮点类型,代表当前时间(以秒为单位)。
'start' 代表该进程在这台机器上的开始运行时间戳 , 'end' 代表该进程在这台机器上的终止运行时间戳。
同一台机器，同一个进程都有一对开始时间戳和结束时间戳，而且开始时间戳永远在结束时间戳前面。</pre>

<p>&nbsp;</p>

<p>现在有一个工厂网站有几台机器运行，每台机器上运行着一个或更多进程 。编写解决方案，计算每台机器各自完成一个进程任务的平均耗时。</p>

<p>完成一个进程任务的时间指进程的<code>'end' 时间戳</code> 减去&nbsp;<code>'start' 时间戳</code>。平均耗时通过计算每台机器上所有进程任务的总耗费时间除以那台机器上的总进程数量获得。</p>

<p>结果表必须包含<code>machine_id（机器ID）</code> 和对应的&nbsp;<strong>average time（平均耗时）</strong>&nbsp;别名&nbsp;<code>processing_time</code>，且<strong>四舍五入保留3位小数。</strong></p>

<p>以 <strong>任意顺序</strong> 返回表。</p>

<p>具体参考例子如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Activity table:
+------------+------------+---------------+-----------+
| machine_id | process_id | activity_type | timestamp |
+------------+------------+---------------+-----------+
| 0          | 0          | start         | 0.712     |
| 0          | 0          | end           | 1.520     |
| 0          | 1          | start         | 3.140     |
| 0          | 1          | end           | 4.120     |
| 1          | 0          | start         | 0.550     |
| 1          | 0          | end           | 1.550     |
| 1          | 1          | start         | 0.430     |
| 1          | 1          | end           | 1.420     |
| 2          | 0          | start         | 4.100     |
| 2          | 0          | end           | 4.512     |
| 2          | 1          | start         | 2.500     |
| 2          | 1          | end           | 5.000     |
+------------+------------+---------------+-----------+
<strong>输出：</strong>
+------------+-----------------+
| machine_id | processing_time |
+------------+-----------------+
| 0          | 0.894           |
| 1          | 0.995           |
| 2          | 1.456           |
+------------+-----------------+
<strong>解释：</strong>
一共有3台机器,每台机器运行着两个进程.
机器 0 的平均耗时: ((1.520 - 0.712) + (4.120 - 3.140)) / 2 = 0.894
机器 1 的平均耗时: ((1.550 - 0.550) + (1.420 - 0.430)) / 2 = 0.995
机器 2 的平均耗时: ((4.512 - 4.100) + (5.000 - 2.500)) / 2 = 1.456</pre>

## 解题思路（中文）

### 方法一：分组统计

> **思考**
>
> 每台机器上进程成对出现 start/end，平均耗时是各对 $(\textit{end}-\textit{start})$ 的均值。按 $\texttt{machine\_id}$ 分组后，把 start 取负、end 取正再平均，得到的是一半差值，因而要再乘 $2$。
>
> $\texttt{CASE WHEN}$ 写符号， $\texttt{AVG}$ 后 $\texttt{ROUND}$ 到三位小数。

我们可以根据 `machine_id` 分组，然后利用 `AVG` 函数计算每台机器上所有进程任务的平均耗时。由于机器上的每个进程任务都有一对开始时间戳和结束时间戳，完成一个进程任务的时间指进程的 $\textit{end}$ 时间戳 减去 $\textit{start}$ 时间戳，因此我们可以利用 `CASE WHEN` 或者 `IF` 函数来计算每个进程任务的耗时，最后再利用 `AVG` 函数计算每台机器上所有进程任务的平均耗时。

注意，每台机器有 $2$ 个进程任务，因此我们需要将计算出的平均耗时乘以 $2$。

## Solution Explanation (English)

### Solution 1: Grouping and Aggregation

> **Thinking**
>
> Processes come in start/end pairs per machine; the mean duration is the average of $(\textit{end}-\textit{start})$. Grouping by $\texttt{machine\_id}$, negating starts and averaging, yields half the difference, so we multiply by $2$.
>
> A $\texttt{CASE WHEN}$ supplies the sign; $\texttt{AVG}$ is then $\texttt{ROUND}$ed to three decimals.

We can group by `machine_id` and use the `AVG` function to calculate the average time consumption of all process tasks on each machine. Since each process task on the machine has a pair of start and end timestamps, the time consumption of each process task can be calculated by subtracting the $\textit{start}$ timestamp from the $\textit{end}$ timestamp. Therefore, we can use the `CASE WHEN` or `IF` function to calculate the time consumption of each process task, and then use the `AVG` function to calculate the average time consumption of all process tasks on each machine.

Note that each machine has $2$ process tasks, so we need to multiply the calculated average time consumption by $2$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入进程活动表 Activity"]) --> A["按 machine_id 对所有记录分组"]
    A --> B["用 CASE WHEN 将 start 时间取负、end 取正"]
    B --> C["求每组平均值的 2 倍即单进程平均耗时"]
    C --> Z(["ROUND 保留 3 位小数输出 processing_time"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1661 Average Time of Process per Machine.sql](./1661%20Average%20Time%20of%20Process%20per%20Machine.sql)

```sql
-- @desc see:https://leetcode.com/problems/average-time-of-process-per-machine/description/

# Write your MySQL query statement below
SELECT
    machine_id,
    ROUND(
        AVG(
            CASE
                WHEN activity_type = 'start' THEN -timestamp
                ELSE timestamp
            END
        ) * 2,
        3
    ) AS processing_time
FROM Activity
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1661](https://leetcode.cn/problems/average-time-of-process-per-machine/description/) · [LeetCode #1661](https://leetcode.com/problems/average-time-of-process-per-machine/description/)。
