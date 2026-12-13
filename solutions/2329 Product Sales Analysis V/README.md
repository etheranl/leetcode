# [2329. 产品销售分析Ⅴ (Product Sales Analysis V) 🔒](https://leetcode.cn/problems/product-sales-analysis-v/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/product-sales-analysis-v/description/) · [LeetCode 英文题面](https://leetcode.com/problems/product-sales-analysis-v/description/) | 源码：[SQL](./2329%20Product%20Sales%20Analysis%20V.sql)

## 题目描述

<p>表：<code>Sales</code></p>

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
product_id 是 Product 表的外键。
这个表中的每一行展示了产品的 ID 以及某个用户购买的数量。 
</pre>

<p>表：<code>Product</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| product_id  | int  |
| price       | int  |
+-------------+------+
product_id 包含唯一值。
这张表中的每一行均表示了某个产品的价格。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，获取每个用户的消费额。</p>

<p>按用户消费额 <code>spending</code> <strong>递减</strong>的顺序返回结果。在消费额相等的情况下，以 <code>user_id</code> 递增的顺序将其排序。</p>

<p>结果的格式如下面例子所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1 ：</strong></p>

<pre>
<strong>输入：</strong>
Sales 表：
+---------+------------+---------+----------+
| sale_id | product_id | user_id | quantity |
+---------+------------+---------+----------+
| 1       | 1          | 101     | 10       |
| 2       | 2          | 101     | 1        |
| 3       | 3          | 102     | 3        |
| 4       | 3          | 102     | 2        |
| 5       | 2          | 103     | 3        |
+---------+------------+---------+----------+
Product 表：
+------------+-------+
| product_id | price |
+------------+-------+
| 1          | 10    |
| 2          | 25    |
| 3          | 15    |
+------------+-------+
<strong>输出：</strong>
+---------+----------+
| user_id | spending |
+---------+----------+
| 101     | 125      |
| 102     | 75       |
| 103     | 75       |
+---------+----------+
<strong>解释：</strong>
用户 101 的消费额为 10 * 10 + 1 * 25 = 125 。
用户 102 的消费额为 3 * 15 + 2 * 15 = 75 。
用户 103 的消费额为 3 * 25 = 75 。
用户 101 排在最前，用户 102 与用户 103 的消费额相同，根据 ID 我们可以进一步确认排名，所以用户 102 排在 103 前面。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要每名用户的总花费并按花费降序、用户升序输出。联结销量与单价后按用户求和即可。
>
> $\textit{quantity} \times \textit{price}$ 在联结后直接聚合，再 $\textit{ORDER BY}$ 花费与 $\textit{user\_id}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need each user’s total spend, ordered by spend descending and user id ascending. Join sales to prices and aggregate by user.
>
> Sum $\textit{quantity} \times \textit{price}$ after the join, then $\textit{ORDER BY}$ spend and $\textit{user\_id}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Sales 与 Product 表"]) --> A["按 product_id 内连接两表"]
    A --> B["按 user_id 分组聚合 SUM(quantity * price) 记为 spending"]
    B --> C["按 spending 降序, user_id 升序排列"]
    C --> Z(["输出 user_id 与 spending"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2329 Product Sales Analysis V.sql](./2329%20Product%20Sales%20Analysis%20V.sql)

```sql
-- @desc see:https://leetcode.com/problems/product-sales-analysis-v/description/

# Write your MySQL query statement below
SELECT user_id, SUM(quantity * price) AS spending
FROM Sales
JOIN Product USING (product_id)
GROUP BY 1
ORDER BY 2 DESC, 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2329](https://leetcode.cn/problems/product-sales-analysis-v/description/) · [LeetCode #2329](https://leetcode.com/problems/product-sales-analysis-v/description/)。
