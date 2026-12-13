# [2372. 计算每个销售人员的影响力 (Calculate the Influence of Each Salesperson) 🔒](https://leetcode.cn/problems/calculate-the-influence-of-each-salesperson/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/calculate-the-influence-of-each-salesperson/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculate-the-influence-of-each-salesperson/description/) | 源码：[SQL](./2372%20Calculate%20the%20Influence%20of%20Each%20Salesperson.sql)

## 题目描述

<p>表：&nbsp;<code>Salesperson</code></p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| salesperson_id | int     |
| name           | varchar |
+----------------+---------+
sales_person_id 包含唯一值。
这个表中的每一行都显示一个销售人员的 ID。
</pre>

<p>&nbsp;</p>

<p>表：<code>Customer</code></p>

<pre>
+----------------+------+
| Column Name    | Type |
+----------------+------+
| customer_id    | int  |
| salesperson_id | int  |
+----------------+------+
customer_id 包含唯一值。
salesperson_id 是一个来自于 <code>Salesperson 表的外键</code>
<code>Customer </code>表中的每一行都显示了一个客户的 ID 和销售人员的 ID。
</pre>

<p>&nbsp;</p>

<p>表：<code>Sales</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| sale_id     | int  |
| customer_id | int  |
| price       | int  |
+-------------+------+
sale_id 包含唯一值。
customer_id 是一个来自于 Customer 表的外键。
<code>Sales </code>表中的每一行都显示了一个客户的 ID 以及他们在 sale_id 指代的交易中所支付的金额。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，报告每个销售人员的客户所支付的价格总和。如果销售人员没有任何客户，则总值应该为 <code>0</code> 。<br />
以 <strong>任意顺序</strong> 返回结果表。<br />
结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Salesperson 表:
+----------------+-------+
| salesperson_id | name  |
+----------------+-------+
| 1              | Alice |
| 2              | Bob   |
| 3              | Jerry |
+----------------+-------+
Customer 表:
+-------------+----------------+
| customer_id | salesperson_id |
+-------------+----------------+
| 1           | 1              |
| 2           | 1              |
| 3           | 2              |
+-------------+----------------+
Sales 表:
+---------+-------------+-------+
| sale_id | customer_id | price |
+---------+-------------+-------+
| 1       | 2           | 892   |
| 2       | 1           | 354   |
| 3       | 3           | 988   |
| 4       | 3           | 856   |
+---------+-------------+-------+
<strong>输出:</strong> 
+----------------+-------+-------+
| salesperson_id | name  | total |
+----------------+-------+-------+
| 1              | Alice | 1246  |
| 2              | Bob   | 1844  |
| 3              | Jerry | 0     |
+----------------+-------+-------+
<strong>解释:</strong> 
Alice 是客户 1 和客户 2 的销售人员。
  - 客户 1 一次购买花费了 354。
  - 客户 2 一次购买花费了 892。
Alice 的总数是 354 + 892 = 1246。

Bob 是客户 3 的销售人员。
  - 客户 3 一次购买花费了 988，另一次购买花费了 856。
Bob 的总数是 988 + 856 = 1844。

Jerry 没有客户。
Jerry 的总数是 0。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每位销售的影响力是其客户订单金额之和，没有客户则为 $0$。需要保留没有业绩的销售。
>
> 从 $\textit{Salesperson}$ 左连 $\textit{Customer}$ 再左连 $\textit{Sales}$，按销售分组对 $\textit{price}$ 求和，空值用 $0$ 填充。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A salesperson’s influence is the sum of their customers’ sales, or $0$ if they have none. People without sales must still appear.
>
> Left-join $\textit{Customer}$ then $\textit{Sales}$ onto $\textit{Salesperson}$, group by salesperson, and $\textit{SUM}(\textit{price})$ with $\textit{IFNULL}$ to $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Salesperson, Customer 与 Sales 表"]) --> A["Salesperson 左连接 Customer (按 salesperson_id)"]
    A --> B["继续左连接 Sales (按 customer_id) 保留无单销售"]
    B --> C["按 salesperson_id 分组对 price 求和"]
    C --> D["用 IFNULL 将空值转为 0 记为 total"]
    D --> Z(["输出 salesperson_id, name 与 total"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2372 Calculate the Influence of Each Salesperson.sql](./2372%20Calculate%20the%20Influence%20of%20Each%20Salesperson.sql)

```sql
-- @desc see:https://leetcode.com/problems/calculate-the-influence-of-each-salesperson/description/

# Write your MySQL query statement below
SELECT sp.salesperson_id, name, IFNULL(SUM(price), 0) AS total
FROM Salesperson AS sp
LEFT JOIN Customer AS c ON sp.salesperson_id = c.salesperson_id
LEFT JOIN Sales AS s ON s.customer_id = c.customer_id
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2372](https://leetcode.cn/problems/calculate-the-influence-of-each-salesperson/description/) · [LeetCode #2372](https://leetcode.com/problems/calculate-the-influence-of-each-salesperson/description/)。
