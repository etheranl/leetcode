# [1082. 销售分析 I (Sales Analysis I) 🔒](https://leetcode.cn/problems/sales-analysis-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/sales-analysis-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sales-analysis-i/description/) | 源码：[SQL](./1082%20Sales%20Analysis%20I.sql)

## 题目描述

<p>产品表：<code>Product</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| product_id   | int     |
| product_name | varchar |
| unit_price   | int     |
+--------------+---------+
product_id 是这个表的主键(具有唯一值的列)。
该表的每一行显示每个产品的名称和价格。
</pre>

<p>销售表：<code>Sales</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| seller_id   | int     |
| product_id  | int     |
| buyer_id    | int     |
| sale_date   | date    |
| quantity    | int     |
| price       | int     |
+------ ------+---------+
这个表它可以有重复的行。 
product_id 是 Product 表的外键(reference 列)。
该表的每一行包含关于一个销售的一些信息。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出总销售额最高的销售者，如果有并列的，就都展示出来。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>返回结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Product 表：
+------------+--------------+------------+
| product_id | product_name | unit_price |
+------------+--------------+------------+
| 1          | S8           | 1000       |
| 2          | G4           | 800        |
| 3          | iPhone       | 1400       |
+------------+--------------+------------+
<code>Sales </code>表：
+-----------+------------+----------+------------+----------+-------+
| seller_id | product_id | buyer_id | sale_date  | quantity | price |
+-----------+------------+----------+------------+----------+-------+
| 1         | 1          | 1        | 2019-01-21 | 2        | 2000  |
| 1         | 2          | 2        | 2019-02-17 | 1        | 800   |
| 2         | 2          | 3        | 2019-06-02 | 1        | 800   |
| 3         | 3          | 4        | 2019-05-13 | 2        | 2800  |
+-----------+------------+----------+------------+----------+-------+
<strong>输出：</strong>
+-------------+
| seller_id   |
+-------------+
| 1           |
| 3           |
+-------------+
<strong>解释：</strong>Id 为 1 和 3 的销售者，销售总金额都为最高的 2800。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 销售额最高的卖家可能并列。按 `seller_id` 对 `price` 求和后，留下不小于所有组和的那些人。
>
> `HAVING SUM(price) >= ALL (分组求和子查询)` 选出全部最大值。
>
> 不必再排序取第一行，以免丢掉并列。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Several sellers may share the top revenue. After summing `price` per `seller_id`, keep those whose sum is not below any other group.
>
> `HAVING SUM(price) >= ALL (grouped sums)` returns every maximum.
>
> Avoid `ORDER BY ... LIMIT 1`, which would drop ties.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Sales 表"]) --> A["子查询按 seller_id 分组计算 SUM(price)"]
    A --> B["外层按 seller_id 进行 GROUP BY 分组"]
    B --> C["用 HAVING SUM(price) ≥ ALL(子查询) 过滤"]
    C --> Z(["输出总销售额最高的全部 seller_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1082 Sales Analysis I.sql](./1082%20Sales%20Analysis%20I.sql)

```sql
-- @desc see:https://leetcode.com/problems/sales-analysis-i/description/

# Write your MySQL query statement below
SELECT seller_id
FROM Sales
GROUP BY seller_id
HAVING
    SUM(price) >= ALL (
        SELECT SUM(price)
        FROM Sales
        GROUP BY seller_id
    );
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1082](https://leetcode.cn/problems/sales-analysis-i/description/) · [LeetCode #1082](https://leetcode.com/problems/sales-analysis-i/description/)。
