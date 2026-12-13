# [1173. 即时食物配送 I (Immediate Food Delivery I) 🔒](https://leetcode.cn/problems/immediate-food-delivery-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/immediate-food-delivery-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/immediate-food-delivery-i/description/) | 源码：[SQL](./1173%20Immediate%20Food%20Delivery%20I.sql)

## 题目描述

<p>配送表: <code>Delivery</code></p>

<pre>
+-----------------------------+---------+
| Column Name                 | Type    |
+-----------------------------+---------+
| delivery_id                 | int     |
| customer_id                 | int     |
| order_date                  | date    |
| customer_pref_delivery_date | date    |
+-----------------------------+---------+
delivery_id 是表的主键(具有唯一值的列)。
该表保存着顾客的食物配送信息，顾客在某个日期下了订单，并指定了一个期望的配送日期（和下单日期相同或者在那之后）。
</pre>

<p>&nbsp;</p>

<p>如果顾客期望的配送日期和下单日期相同，则该订单称为 「即时订单」，否则称为「计划订单」。</p>

<p>编写解决方案统计即时订单所占的百分比，&nbsp;<strong>保留两位小数。</strong></p>

<p>返回结果如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Delivery 表:
+-------------+-------------+------------+-----------------------------+
| delivery_id | customer_id | order_date | customer_pref_delivery_date |
+-------------+-------------+------------+-----------------------------+
| 1           | 1           | 2019-08-01 | 2019-08-02                  |
| 2           | 5           | 2019-08-02 | 2019-08-02                  |
| 3           | 1           | 2019-08-11 | 2019-08-11                  |
| 4           | 3           | 2019-08-24 | 2019-08-26                  |
| 5           | 4           | 2019-08-21 | 2019-08-22                  |
| 6           | 2           | 2019-08-11 | 2019-08-13                  |
+-------------+-------------+------------+-----------------------------+
<strong>输出：</strong>
+----------------------+
| immediate_percentage |
+----------------------+
| 33.33                |
+----------------------+
<strong>解释：</strong>2 和 3 号订单为即时订单，其他的为计划订单。</pre>

## 解题思路（中文）

### 方法一：求和

> **思考**
>
> 即时订单满足 `order_date = customer_pref_delivery_date`。布尔表达式在求和中视为 $0/1$，除以行数再乘 $100$ 并四舍五入，即得百分比，无需先过滤再计数。

我们可以用 `sum` 函数来统计即时订单的数量，然后除以总订单数即可。由于题目求的是百分比，所以需要乘以 100，最后我们用 `round` 函数保留两位小数。

## Solution Explanation (English)

### Solution 1: Sum

> **Thinking**
>
> An immediate order has `order_date = customer_pref_delivery_date`. That boolean sums as $0/1$; divide by the row count, scale by $100$, and round. No separate filter-then-count is required.

We can use the `sum` function to count the number of instant orders, and then divide it by the total number of orders. Since the problem requires a percentage, we need to multiply by 100. Finally, we can use the `round` function to keep two decimal places.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Delivery 配送表"]) --> A["用 SUM 统计 order_date = pref_date 的即时单数"]
    A --> B["除以总行数 COUNT(1) 并乘 100"]
    B --> C["ROUND 保留两位小数"]
    C --> Z(["输出即时订单百分比"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1173 Immediate Food Delivery I.sql](./1173%20Immediate%20Food%20Delivery%20I.sql)

```sql
-- @desc see:https://leetcode.com/problems/immediate-food-delivery-i/description/

# Write your MySQL query statement below
SELECT ROUND(
    SUM(order_date = customer_pref_delivery_date) / COUNT(1) * 100,
    2
) AS immediate_percentage
FROM Delivery;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1173](https://leetcode.cn/problems/immediate-food-delivery-i/description/) · [LeetCode #1173](https://leetcode.com/problems/immediate-food-delivery-i/description/)。
