# [570. 至少有5名直接下属的经理 (Managers with at Least 5 Direct Reports)](https://leetcode.cn/problems/managers-with-at-least-5-direct-reports/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/managers-with-at-least-5-direct-reports/description/) · [LeetCode 英文题面](https://leetcode.com/problems/managers-with-at-least-5-direct-reports/description/) | 源码：[SQL](./570%20Managers%20with%20at%20Least%205%20Direct%20Reports.sql)

## 题目描述

<p>表:&nbsp;<code>Employee</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| name        | varchar |
| department  | varchar |
| managerId   | int     |
+-------------+---------+
id 是此表的主键（具有唯一值的列）。
该表的每一行表示雇员的名字、他们的部门和他们的经理的id。
如果managerId为空，则该员工没有经理。
没有员工会成为自己的管理者。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案，找出至少有<strong>五个直接下属</strong>的经理。</p>

<p>以 <strong>任意顺序 </strong>返回结果表。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Employee 表:
+-----+-------+------------+-----------+
| id  | name  | department | managerId |
+-----+-------+------------+-----------+
| 101 | John  | A          | Null      |
| 102 | Dan   | A          | 101       |
| 103 | James | A          | 101       |
| 104 | Amy   | A          | 101       |
| 105 | Anne  | A          | 101       |
| 106 | Ron   | B          | 101       |
+-----+-------+------------+-----------+
<strong>输出:</strong> 
+------+
| name |
+------+
| John |
+------+</pre>

## 解题思路（中文）

### 方法一：分组统计 + 连接

> **思考**
>
> 经理是「至少五名直接下属」的员工。先按 `managerId` 计数，再连回员工表取姓名。
>
> 分组统计每个经理的下属人数，过滤 $\ge 5$，再与 `Employee` 按 id 连接。聚合与连接分工明确，避免在原表上重复扫描下属。

我们可以先统计每个经理的直接下属人数，然后再连接 `Employee` 表，找出直接下属人数大于等于 $5$ 的经理。

## Solution Explanation (English)

### Solution 1: Grouping and Joining

> **Thinking**
>
> A manager is an employee with at least five direct reports. Count by `managerId`, then join back for names.
>
> Group-count reports, keep those with $\ge 5$, and join `Employee` on id. Aggregation and the name lookup stay separate.

We can first count the number of direct subordinates for each manager, and then join the `Employee` table to find the managers whose number of direct subordinates is greater than or equal to $5$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Employee 表"]) --> A["子查询按 managerId 分组统计 COUNT(1) AS cnt"]
    A --> B["HAVING cnt ≥ 5 筛出经理 id"]
    B --> C["与 Employee 表按 id 内连接"]
    C --> Z(["输出符合条件的经理 name"])
```

## 代码实现 / Implementation

### SQL

> 源码：[570 Managers with at Least 5 Direct Reports.sql](./570%20Managers%20with%20at%20Least%205%20Direct%20Reports.sql)

```sql
-- @desc see:https://leetcode.com/problems/managers-with-at-least-5-direct-reports/description/

# Write your MySQL query statement below
SELECT name
FROM Employee
JOIN (
    SELECT managerId AS id, COUNT(1) AS cnt
    FROM Employee
    GROUP BY 1
    HAVING cnt >= 5
) AS t
    USING (id);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #570](https://leetcode.cn/problems/managers-with-at-least-5-direct-reports/description/) · [LeetCode #570](https://leetcode.com/problems/managers-with-at-least-5-direct-reports/description/)。
