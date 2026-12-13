# [1783. 大满贯数量 (Grand Slam Titles) 🔒](https://leetcode.cn/problems/grand-slam-titles/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/grand-slam-titles/description/) · [LeetCode 英文题面](https://leetcode.com/problems/grand-slam-titles/description/) | 源码：[SQL](./1783%20Grand%20Slam%20Titles.sql)

## 题目描述

<p>表：<code>Players</code></p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| player_id      | int     |
| player_name    | varchar |
+----------------+---------+
player_id 是这个表的主键（具有唯一值的列）
这个表的每一行给出一个网球运动员的 ID 和 姓名
</pre>

<p>&nbsp;</p>

<p>表：<code>Championships</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| year          | int     |
| Wimbledon     | int     |
| Fr_open       | int     |
| US_open       | int     |
| Au_open       | int     |
+---------------+---------+
year 是这个表的主键（具有唯一值的列）
该表的每一行都包含在每场大满贯网球比赛中赢得比赛的球员的 ID
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出每一个球员赢得大满贯比赛的次数。结果不包含没有赢得比赛的球员的ID 。</p>

<p>结果集 <strong>无顺序要求</strong> 。</p>

<p>结果的格式，如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Players 表：
+-----------+-------------+
| player_id | player_name |
+-----------+-------------+
| 1         | Nadal       |
| 2         | Federer     |
| 3         | Novak       |
+-----------+-------------+
Championships 表：
+------+-----------+---------+---------+---------+
| year | Wimbledon | Fr_open | US_open | Au_open |
+------+-----------+---------+---------+---------+
| 2018 | 1         | 1       | 1       | 1       |
| 2019 | 1         | 1       | 2       | 2       |
| 2020 | 2         | 1       | 2       | 2       |
+------+-----------+---------+---------+---------+
<strong>输出：</strong>
+-----------+-------------+-------------------+
| player_id | player_name | grand_slams_count |
+-----------+-------------+-------------------+
| 2         | Federer     | 5                 |
| 1         | Nadal       | 7                 |
+-----------+-------------+-------------------+
<strong>解释：</strong>
Player 1 (Nadal) 获得了 7 次大满贯：其中温网 2 次(2018, 2019), 法国公开赛 3 次 (2018, 2019, 2020), 美国公开赛 1 次 (2018)以及澳网公开赛 1 次 (2018) 。
Player 2 (Federer) 获得了 5 次大满贯：其中温网 1 次 (2020), 美国公开赛 2 次 (2019, 2020) 以及澳网公开赛 2 次 (2019, 2020) 。
Player 3 (Novak)  没有赢得，因此不包含在结果集中。</pre>

## 解题思路（中文）

### 方法一：合并 + 等值连接 + 分组

> **思考**
>
> 四项大满贯冠军存在宽表里，要按球员统计冠军次数。先把四列竖成一列再与球员表连接。
>
> $\textit{UNION ALL}$ 四次选出冠军 $\textit{player\_id}$，等值连接 $\textit{Players}$ 后按人 $\textit{COUNT}$。

我们可以使用 `UNION ALL`，将所有赢得大满贯比赛的球员 ID 合并到一张表 `T` 中，然后使用等值连接 `JOIN`，将 `T` 表与 $\textit{Players}$ 表按照 $\textit{player\_id}$ 进行连接，最后使用 `GROUP BY` 和 $\textit{COUNT}$ 统计每个球员赢得大满贯比赛的次数。

## Solution Explanation (English)

### Solution 1: Union All + Equi-Join + Group By

> **Thinking**
>
> Four slam winners sit in wide columns; we need a per-player title count. Unpivot the four columns, then join players.
>
> $\textit{UNION ALL}$ the four winner ids, join $\textit{Players}$, and $\textit{COUNT}$ by player.

We can use `UNION ALL` to merge all player IDs who won Grand Slam titles into a table `T`, then use an equi-join `JOIN` to join `T` table with $\textit{Players}$ table on `player_id`, and finally use `GROUP BY` and $\textit{COUNT}$ to count the number of Grand Slam titles won by each player.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Players 与 Championships 表"]) --> A["用 UNION ALL 合并四大满贯冠军列为单列表 T"]
    A --> B["将 T 与 Players 表按 player_id 等值连接"]
    B --> C["按 player_id 与 player_name 分组"]
    C --> D["统计每组行数 COUNT(1) 作为 grand_slams_count"]
    D --> Z(["输出各位球员的大满贯夺冠次数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1783 Grand Slam Titles.sql](./1783%20Grand%20Slam%20Titles.sql)

```sql
-- @desc see:https://leetcode.com/problems/grand-slam-titles/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT Wimbledon AS player_id
        FROM Championships
        UNION ALL
        SELECT Fr_open AS player_id
        FROM Championships
        UNION ALL
        SELECT US_open AS player_id
        FROM Championships
        UNION ALL
        SELECT Au_open AS player_id
        FROM Championships
    )
SELECT player_id, player_name, COUNT(1) AS grand_slams_count
FROM T
JOIN Players USING (player_id)
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1783](https://leetcode.cn/problems/grand-slam-titles/description/) · [LeetCode #1783](https://leetcode.com/problems/grand-slam-titles/description/)。
