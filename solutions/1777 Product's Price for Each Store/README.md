# [1777. 每家商店的产品价格 (Product's Price for Each Store) 🔒](https://leetcode.cn/problems/products-price-for-each-store/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/products-price-for-each-store/description/) · [LeetCode 英文题面](https://leetcode.com/problems/products-price-for-each-store/description/) | 源码：[SQL](./1777%20Product's%20Price%20for%20Each%20Store.sql)

## 题目描述

<p>表：<code>Products</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| product_id  | int     |
| store       | enum    |
| price       | int     |
+-------------+---------+
在 SQL 中，(product_id,store) 是这个表的主键。
store 字段是枚举类型，它的取值为以下三种 ('store1', 'store2', 'store3') 。
price 是该商品在这家商店中的价格。</pre>

<p>&nbsp;</p>

<p>找出每种产品在各个商店中的价格。</p>

<p>可以以 <strong>任何顺序</strong> 输出结果。</p>

<p>返回结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Products 表：
+-------------+--------+-------+
| product_id  | store  | price |
+-------------+--------+-------+
| 0           | store1 | 95    |
| 0           | store3 | 105   |
| 0           | store2 | 100   |
| 1           | store1 | 70    |
| 1           | store3 | 80    |
+-------------+--------+-------+
<strong>输出：</strong>
+-------------+--------+--------+--------+
| product_id  | store1 | store2 | store3 |
+-------------+--------+--------+--------+
| 0           | 95     | 100    | 105    |
| 1           | 70     | null   | 80     |
+-------------+--------+--------+--------+
<strong>解释：</strong>
产品 0 的价格在商店 1 为 95 ，商店 2 为 100 ，商店 3 为 105 。
产品 1 的价格在商店 1 为 70 ，商店 3 的产品 1 价格为 80 ，但在商店 2 中没有销售。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 行存「商品、店铺、价格」，要转成每个商品一行、三家店各一列。缺货店铺应为空。
>
> 按 $\textit{product\_id}$ 分组，用条件求和把三家店的价格摊到三列； $\textit{IF}$ 不匹配则贡献 $\textit{NULL}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Rows are $(\textit{product},\textit{store},\textit{price})$; we need one row per product with three store columns, null if missing.
>
> Group by $\textit{product\_id}$ and conditionally sum each store into its column; $\textit{IF}$ yields $\textit{NULL}$ when the store does not match.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Products 表"]) --> A["按 product_id 对记录进行分组"]
    A --> B["条件聚合 store1: SUM(IF(store='store1', price, NULL))"]
    B --> C["同法分别聚合并展开 store2 与 store3 列"]
    C --> D["缺货商店因 IF 返回 NULL 而保留为空"]
    D --> Z(["输出各商品在三家店的价格透视表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1777 Product's Price for Each Store.sql](./1777%20Product's%20Price%20for%20Each%20Store.sql)

```sql
-- @desc see:https://leetcode.com/problems/products-price-for-each-store/description/

# Write your MySQL query statement below
SELECT
    product_id,
    SUM(IF(store = 'store1', price, NULL)) AS store1,
    SUM(IF(store = 'store2', price, NULL)) AS store2,
    SUM(IF(store = 'store3', price, NULL)) AS store3
FROM Products
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1777](https://leetcode.cn/problems/products-price-for-each-store/description/) · [LeetCode #1777](https://leetcode.com/problems/products-price-for-each-store/description/)。
