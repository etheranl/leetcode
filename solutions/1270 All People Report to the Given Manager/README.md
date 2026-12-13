# [1270. 向公司 CEO 汇报工作的所有人 (All People Report to the Given Manager) 🔒](https://leetcode.cn/problems/all-people-report-to-the-given-manager/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/all-people-report-to-the-given-manager/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-people-report-to-the-given-manager/description/) | 源码：[SQL](./1270%20All%20People%20Report%20to%20the%20Given%20Manager.sql)

## 题目描述

<p>员工表：<code>Employees</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| employee_id   | int     |
| employee_name | varchar |
| manager_id    | int     |
+---------------+---------+
employee_id 是这个表具有唯一值的列。
这个表中每一行中，employee_id 表示职工的 ID，employee_name 表示职工的名字，manager_id 表示该职工汇报工作的直线经理。
这个公司 CEO 是 employee_id = 1 的人。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出所有直接或间接向公司 CEO 汇报工作的职工的 <code>employee_id</code> 。</p>

<p>由于公司规模较小，经理之间的间接关系 <strong>不超过 3 个经理</strong> 。</p>

<p>可以以 <strong>任何顺序</strong> 返回无重复项的结果。</p>

<p>返回结果示例如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
<code>Employees </code>table:
+-------------+---------------+------------+
| employee_id | employee_name | manager_id |
+-------------+---------------+------------+
| 1           | Boss          | 1          |
| 3           | Alice         | 3          |
| 2           | Bob           | 1          |
| 4           | Daniel        | 2          |
| 7           | Luis          | 4          |
| 8           | Jhon          | 3          |
| 9           | Angela        | 8          |
| 77          | Robert        | 1          |
+-------------+---------------+------------+
<strong>输出：</strong>
+-------------+
| employee_id |
+-------------+
| 2           |
| 77          |
| 4           |
| 7           |
+-------------+
<strong>解释：</strong>
公司 CEO 的 employee_id 是 1.
employee_id 是 2 和 77 的职员直接汇报给公司 CEO。
employee_id 是 4 的职员间接汇报给公司 CEO 4 --&gt; 2 --&gt; 1 。
employee_id 是 7 的职员间接汇报给公司 CEO 7 --&gt; 4 --&gt; 2 --&gt; 1 。
employee_id 是 3, 8 ，9 的职员不会直接或间接的汇报给公司 CEO。 
</pre>

## 解题思路（中文）

### 方法一：两次连接

> **思考**
>
> 公司层级至多三层且 CEO 的编号为 $1$。两次自连接沿 $\textit{manager\_id}$ 走到上上级，若其为 $1$ 且本人不是 $1$，则该员工直接或间接向 CEO 汇报。连接次数与层级上限一致。

我们可以通过两次连接来找到所有直接或间接向公司 CEO 汇报工作的职工的 `employee_id`。

具体地，我们首先通过一次连接，找到每个 $\textit{manager\_id}$ 对应的上级经理的 $\textit{manager\_id}$，然后再通过一次连接，找到更上一级经理的 $\textit{manager\_id}$，最后，如果更上一级的 $\textit{manager\_id}$ 为 $1$，且员工的 `employee_id` 不为 $1$，则说明该员工直接或间接向公司 CEO 汇报工作。

## Solution Explanation (English)

### Solution 1: Two Joins

> **Thinking**
>
> The hierarchy is at most three levels and the CEO is id $1$. Two self-joins walk $\textit{manager\_id}$ to the manager's manager; if that is $1$ and the employee is not $1$, the employee reports to the CEO. The number of joins matches the depth bound.

We can use two joins to find all employees who report directly or indirectly to the company CEO.

Specifically, we first use a join to find the $\textit{manager\_id}$ of the superior manager for each $\textit{manager\_id}$, and then use another join to find the $\textit{manager\_id}$ of the higher-level manager. Finally, if the $\textit{manager\_id}$ of the higher-level manager is $1$ and the `employee_id` of the employee is not $1$, it means that the employee reports directly or indirectly to the company CEO.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Employees 表"]) --> A["e1 按 manager_id 连接上级 e2"]
    A --> B["e2 按 manager_id 连接上上级 e3"]
    B --> C["筛选 e3.manager_id = 1 且 e1.employee_id ≠ 1"]
    C --> Z(["返回符合条件的 employee_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1270 All People Report to the Given Manager.sql](./1270%20All%20People%20Report%20to%20the%20Given%20Manager.sql)

```sql
-- @desc see:https://leetcode.com/problems/all-people-report-to-the-given-manager/description/

# Write your MySQL query statement below
SELECT e1.employee_id
FROM Employees AS e1
JOIN Employees AS e2 ON e1.manager_id = e2.employee_id
JOIN Employees AS e3 ON e2.manager_id = e3.employee_id
WHERE e1.employee_id != 1 AND e3.manager_id = 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1270](https://leetcode.cn/problems/all-people-report-to-the-given-manager/description/) · [LeetCode #1270](https://leetcode.com/problems/all-people-report-to-the-given-manager/description/)。
