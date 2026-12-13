# [534. 游戏玩法分析 III (Game Play Analysis III) 🔒](https://leetcode.cn/problems/game-play-analysis-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/game-play-analysis-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/game-play-analysis-iii/description/) | 源码：[SQL](./534%20Game%20Play%20Analysis%20III.sql)

## 题目描述

<p>表：<code>Activity</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| player_id    | int     |
| device_id    | int     |
| event_date   | date    |
| games_played | int     |
+--------------+---------+
（player_id，event_date）是此表的主键（具有唯一值的列）。
这张表显示了某些游戏的玩家的活动情况。
每一行是一个玩家的记录，他在某一天使用某个设备注销之前登录并玩了很多游戏（可能是 0 ）。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案，同时报告每组玩家和日期，以及玩家到 <strong>目前为止</strong> 玩了多少游戏。也就是说，玩家在该日期之前所玩的游戏总数。详细情况请查看示例。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Activity table:
+-----------+-----------+------------+--------------+
| player_id | device_id | event_date | games_played |
+-----------+-----------+------------+--------------+
| 1         | 2         | 2016-03-01 | 5            |
| 1         | 2         | 2016-05-02 | 6            |
| 1         | 3         | 2017-06-25 | 1            |
| 3         | 1         | 2016-03-02 | 0            |
| 3         | 4         | 2018-07-03 | 5            |
+-----------+-----------+------------+--------------+
<strong>输出：</strong>
+-----------+------------+---------------------+
| player_id | event_date | games_played_so_far |
+-----------+------------+---------------------+
| 1         | 2016-03-01 | 5                   |
| 1         | 2016-05-02 | 11                  |
| 1         | 2017-06-25 | 12                  |
| 3         | 2016-03-02 | 0                   |
| 3         | 2018-07-03 | 5                   |
+-----------+------------+---------------------+
<strong>解释：</strong>
对于 ID 为 1 的玩家，2016-05-02 共玩了 5+6=11 个游戏，2017-06-25 共玩了 5+6+1=12 个游戏。
对于 ID 为 3 的玩家，2018-07-03 共玩了 0+5=5 个游戏。
请注意，对于每个玩家，我们只关心玩家的登录日期。
</pre>

## 解题思路（中文）

### 方法一：使用窗口函数

> **思考**
>
> 要对每位玩家按日期求游戏局数的前缀和。自连接可以做，但窗口函数一次扫描即可。
>
> `SUM(games_played) OVER (PARTITION BY player_id ORDER BY event_date)` 按玩家分区、按日期有序累加，得到截止当日的总局数。无需分组后再回表。

我们可以使用窗口函数 `SUM() OVER()`，按照 `player_id` 分组，按照 `event_date` 排序，计算每个用户截止到当前日期的游戏总数。

## Solution Explanation (English)

### Solution 1: Window Function

> **Thinking**
>
> We need a running sum of games per player by date. A self-join works, but a window does it in one scan.
>
> `SUM(games_played) OVER (PARTITION BY player_id ORDER BY event_date)` accumulates in date order inside each player. No extra group-and-join.

We can use the window function `SUM() OVER()` to group by `player_id`, sort by `event_date`, and calculate the total number of games played by each user up to the current date.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入活动表 Activity"]) --> A["按 player_id 分区 PARTITION BY player_id"]
    A --> B["分区内按 event_date 升序排列 ORDER BY event_date"]
    B --> C["执行窗口求和 SUM(games_played) OVER (...)"]
    C --> Z(["输出 player_id, event_date 与累计局数 games_played_so_far"])
```

## 代码实现 / Implementation

### SQL

> 源码：[534 Game Play Analysis III.sql](./534%20Game%20Play%20Analysis%20III.sql)

```sql
-- @desc see:https://leetcode.com/problems/game-play-analysis-iii/description/

# Write your MySQL query statement below
SELECT
    player_id,
    event_date,
    SUM(games_played) OVER (
        PARTITION BY player_id
        ORDER BY event_date
    ) AS games_played_so_far
FROM Activity;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #534](https://leetcode.cn/problems/game-play-analysis-iii/description/) · [LeetCode #534](https://leetcode.com/problems/game-play-analysis-iii/description/)。
