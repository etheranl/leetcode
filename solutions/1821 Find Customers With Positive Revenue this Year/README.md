# [1821. 寻找今年具有正收入的客户 (Find Customers With Positive Revenue this Year) 🔒](https://leetcode.cn/problems/find-customers-with-positive-revenue-this-year/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-customers-with-positive-revenue-this-year/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-customers-with-positive-revenue-this-year/description/) | 源码：[SQL](./1821%20Find%20Customers%20With%20Positive%20Revenue%20this%20Year.sql)

## 题目描述

<p>表：<code>Customers</code></p>

<pre>
+--------------+------+
| Column Name  | Type |
+--------------+------+
| customer_id  | int  |
| year         | int  |
| revenue      | int  |
+--------------+------+
(customer_id, year) 是该表的主键（具有唯一值的列的组合）。
这个表包含客户 ID 和不同年份的客户收入。
注意，这个收入可能是负数。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案来报告 2021 年具有 <strong>正收入</strong> 的客户。</p>

<p>可以以&nbsp;<strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>Input:</strong>
Customers
+-------------+------+---------+
| customer_id | year | revenue |
+-------------+------+---------+
| 1           | 2018 | 50      |
| 1           | 2021 | 30      |
| 1           | 2020 | 70      |
| 2           | 2021 | -50     |
| 3           | 2018 | 10      |
| 3           | 2016 | 50      |
| 4           | 2021 | 20      |
+-------------+------+---------+

<strong>Output:</strong>
+-------------+
| customer_id |
+-------------+
| 1           |
| 4           |
+-------------+
客户 1 在 2021 年的收入等于 30 。
客户 2 在 2021 年的收入等于 -50 。
客户 3 在 2021 年没有收入。
客户 4 在 2021 年的收入等于 20 。
因此，只有客户 1 和 4 在 2021 年有正收入。</pre>

## 解题思路（中文）

### 方法一：WHERE 子句

> **思考**
>
> 只需列出 $2021$ 年收入为正的客户。表中已有 $\textit{year}$ 与 $\textit{revenue}$ 两列，不必聚合或连接。
>
> 用 $\textit{WHERE}$ 同时约束年份与收入符号，投影 $\textit{customer\_id}$ 即可。

我们可以直接使用 $\textit{WHERE}$ 子句来筛选出 $\textit{year}$ 为 `2021` 且 $\textit{revenue}$ 大于 $0$ 的客户。

## Solution Explanation (English)

### Solution 1: WHERE Clause

> **Thinking**
>
> We only need customers whose $2021$ revenue is positive. Both $\textit{year}$ and $\textit{revenue}$ are already columns, so no join or aggregation is required.
>
> A $\textit{WHERE}$ clause on the year and the sign of revenue, projecting $\textit{customer\_id}$, answers the query.

We can directly use the $\textit{WHERE}$ clause to filter out the customers whose $\textit{year}$ is `2021` and $\textit{revenue}$ is greater than $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Customers 表"]) --> A["扫描每条客户收入记录"]
    A --> B{"year = '2021' 且 revenue 大于 0?"}
    B -->|"是"| C["保留该客户记录"]
    B -->|"否"| D["过滤排除"]
    C --> Z(["投影输出 customer_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1821 Find Customers With Positive Revenue this Year.sql](./1821%20Find%20Customers%20With%20Positive%20Revenue%20this%20Year.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-customers-with-positive-revenue-this-year/description/

# Write your MySQL query statement below
SELECT customer_id
FROM Customers
WHERE year = '2021' AND revenue > 0;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1821](https://leetcode.cn/problems/find-customers-with-positive-revenue-this-year/description/) · [LeetCode #1821](https://leetcode.com/problems/find-customers-with-positive-revenue-this-year/description/)。
