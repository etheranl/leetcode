# [1811. 寻找面试候选人 (Find Interview Candidates) 🔒](https://leetcode.cn/problems/find-interview-candidates/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-interview-candidates/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-interview-candidates/description/) | 源码：[SQL](./1811%20Find%20Interview%20Candidates.sql)

## 题目描述

<p>表: <code>Contests</code></p>

<pre>
+--------------+------+
| Column Name  | Type |
+--------------+------+
| contest_id   | int  |
| gold_medal   | int  |
| silver_medal | int  |
| bronze_medal | int  |
+--------------+------+
contest_id 是该表的主键.
该表包含LeetCode竞赛的ID和该场比赛中金牌、银牌、铜牌的用户id。
可以保证，所有连续的比赛都有连续的ID，没有ID被跳过。

</pre>

<p>Table: <code>Users</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| user_id     | int     |
| mail        | varchar |
| name        | varchar |
+-------------+---------+
user_id 是该表的主键.
该表包含用户信息。</pre>

<p>&nbsp;</p>

<p>编写 SQL 语句来返回 <strong>所有面试候选人</strong> 的姓名&nbsp;<code>name</code>&nbsp;和邮件&nbsp;<code>mail</code>&nbsp;。当用户满足以下两个要求中的 <strong>任意一条 </strong>，其成为 <strong>面试候选人 </strong>:</p>

<ul>
	<li>该用户在 <strong>连续三场及更多</strong> 比赛中赢得 <strong>任意</strong> 奖牌。</li>
	<li>该用户在 <strong>三场及更多不同的</strong> 比赛中赢得 <strong>金牌</strong>（这些比赛可以不是连续的）</li>
</ul>

<p>可以以 <strong>任何顺序</strong> 返回结果。</p>

<p>查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Contests表:
+------------+------------+--------------+--------------+
| contest_id | gold_medal | silver_medal | bronze_medal |
+------------+------------+--------------+--------------+
| 190        | 1          | 5            | 2            |
| 191        | 2          | 3            | 5            |
| 192        | 5          | 2            | 3            |
| 193        | 1          | 3            | 5            |
| 194        | 4          | 5            | 2            |
| 195        | 4          | 2            | 1            |
| 196        | 1          | 5            | 2            |
+------------+------------+--------------+--------------+
Users表:
+---------+--------------------+-------+
| user_id | mail               | name  |
+---------+--------------------+-------+
| 1       | sarah@leetcode.com | Sarah |
| 2       | bob@leetcode.com   | Bob   |
| 3       | alice@leetcode.com | Alice |
| 4       | hercy@leetcode.com | Hercy |
| 5       | quarz@leetcode.com | Quarz |
+---------+--------------------+-------+
<strong>输出：</strong>
+-------+--------------------+
| name  | mail               |
+-------+--------------------+
| Sarah | sarah@leetcode.com |
| Bob   | bob@leetcode.com   |
| Alice | alice@leetcode.com |
| Quarz | quarz@leetcode.com |
+-------+--------------------+
<strong>解释：</strong>
Sarah 赢得了3块金牌 (190, 193, and 196),所以我们将她列入结果表。
Bob在连续3场竞赛中赢得了奖牌(190, 191, and 192), 所以我们将他列入结果表。
    - 注意他在另外的连续3场竞赛中也赢得了奖牌(194, 195, and 196).
Alice在连续3场竞赛中赢得了奖牌 (191, 192, and 193), 所以我们将她列入结果表。
Quarz在连续5场竞赛中赢得了奖牌(190, 191, 192, 193, and 194), 所以我们将他列入结果表。
</pre>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>如果第一个条件变成“该用户在连续 <code>n</code> 场及比赛中赢得任意奖牌。”呢？你如何更改你的解法，来选出面试候选人？可以把 <code>n</code> 想象成存储过程中的参数。</li>
	<li>有的用户可能没有参加每一场竞赛，但是在参加的每一场竞赛中都表现得不错。你如何更改你的解法，以达到只考虑那些&nbsp;<strong>用户参与了的&nbsp;</strong>比赛？可假设另一张表给出了每场比赛的注册用户信息。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 候选人需满足「连续三场及以上获奖」或「至少三枚金牌」。奖牌分散在三列中，直接按原表筛选难以同时表达连续场次与金牌次数。
>
> 先把金银铜统一成 $(\textit{contest\_id},\textit{user\_id},\textit{type})$，金牌次数可用分组计数得到。连续场次则对同一用户按比赛编号排序，用 $\textit{contest\_id}$ 减去行号得到常数差，相同差即一段连续比赛；再按该差分组，场数不少于 $3$ 者入选。最后与用户表连接输出姓名与邮箱。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A candidate must win any medal in three consecutive contests or collect at least three golds. Medals sit in three columns, so filtering the raw table cannot express both conditions at once.
>
> Unpivot gold, silver, and bronze into $(\textit{contest\_id},\textit{user\_id},\textit{type})$. Gold counts are a grouped $\textit{COUNT}$. Consecutive contests are found by sorting each user by contest id and subtracting the row number: a constant difference marks a consecutive block. Users with a block of length at least $3$, or at least three golds, are joined back to Users for name and mail.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Contests 与 Users 表"]) --> A["将金银铜三列 UNION 合并为 (contest_id, user_id, type)"]
    A --> B["按用户排序算 contest_id - ROW_NUMBER() 标识连续段"]
    B --> C["按 (user_id, 差值) 分组统计连续场数 ≥ 3 的用户"]
    C --> D["并集筛选 type = 1 金牌数 ≥ 3 的用户"]
    D --> E["连接 Users 表并投影 name 与 mail"]
    E --> Z(["输出所有合格面试候选人"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1811 Find Interview Candidates.sql](./1811%20Find%20Interview%20Candidates.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-interview-candidates/description/

# Write your MySQL query statement below
WITH
    S AS (
        SELECT contest_id, gold_medal AS user_id, 1 AS type
        FROM Contests
        UNION
        SELECT contest_id, silver_medal AS user_id, 2 AS type
        FROM Contests
        UNION
        SELECT contest_id, bronze_medal AS user_id, 3 AS type
        FROM Contests
    ),
    T AS (
        SELECT
            user_id,
            (
                contest_id - ROW_NUMBER() OVER (
                    PARTITION BY user_id
                    ORDER BY contest_id
                )
            ) AS diff
        FROM S
    ),
    P AS (
        SELECT user_id
        FROM S
        WHERE type = 1
        GROUP BY user_id
        HAVING COUNT(1) >= 3
        UNION
        SELECT DISTINCT user_id
        FROM T
        GROUP BY user_id, diff
        HAVING COUNT(1) >= 3
    )
SELECT name, mail
FROM P AS p
LEFT JOIN Users AS u ON p.user_id = u.user_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1811](https://leetcode.cn/problems/find-interview-candidates/description/) · [LeetCode #1811](https://leetcode.com/problems/find-interview-candidates/description/)。
