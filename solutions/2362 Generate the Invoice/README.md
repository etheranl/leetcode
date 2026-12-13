# [2362. 生成发票 (Generate the Invoice) 🔒](https://leetcode.cn/problems/generate-the-invoice/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/generate-the-invoice/description/) · [LeetCode 英文题面](https://leetcode.com/problems/generate-the-invoice/description/) | 源码：[SQL](./2362%20Generate%20the%20Invoice.sql)

## 题目描述

<p>表: <code>Products</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| product_id  | int  |
| price       | int  |
+-------------+------+
product_id 包含唯一值。
该表中的每一行显示了一个产品的 ID 和一个单位的价格。
</pre>

<p>&nbsp;</p>

<p>表: <code>Purchases</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| invoice_id  | int  |
| product_id  | int  |
| quantity    | int  |
+-------------+------+
(invoice_id, product_id) 是该表的主键（具有唯一值的列的组合）
该表中的每一行都显示了从发票中的一种产品订购的数量。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，展示价格最高的发票的详细信息。如果两个或多个发票具有相同的价格，则返回 <code>invoice_id</code> 最小的发票的详细信息。</p>

<p data-group="1-1">以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式示例如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Products 表:
+------------+-------+
| product_id | price |
+------------+-------+
| 1          | 100   |
| 2          | 200   |
+------------+-------+
Purchases 表:
+------------+------------+----------+
| invoice_id | product_id | quantity |
+------------+------------+----------+
| 1          | 1          | 2        |
| 3          | 2          | 1        |
| 2          | 2          | 3        |
| 2          | 1          | 4        |
| 4          | 1          | 10       |
+------------+------------+----------+
<strong>输出:</strong> 
+------------+----------+-------+
| product_id | quantity | price |
+------------+----------+-------+
| 2          | 3        | 600   |
| 1          | 4        | 400   |
+------------+----------+-------+
<strong>解释:</strong> 
发票 1: price = (2 * 100) = $200
发票 2: price = (4 * 100) + (3 * 200) = $1000
发票 3: price = (1 * 200) = $200
发票 4: price = (10 * 100) = $1000

最高价格是 1000 美元，最高价格的发票是 2 和 4。我们返回 ID 最小的发票 2 的详细信息。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要输出总金额最高的一张发票明细；金额并列时取编号最小者。先按发票汇总金额，再回表取该发票的行。
>
> 联结购买与商品后按 $\textit{invoice\_id}$ 求和，按金额降序、编号升序取第一张，再与明细联结得到每件的数量与金额。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need the line items of the invoice with the largest total, breaking ties by the smallest id. Aggregate amounts first, then join back to the lines.
>
> Join purchases to products, sum by $\textit{invoice\_id}$, take the top row by amount then id, and join again for each product’s quantity and price.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Purchases 与 Products 表"]) --> A["构建 CTE P: 按 product_id 连接两表"]
    A --> B["构建 CTE T: 按 invoice_id 求总金额 SUM(price*quantity)"]
    B --> C["T 按总金额降序, invoice_id 升序取第 1 条 LIMIT 1"]
    C --> D["将 P 与 T 按 invoice_id 内连接"]
    D --> Z(["输出 product_id, quantity 与小计 price"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2362 Generate the Invoice.sql](./2362%20Generate%20the%20Invoice.sql)

```sql
-- @desc see:https://leetcode.com/problems/generate-the-invoice/description/

# Write your MySQL query statement below
WITH
    P AS (
        SELECT *
        FROM Purchases
        JOIN Products USING (product_id)
    ),
    T AS (
        SELECT invoice_id, SUM(price * quantity) AS amount
        FROM P
        GROUP BY invoice_id
        ORDER BY 2 DESC, 1
        LIMIT 1
    )
SELECT product_id, quantity, (quantity * price) AS price
FROM P
JOIN T USING (invoice_id);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2362](https://leetcode.cn/problems/generate-the-invoice/description/) · [LeetCode #2362](https://leetcode.com/problems/generate-the-invoice/description/)。
