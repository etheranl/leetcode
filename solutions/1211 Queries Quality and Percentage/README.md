# [1211. 查询结果的质量和占比 (Queries Quality and Percentage)](https://leetcode.cn/problems/queries-quality-and-percentage/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/queries-quality-and-percentage/description/) · [LeetCode 英文题面](https://leetcode.com/problems/queries-quality-and-percentage/description/) | 源码：[SQL](./1211%20Queries%20Quality%20and%20Percentage.sql)

## 题目描述

<p><code>Queries</code>&nbsp;表：&nbsp;</p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| query_name  | varchar |
| result      | varchar |
| position    | int     |
| rating      | int     |
+-------------+---------+
此表可能有重复的行。
此表包含了一些从数据库中收集的查询信息。
“位置”（<code>position</code>）列的值为 <strong>1</strong> 到 <strong>500</strong> 。
“评分”（<code>rating</code>）列的值为 <strong>1</strong> 到 <strong>5</strong> 。评分小于 3 的查询被定义为质量很差的查询。
</pre>

<p>&nbsp;</p>

<p>将查询结果的质量 <code>quality</code> 定义为：</p>

<blockquote>
<p>各查询结果的评分与其位置之间比率的平均值。</p>
</blockquote>

<p>将劣质查询百分比&nbsp;<code>poor_query_percentage</code>&nbsp;定义为：</p>

<blockquote>
<p>评分小于 3 的查询结果占全部查询结果的百分比。</p>
</blockquote>

<p>编写解决方案，找出每次的&nbsp;<code>query_name</code>&nbsp;、&nbsp;<code>quality</code>&nbsp;和&nbsp;<code>poor_query_percentage</code>。</p>

<p><code>quality</code>&nbsp;和&nbsp;<code>poor_query_percentage</code>&nbsp;都应 <strong>四舍五入到小数点后两位</strong> 。</p>

<p>当四舍五入到小数点后两位时，位于两个可能结果中间的值会被四舍五入到远离零的结果。例如，0.125 会被四舍五入到 0.13。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Queries table:
+------------+-------------------+----------+--------+
| query_name | result            | position | rating |
+------------+-------------------+----------+--------+
| Dog        | Golden Retriever  | 1        | 5      |
| Dog        | German Shepherd   | 2        | 5      |
| Dog        | Mule              | 200      | 1      |
| Cat        | Shirazi           | 5        | 2      |
| Cat        | Siamese           | 3        | 3      |
| Cat        | Sphynx            | 7        | 4      |
+------------+-------------------+----------+--------+
<strong>输出：</strong>
+------------+---------+-----------------------+
| query_name | quality | poor_query_percentage |
+------------+---------+-----------------------+
| Dog        | 2.50    | 33.33                 |
| Cat        | 0.66    | 33.33                 |
+------------+---------+-----------------------+
<strong>解释：</strong>
Dog 查询结果的质量为 ((5 / 1) + (5 / 2) + (1 / 200)) / 3 = 2.50
Dog 查询结果的劣质查询百分比为 (1 / 3) * 100 = 33.33

Cat 查询结果的质量为 ((2 / 5) + (3 / 3) + (4 / 7)) / 3 = 0.66
Cat 查询结果的劣质查询百分比为 (1 / 3) * 100 = 33.33
</pre>

## 解题思路（中文）

### 方法一：分组统计

> **思考**
>
> 质量是 $\textit{rating}/\textit{position}$ 的均值，劣质占比是 $\textit{rating} < 3$ 的比例。二者都是按查询名聚合的标量，直接 $\textit{GROUP BY}\ \textit{query\_name}$，用 $\textit{AVG}$ 分别计算比值与布尔均值，再 $\textit{ROUND}$ 到两位。空查询名按题意排除。

按 $\textit{query\_name}$ 分组，用 `AVG(rating / position)` 计算 `quality`，用 `AVG(rating < 3)` 计算劣质查询占比，再以 $\textit{ROUND}$ 保留两位小数。`WHERE query_name IS NOT NULL` 用来去掉空查询名。

## Solution Explanation (English)

### Solution 1: Grouping and Aggregation

> **Thinking**
>
> Quality is the average of $\textit{rating}/\textit{position}$; the poor-query rate is the fraction with $\textit{rating} < 3$. Both are scalars per query name, so we $\textit{GROUP BY}\ \textit{query\_name}$, take $\textit{AVG}$ of the ratio and of the boolean, and $\textit{ROUND}$ to two decimals. Null query names are dropped.

Group by $\textit{query\_name}$, compute `quality` with `AVG(rating / position)`, and compute the poor-query rate with `AVG(rating < 3)`. Round both values to two decimal places, and drop null query names with `WHERE query_name IS NOT NULL`.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["读取 Queries 表"]) --> A["过滤 query_name 非空行"]
    A --> B["按 query_name 分组"]
    B --> C["AVG 计算 rating/position 均值并四舍五入"]
    C --> D["AVG 计算 rating 小于 3 占比乘 100"]
    D --> Z(["输出各查询质量与劣质占比"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1211 Queries Quality and Percentage.sql](./1211%20Queries%20Quality%20and%20Percentage.sql)

```sql
-- @desc see:https://leetcode.com/problems/queries-quality-and-percentage/description/

# Write your MySQL query statement below
SELECT
    query_name,
    ROUND(AVG(rating / position), 2) AS quality,
    ROUND(AVG(rating < 3) * 100, 2) AS poor_query_percentage
FROM Queries
WHERE query_name IS NOT NULL
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1211](https://leetcode.cn/problems/queries-quality-and-percentage/description/) · [LeetCode #1211](https://leetcode.com/problems/queries-quality-and-percentage/description/)。
