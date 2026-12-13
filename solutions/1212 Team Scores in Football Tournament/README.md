# [1212. 查询球队积分 (Team Scores in Football Tournament) 🔒](https://leetcode.cn/problems/team-scores-in-football-tournament/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/team-scores-in-football-tournament/description/) · [LeetCode 英文题面](https://leetcode.com/problems/team-scores-in-football-tournament/description/) | 源码：[SQL](./1212%20Team%20Scores%20in%20Football%20Tournament.sql)

## 题目描述

<p>表: <code>Teams</code></p>

<pre>
+---------------+----------+
| Column Name   | Type     |
+---------------+----------+
| team_id       | int      |
| team_name     | varchar  |
+---------------+----------+
team_id 是该表具有唯一值的列。
表中的每一行都代表一支独立足球队。
</pre>

<p>&nbsp;</p>

<p>表:&nbsp;<code>Matches</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| match_id      | int     |
| host_team     | int     |
| guest_team    | int     | 
| host_goals    | int     |
| guest_goals   | int     |
+---------------+---------+
match_id 是该表具有唯一值的列。
表中的每一行都代表一场已结束的比赛。
比赛的主客队分别由它们自己的 id 表示，他们的进球由 host_goals 和 guest_goals 分别表示。
</pre>

<p>&nbsp;</p>

<p>你希望在所有比赛之后计算所有球队的比分。积分奖励方式如下:</p>

<ul>
	<li>如果球队赢了比赛(即比对手进更多的球)，就得 <strong>3</strong> 分。</li>
	<li>如果双方打成平手(即，与对方得分相同)，则得 <strong>1</strong> 分。</li>
	<li>如果球队输掉了比赛(例如，比对手少进球)，就 <strong>不得分</strong> 。</li>
</ul>

<p>编写解决方案，以找出每个队的&nbsp;<code>team_id</code>，<code>team_name</code> 和 <code>num_points</code>。</p>

<p>返回的结果根据&nbsp;<code>num_points</code><strong> 降序排序</strong>，如果有两队积分相同，那么这两队按&nbsp;<code>team_id</code>&nbsp; <strong>升序排序</strong>。</p>

<p>返回结果格式如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<code><strong>输入：</strong>
Teams </code>table:
+-----------+--------------+
| team_id   | team_name    |
+-----------+--------------+
| 10        | Leetcode FC  |
| 20        | NewYork FC   |
| 30        | Atlanta FC   |
| 40        | Chicago FC   |
| 50        | Toronto FC   |
+-----------+--------------+
<code>Matches </code>table:
+------------+--------------+---------------+-------------+--------------+
| match_id   | host_team    | guest_team    | host_goals  | guest_goals  |
+------------+--------------+---------------+-------------+--------------+
| 1          | 10           | 20            | 3           | 0            |
| 2          | 30           | 10            | 2           | 2            |
| 3          | 10           | 50            | 5           | 1            |
| 4          | 20           | 30            | 1           | 0            |
| 5          | 50           | 30            | 1           | 0            |
+------------+--------------+---------------+-------------+--------------+
<strong>输出：</strong>
+------------+--------------+---------------+
| team_id    | team_name    | num_points    |
+------------+--------------+---------------+
| 10         | Leetcode FC  | 7             |
| 20         | NewYork FC   | 3             |
| 50         | Toronto FC   | 3             |
| 30         | Atlanta FC   | 1             |
| 40         | Chicago FC   | 0             |
+------------+--------------+---------------+</pre>

## 解题思路（中文）

### 方法一：左连接 + 分组 + CASE 表达式

> **思考**
>
> 一支球队可能从未出场，内连接会丢掉其零分记录。左连接 $\textit{Teams}$ 与 $\textit{Matches}$，条件为担任主队或客队，使无赛球队仍保留一行。
>
> 积分只取决于该队在该场是主是客以及进球比较：胜 $3$、平 $1$、负 $0$。 $\textit{CASE}$ 按行给出当场得分，再按 $\textit{team\_id}$ 求和。
>
> 最后按积分降序、 $\textit{team\_id}$ 升序输出。左连接保证名单完整， $\textit{CASE}$ 把胜平负规则写成可聚合的标量。

我们可以通过左连接，将 $\textit{Teams}$ 表和 $\textit{Matches}$ 表连接起来，连接的条件为 `team_id = host_team OR team_id = guest_team`，这样就可以得到每个球队的所有比赛信息。

接下来，我们按照 $\textit{team\_id}$ 分组，然后使用 $\textit{CASE}$ 表达式计算每个球队的积分，计算规则如下：

- 如果球队是主队，且主队进球数大于客队进球数，则积分加 $3$ 分；
- 如果球队是客队，且客队进球数大于主队进球数，则积分加 $3$ 分；
- 如果主队和客队进球数相同，则积分加 $1$ 分；

最后，我们按照积分降序排序，如果积分相同，则按照 $\textit{team\_id}$ 升序排序。

## Solution Explanation (English)

### Solution 1: Left Join + Group By + Case Expression

> **Thinking**
>
> A team may play no match; an inner join would drop its zero-point row. A left join from $\textit{Teams}$ to $\textit{Matches}$ on being host or guest keeps those teams.
>
> Points depend only on whether the team is host or guest and on the goal comparison: $3$ for a win, $1$ for a draw, $0$ otherwise. $\textit{CASE}$ scores each row; we sum by $\textit{team\_id}$.
>
> We order by points descending and $\textit{team\_id}$ ascending. The left join keeps the full roster; $\textit{CASE}$ turns the win/draw/loss rule into an aggregable scalar.

We can join the $\textit{Teams}$ table and the $\textit{Matches}$ table using a left join, where the join condition is `team_id = host_team OR team_id = guest_team`, to obtain all the match information for each team.

Next, we group by $\textit{team\_id}$ and use a $\textit{CASE}$ expression to calculate the points for each team according to the following rules:

- If the team is the host team and has more goals than the guest team, add $3$ points to the team's score.
- If the team is the guest team and has more goals than the host team, add $3$ points to the team's score.
- If the host team and the guest team have the same number of goals, add $1$ point to the team's score.

Finally, we sort the result by points in descending order, and if the points are the same, we sort by $\textit{team\_id}$ in ascending order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Teams 与 Matches 表"]) --> A["以队 ID 作主客条件左连接两表"]
    A --> B["CASE 表达式判定每场胜 3 平 1 负 0"]
    B --> C["按 team_id, team_name 分组求和 num_points"]
    C --> D["按积分降序、team_id 升序排列"]
    D --> Z(["输出完整球队积分榜"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1212 Team Scores in Football Tournament.sql](./1212%20Team%20Scores%20in%20Football%20Tournament.sql)

```sql
-- @desc see:https://leetcode.com/problems/team-scores-in-football-tournament/description/

# Write your MySQL query statement below
SELECT
    team_id,
    team_name,
    SUM(
        CASE
            WHEN team_id = host_team AND host_goals > guest_goals THEN 3
            WHEN team_id = guest_team AND guest_goals > host_goals THEN 3
            WHEN host_goals = guest_goals THEN 1
            ELSE 0
        END
    ) AS num_points
FROM Teams
LEFT JOIN Matches ON team_id = host_team OR team_id = guest_team
GROUP BY 1
ORDER BY 3 DESC, 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1212](https://leetcode.cn/problems/team-scores-in-football-tournament/description/) · [LeetCode #1212](https://leetcode.com/problems/team-scores-in-football-tournament/description/)。
