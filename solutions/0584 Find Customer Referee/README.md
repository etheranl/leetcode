# [584. 寻找用户推荐人 (Find Customer Referee)](https://leetcode.cn/problems/find-customer-referee/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-customer-referee/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-customer-referee/description/) | 源码：[SQL](./584%20Find%20Customer%20Referee.sql)

## 题目描述

<p>表:&nbsp;<code>Customer</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| name        | varchar |
| referee_id  | int     |
+-------------+---------+
在 SQL 中，id 是该表的主键列。
该表的每一行表示一个客户的 id、姓名以及推荐他们的客户的 id。</pre>

<p>找出以下客户的姓名：</p>

<ol>
	<li><strong>被任何</strong>&nbsp;<code>id != 2</code>&nbsp;的用户推荐。</li>
	<li><strong>没有被</strong>&nbsp;任何用户推荐。</li>
</ol>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b> 
Customer 表:
+----+------+------------+
| id | name | referee_id |
+----+------+------------+
| 1  | Will | null       |
| 2  | Jane | null       |
| 3  | Alex | 2          |
| 4  | Bill | null       |
| 5  | Zack | 1          |
| 6  | Mark | 2          |
+----+------+------------+
<b>输出：</b>
+------+
| name |
+------+
| Will |
| Jane |
| Bill |
| Zack |
+------+</pre>

## 解题思路（中文）

### 方法一：条件过滤

> **思考**
>
> 筛出推荐人不是 $2$ 的客户。`referee_id` 为 `NULL` 时，`<> 2` 在 SQL 中不是真，会把这些人丢掉。
>
> 条件写成 `referee_id != 2 OR referee_id IS NULL`（或 `IFNULL`）。显式保留未知推荐人。

我们可以直接筛选出 `referee_id` 不为 `2` 的客户姓名。注意，`referee_id` 为 `NULL` 的客户也应该被筛选出来。

## Solution Explanation (English)

### Solution 1: Conditional Filtering

> **Thinking**
>
> Keep customers whose referee is not $2$. In SQL, `NULL <> 2` is unknown, so those rows would disappear.
>
> Write `referee_id != 2 OR referee_id IS NULL` (or `IFNULL`). Missing referees stay in the result.

We can directly filter out the customer names whose `referee_id` is not `2`. Note that the customers whose `referee_id` is `NULL` should also be filtered out.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Customer 表"]) --> A["读取每行客户与 referee_id"]
    A --> B["IFNULL(referee_id, 0) 将 NULL 映射为 0"]
    B --> C["WHERE 过滤掉值为 2 的记录"]
    C --> Z(["输出符合条件的客户 name"])
```

## 代码实现 / Implementation

### SQL

> 源码：[584 Find Customer Referee.sql](./584%20Find%20Customer%20Referee.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-customer-referee/description/

# Write your MySQL query statement below
SELECT name
FROM Customer
WHERE IFNULL(referee_id, 0) != 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #584](https://leetcode.cn/problems/find-customer-referee/description/) · [LeetCode #584](https://leetcode.com/problems/find-customer-referee/description/)。
