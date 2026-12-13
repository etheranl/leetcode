# [1251. 平均售价 (Average Selling Price)](https://leetcode.cn/problems/average-selling-price/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/average-selling-price/description/) · [LeetCode 英文题面](https://leetcode.com/problems/average-selling-price/description/) | 源码：[SQL](./1251%20Average%20Selling%20Price.sql)

## 题目描述

<p>表：<code>Prices</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| product_id    | int     |
| start_date    | date    |
| end_date      | date    |
| price         | int     |
+---------------+---------+
(product_id，start_date，end_date) 是 <code>prices</code> 表的主键（具有唯一值的列的组合）。
<code>prices</code> 表的每一行表示的是某个产品在一段时期内的价格。
每个产品的对应时间段是不会重叠的，这也意味着同一个产品的价格时段不会出现交叉。</pre>

<p>&nbsp;</p>

<p>表：<code>UnitsSold</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| product_id    | int     |
| purchase_date | date    |
| units         | int     |
+---------------+---------+
<span style="white-space: pre-wrap;">该表可能包含重复数据</span>。
<span style="white-space: pre-wrap;">该</span>表的每一行表示的是每种产品的出售日期，单位和产品 id。</pre>

<p>&nbsp;</p>

<p>编写解决方案以查找每种产品的平均售价。<code>average_price</code> 应该 <strong>四舍五入到小数点后两位</strong>。如果产品没有任何售出，则假设其平均售价为 0。</p>

<p>返回结果表 <strong>无顺序要求</strong> 。</p>

<p>结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Prices table:
+------------+------------+------------+--------+
| product_id | start_date | end_date   | price  |
+------------+------------+------------+--------+
| 1          | 2019-02-17 | 2019-02-28 | 5      |
| 1          | 2019-03-01 | 2019-03-22 | 20     |
| 2          | 2019-02-01 | 2019-02-20 | 15     |
| 2          | 2019-02-21 | 2019-03-31 | 30     |
+------------+------------+------------+--------+
UnitsSold table:
+------------+---------------+-------+
| product_id | purchase_date | units |
+------------+---------------+-------+
| 1          | 2019-02-25    | 100   |
| 1          | 2019-03-01    | 15    |
| 2          | 2019-02-10    | 200   |
| 2          | 2019-03-22    | 30    |
+------------+---------------+-------+
<strong>输出：</strong>
+------------+---------------+
| product_id | average_price |
+------------+---------------+
| 1          | 6.96          |
| 2          | 16.96         |
+------------+---------------+
<strong>解释：</strong>
平均售价 = 产品总价 / 销售的产品数量。
产品 1 的平均售价 = ((100 * 5)+(15 * 20) )/ 115 = 6.96
产品 2 的平均售价 = ((200 * 15)+(30 * 30) )/ 230 = 16.96</pre>

## 解题思路（中文）

### 方法一：左连接 + 分组统计

> **思考**
>
> 均价是 $\sum \textit{price}\times \textit{units} / \sum \textit{units}$，价格有时间区间。左连接 $\textit{Prices}$ 与 $\textit{UnitsSold}$，使购买日落在 $[\textit{start},\textit{end}]$ 且产品相同；无销量的产品仍保留。
>
> 按产品聚合后用 $\textit{IFNULL}$ 把空的加权平均写成 $0$。连接落实日期落在价期之内，分组完成加权平均。

我们可以使用左连接，将 $\textit{Prices}$ 表和 $\textit{UnitsSold}$ 表连接起来，连接条件为 `product_id` 相等，并且 `purchase_date` 在 `start_date` 和 `end_date` 之间。然后使用 `GROUP BY` 子句对 `product_id` 进行分组，使用 `AVG` 函数计算平均价格。注意，如果某个产品没有销售记录，那么 `AVG` 函数会返回 `NULL`，因此我们可以使用 $\textit{IFNULL}$ 函数将其转换为 $0$。

## Solution Explanation (English)

### Solution 1: Left Join + Grouping

> **Thinking**
>
> Average price is $\sum \textit{price}\times \textit{units} / \sum \textit{units}$, and prices have date ranges. A left join of $\textit{Prices}$ to $\textit{UnitsSold}$ keeps purchases whose date lies in $[\textit{start},\textit{end}]$ for that product, including products with no sales.
>
> Grouping by product, $\textit{IFNULL}$ turns a null weighted mean into $0$. The join enforces the date window; the group computes the weighted average.

We can use a left join to join the $\textit{Prices}$ table and the $\textit{UnitsSold}$ table on `product_id`, and the condition that `purchase_date` is between `start_date` and `end_date`. Then, we can use `GROUP BY` to group by `product_id` for aggregation, and use the `AVG` function to calculate the average price. Note that if a product has no sales records, the `AVG` function will return `NULL`, so we can use the $\textit{IFNULL}$ function to convert it to $0$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["读取 Prices 与 UnitsSold 表"]) --> A["按 product_id 且销售日在价期内左连接两表"]
    A --> B["按 p.product_id 分组聚合"]
    B --> C["计算加权均价 SUM(price*units)/SUM(units)"]
    C --> D["ROUND 保留两位小数并用 IFNULL 置空为 0"]
    D --> Z(["输出各商品平均售价"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1251 Average Selling Price.sql](./1251%20Average%20Selling%20Price.sql)

```sql
-- @desc see:https://leetcode.com/problems/average-selling-price/description/

# Write your MySQL query statement below
SELECT
    p.product_id,
    IFNULL(ROUND(SUM(price * units) / SUM(units), 2), 0) AS average_price
FROM Prices AS p
LEFT JOIN UnitsSold AS u
    ON p.product_id = u.product_id AND purchase_date BETWEEN start_date AND end_date
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1251](https://leetcode.cn/problems/average-selling-price/description/) · [LeetCode #1251](https://leetcode.com/problems/average-selling-price/description/)。
