# [586. 订单最多的客户 (Customer Placing the Largest Number of Orders)](https://leetcode.cn/problems/customer-placing-the-largest-number-of-orders/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/customer-placing-the-largest-number-of-orders/description/) · [LeetCode 英文题面](https://leetcode.com/problems/customer-placing-the-largest-number-of-orders/description/) | 源码：[SQL](./586%20Customer%20Placing%20the%20Largest%20Number%20of%20Orders.sql)

## 题目描述

<p>表:&nbsp;<code>Orders</code></p>

<pre>
+-----------------+----------+
| Column Name     | Type     |
+-----------------+----------+
| order_number    | int      |
| customer_number | int      |
+-----------------+----------+
在 SQL 中，Order_number是该表的主键。
此表包含关于订单ID和客户ID的信息。
</pre>

<p>&nbsp;</p>

<p>查找下了 <strong>最多订单</strong>&nbsp;的客户的 <code>customer_number</code> 。</p>

<p>测试用例生成后， <strong>恰好有一个客户</strong> 比任何其他客户下了更多的订单。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Orders 表:
+--------------+-----------------+
| order_number | customer_number |
+--------------+-----------------+
| 1            | 1               |
| 2            | 2               |
| 3            | 3               |
| 4            | 3               |
+--------------+-----------------+
<strong>输出:</strong> 
+-----------------+
| customer_number |
+-----------------+
| 3               |
+-----------------+
<strong>解释:</strong> 
customer_number 为 '3' 的顾客有两个订单，比顾客 '1' 或者 '2' 都要多，因为他们只有一个订单。
所以结果是该顾客的 customer_number ，也就是 3 。
</pre>

<p>&nbsp;</p>

<p><strong>进阶：</strong> 如果有多位顾客订单数并列最多，你能找到他们所有的 <code>customer_number</code> 吗？</p>

## 解题思路（中文）

### 方法一：分组 + 排序

> **思考**
>
> 下单次数最多的客户。按客户分组计数，再按次数降序取第一。
>
> `GROUP BY customer_number` 后 `ORDER BY COUNT(*) DESC`，限制一行。题目保证答案唯一。

我们可以使用 `GROUP BY` 将数据按照 `customer_number` 进行分组，然后按照 `count(1)` 进行降序排序，最后取第一条记录的 `customer_number` 即可。

## Solution Explanation (English)

### Solution 1: Group By + Sorting

> **Thinking**
>
> The customer with the most orders. Group-count, then take the top row.
>
> `GROUP BY customer_number` and `ORDER BY COUNT(*) DESC` with a one-row limit. The winner is unique.

We can use `GROUP BY` to group the data by `customer_number`, and then sort the groups in descending order by `count(1)`. Finally, we can take the `customer_number` of the first record as the result.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["orders 表"]) --> A["按 customer_number 分组"]
    A --> B["统计每组订单数 COUNT(1)"]
    B --> C["按 COUNT(1) 降序排序"]
    C --> Z(["LIMIT 1 输出订单最多客户"])
```

## 代码实现 / Implementation

### SQL

> 源码：[586 Customer Placing the Largest Number of Orders.sql](./586%20Customer%20Placing%20the%20Largest%20Number%20of%20Orders.sql)

```sql
-- @desc see:https://leetcode.com/problems/customer-placing-the-largest-number-of-orders/description/

# Write your MySQL query statement below
SELECT customer_number
FROM orders
GROUP BY customer_number
ORDER BY COUNT(1) DESC
LIMIT 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #586](https://leetcode.cn/problems/customer-placing-the-largest-number-of-orders/description/) · [LeetCode #586](https://leetcode.com/problems/customer-placing-the-largest-number-of-orders/description/)。
