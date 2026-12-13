# [1789. 员工的直属部门 (Primary Department for Each Employee)](https://leetcode.cn/problems/primary-department-for-each-employee/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/primary-department-for-each-employee/description/) · [LeetCode 英文题面](https://leetcode.com/problems/primary-department-for-each-employee/description/) | 源码：[SQL](./1789%20Primary%20Department%20for%20Each%20Employee.sql)

## 题目描述

<p>表：<code>Employee</code></p>

<pre>
+---------------+---------+
| Column Name   |  Type   |
+---------------+---------+
| employee_id   | int     |
| department_id | int     |
| primary_flag  | varchar |
+---------------+---------+
这张表的主键为 employee_id, department_id (具有唯一值的列的组合)
employee_id 是员工的ID
department_id 是部门的ID，表示员工与该部门有关系
primary_flag 是一个枚举类型，值分别为('Y', 'N'). 如果值为'Y',表示该部门是员工的直属部门。 如果值是'N',则否
</pre>

<p>&nbsp;</p>

<p>一个员工可以属于多个部门。当一个员工加入<strong>超过一个部门</strong>的时候，他需要决定哪个部门是他的直属部门。请注意，当员工只加入一个部门的时候，那这个部门将默认为他的直属部门，虽然表记录的值为<code>'N'</code>.</p>

<p>请编写解决方案，查出员工所属的直属部门。</p>

<p>返回结果 <strong>没有顺序要求</strong> 。</p>

<p>返回结果格式如下例子所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Employee table:
+-------------+---------------+--------------+
| employee_id | department_id | primary_flag |
+-------------+---------------+--------------+
| 1           | 1             | N            |
| 2           | 1             | Y            |
| 2           | 2             | N            |
| 3           | 3             | N            |
| 4           | 2             | N            |
| 4           | 3             | Y            |
| 4           | 4             | N            |
+-------------+---------------+--------------+
<strong>输出：</strong>
+-------------+---------------+
| employee_id | department_id |
+-------------+---------------+
| 1           | 1             |
| 2           | 1             |
| 3           | 3             |
| 4           | 3             |
+-------------+---------------+
<strong>解释：</strong>
- 员工 1 的直属部门是 1
- 员工 2 的直属部门是 1
- 员工 3 的直属部门是 3
- 员工 4 的直属部门是 3</pre>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：合并

> **思考**
>
> 有主部门标记则取该行；仅属一个部门的员工即使标记为 $N$ 也要输出。两类行并起来即可。
>
> 选出 $\textit{primary\_flag}='Y'$ 的行，再 $\textit{UNION}$ 上按员工分组后个数为 $1$ 的行。

我们可以查出所有已经有直属部门的员工，然后再查出所有只属于一个部门的员工，最后我们可以使用 $\textit{UNION}$ 合并两个结果集。

## Solution Explanation (English)

### Solution 1: Merging

> **Thinking**
>
> If a primary flag is set, take that row; an employee in only one department is reported even when the flag is $N$. Union the two sets.
>
> Select rows with $\textit{primary\_flag}='Y'$, then $\textit{UNION}$ employees whose group count is $1$.

We can first query all employees who already have a direct department, and then query all employees who belong to only one department. Finally, we can merge the two results using $\textit{UNION}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Employee 表"]) --> A["查询 1: 筛选 primary_flag = 'Y' 的主部门记录"]
    A --> B["查询 2: 按 employee_id 分组并筛选 COUNT(1) = 1 的唯一部门"]
    B --> C["使用 UNION 合并并去重两份结果集"]
    C --> Z(["输出每位员工的直属部门"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1789 Primary Department for Each Employee.sql](./1789%20Primary%20Department%20for%20Each%20Employee.sql)

```sql
-- @desc see:https://leetcode.com/problems/primary-department-for-each-employee/description/

# Write your MySQL query statement below
SELECT employee_id, department_id
FROM Employee
WHERE primary_flag = 'Y'
UNION
SELECT employee_id, department_id
FROM Employee
GROUP BY 1
HAVING COUNT(1) = 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1789](https://leetcode.cn/problems/primary-department-for-each-employee/description/) · [LeetCode #1789](https://leetcode.com/problems/primary-department-for-each-employee/description/)。
