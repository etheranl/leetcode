# [1867. 最大数量高于平均水平的订单 (Orders With Maximum Quantity Above Average) 🔒](https://leetcode.cn/problems/orders-with-maximum-quantity-above-average/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/orders-with-maximum-quantity-above-average/description/) · [LeetCode 英文题面](https://leetcode.com/problems/orders-with-maximum-quantity-above-average/description/) | 源码：[SQL](./1867%20Orders%20With%20Maximum%20Quantity%20Above%20Average.sql)

## 题目描述

<p>表：<code>OrdersDetails</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| order_id    | int  |
| product_id  | int  |
| quantity    | int  |
+-------------+------+
(order_id, product_id) 是该表的主键（由多个列组合而成的唯一值）。
一个订单由多行表示，每行对应订单中的一个产品。
该表中的每一行包含订单 order_id 中产品 product_id 的订购数量 quantity。
</pre>

<p>&nbsp;</p>

<p>你正在运营一个电子商务网站，目前正在寻找&nbsp;<strong>不平衡订单</strong>。 <strong>不平衡订单&nbsp;</strong>是指这样一个订单：其&nbsp;<strong>最大&nbsp;</strong>商品数量&nbsp;<strong>严格大于&nbsp;</strong>所有订单（包括该订单自身）的&nbsp;<strong>平均&nbsp;</strong>商品数量。</p>

<p>一个订单的&nbsp;<strong>平均&nbsp;</strong>商品数量计算方式为：<code>（该订单所有商品的总数量）/（该订单中不同商品的数量）</code>。 一个订单的&nbsp;<strong>最大&nbsp;</strong>商品数量是该订单中任意单个商品的 <code>quantity</code> 中的最大值。</p>

<p>编写一个解决方案，找出所有&nbsp;<strong>不平衡订单&nbsp;</strong>的 <code>order_id</code>。</p>

<p>按 <b>任何顺序</b>&nbsp;返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：
</strong>
OrdersDetails 表：
+----------+------------+----------+
| order_id | product_id | quantity |
+----------+------------+----------+
| 1        | 1          | 12       |
| 1        | 2          | 10       |
| 1        | 3          | 15       |
| 2        | 1          | 8        |
| 2        | 4          | 4        |
| 2        | 5          | 6        |
| 3        | 3          | 5        |
| 3        | 4          | 18       |
| 4        | 5          | 2        |
| 4        | 6          | 8        |
| 5        | 7          | 9        |
| 5        | 8          | 9        |
| 3        | 9          | 20       |
| 2        | 9          | 4        |
+----------+------------+----------+

<strong>输出：
</strong>
+----------+
| order_id |
+----------+
| 1        |
| 3        |
+----------+

<strong>解释：
</strong>
每个订单的平均商品数量为：
- order_id=1：(12+10+15)/3 = 12.3333333
- order_id=2：(8+4+6+4)/4 = 5.5
- order_id=3：(5+18+20)/3 = 14.333333
- order_id=4：(2+8)/2 = 5
- order_id=5：(9+9)/2 = 9

每个订单的最大商品数量为：
- order_id=1：max(12, 10, 15) = 15
- order_id=2：max(8, 4, 6, 4) = 8
- order_id=3：max(5, 18, 20) = 20
- order_id=4：max(2, 8) = 8
- order_id=5：max(9, 9) = 9

订单 1 和 3 是不平衡订单，因为它们的最大商品数量大于所有订单的平均商品数量。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要找出「最大单行数量」严格大于「任意订单平均数量的最大值」的订单。平均与最大都需按 $\textit{order\_id}$ 聚合，再做跨订单比较。
>
> 先按订单求出 $\textit{MAX}(\textit{quantity})$ 与 $\textit{SUM}/\textit{COUNT}$，再用子查询取全部平均的最大值作为阈值。外层筛选最大数量超过该阈值的 $\textit{order\_id}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need orders whose maximum line quantity is strictly larger than the maximum of all per-order averages. Both the max and the average are aggregates by $\textit{order\_id}$.
>
> Compute $\textit{MAX}(\textit{quantity})$ and $\textit{SUM}/\textit{COUNT}$ per order, take $\textit{MAX}(\textit{avg\_quantity})$ in a subquery as the threshold, and keep orders whose max quantity exceeds it.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 OrdersDetails 表"]) --> A["按 order_id 分组计算 max_quantity 与 avg_quantity"]
    A --> B["子查询求所有订单中的最大 avg_quantity"]
    B --> C["筛选 max_quantity 严格大于该最大平均值的订单"]
    C --> Z(["输出符合条件的 order_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1867 Orders With Maximum Quantity Above Average.sql](./1867%20Orders%20With%20Maximum%20Quantity%20Above%20Average.sql)

```sql
-- @desc see:https://leetcode.com/problems/orders-with-maximum-quantity-above-average/description/

# Write your MySQL query statement below
WITH
    t AS (
        SELECT
            order_id,
            MAX(quantity) AS max_quantity,
            SUM(quantity) / COUNT(1) AS avg_quantity
        FROM OrdersDetails
        GROUP BY order_id
    )
SELECT order_id
FROM t
WHERE max_quantity > (SELECT MAX(avg_quantity) FROM t);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1867](https://leetcode.cn/problems/orders-with-maximum-quantity-above-average/description/) · [LeetCode #1867](https://leetcode.com/problems/orders-with-maximum-quantity-above-average/description/)。
