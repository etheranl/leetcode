# [511. 游戏玩法分析 I (Game Play Analysis I)](https://leetcode.cn/problems/game-play-analysis-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/game-play-analysis-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/game-play-analysis-i/description/) | 源码：[SQL](./511%20Game%20Play%20Analysis%20I.sql)

## 题目描述

<p>活动表&nbsp;<code>Activity</code>：</p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| player_id    | int     |
| device_id    | int     |
| event_date   | date    |
| games_played | int     |
+--------------+---------+
在 SQL 中，表的主键是 (player_id, event_date)。
这张表展示了一些游戏玩家在游戏平台上的行为活动。
每行数据记录了一名玩家在退出平台之前，当天使用同一台设备登录平台后打开的游戏的数目（可能是 0 个）。
</pre>

<p>&nbsp;</p>

<p>查询每位玩家 <strong>第一次登录平台的日期</strong>。</p>

<p>查询结果的格式如下所示：</p>

<pre>
Activity 表：
+-----------+-----------+------------+--------------+
| player_id | device_id | event_date | games_played |
+-----------+-----------+------------+--------------+
| 1         | 2         | 2016-03-01 | 5            |
| 1         | 2         | 2016-05-02 | 6            |
| 2         | 3         | 2017-06-25 | 1            |
| 3         | 1         | 2016-03-02 | 0            |
| 3         | 4         | 2018-07-03 | 5            |
+-----------+-----------+------------+--------------+

Result 表：
+-----------+-------------+
| player_id | first_login |
+-----------+-------------+
| 1         | 2016-03-01  |
| 2         | 2017-06-25  |
| 3         | 2016-03-02  |
+-----------+-------------+
</pre>

## 解题思路（中文）

### 方法一：分组求最小值

> **思考**
>
> 每位玩家可能有多条登录记录，需要的是每人最早的 `event_date`。逐行比较可以做，但关系上这就是分组聚合。
>
> 按 `player_id` 分组并取 `MIN(event_date)`（或等价的 `groupby` 最小值）即可得到首次登录日期。聚合一次扫描全表，无需自连接。

我们可以用 `GROUP BY` 对 `player_id` 进行分组，然后取每一组中最小的 `event_date` 作为玩家第一次登录平台的日期。

## Solution Explanation (English)

### Solution 1: Group By + Min Function

> **Thinking**
>
> A player may appear on many days; we need the earliest `event_date` per player. A linear scan works, but the relational form is a group aggregate.
>
> `GROUP BY player_id` with `MIN(event_date)` (or the equivalent `groupby` minimum) yields the first login. One aggregation, no self-join.

We can use `GROUP BY` to group the `player_id` and then take the minimum `event_date` in each group as the date when the player first logged into the platform.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入活动表 Activity"]) --> A["读取每名玩家的登录日期 event_date"]
    A --> B["按 player_id 对记录执行 GROUP BY 分组"]
    B --> C["每组内聚合计算 MIN(event_date)"]
    C --> Z(["输出 player_id 与 first_login 结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[511 Game Play Analysis I.sql](./511%20Game%20Play%20Analysis%20I.sql)

```sql
-- @desc see:https://leetcode.com/problems/game-play-analysis-i/description/

# Write your MySQL query statement below
SELECT player_id, MIN(event_date) AS first_login
FROM Activity
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #511](https://leetcode.cn/problems/game-play-analysis-i/description/) · [LeetCode #511](https://leetcode.com/problems/game-play-analysis-i/description/)。
