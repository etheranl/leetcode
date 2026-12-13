# [1677. 发票中的产品金额 (Product's Worth Over Invoices) 🔒](https://leetcode.cn/problems/products-worth-over-invoices/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/products-worth-over-invoices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/products-worth-over-invoices/description/) | 源码：[SQL](./1677%20Product's%20Worth%20Over%20Invoices.sql)

## 题目描述

<p><code>Product</code> 表：</p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| product_id  | int     |
| name        | varchar |
+-------------+---------+
product_id 是这张表的主键
表中含有产品 id 、产品名称。产品名称都是小写的英文字母，产品名称都是唯一的
</pre>

<p><code>Invoice </code>表：</p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| invoice_id  | int  |
| product_id  | int  |
| rest        | int  |
| paid        | int  |
| canceled    | int  |
| refunded    | int  |
+-------------+------+
invoice_id 发票 id ，是这张表的主键
product_id 产品 id
rest 应缴款项
paid 已支付金额
canceled 已取消金额
refunded 已退款金额
</pre>

<p> </p>

<p>要求写一个SQL查询，对于所有产品，返回每个产品的产品名称，以及全部发票累计的总应缴款项、总已支付金额、总已取消金额、总已退款金额。</p>

<p>查询结果按 <code>product_name</code> 排序</p>

<p>示例：</p>

<pre>
Product 表：
+------------+-------+
| product_id | name  |
+------------+-------+
| 0          | ham   |
| 1          | bacon |
+------------+-------+
Invoice table:
+------------+------------+------+------+----------+----------+
| invoice_id | product_id | rest | paid | canceled | refunded |
+------------+------------+------+------+----------+----------+
| 23         | 0          | 2    | 0    | 5        | 0        |
| 12         | 0          | 0    | 4    | 0        | 3        |
| 1          | 1          | 1    | 1    | 0        | 1        |
| 2          | 1          | 1    | 0    | 1        | 1        |
| 3          | 1          | 0    | 1    | 1        | 1        |
| 4          | 1          | 1    | 1    | 1        | 0        |
+------------+------------+------+------+----------+----------+
Result 表：
+-------+------+------+----------+----------+
| name  | rest | paid | canceled | refunded |
+-------+------+------+----------+----------+
| bacon | 3    | 3    | 3        | 3        |
| ham   | 2    | 4    | 5        | 3        |
+-------+------+------+----------+----------+
- bacon 的总应缴款项为 1 + 1 + 0 + 1 = 3
- bacon 的总已支付金额为 1 + 0 + 1 + 1 = 3
- bacon 的总已取消金额为 0 + 1 + 1 + 1 = 3
- bacon 的总已退款金额为 1 + 1 + 1 + 0 = 3
- ham 的总应缴款项为 2 + 0 = 2
- ham 的总已支付金额为 0 + 4 = 4
- ham 的总已取消金额为 5 + 0 = 5
- ham 的总已退款金额为 0 + 3 = 3
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按产品汇总发票的 rest/paid/canceled/refunded，没有发票的产品也应出现且金额为 $0$。
>
> 从 $\texttt{Product}$ 左连接 $\texttt{Invoice}$，按 $\texttt{product\_id}$ 分组求和，用 $\texttt{IFNULL}$ 把空和变成 $0$，再按名称排序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We aggregate rest/paid/canceled/refunded per product; products without invoices must still appear with zeros.
>
> Left-join $\texttt{Invoice}$ onto $\texttt{Product}$, $\texttt{SUM}$ by $\texttt{product\_id}$, replace null sums with $\texttt{IFNULL}(\ldots,0)$, and order by name.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Product 与 Invoice 表"]) --> A["Product 左连接 Invoice 按 product_id 关联"]
    A --> B["按 product_id 分组统计四类金额之和"]
    B --> C["用 IFNULL 将无发票产品的空和转为 0"]
    C --> Z(["按产品名 name 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1677 Product's Worth Over Invoices.sql](./1677%20Product's%20Worth%20Over%20Invoices.sql)

```sql
-- @desc see:https://leetcode.com/problems/products-worth-over-invoices/description/

# Write your MySQL query statement below
SELECT
    name,
    IFNULL(SUM(rest), 0) AS rest,
    IFNULL(SUM(paid), 0) AS paid,
    IFNULL(SUM(canceled), 0) AS canceled,
    IFNULL(SUM(refunded), 0) AS refunded
FROM Product
LEFT JOIN Invoice USING (product_id)
GROUP BY product_id
ORDER BY name;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1677](https://leetcode.cn/problems/products-worth-over-invoices/description/) · [LeetCode #1677](https://leetcode.com/problems/products-worth-over-invoices/description/)。
