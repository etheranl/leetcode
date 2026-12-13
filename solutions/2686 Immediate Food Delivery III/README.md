# [2686. 即时食物配送 III (Immediate Food Delivery III) 🔒](https://leetcode.cn/problems/immediate-food-delivery-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/immediate-food-delivery-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/immediate-food-delivery-iii/description/) | 源码：[SQL](./2686%20Immediate%20Food%20Delivery%20III.sql)

## 题目描述

<p><code>Delivery</code>&nbsp;表：</p>

<pre>
+-----------------------------+---------+
| 字段名                       | 类型   |
+-----------------------------+---------+
| delivery_id                 | int     |
| customer_id                 | int     |
| order_date                  | date    |
| customer_pref_delivery_date | date    |
+-----------------------------+---------+
delivery_id 是该表的具有唯一值的列。
每一行包含有关向顾客交付食物的信息，顾客在某个日期下订单，并指定了一个首选交付日期（在订单日期当天或之后）。
</pre>

<p>&nbsp;</p>

<p>如果顾客的首选交付日期与订单日期相同，则该订单称为 <strong>立即交付</strong>&nbsp;，否则称为 <strong>计划交付</strong>&nbsp;。</p>

<p>编写解决方案，找出每个唯一的 <code>order_date</code> 中立即交付订单的百分比。<strong>结果保留两位小数</strong>。</p>

<p>返回查询结果并按 <code>order_date</code> <strong>升序</strong> 排序。</p>

<p>查询结果的格式如下所示。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>
Delivery 表:
+-------------+-------------+------------+-----------------------------+
| delivery_id | customer_id | order_date | customer_pref_delivery_date |
+-------------+-------------+------------+-----------------------------+
| 1           | 1           | 2019-08-01 | 2019-08-02                  |
| 2           | 2           | 2019-08-01 | 2019-08-01                  |
| 3           | 1           | 2019-08-01 | 2019-08-01                  |
| 4           | 3           | 2019-08-02 | 2019-08-13                  |
| 5           | 3           | 2019-08-02 | 2019-08-02                  |
| 6           | 2           | 2019-08-02 | 2019-08-02                  |
| 7           | 4           | 2019-08-03 | 2019-08-03                  |
| 8           | 1           | 2019-08-03 | 2019-08-03                  |
| 9           | 5           | 2019-08-04 | 2019-08-08                  |
| 10          | 2           | 2019-08-04 | 2019-08-18                  |
+-------------+-------------+------------+-----------------------------+
<b>输出：</b>
+------------+----------------------+
| order_date | immediate_percentage |
+------------+----------------------+
| 2019-08-01 | 66.67                |
| 2019-08-02 | 66.67                |
| 2019-08-03 | 100.00               |
| 2019-08-04 | 0.00                 |
+------------+----------------------+
<b>解释：</b>
– 2019年8月1日共有3个订单，其中2个是即时订单，1个是预定订单。因此，该日期的即时订单百分比为66.67。
– 2019年8月2日共有3个订单，其中2个是即时订单，1个是预定订单。因此，该日期的即时订单百分比为66.67。
– 2019年8月3日共有2个订单，均为即时订单。因此，该日期的即时订单百分比为100.00。
– 2019年8月4日共有2个订单，均为预定订单。因此，该日期的即时订单百分比为0.00。
order_dste 按升序排序。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按日期统计即时订单占比。即时即 `customer_pref_delivery_date = order_date`。按 `order_date` 分组，用条件求和除以行数并保留两位小数，再按日期排序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need the daily share of immediate orders, i.e. rows with `customer_pref_delivery_date = order_date`. Group by `order_date`, divide the conditional count by the group size, round to two decimals, and sort by date.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Delivery 配送表"]) --> A["按订单日期 order_date 分组"]
    A --> B["组内条件求和统计即时订单数 (下单日 == 偏好日)"]
    B --> C["计算占比 ROUND(100 * 即时数 / 总行数, 2)"]
    C --> D["按 order_date 升序排列"]
    D --> Z(["输出每日即时配送百分比"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2686 Immediate Food Delivery III.sql](./2686%20Immediate%20Food%20Delivery%20III.sql)

```sql
-- @desc see:https://leetcode.com/problems/immediate-food-delivery-iii/description/

# Write your MySQL query statement below
SELECT
    order_date,
    ROUND(
        100 * SUM(IF(customer_pref_delivery_date = order_date, 1, 0)) / COUNT(*),
        2
    ) AS immediate_percentage
FROM Delivery
GROUP BY order_date
ORDER BY order_date;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2686](https://leetcode.cn/problems/immediate-food-delivery-iii/description/) · [LeetCode #2686](https://leetcode.com/problems/immediate-food-delivery-iii/description/)。
