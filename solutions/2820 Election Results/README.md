# [2820. 选举结果 (Election Results) 🔒](https://leetcode.cn/problems/election-results/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/election-results/description/) · [LeetCode 英文题面](https://leetcode.com/problems/election-results/description/) | 源码：[SQL](./2820%20Election%20Results.sql)

## 题目描述

<p>表：<code><font face="monospace">Votes</font></code></p>

<pre>
+-------------+---------+ 
| Column Name | Type    | 
+-------------+---------+ 
| voter       | varchar | 
| candidate   | varchar |
+-------------+---------+
(voter, candidate) 是该表的主键（具有唯一值的列）。
该表的每一行都包含选民及其候选人的姓名。
</pre>

<p>选举在一个城市进行，每个人都可以投票给 <strong>一个或多个</strong> 候选人，也可以选择 <strong>不</strong> 投票。每个人都有 <code>1</code> 票，所以如果他们投票给多个候选人，他们的选票会被平均分配。例如，如果一个人投票给 <code>2</code> 个候选人，这些候选人每人获得&nbsp;<code>0.5</code> 张选票。</p>

<p>编写一个解决方案来查找获得最多选票并赢得选举的候选人&nbsp;<code>candidate</code> 。输出 <strong>候选人</strong> 的姓名，或者如果多个候选人的票数 <strong>相等</strong> ，则输出所有候选人的姓名。</p>

<p>返回按 <code>candidate</code>&nbsp;<strong>升序排序&nbsp;</strong>的结果表。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong> 
Votes table:
+----------+-----------+
| voter    | candidate |
+----------+-----------+
| Kathy    | null      |
| Charles  | Ryan      |
| Charles  | Christine |
| Charles  | Kathy     |
| Benjamin | Christine |
| Anthony  | Ryan      |
| Edward   | Ryan      |
| Terry    | null      |
| Evelyn   | Kathy     |
| Arthur   | Christine |
+----------+-----------+
<b>输出：</b>
+-----------+
| candidate | 
+-----------+
| Christine |  
| Ryan      |  
+-----------+
<b>解释：</b>
- Kathy 和 Terry 选择不投票，导致他们的投票被记录为 0。 Charles 将他的选票分配给了三位候选人，相当于每位候选人得到 0.33 票。另一方面，Benjamin, Arthur, Anthony, Edward, 和 Evely 各自把票投给了一位候选人。
- Ryan 和 Christine 总共获得了2.33票，而 Kathy 总共获得了 1.33 票。
由于 Ryan 和 Christine 获得的票数相等，我们将按升序显示他们的名字。</pre>

## 解题思路（中文）

### 方法一：窗口函数 + 分组统计

> **思考**
>
> 每位投票人的一票在其非空候选人上均分。窗口函数按 `voter` 计数得到每票权重 $1/\textit{cnt}$，再按候选人求和，用 `RANK` 取出最高得票；并列者均保留并按姓名排序。

我们可以使用窗口函数 `count` 计算每个投票人投给的候选人的票数，然后再使用分组统计函数 `sum` 计算每个候选人的总票数，最后使用窗口函数 `rank` 计算每个候选人的排名，最后筛选出排名第一的候选人即可。

注意，结果集中可能会有多个排名第一的候选人，因此我们需要使用 `order by` 对候选人进行排序。

## Solution Explanation (English)

### Solution 1: Window Function + Group Statistics

> **Thinking**
>
> Each voter's ballot is split equally among that voter's non-null candidates. A window `COUNT` yields weight $1/\textit{cnt}$, a grouped `SUM` totals each candidate, and `RANK` keeps every first-place name, ordered alphabetically.

We can use the window function `count` to calculate the number of votes each voter gives to the candidates, then use the group statistics function `sum` to calculate the total number of votes for each candidate. Next, we use the window function `rank` to calculate the ranking of each candidate, and finally filter out the candidate who ranks first.

Note that there may be multiple candidates ranking first in the result set, so we need to use `order by` to sort the candidates.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Votes 表"]) --> A["过滤 candidate 非空记录"]
    A --> B["窗口函数 COUNT OVER(PARTITION BY voter) 求每人投票数"]
    B --> C["计算单条投票权重 vote = 1 / 投票数"]
    C --> D["按 candidate 分组 SUM(vote) 得总票数"]
    D --> E["用 RANK() OVER(ORDER BY tot DESC) 排名"]
    E --> Z(["筛选 rk = 1 并按 candidate 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2820 Election Results.sql](./2820%20Election%20Results.sql)

```sql
-- @desc see:https://leetcode.com/problems/election-results/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT candidate, SUM(vote) AS tot
        FROM (
            SELECT
                candidate,
                1 / (COUNT(candidate) OVER (PARTITION BY voter)) AS vote
            FROM Votes
            WHERE candidate IS NOT NULL
        ) AS t
        GROUP BY 1
    ),
    P AS (
        SELECT
            candidate,
            RANK() OVER (ORDER BY tot DESC) AS rk
        FROM T
    )
SELECT candidate
FROM P
WHERE rk = 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2820](https://leetcode.cn/problems/election-results/description/) · [LeetCode #2820](https://leetcode.com/problems/election-results/description/)。
