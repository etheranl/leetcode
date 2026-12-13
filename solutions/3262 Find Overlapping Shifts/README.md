# [3262. 查找重叠的班次 (Find Overlapping Shifts) 🔒](https://leetcode.cn/problems/find-overlapping-shifts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-overlapping-shifts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-overlapping-shifts/description/) | 源码：[SQL](./3262%20Find%20Overlapping%20Shifts.sql)

## 题目描述

<p>表：<code>EmployeeShifts</code></p>

<pre>
+------------------+---------+
| Column Name      | Type    |
+------------------+---------+
| employee_id      | int     |
| start_time       | time    |
| end_time         | time    |
+------------------+---------+
(employee_id, start_time) 是此表的唯一主键。
这张表包含员工的排班工作，包括特定日期的开始和结束时间。
</pre>

<p>编写一个解决方案来为每个员工计算&nbsp;<strong>重叠排班</strong>&nbsp;的数量。如果一个排班的&nbsp;<code>end_time</code>&nbsp;比另一个排班的&nbsp;<code>start_time</code>&nbsp;<strong>更晚&nbsp;</strong>则认为两个排班重叠。</p>

<p>返回结果表以&nbsp;<code>employee_id</code> <strong>升序&nbsp;</strong>排序。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><b>示例：</b></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p><code>EmployeeShifts</code> 表：</p>

<pre class="example-io">
+-------------+------------+----------+
| employee_id | start_time | end_time |
+-------------+------------+----------+
| 1           | 08:00:00   | 12:00:00 |
| 1           | 11:00:00   | 15:00:00 |
| 1           | 14:00:00   | 18:00:00 |
| 2           | 09:00:00   | 17:00:00 |
| 2           | 16:00:00   | 20:00:00 |
| 3           | 10:00:00   | 12:00:00 |
| 3           | 13:00:00   | 15:00:00 |
| 3           | 16:00:00   | 18:00:00 |
| 4           | 08:00:00   | 10:00:00 |
| 4           | 09:00:00   | 11:00:00 |
+-------------+------------+----------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-------------+--------------------+
| employee_id | overlapping_shifts |
+-------------+--------------------+
| 1           | 2                  |
| 2           | 1                  |
| 4           | 1                  |
+-------------+--------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>员工 1 有 3 个排班：
	<ul>
		<li>08:00:00 到 12:00:00</li>
		<li>11:00:00 到 15:00:00</li>
		<li>14:00:00 到 18:00:00</li>
	</ul>
	第一个排班与第二个排班重叠，第二个排班与第三个排班重叠，因此有 2&nbsp;个重叠排班。</li>
	<li>员工 2&nbsp;有 2 个排班：
	<ul>
		<li>09:00:00 到 17:00:00</li>
		<li>16:00:00 到 20:00:00</li>
	</ul>
	这些排班彼此重叠，因此有 1 个重叠排班。</li>
	<li>员工 3 有 3 个排班：
	<ul>
		<li>10:00:00 到 12:00:00</li>
		<li>13:00:00 到 15:00:00</li>
		<li>16:00:00 到 18:00:00</li>
	</ul>
	这些排班没有重叠，所以员工 3 不包含在输出中。</li>
	<li>员工 4 有 2 个排班：
	<ul>
		<li>08:00:00 到 10:00:00</li>
		<li>09:00:00 到 11:00:00</li>
	</ul>
	这些排班彼此重叠，因此有 1 个重叠排班。</li>
</ul>

<p>输出展示了 employee_id 和至少有一个重叠排班的员工的重叠排班的数量，以 employee_id 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：自连接 + 分组计数

> **思考**
>
> 要统计同一员工班次两两重叠的次数。按员工分组后排序扫描亦可，自连接把「开始较早且结束晚于另一班开始」写成条件更直接。
>
> 同一 `employee_id` 上连接，限制 $t_1$ 开始更早且 $t_1$ 结束晚于 $t_2$ 开始，再按员工计数并丢掉 $0$。每对有序重叠只计一次。

我们首先使用自连接，将 `EmployeeShifts` 表连接自身。通过连接条件，确保只比较同一个员工的班次，并且检查班次之间是否存在重叠。

1. `t1.start_time < t1.start_time`：确保第一个班次的开始时间早于第二个班次的结束时间。
1. `t1.end_time > t2.start_time`：确保第一个班次的结束时间晚于第二个班次的开始时间。

接下来，我们对数据按照 `employee_id` 进行分组，统计每个员工的重叠班次数量。

最后，我们筛选出重叠班次数量大于 $0$ 的员工，并按照 `employee_id` 进行升序排序。

## Solution Explanation (English)

### Solution 1: Self-Join + Group Counting

> **Thinking**
>
> Count pairwise overlapping shifts of the same employee. Sorting per employee would work; a self-join writes “starts earlier and ends after the other start” directly.
>
> Join on `employee_id` with $t_1$ starting earlier and ending after $t_2$ starts, count per employee, and drop zeros. Each ordered overlapping pair is counted once.

We first use a self-join to connect the `EmployeeShifts` table to itself. The join condition ensures that we only compare shifts belonging to the same employee and check if there is any overlap between shifts.

1. `t1.start_time < t2.start_time`: Ensures that the start time of the first shift is earlier than the start time of the second shift.
2. `t1.end_time > t2.start_time`: Ensures that the end time of the first shift is later than the start time of the second shift.

Next, we group the data by `employee_id` and count the number of overlapping shifts for each employee.

Finally, we filter out employees with overlapping shift counts greater than $0$ and sort the results in ascending order by `employee_id`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 EmployeeShifts 表"]) --> A["自连接 t1 与 t2 匹配相同 employee_id"]
    A --> B["限制 t1.start_time 小于 t2.start_time 且 t1.end_time 大于 t2.start_time"]
    B --> C["按 employee_id 分组统计重叠次数"]
    C --> D["HAVING 过滤重叠数大于 0 并按 employee_id 排序"]
    D --> Z(["输出员工及其重叠班次数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3262 Find Overlapping Shifts.sql](./3262%20Find%20Overlapping%20Shifts.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-overlapping-shifts/description/

SELECT
    t1.employee_id,
    COUNT(*) AS overlapping_shifts
FROM EmployeeShifts t1
JOIN EmployeeShifts t2
    ON t1.employee_id = t2.employee_id
    AND t1.start_time < t2.start_time
    AND t1.end_time > t2.start_time
GROUP BY 1
HAVING overlapping_shifts > 0
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3262](https://leetcode.cn/problems/find-overlapping-shifts/description/) · [LeetCode #3262](https://leetcode.com/problems/find-overlapping-shifts/description/)。
