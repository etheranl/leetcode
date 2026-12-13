# [177. 第N高的薪水 (Nth Highest Salary)](https://leetcode.cn/problems/nth-highest-salary/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/nth-highest-salary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/nth-highest-salary/description/) | 源码：[SQL](./177%20Nth%20Highest%20Salary.sql)

## 题目描述

<p>表:&nbsp;<code>Employee</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| id          | int  |
| salary      | int  |
+-------------+------+
id 是该表的主键（列中的值互不相同）。
该表的每一行都包含有关员工工资的信息。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案查询&nbsp;<code>Employee</code> 表中第 <code>n</code> 高的&nbsp;<strong>不同</strong> 工资。如果少于&nbsp;<code>n</code> 个不同工资，查询结果应该为&nbsp;<code>null</code> 。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Employee table:
+----+--------+
| id | salary |
+----+--------+
| 1  | 100    |
| 2  | 200    |
| 3  | 300    |
+----+--------+
n = 2
<strong>输出:</strong> 
+------------------------+
| getNthHighestSalary(2) |
+------------------------+
| 200                    |
+------------------------+
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> 
Employee 表:
+----+--------+
| id | salary |
+----+--------+
| 1  | 100    |
+----+--------+
n = 2
<strong>输出:</strong> 
+------------------------+
| getNthHighestSalary(2) |
+------------------------+
| null                   |
+------------------------+</pre>

## 解题思路（中文）

### 方法一：排序 + LIMIT

> **思考**
>
> 把「第二高」推广到第 $N$ 高：去重、降序后取下标 $N-1$。 $N<1$ 或不足 $N$ 个不同薪水时返回 $\textit{NULL}$。SQL 里用 $\textit{LIMIT}\,1\,\textit{OFFSET}\,N-1$ 定位该行，外层保证空结果变成 $\textit{NULL}$。

我们可以先对 `salary` 进行降序排序，然后使用 $\textit{LIMIT}$ 语句获取第 $n$ 高的工资。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Generalize “second highest” to the $N$-th: distinct salaries descending, then index $N-1$. $N<1$ or fewer than $N$ distinct values yields $\textit{NULL}$. In SQL, $\textit{LIMIT}\,1\,\textit{OFFSET}\,N-1$ finds that row; an outer query turns an empty result into $\textit{NULL}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入参数 N 与 Employee 表"]) --> A["设置偏移量 N = N - 1"]
    A --> B["子查询 DISTINCT salary 并按 DESC 排序"]
    B --> C["使用 LIMIT 1 OFFSET N 定位第 N 高薪水"]
    C --> D["外层标量子查询保障不足 N 项时返回 NULL"]
    D --> Z(["返回单行整型薪水结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[177 Nth Highest Salary.sql](./177%20Nth%20Highest%20Salary.sql)

```sql
-- @desc see:https://leetcode.com/problems/nth-highest-salary/description/

CREATE FUNCTION getNthHighestSalary(N INT) RETURNS INT
BEGIN
    SET N = N - 1;
  RETURN (
      # Write your MySQL query statement below.
      SELECT (
          SELECT DISTINCT salary
          FROM Employee
          ORDER BY salary DESC
          LIMIT 1 OFFSET N
      )
  );
END
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #177](https://leetcode.cn/problems/nth-highest-salary/description/) · [LeetCode #177](https://leetcode.com/problems/nth-highest-salary/description/)。
