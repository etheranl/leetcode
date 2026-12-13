# [3657. 寻找忠实客户 (Find Loyal Customers)](https://leetcode.cn/problems/find-loyal-customers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-loyal-customers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-loyal-customers/description/) | 源码：[SQL](./3657%20Find%20Loyal%20Customers.sql)

## 题目描述

<p>表：<code>customer_transactions</code></p>

<pre>
+------------------+---------+
| Column Name      | Type    | 
+------------------+---------+
| transaction_id   | int     |
| customer_id      | int     |
| transaction_date | date    |
| amount           | decimal |
| transaction_type | varchar |
+------------------+---------+
transaction_id 是这张表的唯一主键。
transaction_type 可以是 “purchase” 或 “refund”。
</pre>

<p>编写一个解决方案来查找 <strong>忠实客户</strong>。如果满足下述所有条件，可以认为该客户是 <strong>忠实</strong> 客户：</p>

<ul>
	<li>进行了 <strong>至少</strong>&nbsp;<code><font face="monospace">3</font></code>&nbsp;次购买交易。</li>
	<li>活跃了&nbsp;<strong>至少</strong>&nbsp;<code>30</code>&nbsp;天。</li>
	<li>他们的 <strong>退款率</strong>&nbsp;少于&nbsp;<code>20%</code>。</li>
</ul>

<p>退款率是退款交易占交易总数（购买加退款）的比例，计算公式为退款交易数量除以总交易数量。</p>

<p>返回结果表以&nbsp;<code>customer_id</code> <strong>升序</strong>&nbsp;排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>customer_transactions 表：</p>

<pre class="example-io">
+----------------+-------------+------------------+--------+------------------+
| transaction_id | customer_id | transaction_date | amount | transaction_type |
+----------------+-------------+------------------+--------+------------------+
| 1              | 101         | 2024-01-05       | 150.00 | purchase         |
| 2              | 101         | 2024-01-15       | 200.00 | purchase         |
| 3              | 101         | 2024-02-10       | 180.00 | purchase         |
| 4              | 101         | 2024-02-20       | 250.00 | purchase         |
| 5              | 102         | 2024-01-10       | 100.00 | purchase         |
| 6              | 102         | 2024-01-12       | 120.00 | purchase         |
| 7              | 102         | 2024-01-15       | 80.00  | refund           |
| 8              | 102         | 2024-01-18       | 90.00  | refund           |
| 9              | 102         | 2024-02-15       | 130.00 | purchase         |
| 10             | 103         | 2024-01-01       | 500.00 | purchase         |
| 11             | 103         | 2024-01-02       | 450.00 | purchase         |
| 12             | 103         | 2024-01-03       | 400.00 | purchase         |
| 13             | 104         | 2024-01-01       | 200.00 | purchase         |
| 14             | 104         | 2024-02-01       | 250.00 | purchase         |
| 15             | 104         | 2024-02-15       | 300.00 | purchase         |
| 16             | 104         | 2024-03-01       | 350.00 | purchase         |
| 17             | 104         | 2024-03-10       | 280.00 | purchase         |
| 18             | 104         | 2024-03-15       | 100.00 | refund           |
+----------------+-------------+------------------+--------+------------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-------------+
| customer_id |
+-------------+
| 101         |
| 104         |
+-------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>客户 101</strong>:
    <ul>
    	<li>购买交易：4 (IDs: 1, 2, 3, 4)&nbsp;</li>
    	<li>退款交易：0</li>
    	<li>退款率：0/4 = 0%（少于 20%）</li>
    	<li>活跃时期：1 月&nbsp;5 日到 2 月 20 日 = 46 天（至少 30 天）</li>
    	<li>符合忠诚客户条件</li>
    </ul>
    </li>
    <li><strong>客户 102</strong>:
    <ul>
    	<li>购买交易：3 (IDs: 5, 6, 9)&nbsp;</li>
    	<li>退款交易：2 (IDs: 7, 8)</li>
    	<li>退款率：2/5 = 40% (超过&nbsp;20%)&nbsp;</li>
    	<li>不符合忠诚客户条件</li>
    </ul>
    </li>
    <li><strong>客户 103</strong>:
    <ul>
    	<li>购买交易：3 (IDs: 10, 11, 12)&nbsp;</li>
    	<li>退款交易：0</li>
    	<li>退款率：0/3 = 0%（少于 20%）</li>
    	<li>活跃时期：1 月 1 日到 1 月 3 日 =&nbsp;2 天（少于 30 天）</li>
    	<li>不符合忠诚客户条件</li>
    </ul>
    </li>
    <li><strong>客户 104</strong>:
    <ul>
    	<li>购买交易：5 (IDs: 13, 14, 15, 16, 17)&nbsp;</li>
    	<li>退款交易：1 (ID: 18)</li>
    	<li>退款率：1/6 = 16.67%（少于 20%）</li>
    	<li>活跃时期：1 月 1 日到 3 月 15 日 = 73 天（至少 30 天）</li>
    	<li>符合忠诚客户条件</li>
    </ul>
    </li>
</ul>

<p>结果表以 customer_id 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一

> **思考**
>
> 忠诚客户同时约束交易次数、退款比例与活跃跨度，必须按 $\textit{customer\_id}$ 一次聚合。
>
> 统计总笔数、退款笔数、最早与最晚日期。跨度为日差，退款比例为退款数除以总笔数。
>
> 保留总笔数不少于 $3$、退款比例小于 $0.2$、跨度不少于 $30$ 天的顾客，按编号排序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Loyalty depends on volume, refund rate, and active span, so a single aggregation per $\textit{customer\_id}$ is enough.
>
> Compute transaction count, refund count, and the first and last dates. The span is the day difference; the refund ratio is refunds over transactions.
>
> Keep customers with at least three transactions, a refund ratio below $0.2$, and a span of at least $30$ days, ordered by id.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入表 customer_transactions"]) --> A["按 customer_id 分组聚合"]
    A --> B["计算总笔数、退款笔数、最早与最晚日期"]
    B --> C["计算退款比例与活跃天数差 DATEDIFF"]
    C --> D{"笔数 ≥3 且退款比 小于 0.2 且跨度 ≥30?"}
    D -->|"是"| E["保留顾客并按 customer_id 升序"]
    D -->|"否"| F["过滤该顾客分组"]
    E --> Z(["返回忠实客户列表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3657 Find Loyal Customers.sql](./3657%20Find%20Loyal%20Customers.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-loyal-customers/description/

# Write your MySQL query statement below
SELECT customer_id
FROM customer_transactions
GROUP BY 1
HAVING
    COUNT(1) >= 3
    AND SUM(transaction_type = 'refund') / COUNT(1) < 0.2
    AND DATEDIFF(MAX(transaction_date), MIN(transaction_date)) >= 30
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3657](https://leetcode.cn/problems/find-loyal-customers/description/) · [LeetCode #3657](https://leetcode.com/problems/find-loyal-customers/description/)。
