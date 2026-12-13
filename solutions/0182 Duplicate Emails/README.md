# [182. 查找重复的电子邮箱 (Duplicate Emails)](https://leetcode.cn/problems/duplicate-emails/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/duplicate-emails/description/) · [LeetCode 英文题面](https://leetcode.com/problems/duplicate-emails/description/) | 源码：[SQL](./182%20Duplicate%20Emails.sql)

## 题目描述

<p><meta charset="UTF-8" /></p>

<p>表:&nbsp;<code>Person</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| email       | varchar |
+-------------+---------+
id 是该表的主键（具有唯一值的列）。
此表的每一行都包含一封电子邮件。电子邮件不包含大写字母。
</pre>

<p>&nbsp;</p>

<p>编写解决方案来报告所有重复的电子邮件。 请注意，可以保证电子邮件字段不为 NULL。</p>

<p>以&nbsp;<strong>任意顺序&nbsp;</strong>返回结果表。</p>

<p>结果格式如下例。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> 
Person 表:
+----+---------+
| id | email   |
+----+---------+
| 1  | a@b.com |
| 2  | c@d.com |
| 3  | a@b.com |
+----+---------+
<strong>输出:</strong> 
+---------+
| Email   |
+---------+
| a@b.com |
+---------+
<strong>解释:</strong> a@b.com 出现了两次。</pre>

## 解题思路（中文）

### 方法一：分组统计

> **思考**
>
> 找出出现超过一次的邮箱。按 $\textit{email}$ 分组后用 $\textit{HAVING}\,\textit{COUNT}>1$ 留下重复项，语义就是「出现次数」。

我们可以使用 `GROUP BY` 语句，按照 $\textit{email}$ 字段进行分组，然后使用 $\textit{HAVING}$ 语句，筛选出现次数大于 $1$ 的 $\textit{email}$。

## Solution Explanation (English)

### Solution 1: Group By + Having

> **Thinking**
>
> Find emails that occur more than once. Group by $\textit{email}$ and keep groups with $\textit{HAVING}\,\textit{COUNT}>1$. That is exactly “frequency above one”.

We can use the `GROUP BY` statement to group the data by the $\textit{email}$ field, and then use the $\textit{HAVING}$ statement to filter out the $\textit{email}$ addresses that appear more than once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Person 人员表"]) --> A["按 email 字段执行 GROUP BY 分组"]
    A --> B["统计每组记录数 COUNT(1)"]
    B --> C["用 HAVING COUNT(1) 大于 1 过滤"]
    C --> D["投影输出重复出现的 email"]
    D --> Z(["返回重复邮箱列表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[182 Duplicate Emails.sql](./182%20Duplicate%20Emails.sql)

```sql
-- @desc see:https://leetcode.com/problems/duplicate-emails/description/

# Write your MySQL query statement below
SELECT email
FROM Person
GROUP BY 1
HAVING COUNT(1) > 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #182](https://leetcode.cn/problems/duplicate-emails/description/) · [LeetCode #182](https://leetcode.com/problems/duplicate-emails/description/)。
