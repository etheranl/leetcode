# [1378. 使用唯一标识码替换员工ID (Replace Employee ID With The Unique Identifier)](https://leetcode.cn/problems/replace-employee-id-with-the-unique-identifier/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/replace-employee-id-with-the-unique-identifier/description/) · [LeetCode 英文题面](https://leetcode.com/problems/replace-employee-id-with-the-unique-identifier/description/) | 源码：[SQL](./1378%20Replace%20Employee%20ID%20With%20The%20Unique%20Identifier.sql)

## 题目描述

<p><code>Employees</code> 表：</p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| name          | varchar |
+---------------+---------+
在 SQL 中，id 是这张表的主键。
这张表的每一行分别代表了某公司其中一位员工的名字和 ID 。
</pre>

<p>&nbsp;</p>

<p><code>EmployeeUNI</code>&nbsp;表：</p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| unique_id     | int     |
+---------------+---------+
在 SQL 中，(id, unique_id) 是这张表的主键。
这张表的每一行包含了该公司某位员工的 ID 和他的唯一标识码（unique ID）。
</pre>

<p>&nbsp;</p>

<p>展示每位用户的<strong> 唯一标识码（unique ID ）</strong>；如果某位员工没有唯一标识码，使用 null 填充即可。</p>

<p>你可以以<strong> 任意</strong> 顺序返回结果表。</p>

<p>返回结果的格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<code><strong>输入：</strong>
Employees</code> 表:
+----+----------+
| id | name     |
+----+----------+
| 1  | Alice    |
| 7  | Bob      |
| 11 | Meir     |
| 90 | Winston  |
| 3  | Jonathan |
+----+----------+
<code>EmployeeUNI</code> 表:
+----+-----------+
| id | unique_id |
+----+-----------+
| 3  | 1         |
| 11 | 2         |
| 90 | 3         |
+----+-----------+
<strong>输出：</strong>
+-----------+----------+
| unique_id | name     |
+-----------+----------+
| null      | Alice    |
| null      | Bob      |
| 2         | Meir     |
| 3         | Winston  |
| 1         | Jonathan |
+-----------+----------+
<strong>解释：</strong>
Alice and Bob 没有唯一标识码, 因此我们使用 null 替代。
Meir 的唯一标识码是 2 。
Winston 的唯一标识码是 3 。
Jonathan 唯一标识码是 1 。</pre>

## 解题思路（中文）

### 方法一：LEFT JOIN

> **思考**
>
> 用员工表的姓名配上唯一编号表中的 $\textit{unique\_id}$，没有编号则空。左连保证没有编号的员工仍保留一行， $\textit{unique\_id}$ 自然为 $\textit{NULL}$。

我们可以使用 `LEFT JOIN` 来连接 `Employees` 和 `EmployeeUNI` 表，然后使用 `SELECT` 语句来选择 $\textit{unique\_id}$ 和 `name` 列。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Attach each employee's name to their $\textit{unique\_id}$, or null if none exists. A left join keeps employees without an id, leaving $\textit{unique\_id}$ null.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Employees 与 EmployeeUNI 表"]) --> A["以 Employees 为主表按 id 做 LEFT JOIN"]
    A --> B["匹配 EmployeeUNI 中的 unique_id"]
    B --> C["无匹配记录的员工其 unique_id 保留为 NULL"]
    C --> Z(["查询并输出 unique_id 与 name"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1378 Replace Employee ID With The Unique Identifier.sql](./1378%20Replace%20Employee%20ID%20With%20The%20Unique%20Identifier.sql)

```sql
-- @desc see:https://leetcode.com/problems/replace-employee-id-with-the-unique-identifier/description/

# Write your MySQL query statement below
SELECT unique_id, name
FROM Employees
LEFT JOIN EmployeeUNI USING (id);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1378](https://leetcode.cn/problems/replace-employee-id-with-the-unique-identifier/description/) · [LeetCode #1378](https://leetcode.com/problems/replace-employee-id-with-the-unique-identifier/description/)。
