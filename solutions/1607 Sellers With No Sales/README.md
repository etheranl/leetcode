# [1607. 没有卖出的卖家 (Sellers With No Sales) 🔒](https://leetcode.cn/problems/sellers-with-no-sales/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/sellers-with-no-sales/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sellers-with-no-sales/description/) | 源码：[SQL](./1607%20Sellers%20With%20No%20Sales.sql)

## 题目描述

<p>表: <code>Customer</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| customer_id   | int     |
| customer_name | varchar |
+---------------+---------+
customer_id 是该表具有唯一值的列。
该表的每行包含网上商城的每一位顾客的信息。
</pre>

<p>&nbsp;</p>

<p>表: <code>Orders</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| order_id      | int     |
| sale_date     | date    |
| order_cost    | int     |
| customer_id   | int     |
| seller_id     | int     |
+---------------+---------+
order_id 是该表具有唯一值的列。
该表的每行包含网上商城的所有订单的信息.
sale_date 是顾客 customer_id 和卖家 seller_id 之间交易的日期.
</pre>

<p>&nbsp;</p>

<p>表: <code>Seller</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| seller_id     | int     |
| seller_name   | varchar |
+---------------+---------+
seller_id 是该表主具有唯一值的列。
该表的每行包含每一位卖家的信息.
</pre>

<p>&nbsp;</p>

<p>写一个解决方案,&nbsp;报告所有在&nbsp;<code>2020</code>&nbsp;年度没有任何卖出的卖家的名字。</p>

<p>返回结果按照&nbsp;<code>seller_name</code>&nbsp;<strong>升序排列。</strong></p>

<p>查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<code><strong>输入：</strong>
Customer</code> 表:
+--------------+---------------+
| customer_id  | customer_name |
+--------------+---------------+
| 101          | Alice         |
| 102          | Bob           |
| 103          | Charlie       |
+--------------+---------------+
<code>Orders</code> 表:
+-------------+------------+--------------+-------------+-------------+
| order_id    | sale_date  | order_cost   | customer_id | seller_id   |
+-------------+------------+--------------+-------------+-------------+
| 1           | 2020-03-01 | 1500         | 101         | 1           |
| 2           | 2020-05-25 | 2400         | 102         | 2           |
| 3           | 2019-05-25 | 800          | 101         | 3           |
| 4           | 2020-09-13 | 1000         | 103         | 2           |
| 5           | 2019-02-11 | 700          | 101         | 2           |
+-------------+------------+--------------+-------------+-------------+
<code>Seller</code> 表:
+-------------+-------------+
| seller_id   | seller_name |
+-------------+-------------+
| 1           | Daniel      |
| 2           | Elizabeth   |
| 3           | Frank       |
+-------------+-------------+
<code><strong>输出：</strong></code>
+-------------+
| <code>seller_name </code>|
+-------------+
| Frank       |
+-------------+
<code><strong>解释：</strong></code>
Daniel 在 2020 年 3 月卖出 1 次。
Elizabeth 在 2020 年卖出 2 次, 在 2019 年卖出 1 次。
Frank 在 2019 年卖出 1 次, 在 2020 年没有卖出。</pre>

## 解题思路（中文）

### 方法一：左连接 + 分组 + 筛选

> **思考**
>
> 要列出 $2020$ 年没有任何订单的卖家，内连接会丢掉全年无单的人，因此必须从 $\texttt{Seller}$ 出发保留全部卖家。
>
> 左连接 $\texttt{Orders}$ 后按 $\texttt{seller\_id}$ 分组，用 $\texttt{YEAR}(\texttt{sale\_date})=2020$ 在组内计数；无订单时聚合结果为 $\texttt{NULL}$，需当成 $0$。
>
> 条件 $\texttt{IFNULL}(\texttt{SUM}(\texttt{YEAR}(\texttt{sale\_date})=2020),0)=0$ 筛出目标，再按姓名排序。

我们可以使用左连接，将 `Seller` 表与 `Orders` 表按照字段 `seller_id` 连接，然后按照 `seller_id` 分组，统计每个卖家在 $2020$ 年的卖出次数，最后筛选出卖出次数为 $0$ 的卖家。

## Solution Explanation (English)

### Solution 1: LEFT JOIN + GROUP BY + FILTER

> **Thinking**
>
> Sellers with no $2020$ orders would disappear under an inner join, so we start from $\texttt{Seller}$ and keep every seller.
>
> Left-join $\texttt{Orders}$, group by $\texttt{seller\_id}$, and count rows whose $\texttt{YEAR}(\texttt{sale\_date})$ is $2020$. A seller with no orders yields $\texttt{NULL}$, which must be treated as $0$.
>
> $\texttt{IFNULL}(\texttt{SUM}(\texttt{YEAR}(\texttt{sale\_date})=2020),0)=0$ selects the names, then we sort them.

We can use a left join to join the `Seller` table with the `Orders` table on the condition `seller_id`, and then group by `seller_id` to count the number of sales for each seller in the year $2020$. Finally, we can filter out the sellers with zero sales.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["读取 Seller 与 Orders"]) --> A["Seller 左连接 Orders（按 seller_id）"]
    A --> B["按 seller_id 分组"]
    B --> C["HAVING IFNULL(SUM(2020 年订单), 0) = 0 筛选无销量卖家"]
    C --> D["按 seller_name 升序排序"]
    D --> Z(["输出 2020 年未出单卖家"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1607 Sellers With No Sales.sql](./1607%20Sellers%20With%20No%20Sales.sql)

```sql
-- @desc see:https://leetcode.com/problems/sellers-with-no-sales/description/

# Write your MySQL query statement below
SELECT seller_name
FROM Seller
LEFT JOIN Orders USING (seller_id)
GROUP BY seller_id
HAVING IFNULL(SUM(YEAR(sale_date) = 2020), 0) = 0
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1607](https://leetcode.cn/problems/sellers-with-no-sales/description/) · [LeetCode #1607](https://leetcode.com/problems/sellers-with-no-sales/description/)。
