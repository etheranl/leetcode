# [512. 游戏玩法分析 II (Game Play Analysis II) 🔒](https://leetcode.cn/problems/game-play-analysis-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/game-play-analysis-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/game-play-analysis-ii/description/) | 源码：[SQL](./512%20Game%20Play%20Analysis%20II.sql)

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
(player_id, event_date) 是这个表的两个主键(具有唯一值的列的组合)
这个表显示的是某些游戏玩家的游戏活动情况
每一行是在某天使用某个设备登出之前登录并玩多个游戏（可能为0）的玩家的记录
</pre>

<p>请编写解决方案，描述每一个玩家首次登陆的设备名称</p>

<p>返回结果格式如以下示例：</p>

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
| 2         | 3         | 2017-06-25 | 1            |
| 3         | 1         | 2016-03-02 | 0            |
| 3         | 4         | 2018-07-03 | 5            |
+-----------+-----------+------------+--------------+
<strong>输出：</strong>
+-----------+-----------+
| player_id | device_id |
+-----------+-----------+
| 1         | 2         |
| 2         | 3         |
| 3         | 1         |
+-----------+-----------+</pre>

## 解题思路（中文）

### 方法一：子查询

> **思考**
>
> 在得到每人首次登录日之后，还要取出当天的 `device_id`。若直接 `GROUP BY` 设备，无法保证设备与最小日期同行。
>
> 子查询先按玩家求出 `MIN(event_date)`，外层用 `(player_id, event_date)` 配对把对应设备筛出。联合键保证取到的是首次登录那一行，而不是任意一行。

我们可以使用 `GROUP BY` 和 `MIN` 函数来找到每个玩家的第一次登录日期，然后使用联合键子查询来找到每个玩家的第一次登录设备。

## Solution Explanation (English)

### Solution 1: Subquery

> **Thinking**
>
> After the first login date we still need that day's `device_id`. Grouping by device would not keep the device aligned with the minimum date.
>
> A subquery computes `MIN(event_date)` per player; the outer query matches `(player_id, event_date)` to recover the device. The composite key pins the first-login row.

We can use `GROUP BY` and `MIN` functions to find the first login date for each player, and then use a subquery with a composite key to find the first login device for each player.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入活动表 Activity"]) --> A["子查询按 player_id 分组计算 MIN(event_date)"]
    A --> B["生成每位玩家首次登录的 (player_id, event_date) 集合"]
    B --> C["外层用联合键 IN 子查询匹配 Activity 对应行"]
    C --> Z(["筛选并输出 player_id 与首次登录设备 device_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[512 Game Play Analysis II.sql](./512%20Game%20Play%20Analysis%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/game-play-analysis-ii/description/

# Write your MySQL query statement below
SELECT
    player_id,
    device_id
FROM Activity
WHERE
    (player_id, event_date) IN (
        SELECT
            player_id,
            MIN(event_date) AS event_date
        FROM Activity
        GROUP BY 1
    );
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #512](https://leetcode.cn/problems/game-play-analysis-ii/description/) · [LeetCode #512](https://leetcode.com/problems/game-play-analysis-ii/description/)。
