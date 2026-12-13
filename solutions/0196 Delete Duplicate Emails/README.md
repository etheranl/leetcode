# [196. 删除重复的电子邮箱 (Delete Duplicate Emails)](https://leetcode.cn/problems/delete-duplicate-emails/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-duplicate-emails/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-duplicate-emails/description/) | 源码：[SQL](./196%20Delete%20Duplicate%20Emails.sql)

## 题目描述

<p>表:&nbsp;<code>Person</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| email       | varchar |
+-------------+---------+
id 是该表的主键列(具有唯一值的列)。
该表的每一行包含一封电子邮件。电子邮件将不包含大写字母。
</pre>

<p>&nbsp;</p>

<p>编写解决方案<strong> 删除</strong> 所有重复的电子邮件，只保留一个具有最小 <code>id</code> 的唯一电子邮件。</p>

<p>（对于 SQL 用户，请注意你应该编写一个 <code>DELETE</code> 语句而不是 <code>SELECT</code> 语句。）</p>

<p>（对于 Pandas 用户，请注意你应该直接修改 <code>Person</code> 表。）</p>

<p>运行脚本后，显示的答案是 <code>Person</code> 表。驱动程序将首先编译并运行您的代码片段，然后再显示 <code>Person</code> 表。<code>Person</code> 表的最终顺序 <strong>无关紧要</strong> 。</p>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Person 表:
+----+------------------+
| id | email            |
+----+------------------+
| 1  | john@example.com |
| 2  | bob@example.com  |
| 3  | john@example.com |
+----+------------------+
<strong>输出:</strong> 
+----+------------------+
| id | email            |
+----+------------------+
| 1  | john@example.com |
| 2  | bob@example.com  |
+----+------------------+
<strong>解释:</strong> john@example.com重复两次。我们保留最小的Id = 1。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 同一邮箱只留 $id$ 最小的那一行。按邮箱分组取 $\textit{MIN}(id)$，删除不在这个集合里的行。子查询再包一层是为了让 MySQL 允许对正在删除的表做聚合。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Keep the smallest $id$ per email. $\textit{MIN}(id)$ grouped by email is the survivor set; delete the rest. The extra subquery wrapper is what lets MySQL aggregate a table that is being deleted.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Person 表"]) --> A["内层临时表按 email 分组求 MIN(id)"]
    A --> B["保留每个邮箱对应的最小 id 集合"]
    B --> C["执行 DELETE FROM Person WHERE id NOT IN 集合"]
    C --> D["绕过 MySQL 同表查询更新限制并删重"]
    D --> Z(["完成去重删除"])
```

## 代码实现 / Implementation

### SQL

> 源码：[196 Delete Duplicate Emails.sql](./196%20Delete%20Duplicate%20Emails.sql)

```sql
-- @desc see:https://leetcode.com/problems/delete-duplicate-emails/description/

# Write your MySQL query statement below
DELETE FROM Person
WHERE id NOT IN (SELECT MIN(id) FROM (SELECT * FROM Person) AS p GROUP BY email);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #196](https://leetcode.cn/problems/delete-duplicate-emails/description/) · [LeetCode #196](https://leetcode.com/problems/delete-duplicate-emails/description/)。
