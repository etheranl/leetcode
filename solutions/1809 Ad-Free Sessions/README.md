# [1809. 没有广告的剧集 (Ad-Free Sessions) 🔒](https://leetcode.cn/problems/ad-free-sessions/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/ad-free-sessions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ad-free-sessions/description/) | 源码：[SQL](./1809%20Ad-Free%20Sessions.sql)

## 题目描述

<p>表：<code>Playback</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| session_id  | int  |
| customer_id | int  |
| start_time  | int  |
| end_time    | int  |
+-------------+------+
session_id 是该表中具有唯一值的列。
customer_id 是观看该剧集的客户的 id。
剧集播放时间包含start_time（开始时间） 及 end_time（结束时间）
可以保证的是，start_time（开始时间）&lt;= end_time（结束时间），一个观众观看的两个剧集的时间不会出现重叠。</pre>

<p>&nbsp;</p>

<p>表：<code>Ads</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| ad_id       | int  |
| customer_id | int  |
| timestamp   | int  |
+-------------+------+
ad_id 是该表中具有唯一值的列。
customer_id 为 观看广告的用户 id
timestamp 表示广告出现的时间点
</pre>

<p>&nbsp;</p>

<p>编写解决方案找出所有没有广告出现过的剧集。</p>

<p>返回结果 <strong>无顺序要求</strong> 。</p>

<p>返回结果格式如下例所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Playback table:
+------------+-------------+------------+----------+
| session_id | customer_id | start_time | end_time |
+------------+-------------+------------+----------+
| 1          | 1           | 1          | 5        |
| 2          | 1           | 15         | 23       |
| 3          | 2           | 10         | 12       |
| 4          | 2           | 17         | 28       |
| 5          | 2           | 2          | 8        |
+------------+-------------+------------+----------+
Ads table:
+-------+-------------+-----------+
| ad_id | customer_id | timestamp |
+-------+-------------+-----------+
| 1     | 1           | 5         |
| 2     | 2           | 17        |
| 3     | 2           | 20        |
+-------+-------------+-----------+
<strong>输出：</strong>
+------------+
| session_id |
+------------+
| 2          |
| 3          |
| 5          |
+------------+
<strong>解释：</strong>
广告1出现在了剧集1的时间段，被观众1看到了。
广告2出现在了剧集4的时间段，被观众2看到了。
广告3出现在了剧集4的时间段，被观众2看到了。
我们可以得出结论，剧集1 、4 内，起码有1处广告。 剧集2 、3 、5 没有广告。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要找出播放过程中从未被同一用户广告命中的会话。若在应用层对每个会话扫描全部广告，两表规模较大时代价过高。
>
> 用子查询把「同一 $\textit{customer\_id}$ 且广告时间落在 $[\textit{start\_time},\textit{end\_time}]$」的会话求出来，外层再选出不在该集合中的 $\textit{session\_id}$。连接条件同时约束用户与时间，即可一次排除所有被插播的会话。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need sessions that never overlap an ad from the same customer. Scanning every ad for every session in application code would be expensive on large tables.
>
> A subquery joins Playback to Ads on the same $\textit{customer\_id}$ with the ad timestamp inside $[\textit{start\_time},\textit{end\_time}]$. The outer query keeps $\textit{session\_id}$ values that do not appear in that set, so every interrupted session is excluded in one pass.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Playback 与 Ads 表"]) --> A["子查询将 Playback 与 Ads 按 customer_id 连接"]
    A --> B["筛选广告时间落在 [start_time, end_time] 的会话 ID"]
    B --> C["外层遍历 Playback，过滤 session_id NOT IN 命中集合"]
    C --> Z(["输出无广告插播的 session_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1809 Ad-Free Sessions.sql](./1809%20Ad-Free%20Sessions.sql)

```sql
-- @desc see:https://leetcode.com/problems/ad-free-sessions/description/

# Write your MySQL query statement below
SELECT session_id
FROM Playback
WHERE
    session_id NOT IN (
        SELECT session_id
        FROM Playback AS p
        JOIN Ads AS a
            ON p.customer_id = a.customer_id AND a.timestamp BETWEEN p.start_time AND p.end_time
    );
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1809](https://leetcode.cn/problems/ad-free-sessions/description/) · [LeetCode #1809](https://leetcode.com/problems/ad-free-sessions/description/)。
