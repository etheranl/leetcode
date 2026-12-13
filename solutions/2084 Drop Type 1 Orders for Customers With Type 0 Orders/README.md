# [2084. 为订单类型为 0 的客户删除类型为 1 的订单 (Drop Type 1 Orders for Customers With Type 0 Orders) 🔒](https://leetcode.cn/problems/drop-type-1-orders-for-customers-with-type-0-orders/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/drop-type-1-orders-for-customers-with-type-0-orders/description/) · [LeetCode 英文题面](https://leetcode.com/problems/drop-type-1-orders-for-customers-with-type-0-orders/description/) | 源码：[SQL](./2084%20Drop%20Type%201%20Orders%20for%20Customers%20With%20Type%200%20Orders.sql)

## 题目描述

<p>活动表: <code>Orders</code></p>

<pre>+-------------+------+
| Column Name | Type |
+-------------+------+
| order_id    | int  | 
| customer_id | int  |
| order_type  | int  | 
+-------------+------+
order_id是此表的主键列。
此表的每一行都表示订单的ID、订购该订单的客户的ID以及订单类型。
订单可以是类型0或类型1。
</pre>

<p>&nbsp;</p>

<p>编写SQL查询以根据以下条件报告所有订单：</p>

<ul>
	<li>如果客户至少有一个类型为0的订单，则不要报告该客户的任何类型为1的订单。</li>
	<li>否则，报告客户的所有订单。</li>
</ul>

<p>按任意顺序返回结果表。</p>

<p>查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre><strong>输入:</strong> 
Orders table:
+----------+-------------+------------+
| order_id | customer_id | order_type |
+----------+-------------+------------+
| 1        | 1           | 0          |
| 2        | 1           | 0          |
| 11       | 2           | 0          |
| 12       | 2           | 1          |
| 21       | 3           | 1          |
| 22       | 3           | 0          |
| 31       | 4           | 1          |
| 32       | 4           | 1          |
+----------+-------------+------------+
<strong>输出:</strong> 
+----------+-------------+------------+
| order_id | customer_id | order_type |
+----------+-------------+------------+
| 31       | 4           | 1          |
| 32       | 4           | 1          |
| 1        | 1           | 0          |
| 2        | 1           | 0          |
| 11       | 2           | 0          |
| 22       | 3           | 0          |
+----------+-------------+------------+
<strong>解释:</strong> 
客户1有两个类型为0的订单。我们两个都返回。
客户2的订单类型为0，订单类型为1。我们只返回类型为0的订单。
客户3的订单类型为0，订单类型为1。我们只返回类型为0的订单。
客户4有两个类型1的订单。我们两个都返回。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 有 0 类订单的顾客，其 1 类订单全部丢弃；其余顾客订单保留。先求出存在 0 类订单的顾客集合，再选「本身是 0 类，或不在该集合」。
>
> CTE 加 `NOT EXISTS` 表达该过滤。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Customers who have a type-0 order must drop all type-1 rows; everyone else keeps theirs. Compute the set of customers with a type-0 order, then keep a row if it is type 0 or its customer is outside that set.
>
> A CTE plus `NOT EXISTS` encodes the filter.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Orders 订单表"]) --> A["构建 CTE 集合 T 提取含 order_type = 0 的客户"]
    A --> B["扫描 Orders 主表逐行判断条件"]
    B --> C{"order_type = 0 或客户不在集合 T 中?"}
    C -->|"是"| D["保留该订单记录"]
    C -->|"否"| E["过滤丢弃该 1 类订单"]
    D --> Z(["输出最终查询结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2084 Drop Type 1 Orders for Customers With Type 0 Orders.sql](./2084%20Drop%20Type%201%20Orders%20for%20Customers%20With%20Type%200%20Orders.sql)

```sql
-- @desc see:https://leetcode.com/problems/drop-type-1-orders-for-customers-with-type-0-orders/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT DISTINCT customer_id
        FROM Orders
        WHERE order_type = 0
    )
SELECT *
FROM Orders AS o
WHERE order_type = 0 OR NOT EXISTS (SELECT 1 FROM T AS t WHERE t.customer_id = o.customer_id);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2084](https://leetcode.cn/problems/drop-type-1-orders-for-customers-with-type-0-orders/description/) · [LeetCode #2084](https://leetcode.com/problems/drop-type-1-orders-for-customers-with-type-0-orders/description/)。
