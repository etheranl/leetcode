# [3057. 员工项目分配 (Employees Project Allocation) 🔒](https://leetcode.cn/problems/employees-project-allocation/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/employees-project-allocation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/employees-project-allocation/description/) | 源码：[SQL](./3057%20Employees%20Project%20Allocation.sql)

## 题目描述

<p>表：<code>Project</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| project_id  | int     |
| employee_id | int     |
| workload    | int     |
+-------------+---------+
employee_id 是这张表的主键（有不同值的列）。
employee_id 是 Employee 表的外键（引用列）。
这张表的每一行表示 employee_id 所指的员工正在 project_id 所指的项目上工作，以及项目的工作量。
</pre>

<p>表：<code>Employees</code></p>

<pre>
+------------------+---------+
| Column Name      | Type    |
+------------------+---------+
| employee_id      | int     |
| name             | varchar |
| team             | varchar |
+------------------+---------+
employee_id 是这张表的主键（有不同值的列）。
这张表的每一行包含一个员工的信息。
</pre>

<p>编写一个解决方案，找出分配给项目的工作量 <strong>超过各自团队</strong> 所有员工 <strong>平均工作量</strong> 的 <strong>员工</strong>。</p>

<p>返回结果表，以&nbsp;<code>employee_id</code>，<code>project_id</code>&nbsp;<strong>升序</strong> 排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong> 
Project 表：
+-------------+-------------+----------+
| project_id  | employee_id | workload |
+-------------+-------------+----------+
| 1           | 1           |  45      |
| 1           | 2           |  90      | 
| 2           | 3           |  12      |
| 2           | 4           |  68      |
+-------------+-------------+----------+
Employees 表：
+-------------+--------+------+
| employee_id | name   | team |
+-------------+--------+------+
| 1           | Khaled | A    |
| 2           | Ali    | B    |
| 3           | John   | B    |
| 4           | Doe    | A    |
+-------------+--------+------+
<strong>输出：</strong> 
+-------------+------------+---------------+------------------+
| employee_id | project_id | employee_name | project_workload |
+-------------+------------+---------------+------------------+  
| 2           | 1          | Ali           | 90               | 
| 4           | 2          | Doe           | 68               | 
+-------------+------------+---------------+------------------+
<strong>解释：</strong> 
- ID 为 1 的员工项目工作量为 45 并属于 Team A，其中平均工作量为 56.50。因为这个项目工作量没有超过小组的平均工作量，他将被排除。
- ID 为 2 的员工项目工作量为 90 并属于 Team B，其中平均工作量为 51.00。因为这个项目工作量超过小组的平均工作量，他将包含在结果中。
- ID 为 3 的员工项目工作量为 12 并属于 Team B，其中平均工作量为 51.00。因为这个项目工作量没有超过小组的平均工作量，他将被排除。
- ID 为 4 的员工项目工作量为 68 并属于 Team A，其中平均工作量为 56.50。因为这个项目工作量超过小组的平均工作量，他将包含在结果中。
结果表以 employee_id，project_id 升序排序。
</pre>

## 解题思路（中文）

### 方法一：分组统计 + 等值连接

> **思考**
>
> 找出工作量高于其所在团队平均值的员工项目。团队均值不能只用员工表，必须结合项目工作量。
>
> 员工与项目按 $\textit{employee\_id}$ 连接后，按 $\textit{team}$ 求平均工作量，再筛出高于该均值的行。
>
> 两次合并（先算均值，再回连）后按员工与项目编号排序。

我们先根据 $\textit{employee\_id}$ 连接 `Project` 表和 `Employees` 表，然后再根据 $\textit{team}$ 分组统计每个团队的平均工作量，记录在临时表 `T` 中。

然后，我们再次连接 `Project` 表和 `Employees` 表，同时连接 `T` 表，找出工作量大于团队平均工作量的员工，并且按照 $\textit{employee\_id}$ 和 `project_id` 排序。

## Solution Explanation (English)

### Solution 1: Grouping Statistics + Equi-Join

> **Thinking**
>
> We want employee–project rows whose workload exceeds the team average. That average is not in the employee table alone; it uses project workloads.
>
> Join projects to employees, average workload by $\textit{team}$, and keep rows above that mean.
>
> Two merges (compute the mean, then join it back) followed by a sort on employee and project id.

First, we join the `Project` table and the `Employees` table based on `employee_id`, then group by $\textit{team}$ to calculate the average workload of each team, and record it in the temporary table `T`.

Then, we join the `Project` table and the `Employees` table again, and also join the `T` table, to find employees whose workload is greater than the average workload of the team. Finally, we sort by `employee_id` and `project_id`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Project 与 Employees 表"]) --> A["按 employee_id 连接两表并 GROUP BY team 计算 avg_workload"]
    A --> B["主查询连接 Project, Employees 与团队均值表 T"]
    B --> C["WHERE 过滤项目 workload 大于所属团队 avg_workload"]
    C --> Z(["按 employee_id 与 project_id 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3057 Employees Project Allocation.sql](./3057%20Employees%20Project%20Allocation.sql)

```sql
-- @desc see:https://leetcode.com/problems/employees-project-allocation/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT team, AVG(workload) AS avg_workload
        FROM Project
        JOIN Employees USING (employee_id)
        GROUP BY 1
    )
SELECT
    employee_id,
    project_id,
    name AS employee_name,
    workload AS project_workload
FROM Project
JOIN Employees USING (employee_id)
JOIN T USING (team)
WHERE workload > avg_workload
ORDER BY 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3057](https://leetcode.cn/problems/employees-project-allocation/description/) · [LeetCode #3057](https://leetcode.com/problems/employees-project-allocation/description/)。
