# [1841. 联赛信息统计 (League Statistics) 🔒](https://leetcode.cn/problems/league-statistics/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/league-statistics/description/) · [LeetCode 英文题面](https://leetcode.com/problems/league-statistics/description/) | 源码：[SQL](./1841%20League%20Statistics.sql)

## 题目描述

<p>表: <code>Teams</code></p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| team_id        | int     |
| team_name      | varchar |
+----------------+---------+
team_id 是该表主键.
每一行都包含了一个参加联赛的队伍信息.
</pre>

<p>&nbsp;</p>

<p>表: <code>Matches</code></p>

<pre>
+-----------------+---------+
| Column Name     | Type    |
+-----------------+---------+
| home_team_id    | int     |
| away_team_id    | int     |
| home_team_goals | int     |
| away_team_goals | int     |
+-----------------+---------+
(home_team_id, away_team_id) 是该表主键.
每一行包含了一次比赛信息.
home_team_goals 代表主场队得球数.
away_team_goals 代表客场队得球数.
获得球数较多的队伍为胜者队伍.
</pre>

<p>&nbsp;</p>

<p>写一段SQL，用来报告联赛信息. 统计数据应使用已进行的比赛来构建，其中 <strong>获胜</strong> 球队获得 <strong>三分</strong> ，而失败球队获得<strong> 零分</strong>&nbsp;。如果 <strong>打平 </strong>，两支球队都得&nbsp;<strong>一分&nbsp;</strong>。</p>

<p>result 表的每行应包含以下信息:</p>

<ul>
	<li><code>team_name</code> - <code>Teams</code> 表中的队伍名字</li>
	<li><code>matches_played</code> - 主场与客场球队进行的比赛次数.</li>
	<li><code>points</code> - 球队获得的总分数.</li>
	<li><code>goal_for</code> - 球队在所有比赛中获取的总进球数</li>
	<li><code>goal_against</code> - 球队在所有比赛中，他的对手球队的所有进球数</li>
	<li><code>goal_diff</code> - <code>goal_for - goal_against</code>.</li>
</ul>

<p>按 <code>points</code> <strong>降序</strong> 返回结果表。 如果两队或多队得分相同，则按 <code>goal_diff</code> <strong>降序</strong> 排列。 如果仍然存在平局，则以&nbsp;<code>team_name</code> <strong>按字典顺序</strong> 排列它们。</p>

<p>查询的结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Teams 表:
+---------+-----------+
| team_id | team_name |
+---------+-----------+
| 1       | Ajax      |
| 4       | Dortmund  |
| 6       | Arsenal   |
+---------+-----------+
Matches 表:
+--------------+--------------+-----------------+-----------------+
| home_team_id | away_team_id | home_team_goals | away_team_goals |
+--------------+--------------+-----------------+-----------------+
| 1            | 4            | 0               | 1               |
| 1            | 6            | 3               | 3               |
| 4            | 1            | 5               | 2               |
| 6            | 1            | 0               | 0               |
+--------------+--------------+-----------------+-----------------+
<strong>输出：</strong>
+-----------+----------------+--------+----------+--------------+-----------+
| team_name | matches_played | points | goal_for | goal_against | goal_diff |
+-----------+----------------+--------+----------+--------------+-----------+
| Dortmund  | 2              | 6      | 6        | 2            | 4         |
| Arsenal   | 2              | 2      | 3        | 3            | 0         |
| Ajax      | 4              | 2      | 5        | 9            | -4        |
+-----------+----------------+--------+----------+--------------+-----------+
<strong>解释：</strong>
Ajax (team_id=1) 有4场比赛: 2败2平. 总分数 = 0 + 0 + 1 + 1 = 2.
Dortmund (team_id=4) 有2场比赛: 2胜. 总分数 = 3 + 3 = 6.
Arsenal (team_id=6) 有2场比赛: 2平. 总分数 = 1 + 1 = 2.
Dortmund 是积分榜上的第一支球队. Ajax和Arsenal 有同样的分数, 但Arsenal的goal_diff高于Ajax, 所以Arsenal在表中的顺序在Ajaxzhi'qian.</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要按队汇总场次、积分、进球、失球与净胜球，主客场规则不同。直接在原比赛表上分组无法同时把主队与客队记成两行战绩。
>
> 用 $\textit{UNION ALL}$ 把每场拆成主队一行、客队一行，用 $\textit{CASE}$ 写入积分与进失球，再按 $\textit{team\_id}$ 聚合并连接队名，最后按积分、净胜球、队名排序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must aggregate matches, points, goals for/against, and goal difference per team, with different home and away scoring. Grouping the raw match table cannot turn one match into two team rows.
>
> $\textit{UNION ALL}$ splits each match into a home row and an away row, $\textit{CASE}$ fills points and goals, then we group by $\textit{team\_id}$, join team names, and order by points, goal difference, and name.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Matches 与 Teams 表"]) --> A["UNION ALL 拆分每场为主队与客队两行记录"]
    A --> B["CASE 计算胜3平1负0积分与进失球"]
    B --> C["按 team_id 聚合并 JOIN Teams 统计总分与净胜球"]
    C --> Z(["按积分降序、净胜球降序、队名升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1841 League Statistics.sql](./1841%20League%20Statistics.sql)

```sql
-- @desc see:https://leetcode.com/problems/league-statistics/description/

# Write your MySQL query statement below
WITH
    Scores AS (
        SELECT
            home_team_id AS team_id,
            CASE
                WHEN home_team_goals > away_team_goals THEN 3
                WHEN home_team_goals < away_team_goals THEN 0
                ELSE 1
            END AS score,
            home_team_goals AS goals,
            away_team_goals AS away_goals
        FROM Matches
        UNION ALL
        SELECT
            away_team_id AS team_id,
            CASE
                WHEN home_team_goals > away_team_goals THEN 0
                WHEN home_team_goals < away_team_goals THEN 3
                ELSE 1
            END AS score,
            away_team_goals AS goals,
            home_team_goals AS away_goals
        FROM Matches
    )
SELECT
    team_name,
    COUNT(1) AS matches_played,
    SUM(score) AS points,
    SUM(goals) AS goal_for,
    SUM(away_goals) AS goal_against,
    (SUM(goals) - SUM(away_goals)) AS goal_diff
FROM Scores AS s
JOIN Teams AS t ON s.team_id = t.team_id
GROUP BY s.team_id
ORDER BY points DESC, goal_diff DESC, team_name;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1841](https://leetcode.cn/problems/league-statistics/description/) · [LeetCode #1841](https://leetcode.com/problems/league-statistics/description/)。
