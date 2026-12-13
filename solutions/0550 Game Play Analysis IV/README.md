# [550. 游戏玩法分析 IV (Game Play Analysis IV)](https://leetcode.cn/problems/game-play-analysis-iv/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/game-play-analysis-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/game-play-analysis-iv/description/) | 源码：[SQL](./550%20Game%20Play%20Analysis%20IV.sql)

## 题目描述

<p>Table:&nbsp;<code>Activity</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| player_id    | int     |
| device_id    | int     |
| event_date   | date    |
| games_played | int     |
+--------------+---------+
（player_id，event_date）是此表的主键（具有唯一值的列的组合）。
这张表显示了某些游戏的玩家的活动情况。
每一行是一个玩家的记录，他在某一天使用某个设备注销之前登录并玩了很多游戏（可能是 0）。
</pre>

<p>编写解决方案，报告在首次登录的第二天再次登录的玩家的 <strong>比率</strong>，<strong>四舍五入到小数点后两位</strong>。换句话说，你需要计算从首次登录后的第二天登录的玩家数量，并将其除以总玩家数。</p>

<p>结果格式如下所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Activity table:
+-----------+-----------+------------+--------------+
| player_id | device_id | event_date | games_played |
+-----------+-----------+------------+--------------+
| 1         | 2         | 2016-03-01 | 5            |
| 1         | 2         | 2016-03-02 | 6            |
| 2         | 3         | 2017-06-25 | 1            |
| 3         | 1         | 2016-03-02 | 0            |
| 3         | 4         | 2018-07-03 | 5            |
+-----------+-----------+------------+--------------+
<strong>输出：</strong>
+-----------+
| fraction  |
+-----------+
| 0.33      |
+-----------+
<strong>解释：</strong>
只有 ID 为 1 的玩家在第一天登录后才重新登录，所以答案是 1/3 = 0.33
</pre>

## 解题思路（中文）

### 方法一：分组取最小值 + 左连接

> **思考**
>
> 留存率是「首次登录次日仍登录」的玩家比例。先要每人的首日，再看次日是否有记录。
>
> 子查询按玩家取 `MIN(event_date)`，再左连接到原表，条件为同一玩家且日期差为 $1$。左连接使次日缺失的行保持 `NULL`，对 `event_date IS NOT NULL` 取平均即得比率。

我们可以先找到每个玩家的首次登录日期，然后与原表进行左连接，连接条件为玩家 ID 相同且日期差为 $-1$，即第二天登录。那么，我们只需要统计出第二天登录的玩家数量中，玩家不为空的比率即可。

## Solution Explanation (English)

### Solution 1: Grouping and Minimum Value + Left Join

> **Thinking**
>
> Retention is the share of players who also log in the day after their first login. We need each player's first day, then whether the next day exists.
>
> A subquery takes `MIN(event_date)` per player and left-joins the base table on the same player and a date difference of $1$. Missing next days stay `NULL`; averaging `event_date IS NOT NULL` is the rate.

We can first find the first login date of each player, and then perform a left join with the original table, with the join condition being that the player ID is the same and the date difference is $-1$, which means the player logged in on the second day. Then, we only need to calculate the ratio of non-null players among the players who logged in on the second day.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入活动表 Activity"]) --> A["子查询按 player_id 求首次登录日 MIN(event_date)"]
    A --> B["以 player_id 相等且 DATEDIFF = -1 左连接原表 b"]
    B --> C["对 b.event_date IS NOT NULL 求平均值 AVG 并四舍五入保留 2 位"]
    C --> Z(["输出次日留存率 fraction"])
```

## 代码实现 / Implementation

### SQL

> 源码：[550 Game Play Analysis IV.sql](./550%20Game%20Play%20Analysis%20IV.sql)

```sql
-- @desc see:https://leetcode.com/problems/game-play-analysis-iv/description/

# Write your MySQL query statement below
SELECT ROUND(AVG(b.event_date IS NOT NULL), 2) AS fraction
FROM (
    SELECT player_id, MIN(event_date) AS event_date
    FROM Activity
    GROUP BY 1
) AS a
LEFT JOIN Activity AS b ON a.player_id = b.player_id AND DATEDIFF(a.event_date, b.event_date) = -1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #550](https://leetcode.cn/problems/game-play-analysis-iv/description/) · [LeetCode #550](https://leetcode.com/problems/game-play-analysis-iv/description/)。
