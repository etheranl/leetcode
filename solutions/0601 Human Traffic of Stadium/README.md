# [601. 体育馆的人流量 (Human Traffic of Stadium)](https://leetcode.cn/problems/human-traffic-of-stadium/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/human-traffic-of-stadium/description/) · [LeetCode 英文题面](https://leetcode.com/problems/human-traffic-of-stadium/description/) | 源码：[SQL](./601%20Human%20Traffic%20of%20Stadium.sql)

## 题目描述

表：<code>Stadium</code>
<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| visit_date    | date    |
| people        | int     |
+---------------+---------+
visit_date 是该表中具有唯一值的列。
每日人流量信息被记录在这三列信息中：<strong>序号</strong> (id)、<strong>日期</strong> (visit_date)、&nbsp;<strong>人流量</strong> (people)
每天只有一行记录，日期随着 id 的增加而增加
</pre>

<p>&nbsp;</p>

<p>编写解决方案找出每行的人数大于或等于 <code>100</code> 且 <code>id</code> 连续的三行或更多行记录。</p>

<p>返回按 <code>visit_date</code> <strong>升序排列</strong> 的结果表。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<code><strong>输入：</strong>
Stadium</code> 表:
+------+------------+-----------+
| id   | visit_date | people    |
+------+------------+-----------+
| 1    | 2017-01-01 | 10        |
| 2    | 2017-01-02 | 109       |
| 3    | 2017-01-03 | 150       |
| 4    | 2017-01-04 | 99        |
| 5    | 2017-01-05 | 145       |
| 6    | 2017-01-06 | 1455      |
| 7    | 2017-01-07 | 199       |
| 8    | 2017-01-09 | 188       |
+------+------------+-----------+
<strong>输出：</strong>
+------+------------+-----------+
| id   | visit_date | people    |
+------+------------+-----------+
| 5    | 2017-01-05 | 145       |
| 6    | 2017-01-06 | 1455      |
| 7    | 2017-01-07 | 199       |
| 8    | 2017-01-09 | 188       |
+------+------------+-----------+
<strong>解释：
id</strong> 为 5、6、7、8 的四行 id 连续，并且每行都有 &gt;= 100 的人数记录。
请注意，即使第 7 行和第 8 行的 visit_date 不是连续的，输出也应当包含第 8 行，因为我们只需要考虑 id 连续的记录。
不输出 id 为 2 和 3 的行，因为至少需要三条 id 连续的记录。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 题目要求连续至少三天 `people >= 100`。用三表自连接可以枚举长度为 $3$ 的窗口，但更长连续段要拆成多个三重，写法冗长。
>
> 先筛出达标行后，连续 `id` 与按 `id` 的行号之差为常数。为此用 `id - ROW_NUMBER()` 分组，再对每组计数，保留长度至少为 $3$ 的组即可覆盖任意长度的连续段。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need at least three consecutive days with `people >= 100`. A 3-way self-join covers windows of length exactly $3$, but longer streaks become awkward.
>
> After filtering qualifying rows, consecutive `id`s share a constant `id - ROW_NUMBER()`. Group by that difference, count each group, and keep groups of size at least $3$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Stadium 表"]) --> A["WHERE 过滤 people ≥ 100"]
    A --> B["计算连续组标识 rk = id - ROW_NUMBER()"]
    B --> C["窗口 COUNT(1) OVER(PARTITION BY rk) 得段长 cnt"]
    C --> Z(["过滤 cnt ≥ 3 并按 id 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[601 Human Traffic of Stadium.sql](./601%20Human%20Traffic%20of%20Stadium.sql)

```sql
-- @desc see:https://leetcode.com/problems/human-traffic-of-stadium/description/

# Write your MySQL query statement below
WITH
    S AS (
        SELECT
            *,
            id - (ROW_NUMBER() OVER (ORDER BY id)) AS rk
        FROM Stadium
        WHERE people >= 100
    ),
    T AS (SELECT *, COUNT(1) OVER (PARTITION BY rk) AS cnt FROM S)
SELECT id, visit_date, people
FROM T
WHERE cnt >= 3
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #601](https://leetcode.cn/problems/human-traffic-of-stadium/description/) · [LeetCode #601](https://leetcode.com/problems/human-traffic-of-stadium/description/)。
