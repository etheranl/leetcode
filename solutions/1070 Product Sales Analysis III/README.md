# [1070. 产品销售分析 III (Product Sales Analysis III)](https://leetcode.cn/problems/product-sales-analysis-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/product-sales-analysis-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/product-sales-analysis-iii/description/) | 源码：[SQL](./1070%20Product%20Sales%20Analysis%20III.sql)

## 题目描述

<p>销售表&nbsp;<code>Sales</code>：</p>

<pre>
+-------------+-------+
| Column Name | Type  |
+-------------+-------+
| sale_id     | int   |
| product_id  | int   |
| year        | int   |
| quantity    | int   |
| price       | int   |
+-------------+-------+
(sale_id, year) 是这张表的主键（具有唯一值的列的组合）。
这张表的每一行都表示：编号 product_id 的产品在某一年的销售额。
一个产品可能在同一年内有多个销售条目。
请注意，价格是按每单位计的。
</pre>

<p>编写解决方案，选出每个售出过的产品&nbsp;<strong>第一年</strong> 销售的 <strong>产品 id</strong>、<strong>年份</strong>、<strong>数量&nbsp;</strong>和 <strong>价格</strong>。</p>

<ul>
	<li>对每个 <code>product_id</code>，找到其在Sales表中首次出现的最早年份。</li>
	<li>返回该产品在该年度的 <strong>所有</strong> 销售条目。</li>
</ul>

<p>返回一张有这些列的表：<strong>product_id</strong>，<strong>first_year</strong>，<strong>quantity&nbsp;</strong>和<strong>&nbsp;price</strong>。</p>

<p>结果表中的条目可以按 <strong>任意顺序</strong> 排列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Sales 表：
+---------+------------+------+----------+-------+
| sale_id | product_id | year | quantity | price |
+---------+------------+------+----------+-------+ 
| 1       | 100        | 2008 | 10       | 5000  |
| 2       | 100        | 2009 | 12       | 5000  |
| 7       | 200        | 2011 | 15       | 9000  |
+---------+------------+------+----------+-------+
<strong>输出：</strong>
+------------+------------+----------+-------+
| product_id | first_year | quantity | price |
+------------+------------+----------+-------+ 
| 100        | 2008       | 10       | 5000  |
| 200        | 2011       | 15       | 9000  |
+------------+------------+----------+-------+</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个产品只要其最早年份的全部销售行。先按产品求出最小年份，再回表取出该年的数量与价格。
>
> 子查询 `GROUP BY product_id` 得到 `(product_id, MIN(year))`，外层用元组 `IN` 过滤 `Sales`。
>
> 同一产品同一年可能有多行，因此不能只取一行聚合结果，而应保留所有匹配行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> For each product we need every sales row in its earliest year. Compute the minimum year per product, then fetch quantity and price for that year.
>
> A grouped subquery yields `(product_id, MIN(year))`; the outer query keeps `Sales` rows whose pair is in that set.
>
> A product may have several rows in the same year, so we must not collapse them to a single aggregate row.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Sales 表"]) --> A["子查询按 product_id 分组计算 MIN(year)"]
    A --> B["得到各产品 (product_id, 最早年份) 集合"]
    B --> C["外层用 WHERE (product_id, year) IN 子查询过滤"]
    C --> D["保留最早年份对应的全部销售行"]
    D --> Z(["输出 product_id, first_year, quantity, price"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1070 Product Sales Analysis III.sql](./1070%20Product%20Sales%20Analysis%20III.sql)

```sql
-- @desc see:https://leetcode.com/problems/product-sales-analysis-iii/description/

# Write your MySQL query statement below
SELECT
    product_id,
    year AS first_year,
    quantity,
    price
FROM Sales
WHERE
    (product_id, year) IN (
        SELECT
            product_id,
            MIN(year) AS year
        FROM Sales
        GROUP BY product_id
    );
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1070](https://leetcode.cn/problems/product-sales-analysis-iii/description/) · [LeetCode #1070](https://leetcode.com/problems/product-sales-analysis-iii/description/)。
