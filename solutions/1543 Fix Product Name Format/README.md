# [1543. 产品名称格式修复 (Fix Product Name Format) 🔒](https://leetcode.cn/problems/fix-product-name-format/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/fix-product-name-format/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fix-product-name-format/description/) | 源码：[SQL](./1543%20Fix%20Product%20Name%20Format.sql)

## 题目描述

<p>表：<code>Sales</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| sale_id      | int     |
| product_name | varchar |
| sale_date    | date    |
+--------------+---------+
sale_id 是该表具有唯一值的列
该表的每一行包含了产品的名称及其销售日期
</pre>

<p>&nbsp;</p>

<p>因为在 2000 年该表是手工填写的，<code>product_name</code>&nbsp;可能包含前后空格，而且包含大小写。</p>

<p>编写一个解决方案报告每个月的销售情况：</p>

<ul>
	<li><code>product_name</code>&nbsp;是小写字母且不包含前后空格</li>
	<li><code>sale_date</code>&nbsp;格式为&nbsp;<code>('YYYY-MM')</code>&nbsp;</li>
	<li><code>total</code>&nbsp;是产品在本月销售的次数</li>
</ul>

<p>返回结果以&nbsp;<code>product_name</code>&nbsp;<strong>升序</strong> 排列，如果有排名相同，再以&nbsp;<code>sale_date</code> <strong>升序 </strong>排列。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<code><strong>输入：</strong>
Sales</code> 表：
+---------+--------------+------------+
| sale_id | product_name | sale_date  |
+---------+--------------+------------+
| 1       | LCPHONE      | 2000-01-16 |
| 2       | LCPhone      | 2000-01-17 |
| 3       | LcPhOnE      | 2000-02-18 |
| 4       | LCKeyCHAiN   | 2000-02-19 |
| 5       | LCKeyChain   | 2000-02-28 |
| 6       | Matryoshka   | 2000-03-31 |
+---------+--------------+------------+
<strong>输出：</strong>
+--------------+-----------+-------+
| product_name | sale_date | total |
+--------------+-----------+-------+
| lckeychain   | 2000-02   | 2     |
| lcphone      | 2000-01   | 2     |
| lcphone      | 2000-02   | 1     |
| matryoshka   | 2000-03   | 1     |
+--------------+-----------+-------+
<strong>解释：</strong>
一月份售出 2 部 LcPhones。请注意，产品名称不区分大小写，且可能包含空格。 
二月份售出 2 个 LCKeychains 和 1 部 LCPhone。 
三月份售出 1 个 Matryoshka。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 销售表里商品名大小写与空格不统一，日期要按月汇总销量。直接分组会把同一商品的不同写法拆成多组。
>
> 先把名称去空白并转成小写，日期格式化到年月，再按这两列分组计数。规范化放在公共表表达式中，外层只负责聚合与排序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Product names mix case and stray spaces, and we must total sales by month. Grouping the raw column would split one product into several keys.
>
> Trim and lower-case the name, format the date as year-month, then group by those two columns and count. A CTE performs the cleanup; the outer query only aggregates and sorts.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["读取 Sales 表"]) --> A["TRIM 去空格并 LOWER 转小写得 product_name"]
    A --> B["DATE_FORMAT 将 sale_date 转为年月"]
    B --> C["按 product_name 与年月分组计数 COUNT(1)"]
    C --> D["按商品名称与年月升序排序"]
    D --> Z(["输出规范化月度销量"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1543 Fix Product Name Format.sql](./1543%20Fix%20Product%20Name%20Format.sql)

```sql
-- @desc see:https://leetcode.com/problems/fix-product-name-format/description/

# Write your MySQL query statement below
WITH
    t AS (
        SELECT
            LOWER(TRIM(product_name)) AS product_name,
            DATE_FORMAT(sale_date, '%Y-%m') AS sale_date
        FROM Sales
    )
SELECT product_name, sale_date, COUNT(1) AS total
FROM t
GROUP BY 1, 2
ORDER BY 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1543](https://leetcode.cn/problems/fix-product-name-format/description/) · [LeetCode #1543](https://leetcode.com/problems/fix-product-name-format/description/)。
