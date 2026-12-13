# [1978. 上级经理已离职的公司员工 (Employees Whose Manager Left the Company)](https://leetcode.cn/problems/employees-whose-manager-left-the-company/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/employees-whose-manager-left-the-company/description/) · [LeetCode 英文题面](https://leetcode.com/problems/employees-whose-manager-left-the-company/description/) | 源码：[SQL](./1978%20Employees%20Whose%20Manager%20Left%20the%20Company.sql)

## 题目描述

<p>表: <code>Employees</code></p>

<pre>
+-------------+----------+
| Column Name | Type     |
+-------------+----------+
| employee_id | int      |
| name        | varchar  |
| manager_id  | int      |
| salary      | int      |
+-------------+----------+
在 SQL 中，employee_id 是这个表的主键。
这个表包含了员工，他们的薪水和上级经理的id。
有一些员工没有上级经理（其 manager_id 是空值）。
</pre>

<p>&nbsp;</p>

<p>查找这些员工的id，他们的薪水严格少于<code>$30000</code>&nbsp;并且他们的上级经理已离职。当一个经理离开公司时，他们的信息需要从员工表中删除掉，但是表中的员工的<code>manager_id</code> &nbsp;这一列还是设置的离职经理的id&nbsp;。</p>

<p>返回的结果按照<code>employee_id&nbsp;</code>从小到大排序。</p>

<p>查询结果如下所示：</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
Employees table:
+-------------+-----------+------------+--------+
| employee_id | name      | manager_id | salary |
+-------------+-----------+------------+--------+
| 3           | Mila      | 9          | 60301  |
| 12          | Antonella | null       | 31000  |
| 13          | Emery     | null       | 67084  |
| 1           | Kalel     | 11         | 21241  |
| 9           | Mikaela   | null       | 50937  |
| 11          | Joziah    | 6          | 28485  |
+-------------+-----------+------------+--------+
<strong>输出：</strong>
+-------------+
| employee_id |
+-------------+
| 11          |
+-------------+

<strong>解释：</strong>
薪水少于 30000 美元的员工有 1 号(Kalel) 和 11号 (Joziah)。
Kalel 的上级经理是 11 号员工，他还在公司上班(他是 Joziah )。
Joziah 的上级经理是 6 号员工，他已经离职，因为员工表里面已经没有 6 号员工的信息了，它被删除了。
</pre>

## 解题思路（中文）

### 方法一：左连接

> **思考**
>
> 要薪水低于 $30000$ 且经理编号非空、但该经理已不在表中的员工。自左连接：连不上经理行即表示经理已离职。

我们可以使用左连接，将员工表自身连接一次，然后筛选出薪水小于 30000 的员工，且有上级经理，但是上级经理已经离职的员工。

## Solution Explanation (English)

### Solution 1: Left Join

> **Thinking**
>
> We want employees paid under $30000$ whose manager id is set but no longer in the table. A self left-join that fails to match the manager row detects a departed manager.

We can use a left join to connect the employee table with itself, and then filter out the employees whose salary is less than $30000$ and have a superior manager who has left the company.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Employees 表"]) --> A["将表 e1 与自身 e2 按 e1.manager_id = e2.employee_id 左连接"]
    A --> B["过滤 e1.salary 小于 30000 且 e1.manager_id 非空"]
    B --> C["筛选经理已离职记录：e2.employee_id IS NULL"]
    C --> D["按 e1.employee_id 升序排序"]
    D --> Z(["输出符合条件的 employee_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1978 Employees Whose Manager Left the Company.sql](./1978%20Employees%20Whose%20Manager%20Left%20the%20Company.sql)

```sql
-- @desc see:https://leetcode.com/problems/employees-whose-manager-left-the-company/description/

# Write your MySQL query statement below
SELECT e1.employee_id
FROM Employees AS e1
LEFT JOIN Employees AS e2 ON e1.manager_id = e2.employee_id
WHERE e1.salary < 30000 AND e1.manager_id IS NOT NULL AND e2.employee_id IS NULL
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1978](https://leetcode.cn/problems/employees-whose-manager-left-the-company/description/) · [LeetCode #1978](https://leetcode.com/problems/employees-whose-manager-left-the-company/description/)。
