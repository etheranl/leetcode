# [3673. 查找僵尸会话 (Find Zombie Sessions)](https://leetcode.cn/problems/find-zombie-sessions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-zombie-sessions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-zombie-sessions/description/) | 源码：[SQL](./3673%20Find%20Zombie%20Sessions.sql)

## 题目描述

<p>表：<code>app_events</code></p>

<pre>
+------------------+----------+
| Column Name      | Type     | 
+------------------+----------+
| event_id         | int      |
| user_id          | int      |
| event_timestamp  | datetime |
| event_type       | varchar  |
| session_id       | varchar  |
| event_value      | int      |
+------------------+----------+
event_id 是这张表的唯一主键。
event_type 可以是 app_open，click，scroll，purchase 或 app_close。
session_id 将事件按同一用户会话分组。
event_value 表示：对于 purchase - 美元金额，对于 scroll - 滚动的像素数，对于其它 - NULL。
</pre>

<p>编写一个解决方案来识别 <strong>僵尸会话</strong>，即用户看似活跃但表现出异常行为模式的会话。如果会话满足以下所有条件，则被视为 <strong>僵尸会话</strong>：</p>

<ul>
	<li>会话时长&nbsp;<strong>超过</strong>&nbsp;<code>30</code>&nbsp;分钟。</li>
	<li>至少有 <code>5</code> 次滚动事件。</li>
	<li>点击滚动比率低于 <code>0.20</code>。</li>
	<li>会话期间 <strong>没有进行任何购买</strong>。</li>
</ul>

<p>返回结果表按&nbsp;<code>scroll_count</code> <strong>降序</strong>&nbsp;排序，然后按&nbsp;<code>session_id</code> <strong>升序</strong>&nbsp;排序。</p>

<p>返回格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>app_events 表：</p>

<pre class="example-io">
+----------+---------+---------------------+------------+------------+-------------+
| event_id | user_id | event_timestamp     | event_type | session_id | event_value |
+----------+---------+---------------------+------------+------------+-------------+
| 1        | 201     | 2024-03-01 10:00:00 | app_open   | S001       | NULL        |
| 2        | 201     | 2024-03-01 10:05:00 | scroll     | S001       | 500         |
| 3        | 201     | 2024-03-01 10:10:00 | scroll     | S001       | 750         |
| 4        | 201     | 2024-03-01 10:15:00 | scroll     | S001       | 600         |
| 5        | 201     | 2024-03-01 10:20:00 | scroll     | S001       | 800         |
| 6        | 201     | 2024-03-01 10:25:00 | scroll     | S001       | 550         |
| 7        | 201     | 2024-03-01 10:30:00 | scroll     | S001       | 900         |
| 8        | 201     | 2024-03-01 10:35:00 | app_close  | S001       | NULL        |
| 9        | 202     | 2024-03-01 11:00:00 | app_open   | S002       | NULL        |
| 10       | 202     | 2024-03-01 11:02:00 | click      | S002       | NULL        |
| 11       | 202     | 2024-03-01 11:05:00 | scroll     | S002       | 400         |
| 12       | 202     | 2024-03-01 11:08:00 | click      | S002       | NULL        |
| 13       | 202     | 2024-03-01 11:10:00 | scroll     | S002       | 350         |
| 14       | 202     | 2024-03-01 11:15:00 | purchase   | S002       | 50          |
| 15       | 202     | 2024-03-01 11:20:00 | app_close  | S002       | NULL        |
| 16       | 203     | 2024-03-01 12:00:00 | app_open   | S003       | NULL        |
| 17       | 203     | 2024-03-01 12:10:00 | scroll     | S003       | 1000        |
| 18       | 203     | 2024-03-01 12:20:00 | scroll     | S003       | 1200        |
| 19       | 203     | 2024-03-01 12:25:00 | click      | S003       | NULL        |
| 20       | 203     | 2024-03-01 12:30:00 | scroll     | S003       | 800         |
| 21       | 203     | 2024-03-01 12:40:00 | scroll     | S003       | 900         |
| 22       | 203     | 2024-03-01 12:50:00 | scroll     | S003       | 1100        |
| 23       | 203     | 2024-03-01 13:00:00 | app_close  | S003       | NULL        |
| 24       | 204     | 2024-03-01 14:00:00 | app_open   | S004       | NULL        |
| 25       | 204     | 2024-03-01 14:05:00 | scroll     | S004       | 600         |
| 26       | 204     | 2024-03-01 14:08:00 | scroll     | S004       | 700         |
| 27       | 204     | 2024-03-01 14:10:00 | click      | S004       | NULL        |
| 28       | 204     | 2024-03-01 14:12:00 | app_close  | S004       | NULL        |
+----------+---------+---------------------+------------+------------+-------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+------------+---------+--------------------------+--------------+
| session_id | user_id | session_duration_minutes | scroll_count |
+------------+---------+--------------------------+--------------+
| S001       | 201     | 35                       | 6            |
+------------+---------+--------------------------+--------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>会话 S001 (User 201)</strong>:
    <ul>
    	<li>时长：10:00:00 到 10:35:00 = 35 分钟（大于 30 分钟）</li>
    	<li>滚动事件：6（至少 5 次）</li>
    	<li>点击事件：0</li>
    	<li>点击滚动比率：0/6 = 0.00（少于 0.20）</li>
    	<li>购买数：0（没有购买）</li>
    	<li>S001 是一个僵尸会话（满足所有条件）</li>
    </ul>
    </li>
    <li><strong>会话 S002 (User 202)</strong>:
    <ul>
    	<li>时长：11:00:00 到 11:20:00 = 20 分钟（少于 30 分钟）</li>
    	<li>有一次购买事件</li>
    	<li>S002 不是一个僵尸会话</li>
    </ul>
    </li>
    <li><strong>会话 S003 (User 203)</strong>:
    <ul>
    	<li>时长：12:00:00 到 13:00:00 = 60 分钟（超过 30 分钟）</li>
    	<li>滚动事件：5（至少 5 次）</li>
    	<li>点击事件：1</li>
    	<li>点击滚动比率：1/5 = 0.20（不少于 0.20）</li>
    	<li>购买数：0（没有购买）</li>
    	<li>S003 不是一个僵尸会话（点击滚动比率等于 0.20，需要更少）。</li>
    </ul>
    </li>
    <li><strong>会话 S004 (User 204)</strong>:
    <ul>
    	<li>时长：14:00:00 到 14:12:00 = 12 分钟（少于 30 分钟）</li>
    	<li>滚动事件：2（少于&nbsp;5 次）</li>
    	<li>S004&nbsp; 不是一个僵尸会话</li>
    </ul>
    </li>
</ul>

<p>结果表按 scroll_count 降序排序，然后按 session_id 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：分组统计

> **思考**
>
> 僵尸会话由时长、滚动次数、点击滚动比与是否购买共同刻画，按 $(\textit{session\_id},\textit{user\_id})$ 聚合即可。
>
> 时长取时间戳最大最小之差的分钟数；三类事件分别计数。
>
> 保留时长不少于 $30$、滚动不少于 $5$、点击比小于 $0.2$ 且无购买的会话，按滚动数降序、会话号升序输出。

我们可以将会话按照 $\textit{session\_id}$ 进行分组，统计每个会话的持续时间、滚动事件数、点击事件数和购买事件数，然后根据题目中的条件进行筛选，最后按照滚动事件数降序、会话 ID 升序排序。

## Solution Explanation (English)

### Solution 1: Grouped Aggregation

> **Thinking**
>
> A zombie session is defined by duration, scroll count, click-to-scroll ratio, and the absence of a purchase. Aggregate by $(\textit{session\_id},\textit{user\_id})$.
>
> Duration is the minute difference between the last and first timestamps; the three event types are counted separately.
>
> Keep sessions of at least $30$ minutes, at least five scrolls, a click ratio below $0.2$, and no purchase, ordered by scrolls descending then session id.

We can group the sessions by session_id, calculate the session duration, the number of scroll events, click events, and purchase events for each session, then filter according to the conditions given in the problem. Finally, we sort by the number of scroll events in descending order and by session ID in ascending order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入表 app_events"]) --> A["按 session_id 分组聚合会话指标"]
    A --> B["计算时长 TIMESTAMPDIFF 与滚动/点击/购买次数"]
    B --> C{"时长 ≥30 且滚动 ≥5 且点击比 小于 0.2 且购买=0?"}
    C -->|"是"| D["保留会话并按滚动数降序、会话号升序"]
    C -->|"否"| E["过滤该会话分组"]
    D --> Z(["返回僵尸会话列表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3673 Find Zombie Sessions.sql](./3673%20Find%20Zombie%20Sessions.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-zombie-sessions/description/

# Write your MySQL query statement below
SELECT
    session_id,
    user_id,
    TIMESTAMPDIFF(MINUTE, MIN(event_timestamp), MAX(event_timestamp)) session_duration_minutes,
    SUM(event_type = 'scroll') scroll_count
FROM app_events
GROUP BY session_id
HAVING
    session_duration_minutes >= 30
    AND SUM(event_type = 'click') / SUM(event_type = 'scroll') < 0.2
    AND SUM(event_type = 'purchase') = 0
    AND SUM(event_type = 'scroll') >= 5
ORDER BY scroll_count DESC, session_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3673](https://leetcode.cn/problems/find-zombie-sessions/description/) · [LeetCode #3673](https://leetcode.com/problems/find-zombie-sessions/description/)。
