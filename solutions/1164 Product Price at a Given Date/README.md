# [1164. 指定日期的产品价格 (Product Price at a Given Date)](https://leetcode.cn/problems/product-price-at-a-given-date/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/product-price-at-a-given-date/description/) · [LeetCode 英文题面](https://leetcode.com/problems/product-price-at-a-given-date/description/) | 源码：[SQL](./1164%20Product%20Price%20at%20a%20Given%20Date.sql)

## 题目描述

<p>产品数据表: <code>Products</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| product_id    | int     |
| new_price     | int     |
| change_date   | date    |
+---------------+---------+
(product_id, change_date) 是此表的主键（具有唯一值的列组合）。
这张表的每一行分别记录了 某产品 在某个日期 更改后 的新价格。</pre>

<p>一开始，所有产品价格都为 10。</p>

<p>编写一个解决方案，找出在&nbsp;<code>2019-08-16</code><strong>&nbsp;</strong>所有产品的价格。</p>

<p>以 <strong>任意顺序 </strong>返回结果表。</p>

<p>结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Products 表:
+------------+-----------+-------------+
| product_id | new_price | change_date |
+------------+-----------+-------------+
| 1          | 20        | 2019-08-14  |
| 2          | 50        | 2019-08-14  |
| 1          | 30        | 2019-08-15  |
| 1          | 35        | 2019-08-16  |
| 2          | 65        | 2019-08-17  |
| 3          | 20        | 2019-08-18  |
+------------+-----------+-------------+
<strong>输出：</strong>
+------------+-------+
| product_id | price |
+------------+-------+
| 2          | 50    |
| 1          | 35    |
| 3          | 10    |
+------------+-------+</pre>

## 解题思路（中文）

### 方法一：子查询 + 连接

> **思考**
>
> 每个产品取 $\le 2019$-$08$-$16$ 的最后一次改价，若无改价则默认为 $10$。子查询按产品聚合该日期前的最大 `change_date`，再连回得到价格；全部产品的去重表左连该结果，空价格补 $10$。

我们可以使用子查询，找出每个产品在给定日期之前最后一次价格变更的价格，记录在 `P` 表中。然后，我们再找出所有产品的 `product_id`，记录在 `T` 表中。最后，我们将 `T` 表和 `P` 表按照 `product_id` 进行左连接，即可得到最终结果。

## Solution Explanation (English)

### Solution 1: Subquery + Join

> **Thinking**
>
> Each product keeps the last price change on or before $2019$-$08$-$16$, or $10$ if none. A subquery takes `MAX(change_date)` in that window per product and joins back for the price. The distinct product list left-joins that result so missing prices become $10$.

We can use a subquery to find the price of the last price change for each product before the given date, and record it in the `P` table. Then, we can find all `product_id`s in the `T` table. Finally, we can left join the `T` table with the `P` table on `product_id` to get the final result.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Products 价格变更表"]) --> A["CTE T 提取全部去重 product_id"]
    S --> B["CTE P 查 ≤ 2019-08-16 最后改价日期及价格"]
    A --> C["T 左连接 P 按 product_id 对齐"]
    B --> C
    C --> D["COALESCE 对无改价记录补默认价格 10"]
    D --> Z(["输出各产品指定日期价格"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1164 Product Price at a Given Date.sql](./1164%20Product%20Price%20at%20a%20Given%20Date.sql)

```sql
-- @desc see:https://leetcode.com/problems/product-price-at-a-given-date/description/

# Write your MySQL query statement below
WITH
    T AS (SELECT DISTINCT product_id FROM Products),
    P AS (
        SELECT product_id, new_price AS price
        FROM Products
        WHERE
            (product_id, change_date) IN (
                SELECT product_id, MAX(change_date) AS change_date
                FROM Products
                WHERE change_date <= '2019-08-16'
                GROUP BY 1
            )
    )
SELECT product_id, IFNULL(price, 10) AS price
FROM T
LEFT JOIN P USING (product_id);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1164](https://leetcode.cn/problems/product-price-at-a-given-date/description/) · [LeetCode #1164](https://leetcode.com/problems/product-price-at-a-given-date/description/)。
