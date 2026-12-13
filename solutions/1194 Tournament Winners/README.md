# [1194. 锦标赛优胜者 (Tournament Winners) 🔒](https://leetcode.cn/problems/tournament-winners/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/tournament-winners/description/) · [LeetCode 英文题面](https://leetcode.com/problems/tournament-winners/description/) | 源码：[SQL](./1194%20Tournament%20Winners.sql)

## 题目描述

<p><code>Players</code>&nbsp;玩家表</p>

<pre>
+-------------+-------+
| Column Name | Type  |
+-------------+-------+
| player_id   | int   |
| group_id    | int   |
+-------------+-------+
player_id 是此表的主键(具有唯一值的列)。
此表的每一行表示每个玩家的组。
</pre>

<p><code>Matches</code>&nbsp;赛事表</p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| match_id      | int     |
| first_player  | int     |
| second_player | int     | 
| first_score   | int     |
| second_score  | int     |
+---------------+---------+
match_id 是此表的主键(具有唯一值的列)。
每一行是一场比赛的记录，first_player 和 second_player 表示该场比赛的球员 ID。
first_score 和 second_score 分别表示 first_player 和 second_player 的得分。
你可以假设，在每一场比赛中，球员都属于同一组。
</pre>

<p>&nbsp;</p>

<p>每组的获胜者是在组内累积得分最高的选手。如果平局，<code>player_id</code> <strong>最小&nbsp;</strong>的选手获胜。</p>

<p>编写解决方案来查找每组中的获胜者。</p>

<p>返回的结果表单 <strong>没有顺序要求</strong>&nbsp;。</p>

<p>返回结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<code><strong>输入：</strong>
Players 表</code>:
+-----------+------------+
| player_id | group_id   |
+-----------+------------+
| 15        | 1          |
| 25        | 1          |
| 30        | 1          |
| 45        | 1          |
| 10        | 2          |
| 35        | 2          |
| 50        | 2          |
| 20        | 3          |
| 40        | 3          |
+-----------+------------+
<code>Matches 表</code>:
+------------+--------------+---------------+-------------+--------------+
| match_id   | first_player | second_player | first_score | second_score |
+------------+--------------+---------------+-------------+--------------+
| 1          | 15           | 45            | 3           | 0            |
| 2          | 30           | 25            | 1           | 2            |
| 3          | 30           | 15            | 2           | 0            |
| 4          | 40           | 20            | 5           | 2            |
| 5          | 35           | 50            | 1           | 1            |
+------------+--------------+---------------+-------------+--------------+
<strong>输出：</strong>
+-----------+------------+
| group_id  | player_id  |
+-----------+------------+ 
| 1         | 15         |
| 2         | 35         |
| 3         | 40         |
+-----------+------------+</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每组取总分最高的选手，并列取较小 `player_id`。把比赛双方拆成两行得分，按选手求和后再按组对 `(scores DESC, player_id)` 排名，留下 $rk=1$。`UNION ALL` 保证主客场得分都被计入。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each group keeps the player with the highest total, breaking ties by smaller `player_id`. Unpivot both match sides into score rows, sum per player, then `RANK` by `(scores DESC, player_id)` within the group and keep $rk=1$. `UNION ALL` counts home and away points.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Players 与 Matches 表"]) --> A["分别关联主客场选手并用 UNION ALL 合并"]
    A --> B["按 player_id 与 group_id 聚合总分"]
    B --> C["按 group_id 分区依总分降序、id 升序排名"]
    C --> D["筛选排名 rk = 1 的记录"]
    D --> Z(["输出每组优胜选手"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1194 Tournament Winners.sql](./1194%20Tournament%20Winners.sql)

```sql
-- @desc see:https://leetcode.com/problems/tournament-winners/description/

# Write your MySQL query statement below
WITH
    s AS (
        SELECT first_player AS player_id, first_score AS score, group_id
        FROM Matches AS m
        JOIN Players AS p ON m.first_player = p.player_id
        UNION ALL
        SELECT second_player AS player_id, second_score AS score, group_id
        FROM Matches AS m
        JOIN Players AS p ON m.second_player = p.player_id
    ),
    t AS (
        SELECT group_id, player_id, SUM(score) AS scores
        FROM s
        GROUP BY player_id
    ),
    p AS (
        SELECT
            group_id,
            player_id,
            RANK() OVER (
                PARTITION BY group_id
                ORDER BY scores DESC, player_id
            ) AS rk
        FROM t
    )
SELECT group_id, player_id
FROM p
WHERE rk = 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1194](https://leetcode.cn/problems/tournament-winners/description/) · [LeetCode #1194](https://leetcode.com/problems/tournament-winners/description/)。
