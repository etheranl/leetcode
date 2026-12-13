# [3705. 寻找黄金时段客户 (Find Golden Hour Customers)](https://leetcode.cn/problems/find-golden-hour-customers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-golden-hour-customers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-golden-hour-customers/description/) | 源码：[SQL](./3705%20Find%20Golden%20Hour%20Customers.sql)

## 题目描述

<p>表：<code>restaurant_orders</code></p>

<pre>
+------------------+----------+
| Column Name      | Type     | 
+------------------+----------+
| order_id         | int      |
| customer_id      | int      |
| order_timestamp  | datetime |
| order_amount     | decimal  |
| payment_method   | varchar  |
| order_rating     | int      |
+------------------+----------+
order_id 是这张表的唯一主键。
payment_method 可以是 cash，card 或 app。
order_rating 在 1 到 5 之间，其中 5 是最佳（如果没有评分则是 NULL）。
order_timestamp 同时包含日期和时间信息。
</pre>

<p>编写一个解决方案来寻找 <strong>黄金时间客户</strong>&nbsp;- 高峰时段持续订购且满意度高的客户。客户若满足以下所有条件，则被视为 <strong>黄金时段客户</strong>：</p>

<ul>
	<li>进行 <strong>至少</strong>&nbsp;<code>3</code>&nbsp;笔订单。</li>
	<li>他们有&nbsp;<strong>至少</strong>&nbsp;<code>60%</code>&nbsp;的订单在 <strong>高峰时间</strong>&nbsp;中（<code>11:00</code>-<code>14:00</code> 或&nbsp;<code>18:00</code>-<code>21:00</code>）。</li>
	<li>他们的 <strong>平均评分</strong> 至少为 <code>4.0</code>，四舍五入到小数点后 <code>2</code> 位。</li>
	<li>已评价至少 <code>50%</code> 的订单。</li>
</ul>

<p>返回结果表按&nbsp;<code>average_rating</code> <strong>降序</strong>&nbsp;排序，然后按&nbsp;<code>customer_id</code> <strong>降序&nbsp;</strong>排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><b>输入：</b></p>

<p>restaurant_orders 表：</p>

<pre class="example-io">
+----------+-------------+---------------------+--------------+----------------+--------------+
| order_id | customer_id | order_timestamp     | order_amount | payment_method | order_rating |
+----------+-------------+---------------------+--------------+----------------+--------------+
| 1        | 101         | 2024-03-01 12:30:00 | 25.50        | card           | 5            |
| 2        | 101         | 2024-03-02 19:15:00 | 32.00        | app            | 4            |
| 3        | 101         | 2024-03-03 13:45:00 | 28.75        | card           | 5            |
| 4        | 101         | 2024-03-04 20:30:00 | 41.00        | app            | NULL         |
| 5        | 102         | 2024-03-01 11:30:00 | 18.50        | cash           | 4            |
| 6        | 102         | 2024-03-02 12:00:00 | 22.00        | card           | 3            |
| 7        | 102         | 2024-03-03 15:30:00 | 19.75        | cash           | NULL         |
| 8        | 103         | 2024-03-01 19:00:00 | 55.00        | app            | 5            |
| 9        | 103         | 2024-03-02 20:45:00 | 48.50        | app            | 4            |
| 10       | 103         | 2024-03-03 18:30:00 | 62.00        | card           | 5            |
| 11       | 104         | 2024-03-01 10:00:00 | 15.00        | cash           | 3            |
| 12       | 104         | 2024-03-02 09:30:00 | 18.00        | cash           | 2            |
| 13       | 104         | 2024-03-03 16:00:00 | 20.00        | card           | 3            |
| 14       | 105         | 2024-03-01 12:15:00 | 30.00        | app            | 4            |
| 15       | 105         | 2024-03-02 13:00:00 | 35.50        | app            | 5            |
| 16       | 105         | 2024-03-03 11:45:00 | 28.00        | card           | 4            |
+----------+-------------+---------------------+--------------+----------------+--------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-------------+--------------+----------------------+----------------+
| customer_id | total_orders | peak_hour_percentage | average_rating |
+-------------+--------------+----------------------+----------------+
| 103         | 3            | 100                  | 4.67           |
| 101         | 4            | 100                  | 4.67           |
| 105         | 3            | 100                  | 4.33           |
+-------------+--------------+----------------------+----------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>客户 101：</strong>
    <ul>
    	<li>总订单数：4（至少 3 笔）</li>
    	<li>高峰时间订单：4 笔中有 4 笔（12:30，19:15，13:45 和 20:30 在高峰时间）</li>
    	<li>高峰时间占比：100%（至少 60%）</li>
    	<li>已评分的订单：4 笔中有 3 笔（75% 评分完成率）</li>
    	<li>平均评分：(5+4+5)/3 = 4.67（至少 4.0）</li>
    	<li>结果：<strong>黄金时段客户</strong></li>
    </ul>
    </li>
    <li><strong>客户 102</strong>:
    <ul>
    	<li>总订单数：3（至少 3 笔）</li>
    	<li>高峰时间订单：3 笔中有 2 笔（11:30，12:00 都在高峰时间，但 15:30 不是）</li>
    	<li>高峰时间占比：2/3 = 66.67%（至少 60%）</li>
    	<li>已评分的订单：3 笔中有 2 笔（66.67% 评分完成率）</li>
    	<li>平均评分：(4+3)/2 = 3.5（少于 4.0）</li>
    	<li>结果：<strong>不是黄金时段客户</strong>（平均评分太低）</li>
    </ul>
    </li>
    <li><strong>客户 103</strong>:
    <ul>
    	<li>总订单数：3（至少 3 笔）</li>
    	<li>高峰时间订单：3 笔中有 3 （19:00，20:45，18:30 都在傍晚高峰时间）</li>
    	<li>高峰时间占比：3/3 = 100%（至少 60%）</li>
    	<li>已评分的订单：3 笔中有 3 笔（100% 评分完成率）</li>
    	<li>平均评分：(5+4+5)/3 = 4.67（至少 4.0）</li>
    	<li>结果：<strong>黄金时段客户</strong></li>
    </ul>
    </li>
    <li><strong>客户 104</strong>:
    <ul>
    	<li>总订单数：3（至少 3 笔）</li>
    	<li>高峰时间订单：3 笔中有 0 笔（10:00，09:30，16:00 都不在高峰时间）</li>
    	<li>高峰时间占比：0/3 = 0%（至少 60%）</li>
    	<li>结果：<strong>不是黄金时段客户</strong>（高峰时段订单不足）</li>
    </ul>
    </li>
    <li><strong>客户 105</strong>:
    <ul>
    	<li>总订单数：3（至少 3 笔）</li>
    	<li>高峰时间订单：3 笔中有 3 笔（12:15，13:00，11:45 都在中午高峰时间）</li>
    	<li>高峰时间占比：3/3 = 100%（至少 60%）</li>
    	<li>已评分的订单：3 笔中有 3 笔（100% 评分完成率）</li>
    	<li>平均评分：(4+5+4)/3 = 4.33（至少 4.0）</li>
    	<li>结果：<strong>黄金时段客户</strong></li>
    </ul>
    </li>
</ul>

<p>结果表按 average_rating 降序排序，然后按 customer_id 降序排序。</p>
</div>

## 解题思路（中文）

### 方法一：分组统计

> **思考**
>
> 判定条件同时依赖每位顾客的订单总数、峰值时段占比、有效评分比例与平均分，逐行手写循环容易漏条件。按 `customer_id` 分组即可一次得到这些聚合量，再按阈值筛选并按平均分、顾客编号排序。

我们可以将订单按照 `customer_id` 进行分组，统计每个顾客的总订单数、峰值时段订单数、评分订单数和平均评分，然后根据题目中的条件进行筛选，最后按照平均评分降序、顾客 ID 降序排序。

## Solution Explanation (English)

### Solution 1: Grouping and Statistics

> **Thinking**
>
> The predicate depends on each customer's order count, peak-hour share, rated-order ratio, and average rating; a manual loop is easy to get wrong. Grouping by `customer_id` produces those aggregates in one pass, after which we filter by the given thresholds and sort by average rating and customer id.

We can group the orders by `customer_id` and calculate the total number of orders, number of orders during peak hours, number of rated orders, and average rating for each customer. Then we filter based on the conditions in the problem and sort by average rating in descending order, followed by customer ID in descending order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入表 restaurant_orders"]) --> A["按 customer_id 分组聚合订单"]
    A --> B["统计总订单数、高峰时段占比、已评数与均分"]
    B --> C{"满足订单数、高峰比、评分比阈值?"}
    C -->|"是"| D["保留顾客并按均分降序、编号降序排列"]
    C -->|"否"| E["过滤该顾客分组"]
    D --> Z(["输出黄金时段客户表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3705 Find Golden Hour Customers.sql](./3705%20Find%20Golden%20Hour%20Customers.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-golden-hour-customers/description/

# Write your MySQL query statement below
SELECT
    customer_id,
    COUNT(1) total_orders,
    ROUND(
        SUM(
            TIME(order_timestamp) BETWEEN '11:00:00' AND '14:00:00'
            OR TIME(order_timestamp) BETWEEN '18:00:00' AND '21:00:00'
        ) / COUNT(1) * 100
    ) peak_hour_percentage,
    ROUND(AVG(order_rating), 2) average_rating
FROM restaurant_orders
GROUP BY customer_id
HAVING
    total_orders >= 3
    AND 5 * SUM(
        TIME(order_timestamp) BETWEEN '11:00:00' AND '14:00:00'
        OR TIME(order_timestamp) BETWEEN '18:00:00' AND '21:00:00'
    ) >= 3 * COUNT(1)
    AND average_rating >= 4.0
    AND SUM(order_rating IS NOT NULL) / total_orders >= 0.5
ORDER BY average_rating DESC, customer_id DESC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3705](https://leetcode.cn/problems/find-golden-hour-customers/description/) · [LeetCode #3705](https://leetcode.com/problems/find-golden-hour-customers/description/)。
