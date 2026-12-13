# [2504. 把名字和职业联系起来 (Concatenate the Name and the Profession) 🔒](https://leetcode.cn/problems/concatenate-the-name-and-the-profession/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/concatenate-the-name-and-the-profession/description/) · [LeetCode 英文题面](https://leetcode.com/problems/concatenate-the-name-and-the-profession/description/) | 源码：[SQL](./2504%20Concatenate%20the%20Name%20and%20the%20Profession.sql)

## 题目描述

<p>表: <code>Person</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| person_id   | int     |
| name        | varchar |
| profession  | ENUM    |
+-------------+---------+
<code>person_id</code> 是该表的主键（具有唯一值的列）。
该表中的每一行都包含一个人的 ID、姓名和职业。
profession 是 ENUM 类型，其值为 ('Doctor', 'Singer', 'Actor', 'Player', 'Engineer', 'Lawyer') 之一。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案报告每个人的名字，后面是他们职业的第一个字母，用括号括起来。</p>

<p>返回按 <code>person_id</code> <strong>降序排列&nbsp;</strong>的结果表。</p>

<p>返回结果格式示例如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Person 表:
+-----------+-------+------------+
| person_id | name  | profession |
+-----------+-------+------------+
| 1         | Alex  | Singer     |
| 3         | Alice | Actor      |
| 2         | Bob   | Player     |
| 4         | Messi | Doctor     |
| 6         | Tyson | Engineer   |
| 5         | Meir  | Lawyer     |
+-----------+-------+------------+
<strong>输出:</strong> 
+-----------+----------+
| person_id | name     |
+-----------+----------+
| 6         | Tyson(E) |
| 5         | Meir(L)  |
| 4         | Messi(D) |
| 3         | Alice(A) |
| 2         | Bob(P)   |
| 1         | Alex(S)  |
+-----------+----------+
<strong>解释:</strong> 请注意，在名称和职业的第一个字母之间不应该有任何空白。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要把姓名与职业首字母拼成 $\textit{name}(X)$ 的形式，并按 $\textit{person\_id}$ 降序输出。逐行在应用层拼接亦可，但题目只需一条查询。
>
> 用 $\textit{CONCAT}$ 连接姓名、括号以及 $\textit{SUBSTRING}(\textit{profession},1,1)$ 取出的首字母，再按 $\textit{person\_id}$ 降序排列即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each row should show the name followed by the first letter of the profession in parentheses, ordered by $\textit{person\_id}$ descending. Concatenating in application code works, but a single query is enough.
>
> $\textit{CONCAT}$ joins the name, parentheses, and $\textit{SUBSTRING}(\textit{profession},1,1)$; then order by $\textit{person\_id}$ descending.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Person 表"]) --> A["用 SUBSTRING(profession, 1, 1) 提取职业首字母"]
    A --> B["通过 CONCAT 将姓名与首字母拼为 name(X) 格式"]
    B --> C["按 person_id 降序排列 ORDER BY person_id DESC"]
    C --> Z(["返回查询结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2504 Concatenate the Name and the Profession.sql](./2504%20Concatenate%20the%20Name%20and%20the%20Profession.sql)

```sql
-- @desc see:https://leetcode.com/problems/concatenate-the-name-and-the-profession/description/

# Write your MySQL query statement below
SELECT person_id, CONCAT(name, "(", SUBSTRING(profession, 1, 1), ")") AS name
FROM Person
ORDER BY person_id DESC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2504](https://leetcode.cn/problems/concatenate-the-name-and-the-profession/description/) · [LeetCode #2504](https://leetcode.com/problems/concatenate-the-name-and-the-profession/description/)。
