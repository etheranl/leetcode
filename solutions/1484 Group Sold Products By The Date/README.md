# [1484. 按日期分组销售产品 (Group Sold Products By The Date)](https://leetcode.cn/problems/group-sold-products-by-the-date/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/group-sold-products-by-the-date/description/) · [LeetCode 英文题面](https://leetcode.com/problems/group-sold-products-by-the-date/description/) | 源码：[SQL](./1484%20Group%20Sold%20Products%20By%20The%20Date.sql)

## 题目描述

<p>表&nbsp;<code>Activities</code>：</p>

<pre>
+-------------+---------+
| 列名         | 类型    |
+-------------+---------+
| sell_date   | date    |
| product     | varchar |
+-------------+---------+
该表没有主键(具有唯一值的列)。它可能包含重复项。
此表的每一行都包含产品名称和在市场上销售的日期。
</pre>

<p>&nbsp;</p>

<p>编写解决方案找出每个日期、销售的不同产品的数量及其名称。<br />
每个日期的销售产品名称应按词典序排列。<br />
返回按&nbsp;<code>sell_date</code> 排序的结果表。<br />
结果表结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<code><strong>输入：</strong>
Activities</code> 表：
+------------+-------------+
| sell_date  | product     |
+------------+-------------+
| 2020-05-30 | Headphone   |
| 2020-06-01 | Pencil      |
| 2020-06-02 | Mask        |
| 2020-05-30 | Basketball  |
| 2020-06-01 | Bible       |
| 2020-06-02 | Mask        |
| 2020-05-30 | T-Shirt     |
+------------+-------------+
<strong>输出：</strong>
+------------+----------+------------------------------+
| sell_date  | num_sold | products                     |
+------------+----------+------------------------------+
| 2020-05-30 | 3        | Basketball,Headphone,T-shirt |
| 2020-06-01 | 2        | Bible,Pencil                 |
| 2020-06-02 | 1        | Mask                         |
+------------+----------+------------------------------+
<strong>解释：</strong>
对于2020-05-30，出售的物品是 (Headphone, Basketball, T-shirt)，按词典序排列，并用逗号 ',' 分隔。
对于2020-06-01，出售的物品是 (Pencil, Bible)，按词典序排列，并用逗号分隔。
对于2020-06-02，出售的物品是 (Mask)，只需返回该物品名。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按销售日期统计去重后的商品种数，并把名称按字典序拼成串。`GROUP BY sell_date` 后用 `COUNT(DISTINCT product)` 与 `GROUP_CONCAT(DISTINCT product)` 即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Per day we need the number of distinct products and a sorted name list. `GROUP BY sell_date` with `COUNT(DISTINCT product)` and `GROUP_CONCAT(DISTINCT product)` produces both.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Activities 表"]) --> A["按 sell_date 分组"]
    A --> B["用 COUNT(DISTINCT product) 统计去重种类数"]
    B --> C["用 GROUP_CONCAT(DISTINCT product) 字典序拼接商品名"]
    C --> Z(["按 sell_date 升序输出统计结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1484 Group Sold Products By The Date.sql](./1484%20Group%20Sold%20Products%20By%20The%20Date.sql)

```sql
-- @desc see:https://leetcode.com/problems/group-sold-products-by-the-date/description/

SELECT
    sell_date,
    COUNT(DISTINCT product) AS num_sold,
    GROUP_CONCAT(DISTINCT product) AS products
FROM Activities
GROUP BY sell_date
ORDER BY sell_date;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1484](https://leetcode.cn/problems/group-sold-products-by-the-date/description/) · [LeetCode #1484](https://leetcode.com/problems/group-sold-products-by-the-date/description/)。
