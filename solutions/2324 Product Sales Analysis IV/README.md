# [2324. 产品销售分析 IV (Product Sales Analysis IV) 🔒](https://leetcode.cn/problems/product-sales-analysis-iv/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/product-sales-analysis-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/product-sales-analysis-iv/description/) | 源码：[SQL](./2324%20Product%20Sales%20Analysis%20IV.sql)

## 题目描述

<p>表: <code>Sales</code></p>

<pre>
+-------------+-------+
| Column Name | Type  |
+-------------+-------+
| sale_id     | int   |
| product_id  | int   |
| user_id     | int   |
| quantity    | int   |
+-------------+-------+
sale_id 包含唯一值。
product_id 是 product 表的外键。
该表的每一行都显示了产品的 ID 和用户购买的数量。
</pre>

<p>&nbsp;</p>

<p>表: <code>Product</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| product_id  | int  |
| price       | int  |
+-------------+------+
product_id 包含唯一值。
该表的每一行都表示每种产品的价格。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，为每个用户获取其消费最多的产品 id。如果同一用户在两个或多个产品上花费了最多的钱，请获取所有花费了最多的钱的产品。</p>

<p data-group="1-1">以 <strong>任意顺序</strong> 返回结果表。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Sales 表:
+---------+------------+---------+----------+
| sale_id | product_id | user_id | quantity |
+---------+------------+---------+----------+
| 1       | 1          | 101     | 10       |
| 2       | 3          | 101     | 7        |
| 3       | 1          | 102     | 9        |
| 4       | 2          | 102     | 6        |
| 5       | 3          | 102     | 10       |
| 6       | 1          | 102     | 6        |
+---------+------------+---------+----------+
Product 表:
+------------+-------+
| product_id | price |
+------------+-------+
| 1          | 10    |
| 2          | 25    |
| 3          | 15    |
+------------+-------+
<strong>输出:</strong> 
+---------+------------+
| user_id | product_id |
+---------+------------+
| 101     | 3          |
| 102     | 1          |
| 102     | 2          |
| 102     | 3          |
+---------+------------+ 
<strong>解释:</strong> 
用户 101:
    - 在产品 1 上花费 10 * 10 = 100。
    - 在产品 3 上花费 7 * 15 = 105。
用户101在产品3上花的钱最多。
用户 102:
    - 在产品 1 上花费 (9 + 6)* 10 = 150
    - 在产品 2 上花费 6 * 25 = 150
    - 在产品 3 上花费 10 * 15 = 150。
用户 102 在产品 1、2、3 上花的钱最多。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个用户需要花费最高的商品，并列则都保留。先按用户与商品汇总 $\textit{quantity} \times \textit{price}$，再用窗口按花费降序编号。
>
> 联结 $\textit{Sales}$ 与 $\textit{Product}$ 后分组，取 $rk=1$ 的行即该用户的最佳商品。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each user needs the product with the largest spend, keeping ties. Sum $\textit{quantity} \times \textit{price}$ per user and product, then rank spends descending inside each user.
>
> Join $\textit{Sales}$ to $\textit{Product}$, group, and keep rows with rank $1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Sales 与 Product 表"]) --> A["按 product_id 连接两表"]
    A --> B["按 user_id 与 product_id 分组求 SUM(quantity * price)"]
    B --> C["按 user_id 分区, 总花费降序计算 RANK() 记为 rk"]
    C --> D["筛选 rk = 1 的最高消费商品"]
    D --> Z(["输出 user_id 与 product_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2324 Product Sales Analysis IV.sql](./2324%20Product%20Sales%20Analysis%20IV.sql)

```sql
-- @desc see:https://leetcode.com/problems/product-sales-analysis-iv/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            user_id,
            product_id,
            RANK() OVER (
                PARTITION BY user_id
                ORDER BY SUM(quantity * price) DESC
            ) AS rk
        FROM Sales
        JOIN Product USING (product_id)
        GROUP BY 1, 2
    )
SELECT user_id, product_id
FROM T
WHERE rk = 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2324](https://leetcode.cn/problems/product-sales-analysis-iv/description/) · [LeetCode #2324](https://leetcode.com/problems/product-sales-analysis-iv/description/)。
