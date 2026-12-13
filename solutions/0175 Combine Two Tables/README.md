# [175. 组合两个表 (Combine Two Tables)](https://leetcode.cn/problems/combine-two-tables/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/combine-two-tables/description/) · [LeetCode 英文题面](https://leetcode.com/problems/combine-two-tables/description/) | 源码：[SQL](./175%20Combine%20Two%20Tables.sql)

## 题目描述

<p>表: <code>Person</code></p>

<pre>
+-------------+---------+
| 列名         | 类型     |
+-------------+---------+
| PersonId    | int     |
| FirstName   | varchar |
| LastName    | varchar |
+-------------+---------+
personId 是该表的主键（具有唯一值的列）。
该表包含一些人的 ID 和他们的姓和名的信息。
</pre>

<p>&nbsp;</p>

<p>表: <code>Address</code></p>

<pre>
+-------------+---------+
| 列名         | 类型    |
+-------------+---------+
| AddressId   | int     |
| PersonId    | int     |
| City        | varchar |
| State       | varchar |
+-------------+---------+
addressId 是该表的主键（具有唯一值的列）。
该表的每一行都包含一个 ID = PersonId 的人的城市和州的信息。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，报告 <code>Person</code> 表中每个人的姓、名、城市和州。如果 <code>personId</code> 的地址不在&nbsp;<code>Address</code>&nbsp;表中，则报告为&nbsp;<code>null</code>&nbsp;。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Person表:
+----------+----------+-----------+
| personId | lastName | firstName |
+----------+----------+-----------+
| 1        | Wang     | Allen     |
| 2        | Alice    | Bob       |
+----------+----------+-----------+
Address表:
+-----------+----------+---------------+------------+
| addressId | personId | city          | state      |
+-----------+----------+---------------+------------+
| 1         | 2        | New York City | New York   |
| 2         | 3        | Leetcode      | California |
+-----------+----------+---------------+------------+
<strong>输出:</strong> 
+-----------+----------+---------------+----------+
| firstName | lastName | city          | state    |
+-----------+----------+---------------+----------+
| Allen     | Wang     | Null          | Null     |
| Bob       | Alice    | New York City | New York |
+-----------+----------+---------------+----------+
<strong>解释:</strong> 
地址表中没有 personId = 1 的地址，所以它们的城市和州返回 null。
addressId = 1 包含了 personId = 2 的地址信息。</pre>

## 解题思路（中文）

### 方法一：左连接

> **思考**
>
> 每人一行，地址缺失时城市与州应为 $\textit{NULL}$。内连接会丢掉没有地址的人。左连接以 $\textit{Person}$ 为驱动表，按 $\textit{personId}$ 对齐 $\textit{Address}$，无匹配行时右侧自然为空，正好符合题意。

我们可以使用左连接，将 $\textit{Person}$ 表左连接 $\textit{Address}$ 表，连接条件为 `Person.personId = Address.personId`，这样就可以得到每个人的姓、名、城市和州。如果 $\textit{personId}$ 的地址不在 $\textit{Address}$ 表中，则报告为空 `null`。

## Solution Explanation (English)

### Solution 1: LEFT JOIN

> **Thinking**
>
> One row per person; city and state should be $\textit{NULL}$ when the address is missing. An inner join would drop people without an address. A left join driven by $\textit{Person}$ on $\textit{personId}$ keeps every person and leaves the address columns null when there is no match.

We can use a left join to join the $\textit{Person}$ table with the `Address` table on the condition `Person.personId = Address.personId`, which will give us the first name, last name, city, and state of each person. If the address of a $\textit{personId}$ is not in the `Address` table, it will be reported as `null`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Person 与 Address 表"]) --> A["以 Person 为左驱动表"]
    A --> B["执行 LEFT JOIN Address ON personId"]
    B --> C["未匹配到地址的行保留并以 NULL 填充"]
    C --> D["投影输出 firstName, lastName, city, state"]
    D --> Z(["返回查询结果集"])
```

## 代码实现 / Implementation

### SQL

> 源码：[175 Combine Two Tables.sql](./175%20Combine%20Two%20Tables.sql)

```sql
-- @desc see:https://leetcode.com/problems/combine-two-tables/description/

# Write your MySQL query statement below
SELECT firstName, lastName, city, state
FROM Person
LEFT JOIN Address USING (personId);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #175](https://leetcode.cn/problems/combine-two-tables/description/) · [LeetCode #175](https://leetcode.com/problems/combine-two-tables/description/)。
