# [1795. 每个产品在不同商店的价格 (Rearrange Products Table)](https://leetcode.cn/problems/rearrange-products-table/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/rearrange-products-table/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rearrange-products-table/description/) | 源码：[SQL](./1795%20Rearrange%20Products%20Table.sql)

## 题目描述

<p>表：<code>Products</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| product_id  | int     |
| store1      | int     |
| store2      | int     |
| store3      | int     |
+-------------+---------+
在 SQL 中，这张表的主键是 product_id（产品Id）。
每行存储了这一产品在不同商店 store1, store2, store3 的价格。
如果这一产品在商店里没有出售，则值将为 null。
</pre>

<p>&nbsp;</p>

<p>请你重构 <code>Products</code> 表，查询每个产品在不同商店的价格，使得输出的格式变为<code>(product_id, store, price)</code> 。如果这一产品在商店里没有出售，则不输出这一行。</p>

<p>输出结果表中的 <strong>顺序不作要求</strong> 。</p>

<p>查询输出格式请参考下面示例。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Products table:
+------------+--------+--------+--------+
| product_id | store1 | store2 | store3 |
+------------+--------+--------+--------+
| 0          | 95     | 100    | 105    |
| 1          | 70     | null   | 80     |
+------------+--------+--------+--------+
<strong>输出：</strong>
+------------+--------+-------+
| product_id | store  | price |
+------------+--------+-------+
| 0          | store1 | 95    |
| 0          | store2 | 100   |
| 0          | store3 | 105   |
| 1          | store1 | 70    |
| 1          | store3 | 80    |
+------------+--------+-------+
<strong>解释：</strong>
产品 0 在 store1、store2、store3 的价格分别为 95、100、105。
产品 1 在 store1、store3 的价格分别为 70、80。在 store2 无法买到。</pre>

## 解题思路（中文）

### 方法一：合并

> **思考**
>
> 宽表三列店铺价格要拆成（商品、店名、价格）长表，空价格表示该店无货，不应输出。
>
> 对三个店铺各选非空行并标上店名，再用 $\textit{UNION}$ 拼成一张表。

我们可以筛选出每个商店的产品和价格，然后使用 $\textit{UNION}$ 合并即可。

## Solution Explanation (English)

### Solution 1: Union

> **Thinking**
>
> Three store-price columns should become long rows $(\textit{product},\textit{store},\textit{price})$. Null prices mean the store does not carry the item.
>
> Select the nonempty rows for each store, label the store name, and $\textit{UNION}$ them.

We can select the products and prices for each store, and then use the $\textit{UNION}$ operator to combine the results.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入宽表 Products"]) --> A["筛选 store1 非空行，投影 (product_id, 'store1', store1)"]
    A --> B["同法分别筛选 store2 与 store3 的非空行"]
    B --> C["使用 UNION 纵向拼接三个商店的结果集"]
    C --> Z(["输出 (product_id, store, price) 长表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1795 Rearrange Products Table.sql](./1795%20Rearrange%20Products%20Table.sql)

```sql
-- @desc see:https://leetcode.com/problems/rearrange-products-table/description/

# Write your MySQL query statement below
SELECT product_id, 'store1' AS store, store1 AS price FROM Products WHERE store1 IS NOT NULL
UNION
SELECT product_id, 'store2' AS store, store2 AS price FROM Products WHERE store2 IS NOT NULL
UNION
SELECT product_id, 'store3' AS store, store3 AS price FROM Products WHERE store3 IS NOT NULL;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1795](https://leetcode.cn/problems/rearrange-products-table/description/) · [LeetCode #1795](https://leetcode.com/problems/rearrange-products-table/description/)。
