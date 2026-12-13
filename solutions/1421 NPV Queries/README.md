# [1421. 净现值查询 (NPV Queries) 🔒](https://leetcode.cn/problems/npv-queries/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/npv-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/npv-queries/description/) | 源码：[SQL](./1421%20NPV%20Queries.sql)

## 题目描述

<p>表: <code>NPV</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| year          | int     |
| npv           | int     |
+---------------+---------+
(id, year) 是该表主键(具有唯一值的列的组合).
该表有每一笔存货的年份, id 和对应净现值的信息.
</pre>

<p>&nbsp;</p>

<p>表: <code>Queries</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| year          | int     |
+---------------+---------+
(id, year) 是该表主键(具有唯一值的列的组合).
该表有每一次查询所对应存货的 id 和年份的信息.
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找到 Queries&nbsp;表中每一次查询的净现值。</p>

<p>结果表 <strong>没有顺序要求 </strong>。</p>

<p>查询结果的格式如下所示:</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
NPV 表:
+------+--------+--------+
| id   | year   | npv    |
+------+--------+--------+
| 1    | 2018   | 100    |
| 7    | 2020   | 30     |
| 13   | 2019   | 40     |
| 1    | 2019   | 113    |
| 2    | 2008   | 121    |
| 3    | 2009   | 12     |
| 11   | 2020   | 99     |
| 7    | 2019   | 0      |
+------+--------+--------+

Queries 表:
+------+--------+
| id   | year   |
+------+--------+
| 1    | 2019   |
| 2    | 2008   |
| 3    | 2009   |
| 7    | 2018   |
| 7    | 2019   |
| 7    | 2020   |
| 13   | 2019   |
+------+--------+
<strong>输出：</strong>
+------+--------+--------+
| id   | year   | npv    |
+------+--------+--------+
| 1    | 2019   | 113    |
| 2    | 2008   | 121    |
| 3    | 2009   | 12     |
| 7    | 2018   | 0      |
| 7    | 2019   | 0      |
| 7    | 2020   | 30     |
| 13   | 2019   | 40     |
+------+--------+--------+
<strong>解释：</strong>
(7, 2018)的净现值不在 NPV 表中, 我们把它看作是 0.
所有其它查询的净现值都能在 NPV 表中找到.
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 查询表中的 $(id,\textit{year})$ 可能在 NPV 表中不存在，此时应输出 $0$。内连接会丢掉这些行，因此以 `Queries` 为左表按 $(id,\textit{year})$ 连接 `NPV`。
>
> `IFNULL(npv, 0)` 把缺失的净现值补成 $0$，并保留查询的全部列。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A query $(id,\textit{year})$ may be absent from `NPV` and should report $0$. An inner join would drop those rows, so `Queries` is left-joined to `NPV` on both keys.
>
> `IFNULL(npv, 0)` fills missing values while keeping every query row.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 NPV 表与 Queries 表"]) --> A["以 Queries 为左表 LEFT JOIN NPV USING (id, year)"]
    A --> B["对连接后的 npv 列使用 IFNULL(npv, 0)"]
    B --> C["保留 Queries 的 id 与 year 字段"]
    C --> Z(["返回所有查询对应的净现值"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1421 NPV Queries.sql](./1421%20NPV%20Queries.sql)

```sql
-- @desc see:https://leetcode.com/problems/npv-queries/description/

# Write your MySQL query statement below
SELECT q.*, IFNULL(npv, 0) AS npv
FROM Queries AS q
LEFT JOIN NPV AS n USING (id, year);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1421](https://leetcode.cn/problems/npv-queries/description/) · [LeetCode #1421](https://leetcode.com/problems/npv-queries/description/)。
