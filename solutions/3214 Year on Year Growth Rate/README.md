# [3214. 同比增长率 (Year on Year Growth Rate) 🔒](https://leetcode.cn/problems/year-on-year-growth-rate/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/year-on-year-growth-rate/description/) · [LeetCode 英文题面](https://leetcode.com/problems/year-on-year-growth-rate/description/) | 源码：[SQL](./3214%20Year%20on%20Year%20Growth%20Rate.sql)

## 题目描述

<p>表：<code>user_transactions</code></p>

<pre>
+------------------+----------+
| Column Name      | Type     | 
+------------------+----------+
| transaction_id   | integer  |
| product_id       | integer  |
| spend            | decimal  |
| transaction_date | datetime |
+------------------+----------+
transaction_id 列唯一标识了表中的每一列。
这张表的每一行含有交易 ID，产品 ID，总花费以及交易日期。
</pre>

<p>编写一个解决方案来计算 <strong>每个产品</strong> 总支出的 <strong>同比增长率</strong>。</p>

<p>结果表应该包含以下列：</p>

<ul>
	<li><code>year</code>：交易的年份。</li>
	<li><code>product_id</code>：产品的 ID。</li>
	<li><code>curr_year_spend</code>：当年的总支出。</li>
	<li><code>prev_year_spend</code>：上一年的总支出。</li>
	<li><code>yoy_rate</code>：同比增速百分比，四舍五入至小数点后 2 位。</li>
</ul>

<p>返回结果表以&nbsp;<code>product_id</code>，<code>year</code>&nbsp;<strong>升序</strong> 排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p><code>user_transactions</code> 表：</p>

<pre class="example-io">
+----------------+------------+---------+---------------------+
| transaction_id | product_id | spend   | transaction_date    |
+----------------+------------+---------+---------------------+
| 1341           | 123424     | 1500.60 | 2019-12-31 12:00:00 |
| 1423           | 123424     | 1000.20 | 2020-12-31 12:00:00 |
| 1623           | 123424     | 1246.44 | 2021-12-31 12:00:00 |
| 1322           | 123424     | 2145.32 | 2022-12-31 12:00:00 |
+----------------+------------+---------+---------------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+------+------------+----------------+----------------+----------+
| year | product_id | curr_year_spend| prev_year_spend| yoy_rate |
+------+------------+----------------+----------------+----------+
| 2019 | 123424     | 1500.60        | NULL           | NULL     |
| 2020 | 123424     | 1000.20        | 1500.60        | -33.35   |
| 2021 | 123424     | 1246.44        | 1000.20        | 24.62    |
| 2022 | 123424     | 2145.32        | 1246.44        | 72.12    |
+------+------------+----------------+----------------+----------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>对于产品 ID 123424:
	<ul>
		<li>在 2019：
		<ul>
			<li>当年的支出是 1500.60</li>
			<li>没有上一年支出的记录</li>
			<li>同比增长率：NULL</li>
		</ul>
		</li>
		<li>在 2020：
		<ul>
			<li>当年的支出是 1000.20</li>
			<li>上一年的支出是 1500.60</li>
			<li>同比增长率：((1000.20 - 1500.60) / 1500.60) * 100 = -33.35%</li>
		</ul>
		</li>
		<li>在 2021：
		<ul>
			<li>当年的支出是 1246.44</li>
			<li>上一年的支出是 1000.20</li>
			<li>同比增长率：((1246.44 - 1000.20) / 1000.20) * 100 = 24.62%</li>
		</ul>
		</li>
		<li>在 2022：
		<ul>
			<li>当年的支出是 2145.32</li>
			<li>上一年的支出是 1246.44</li>
			<li>同比增长率：((2145.32 - 1246.44) / 1246.44) * 100 = 72.12%</li>
		</ul>
		</li>
	</ul>
	</li>
</ul>

<p><strong>注意：</strong>输出表以&nbsp;<code>product_id</code> 和&nbsp;<code>year</code>&nbsp;升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：分组统计 + 左连接

> **思考**
>
> 需要按商品与年份汇总花费，再与上一年对齐计算同比。逐行用应用层循环分组亦可，但集合运算更直接。
>
> 先按 `product_id` 与 `YEAR(transaction_date)` 聚合得到当年花费，再自左连接「同一商品且年份差 $1$」的行，用 $(\textit{curr}-\textit{prev})/\textit{prev}$ 得到增长率。无上一年的行自然留下空值。

我们可以先按照 `product_id` 和 `year(transaction_date)` 进行分组统计，然后使用左连接将当前年份的统计结果与上一年份的统计结果进行关联，最后计算年同比增长率。

## Solution Explanation (English)

### Solution 1: Grouping Statistics + Left Join

> **Thinking**
>
> We must sum spend by product and year, then align each year with the previous one. An application-side group loop would work, but set operations are direct.
>
> Aggregate by `product_id` and `YEAR(transaction_date)` for the current-year spend, left-join the row of the same product whose year is one less, and compute $(\textit{curr}-\textit{prev})/\textit{prev}$. Years without a predecessor stay null.

We can first group by `product_id` and `year(transaction_date)` to perform the statistics, then use a left join to associate the statistics of the current year with those of the previous year, and finally calculate the year-on-year growth rate.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 user_transactions 表"]) --> A["按 product_id 与年份汇总当年消费 T"]
    A --> B["T 自左连接同商品且年份差 1 的去年行"]
    B --> C["提取 curr_year_spend 与 prev_year_spend"]
    C --> D["计算同比增长率并保留两位小数"]
    D --> Z(["按商品与年份升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3214 Year on Year Growth Rate.sql](./3214%20Year%20on%20Year%20Growth%20Rate.sql)

```sql
-- @desc see:https://leetcode.com/problems/year-on-year-growth-rate/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT product_id, YEAR(transaction_date) year, SUM(spend) curr_year_spend
        FROM user_transactions
        GROUP BY 1, 2
    ),
    S AS (
        SELECT t1.year, t1.product_id, t1.curr_year_spend, t2.curr_year_spend prev_year_spend
        FROM T t1
        LEFT JOIN T t2 ON t1.product_id = t2.product_id AND t1.year = t2.year + 1
    )
SELECT
    *,
    ROUND((curr_year_spend - prev_year_spend) / prev_year_spend * 100, 2) yoy_rate
FROM S
ORDER BY 2, 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3214](https://leetcode.cn/problems/year-on-year-growth-rate/description/) · [LeetCode #3214](https://leetcode.com/problems/year-on-year-growth-rate/description/)。
