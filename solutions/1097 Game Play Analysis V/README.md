# [1097. 游戏玩法分析 V (Game Play Analysis V) 🔒](https://leetcode.cn/problems/game-play-analysis-v/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/game-play-analysis-v/description/) · [LeetCode 英文题面](https://leetcode.com/problems/game-play-analysis-v/description/) | 源码：[SQL](./1097%20Game%20Play%20Analysis%20V.sql)

## 题目描述

<p>表：<code>Activity</code>&nbsp;</p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| player_id    | int     |
| device_id    | int     |
| event_date   | date    |
| games_played | int     |
+--------------+---------+
（player_id，event_date）是此表的主键(具有唯一值的列的组合)
这张表显示了某些游戏的玩家的活动情况
每一行表示一个玩家的记录，在某一天使用某个设备注销之前，登录并玩了很多游戏（可能是 0）
</pre>

<p>&nbsp;</p>

<p>玩家的 <strong>安装日期</strong> 定义为该玩家的第一个登录日。</p>

<p>我们将日期 x&nbsp;的 <strong>第一天留存率</strong> 定义为：假定安装日期为 <code>X</code>&nbsp;的玩家的数量为 <code>N</code> ，其中在 <code>X</code>&nbsp;之后的一天重新登录的玩家数量为 <code>M</code>，<code>M/N</code> 就是第一天留存率，<strong>四舍五入到小数点后两位</strong>。</p>

<p>编写解决方案，报告所有安装日期、当天安装游戏的玩家数量和玩家的&nbsp;<strong>第一天留存率</strong>。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Activity 表：
+-----------+-----------+------------+--------------+
| player_id | device_id | event_date | games_played |
+-----------+-----------+------------+--------------+
| 1         | 2         | 2016-03-01 | 5            |
| 1         | 2         | 2016-03-02 | 6            |
| 2         | 3         | 2017-06-25 | 1            |
| 3         | 1         | 2016-03-01 | 0            |
| 3         | 4         | 2016-07-03 | 5            |
+-----------+-----------+------------+--------------+
<strong>输出：</strong>
+------------+----------+----------------+
| install_dt | installs | Day1_retention |
+------------+----------+----------------+
| 2016-03-01 | 2        | 0.50           |
| 2017-06-25 | 1        | 0.00           |
+------------+----------+----------------+
<strong>解释：</strong>
玩家 1 和 3 在 2016-03-01 安装了游戏，但只有玩家 1 在 2016-03-02 重新登录，所以 2016-03-01 的第一天留存率是 1/2=0.50
玩家 2 在 2017-06-25 安装了游戏，但在 2017-06-26 没有重新登录，因此 2017-06-25 的第一天留存率为 0/1=0.00
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 安装日是每名玩家最早的 `event_date`，次日留存是安装后第一天仍有登录的玩家比例，再按安装日分组。
>
> 窗口 `MIN(event_date) OVER (PARTITION BY player_id)` 给每行标上安装日。外层按安装日统计去重玩家数，并用 `SUM(日期差为 1)` 比上去重人数得到留存率。
>
> `ROUND(..., 2)` 保留两位小数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The install date is each player’s earliest `event_date`. Day-1 retention is the share of those players who also log in the next day, grouped by install date.
>
> `MIN(event_date) OVER (PARTITION BY player_id)` tags every row. The outer query counts distinct players per install date and divides `SUM(datediff = 1)` by that count.
>
> `ROUND(..., 2)` keeps two decimals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Activity 表"]) --> A["窗口 MIN(event_date) OVER(PARTITION BY player_id) 求安装日 install_dt"]
    A --> B["按 install_dt 进行 GROUP BY 分组"]
    B --> C["COUNT(DISTINCT player_id) 统计安装人数 installs"]
    C --> D["DATEDIFF 为 1 的人数除以安装人数并 ROUND(2)"]
    D --> Z(["输出 install_dt, installs, day1_retention"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1097 Game Play Analysis V.sql](./1097%20Game%20Play%20Analysis%20V.sql)

```sql
-- @desc see:https://leetcode.com/problems/game-play-analysis-v/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            player_id,
            event_date,
            MIN(event_date) OVER (PARTITION BY player_id) AS install_dt
        FROM Activity
    )
SELECT
    install_dt,
    COUNT(DISTINCT player_id) AS installs,
    ROUND(
        SUM(DATEDIFF(event_date, install_dt) = 1) / COUNT(DISTINCT player_id),
        2
    ) AS day1_retention
FROM T
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1097](https://leetcode.cn/problems/game-play-analysis-v/description/) · [LeetCode #1097](https://leetcode.com/problems/game-play-analysis-v/description/)。
