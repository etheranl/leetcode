# [183. 从不订购的客户 (Customers Who Never Order)](https://leetcode.cn/problems/customers-who-never-order/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/customers-who-never-order/description/) · [LeetCode 英文题面](https://leetcode.com/problems/customers-who-never-order/description/) | 源码：[SQL](./183%20Customers%20Who%20Never%20Order.sql)

## 题目描述

<p><code>Customers</code> 表：</p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| name        | varchar |
+-------------+---------+
在 SQL 中，id 是该表的主键。
该表的每一行都表示客户的 ID 和名称。</pre>

<p><code>Orders</code> 表：</p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| id          | int  |
| customerId  | int  |
+-------------+------+
在 SQL 中，id 是该表的主键。
customerId 是 Customers 表中 ID 的外键( Pandas 中的连接键)。
该表的每一行都表示订单的 ID 和订购该订单的客户的 ID。</pre>

<p>&nbsp;</p>

<p>找出所有从不点任何东西的顾客。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>
Customers table:
+----+-------+
| id | name  |
+----+-------+
| 1  | Joe   |
| 2  | Henry |
| 3  | Sam   |
| 4  | Max   |
+----+-------+
Orders table:
+----+------------+
| id | customerId |
+----+------------+
| 1  | 3          |
| 2  | 1          |
+----+------------+
<b>输出：</b>
+-----------+
| Customers |
+-----------+
| Henry     |
| Max       |
+-----------+</pre>

## 解题思路（中文）

### 方法一：NOT IN

> **思考**
>
> 没有下过单的客户，即 $id$ 不在订单表的 $\textit{customerId}$ 集合里。 $\textit{NOT IN}$ 直接表达这个集合差；注意订单表为空时部分引擎对 $\textit{NOT IN}$ 的空集语义。

列举所有已存在订单的客户 ID，使用 `NOT IN` 找到不存在其中的客户。

## Solution Explanation (English)

### Solution 1: NOT IN

> **Thinking**
>
> Customers with no orders are those whose $id$ is outside the $\textit{customerId}$ set. $\textit{NOT IN}$ is that set difference. Watch the empty-list semantics of $\textit{NOT IN}$ on some engines.

List all customer IDs of existing orders, and use `NOT IN` to find customers who are not in the list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Customers 与 Orders 表"]) --> A["子查询提取 Orders 中所有 customerId"]
    A --> B["扫描 Customers 表每一行"]
    B --> C["使用 WHERE id NOT IN 子查询集合筛选"]
    C --> D["保留从未下过订单的客户姓名"]
    D --> Z(["输出 Customers 结果列"])
```

## 代码实现 / Implementation

### SQL

> 源码：[183 Customers Who Never Order.sql](./183%20Customers%20Who%20Never%20Order.sql)

```sql
-- @desc see:https://leetcode.com/problems/customers-who-never-order/description/

# Write your MySQL query statement below
SELECT name AS Customers
FROM Customers
WHERE
    id NOT IN (
        SELECT customerId
        FROM Orders
    );
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #183](https://leetcode.cn/problems/customers-who-never-order/description/) · [LeetCode #183](https://leetcode.com/problems/customers-who-never-order/description/)。
