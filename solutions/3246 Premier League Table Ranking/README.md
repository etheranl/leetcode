# [3246. 英超积分榜排名 (Premier League Table Ranking) 🔒](https://leetcode.cn/problems/premier-league-table-ranking/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/premier-league-table-ranking/description/) · [LeetCode 英文题面](https://leetcode.com/problems/premier-league-table-ranking/description/) | 源码：[SQL](./3246%20Premier%20League%20Table%20Ranking.sql)

## 题目描述

<p>表：<code>TeamStats</code></p>

<pre>
+------------------+---------+
| Column Name      | Type    |
+------------------+---------+
| team_id          | int     |
| team_name        | varchar |
| matches_played   | int     |
| wins             | int     |
| draws            | int     |
| losses           | int     |
+------------------+---------+
team_id 是这张表的唯一主键。
这张表包含队伍 id，队伍名，场次，赢局，平局和输局。
</pre>

<p>编写一个解决方案来计算联盟中每支球队的 <strong>得分</strong> 和 <strong>排名</strong>。积分计算方式如下：</p>

<ul>
	<li><strong>赢局</strong> 有&nbsp;<code>3</code>&nbsp;点得分</li>
	<li><strong>平局</strong> 有&nbsp;<code>1</code>&nbsp;点得分</li>
	<li><strong>输局</strong> 有&nbsp;<code>0</code>&nbsp;点得分</li>
</ul>

<p><b>注意：</b>积分相同的球队必须分配相同的排名。</p>

<p>返回结果表以&nbsp;<code>points</code>&nbsp;<strong>降序</strong>&nbsp;排序，然后以&nbsp;<code>team_name</code> <strong>升序</strong>&nbsp;排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p><code>TeamStats</code> 表：</p>

<pre class="example-io">
+---------+-----------------+----------------+------+-------+--------+
| team_id | team_name       | matches_played | wins | draws | losses |
+---------+-----------------+----------------+------+-------+--------+
| 1       | Manchester City | 10             | 6    | 2     | 2      |
| 2       | Liverpool       | 10             | 6    | 2     | 2      |
| 3       | Chelsea         | 10             | 5    | 3     | 2      |
| 4       | Arsenal         | 10             | 4    | 4     | 2      |
| 5       | Tottenham       | 10             | 3    | 5     | 2      |
+---------+-----------------+----------------+------+-------+--------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+---------+-----------------+--------+----------+
| team_id | team_name       | points | position |
+---------+-----------------+--------+----------+
| 2       | Liverpool       | 20     | 1        |
| 1       | Manchester City | 20     | 1        |
| 3       | Chelsea         | 18     | 3        |
| 4       | Arsenal         | 16     | 4        |
| 5       | Tottenham       | 14     | 5        |
+---------+-----------------+--------+----------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>曼城和利物浦均拿下 20 分（6 赢 * 3 分 + 2 平 * 1 分），所以他们并列第一。</li>
	<li>切尔西拿下&nbsp;18 分（5 赢 * 3 分 + 3 平 * 1 分）所以位列第三。</li>
	<li>阿森纳拿下 16 分（4 赢 * 3 分 + 4 平 * 1 分）位列第四。</li>
	<li>托特纳姆热刺队拿下 14 分（3 赢 * 3 分 + 5 平 * 1 分）位列第五。</li>
</ul>

<p>输出表以得分降序排序，然后以&nbsp;team_name 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：窗口函数

> **思考**
>
> 积分是 $3\times\textit{wins}+\textit{draws}$，排名按积分降序，同分同名次。手写排序再扫并列亦可，窗口函数一次完成。
>
> 算出 `points` 后用 `rank(method='min')` 得到名次，再按积分、队名排序输出。最小名次法与体育排名一致。

我们可以使用 `RANK()` 窗口函数来计算球队的排名，然后按照得分和球队名进行排序。

## Solution Explanation (English)

### Solution 1: Window Function

> **Thinking**
>
> Points are $3\times\textit{wins}+\textit{draws}$; rank is by points descending with ties sharing a place. A manual sort plus a tie scan would work; a window does it in one step.
>
> After computing `points`, `rank(method='min')` yields the position, then sort by points and name. Min-rank matches the sporting convention.

We can use the `RANK()` window function to calculate the ranking of the teams, and then sort by score and team name.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 TeamStats 表"]) --> A["计算每队积分 points = wins × 3 + draws"]
    A --> B["使用 RANK() OVER (ORDER BY points DESC) 计算名次"]
    B --> C["按积分降序、team_name 升序排序"]
    C --> Z(["输出球队 ID、名称、积分与排名"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3246 Premier League Table Ranking.sql](./3246%20Premier%20League%20Table%20Ranking.sql)

```sql
-- @desc see:https://leetcode.com/problems/premier-league-table-ranking/description/

# Write your MySQL query statement below
SELECT
    team_id,
    team_name,
    wins * 3 + draws points,
    RANK() OVER (ORDER BY (wins * 3 + draws) DESC) position
FROM TeamStats
ORDER BY 3 DESC, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3246](https://leetcode.cn/problems/premier-league-table-ranking/description/) · [LeetCode #3246](https://leetcode.com/problems/premier-league-table-ranking/description/)。
