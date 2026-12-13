# [181. 超过经理收入的员工 (Employees Earning More Than Their Managers)](https://leetcode.cn/problems/employees-earning-more-than-their-managers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/employees-earning-more-than-their-managers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/employees-earning-more-than-their-managers/description/) | 源码：[SQL](./181%20Employees%20Earning%20More%20Than%20Their%20Managers.sql)

## 题目描述

<p>表：<code>Employee</code>&nbsp;</p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| name        | varchar |
| salary      | int     |
| managerId   | int     |
+-------------+---------+
id 是该表的主键（具有唯一值的列）。
该表的每一行都表示雇员的ID、姓名、工资和经理的ID。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出收入比经理高的员工。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Employee 表:
+----+-------+--------+-----------+
| id | name  | salary | managerId |
+----+-------+--------+-----------+
| 1  | Joe   | 70000  | 3         |
| 2  | Henry | 80000  | 4         |
| 3  | Sam   | 60000  | Null      |
| 4  | Max   | 90000  | Null      |
+----+-------+--------+-----------+
<strong>输出:</strong> 
+----------+
| Employee |
+----------+
| Joe      |
+----------+
<strong>解释:</strong> Joe 是唯一挣得比经理多的雇员。</pre>

## 解题思路（中文）

### 方法一：自连接 + 条件筛选

> **思考**
>
> 员工与经理在同一张表，要通过 $\textit{managerId}$ 找到经理那一行再比薪水。自连接把员工行与经理行对齐，筛选 $\textit{salary}$ 大于经理薪水的名字即可。

我们可以通过自连接 `Employee` 表，找出员工的工资以及其经理的工资，然后筛选出工资比经理高的员工。

## Solution Explanation (English)

### Solution 1: Self-Join + Conditional Filtering

> **Thinking**
>
> Employees and managers share one table; $\textit{managerId}$ points at the manager row. A self-join lines up each employee with that manager, then we keep names whose salary is strictly larger.

We can find employees' salaries and their managers' salaries by self-joining the `Employee` table, then filter out employees whose salaries are higher than their managers' salaries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Employee 员工表"]) --> A["将 Employee 自连接为员工 e1 与经理 e2"]
    A --> B["连接条件 e1.managerId = e2.id"]
    B --> C["筛选条件 e1.salary 大于 e2.salary"]
    C --> D["投影输出满足条件的 e1.name"]
    D --> Z(["返回超过经理收入的员工"])
```

## 代码实现 / Implementation

### SQL

> 源码：[181 Employees Earning More Than Their Managers.sql](./181%20Employees%20Earning%20More%20Than%20Their%20Managers.sql)

```sql
-- @desc see:https://leetcode.com/problems/employees-earning-more-than-their-managers/description/

# Write your MySQL query statement below
SELECT e1.name Employee
FROM Employee e1
JOIN Employee e2 ON e1.managerId = e2.id
WHERE e1.salary > e2.salary;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #181](https://leetcode.cn/problems/employees-earning-more-than-their-managers/description/) · [LeetCode #181](https://leetcode.com/problems/employees-earning-more-than-their-managers/description/)。
