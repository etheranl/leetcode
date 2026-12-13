# [2082. 富有客户的数量 (The Number of Rich Customers) 🔒](https://leetcode.cn/problems/the-number-of-rich-customers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/the-number-of-rich-customers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-number-of-rich-customers/description/) | 源码：[SQL](./2082%20The%20Number%20of%20Rich%20Customers.sql)

## 题目描述

<p>表： <code>Store</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| bill_id     | int  |
| customer_id | int  |
| amount      | int  |
+-------------+------+
bill_id 是这个表的主键(具有唯一值的列)。
每一行包含一个订单的金额及相关客户的信息。
</pre>

<p>&nbsp;</p>

<p>编写解决方案找出&nbsp;<strong>至少有一个&nbsp;</strong>订单的金额&nbsp;<strong>严格大于</strong> <code>500</code> 的客户的数量。</p>

<p>返回结果格式如下示例所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Store 表:
+---------+-------------+--------+
| bill_id | customer_id | amount |
+---------+-------------+--------+
| 6       | 1           | 549    |
| 8       | 1           | 834    |
| 4       | 2           | 394    |
| 11      | 3           | 657    |
| 13      | 3           | 257    |
+---------+-------------+--------+
<strong>输出：</strong> 
+------------+
| rich_count |
+------------+
| 2          |
+------------+
<strong>解释：</strong>
客户 1 有 2 个订单金额严格大于 500。
客户 2 没有任何订单金额严格大于 500。
客户 3 有 1 个订单金额严格大于 500。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 富有指存在一笔金额大于 $500$ 的订单。同一顾客多笔只计一次，故 `COUNT(DISTINCT customer_id)` 加 `WHERE amount > 500`。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A customer is rich if any order exceeds $500$. Duplicates must not count twice, so `COUNT(DISTINCT customer_id)` with `WHERE amount > 500`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Store 订单表"]) --> A["读取客户与交易金额字段"]
    A --> B["WHERE 过滤金额 amount 大于 500 的记录"]
    B --> C["按 customer_id 去重并统计数量 COUNT(DISTINCT)"]
    C --> Z(["输出富有客户总数 rich_count"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2082 The Number of Rich Customers.sql](./2082%20The%20Number%20of%20Rich%20Customers.sql)

```sql
-- @desc see:https://leetcode.com/problems/the-number-of-rich-customers/description/

# Write your MySQL query statement below
SELECT COUNT(DISTINCT customer_id) AS rich_count
FROM Store
WHERE amount > 500;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2082](https://leetcode.cn/problems/the-number-of-rich-customers/description/) · [LeetCode #2082](https://leetcode.com/problems/the-number-of-rich-customers/description/)。
