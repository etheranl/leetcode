# [2985. 计算订单平均商品数量 (Calculate Compressed Mean) 🔒](https://leetcode.cn/problems/calculate-compressed-mean/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/calculate-compressed-mean/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculate-compressed-mean/description/) | 源码：[SQL](./2985%20Calculate%20Compressed%20Mean.sql)

## 题目描述

<p>表：&nbsp;<code>Orders</code></p>

<pre>
+-------------------+------+
| Column Name       | Type |
+-------------------+------+
| order_id          | int  |
| item_count        | int  |
| order_occurrences | int  |
+-------------------+------+
order_id 是这张表具有唯一值的列。
这张表包括 order_id, item_count,和 order_occurrences。
</pre>

<p>编写一个计算每个订单的 <strong>平均</strong> 商品数量的解决方案，保留 <code>2</code> <strong>位小数。</strong></p>

<p>以<em>&nbsp;<strong>任意</strong>&nbsp;顺序返回结果表。</em></p>

<p>结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b>
Orders table:
+----------+------------+-------------------+
| order_id | item_count | order_occurrences | 
+----------+------------+-------------------+
| 10       | 1          | 500               | 
| 11       | 2          | 1000              |     
| 12       | 3          | 800               |  
| 13       | 4          | 1000              | 
+----------+------------+-------------------+
<b>输出</b>
+-------------------------+
| average_items_per_order | 
+-------------------------+
| 2.70                    |
+-------------------------+
<b>解释</b>
计算如下：
 - 总商品数：(1 * 500) + (2 * 1000) + (3 * 800) + (4 * 1000) = 8900 
 - 总订单数：500 + 1000 + 800 + 1000 = 3300 
 - 因此，每个订单的平均商品数量为 8900 / 3300 = 2.70
</pre>

## 解题思路（中文）

### 方法一：求和

> **思考**
>
> 表已按「件数 $\times$ 出现次数」压缩，平均件数是加权平均 $\sum \textit{item\_count} \cdot \textit{order\_occurrences} / \sum \textit{order\_occurrences}$。一次 $\textit{SUM}$ 后 $\textit{ROUND}$ 两位即可。
>
> 无需展开每一订单。

我们使用 $\textit{SUM}$ 函数求出总的商品数量和总的订单数，然后相除，得到平均值，最后使用 $\textit{ROUND}$ 函数保留两位小数即可。

## Solution Explanation (English)

### Solution 1: Summation

> **Thinking**
>
> The table already stores item counts times their frequencies, so the mean is the weighted ratio of those two sums. One $\textit{SUM}$ pair and $\textit{ROUND}$ to two decimals suffice.
>
> Orders need not be unnested.

We use the $\textit{SUM}$ function to calculate the total quantity of products and the total number of orders, then divide the total quantity by the total number of orders to get the average. Finally, we use the $\textit{ROUND}$ function to round the result to two decimal places.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Orders 压缩订单表"]) --> A["求总商品数 SUM(item_count × order_occurrences)"]
    A --> B["求总订单数 SUM(order_occurrences)"]
    B --> C["两和相除并使用 ROUND(..., 2) 保留两位小数"]
    C --> Z(["输出 average_items_per_order"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2985 Calculate Compressed Mean.sql](./2985%20Calculate%20Compressed%20Mean.sql)

```sql
-- @desc see:https://leetcode.com/problems/calculate-compressed-mean/description/

# Write your MySQL query statement below
SELECT ROUND(
    SUM(item_count * order_occurrences) / SUM(order_occurrences),
    2
) AS average_items_per_order
FROM Orders;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2985](https://leetcode.cn/problems/calculate-compressed-mean/description/) · [LeetCode #2985](https://leetcode.com/problems/calculate-compressed-mean/description/)。
