# [2668. 查询员工当前薪水 (Find Latest Salaries) 🔒](https://leetcode.cn/problems/find-latest-salaries/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-latest-salaries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-latest-salaries/description/) | 源码：[SQL](./2668%20Find%20Latest%20Salaries.sql)

## 题目描述

<p>表：<code><font face="monospace">Salary</font></code></p>

<pre>
+---------------+---------+ 
| 列名          | 类型    | 
+---------------+---------+ 
| emp_id        | int     | 
| firstname     | varchar |
| lastname      | varchar |
| salary        | varchar |
| department_id | varchar |
+---------------+---------+
(emp_id, salary) 是该表的主键(具有唯一值的列的组合)。
每行包含员工的详细信息和他们每年的薪水，但有些记录是旧的，包含过时的薪资信息。
</pre>

<p>找出每个员工的当前薪水，假设薪水每年增加。输出他们的 <code>emp_id</code>&nbsp;、<code>firstname</code>&nbsp;、<code>lastname</code>&nbsp;、<code>salary</code> 和 <code>department_id</code> 。</p>

<p>按&nbsp;<code>emp_id</code> <strong>升序排序</strong> 返回结果表。</p>

<p>返回结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：
</strong><code>Salary</code> 表:
+--------+-----------+----------+--------+---------------+
| emp_id | firstname | lastname | salary | department_id |
+--------+-----------+----------+--------+---------------+ 
| 1      | Todd      | Wilson   | 110000 | D1006         |
| 1      | Todd      | Wilson   | 106119 | D1006         | 
| 2      | Justin    | Simon    | 128922 | D1005         | 
| 2      | Justin    | Simon    | 130000 | D1005         | 
| 3      | Kelly     | Rosario  | 42689  | D1002         | 
| 4      | Patricia  | Powell   | 162825 | D1004         |
| 4      | Patricia  | Powell   | 170000 | D1004         |
| 5      | Sherry    | Golden   | 44101  | D1002         | 
| 6      | Natasha   | Swanson  | 79632  | D1005         | 
| 6      | Natasha   | Swanson  | 90000  | D1005         |
+--------+-----------+----------+--------+---------------+
<strong>输出：
</strong>+--------+-----------+----------+--------+---------------+
| emp_id | firstname | lastname | salary | department_id |
+--------+-----------+----------+--------+---------------+ 
| 1      | Todd      | Wilson   | 110000 | D1006         |
| 2      | Justin    | Simon    | 130000 | D1005         | 
| 3      | Kelly     | Rosario  | 42689  | D1002         | 
| 4      | Patricia  | Powell   | 170000 | D1004         |
| 5      | Sherry    | Golden   | 44101  | D1002         | 
| 6      | Natasha   | Swanson  | 90000  | D1005         |
+--------+-----------+----------+--------+---------------+<strong>
</strong>
<strong>解释：</strong>
- emp_id 1 有两条记录，工资分别为 110000 和 106119，其中 110000 是更新后的工资（假设工资每年都会增加）
- emp_id 2 有两条记录，工资分别为 128922 和 130000，其中 130000 是更新后的工资。
- emp_id 3 只有一条工资记录，因此这已经是更新后的工资。
- emp_id 4 有两条记录，工资分别为 162825 和 170000，其中 170000 是更新后的工资。
- emp_id 5 只有一条工资记录，因此这已经是更新后的工资。
- emp_id 6 有两条记录，工资分别为 79632 和 90000，其中 90000 是更新后的工资。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 同一员工可能有多条薪资记录，只需保留最高工资并按 $\textit{emp\_id}$ 输出。按员工分组后对 $\textit{salary}$ 取 $\textit{MAX}$，其余字段在组内一致，再排序即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An employee may have several salary rows; we keep the highest pay and order by $\textit{emp\_id}$. `GROUP BY emp_id` with `MAX(salary)` works because the other fields are unique per employee.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Salary 薪资表"]) --> A["按员工 emp_id 分组 GROUP BY"]
    A --> B["组内取 MAX(salary) 与其余字段"]
    B --> C["按 emp_id 升序排序 ORDER BY"]
    C --> Z(["输出各员工当前最高薪资记录"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2668 Find Latest Salaries.sql](./2668%20Find%20Latest%20Salaries.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-latest-salaries/description/

# Write your MySQL query statement below
SELECT
    emp_id,
    firstname,
    lastname,
    MAX(salary) AS salary,
    department_id
FROM Salary
GROUP BY emp_id
ORDER BY emp_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2668](https://leetcode.cn/problems/find-latest-salaries/description/) · [LeetCode #2668](https://leetcode.com/problems/find-latest-salaries/description/)。
