# [3220. 奇数和偶数交易 (Odd and Even Transactions)](https://leetcode.cn/problems/odd-and-even-transactions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/odd-and-even-transactions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/odd-and-even-transactions/description/) | 源码：[SQL](./3220%20Odd%20and%20Even%20Transactions.sql)

## 题目描述

<p>表：<code>transactions</code></p>

<pre>
+------------------+------+
| Column Name      | Type | 
+------------------+------+
| transaction_id   | int  |
| amount           | int  |
| transaction_date | date |
+------------------+------+
transactions_id 列唯一标识了表中的每一行。
这张表的每一行包含交易 id，金额总和和交易日期。
</pre>

<p>编写一个解决方案来查找每天 <strong>奇数</strong> 交易金额和 <strong>偶数</strong> 交易金额的 <strong>总和</strong>。如果某天没有奇数或偶数交易，显示为&nbsp;<code>0</code>。</p>

<p>返回结果表以&nbsp;<code>transaction_date</code> <strong>升序</strong>&nbsp;排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><b>输入：</b></p>

<p><code>transactions</code> 表：</p>

<pre class="example-io">
+----------------+--------+------------------+
| transaction_id | amount | transaction_date |
+----------------+--------+------------------+
| 1              | 150    | 2024-07-01       |
| 2              | 200    | 2024-07-01       |
| 3              | 75     | 2024-07-01       |
| 4              | 300    | 2024-07-02       |
| 5              | 50     | 2024-07-02       |
| 6              | 120    | 2024-07-03       |
+----------------+--------+------------------+
  </pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+------------------+---------+----------+
| transaction_date | odd_sum | even_sum |
+------------------+---------+----------+
| 2024-07-01       | 75      | 350      |
| 2024-07-02       | 0       | 350      |
| 2024-07-03       | 0       | 120      |
+------------------+---------+----------+
  </pre>

<p><strong>解释：</strong></p>

<ul>
	<li>对于交易日期：
	<ul>
		<li>2024-07-01:
		<ul>
			<li>奇数交易金额总和：75</li>
			<li>偶数交易金额总和：150 + 200 = 350</li>
		</ul>
		</li>
		<li>2024-07-02:
		<ul>
			<li>奇数交易金额总和：0</li>
			<li>偶数交易金额总和：300 + 50 = 350</li>
		</ul>
		</li>
		<li>2024-07-03:
		<ul>
			<li>奇数交易金额总和：0</li>
			<li>偶数交易金额总和：120</li>
		</ul>
		</li>
	</ul>
	</li>
</ul>

<p><b>注意：</b>输出表以&nbsp;<code>transaction_date</code>&nbsp;升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：分组求和

> **思考**
>
> 需要按交易日分别汇总奇数金额与偶数金额。逐日手写循环可以，但把奇偶拆成两列再分组更干净。
>
> 对 `amount` 用条件保留奇数或偶数、否则置 $0$，再按 `transaction_date` 求和并升序输出。奇偶判定在行内完成，聚合一次即可。

我们可以将数据按照 `transaction_date` 进行分组，然后分别计算奇数和偶数的交易金额之和。最后按照 `transaction_date` 升序排序。

## Solution Explanation (English)

### Solution 1: Grouping and Summing

> **Thinking**
>
> We need daily sums of odd and even amounts. A per-day loop would work, but splitting parity into two columns and grouping is cleaner.
>
> Keep `amount` when it is odd or even and write $0$ otherwise, then sum by `transaction_date` and sort ascending. Parity is decided per row; one aggregation finishes the query.

We can group the data by `transaction_date`, and then calculate the sum of transaction amounts for odd and even dates separately. Finally, sort by `transaction_date` in ascending order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 transactions 表"]) --> A["按 transaction_date 分组"]
    A --> B["行内判定 amount % 2 = 1 求和得 odd_sum"]
    B --> C["行内判定 amount % 2 = 0 求和得 even_sum"]
    C --> D["按 transaction_date 升序排序"]
    D --> Z(["输出每日奇偶交易总额"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3220 Odd and Even Transactions.sql](./3220%20Odd%20and%20Even%20Transactions.sql)

```sql
-- @desc see:https://leetcode.com/problems/odd-and-even-transactions/description/

# Write your MySQL query statement below
SELECT
    transaction_date,
    SUM(IF(amount % 2 = 1, amount, 0)) AS odd_sum,
    SUM(IF(amount % 2 = 0, amount, 0)) AS even_sum
FROM transactions
GROUP BY 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3220](https://leetcode.cn/problems/odd-and-even-transactions/description/) · [LeetCode #3220](https://leetcode.com/problems/odd-and-even-transactions/description/)。
