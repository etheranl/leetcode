# [3832. 查找具有持续行为模式的用户 (Find Users with Persistent Behavior Patterns)](https://leetcode.cn/problems/find-users-with-persistent-behavior-patterns/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-users-with-persistent-behavior-patterns/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-users-with-persistent-behavior-patterns/description/) | 源码：[SQL](./3832%20Find%20Users%20with%20Persistent%20Behavior%20Patterns.sql)

## 题目描述

<p>表：<code>activity</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| user_id      | int     |
| action_date  | date    |
| action       | varchar |
+--------------+---------+
(user_id, action_date, action) 是这张表的主键（值互不相同）。
每一行代表一个用户在特定日期执行的具体操作。
</pre>

<p>根据以下定义，编写一个解决方案来识别 <strong>行为稳定的用户</strong>：</p>

<ul>
	<li>一个用户如果存在一个 <strong>连续至少&nbsp;</strong><code>5</code>&nbsp;天的行为序列满足以下条件，则认为他是 <strong>行为稳定</strong>&nbsp;的：
    <ul>
    	<li>该用户在该期间 <strong>每天只执行了一个操作</strong>。</li>
    	<li>这些连续的日子里，<strong>操作都是相同的</strong>。</li>
    </ul>
    </li>
    <li>如果一个用户有多个符合条件的序列，只考虑 <strong>最长</strong> 的那条序列。</li>

</ul>

<p>返回结果表按&nbsp;<code>streak_length</code> <strong>降序&nbsp;</strong>排序，然后按<em>&nbsp;</em><code>user_id</code> <strong>升序</strong>&nbsp;排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>activity 表：</p>

<pre class="example-io">
+---------+-------------+--------+
| user_id | action_date | action |
+---------+-------------+--------+
| 1       | 2024-01-01  | login  |
| 1       | 2024-01-02  | login  |
| 1       | 2024-01-03  | login  |
| 1       | 2024-01-04  | login  |
| 1       | 2024-01-05  | login  |
| 1       | 2024-01-06  | logout |
| 2       | 2024-01-01  | click  |
| 2       | 2024-01-02  | click  |
| 2       | 2024-01-03  | click  |
| 2       | 2024-01-04  | click  |
| 3       | 2024-01-01  | view   |
| 3       | 2024-01-02  | view   |
| 3       | 2024-01-03  | view   |
| 3       | 2024-01-04  | view   |
| 3       | 2024-01-05  | view   |
| 3       | 2024-01-06  | view   |
| 3       | 2024-01-07  | view   |
+---------+-------------+--------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+---------+--------+---------------+------------+------------+
| user_id | action | streak_length | start_date | end_date   |
+---------+--------+---------------+------------+------------+
| 3       | view   | 7             | 2024-01-01 | 2024-01-07 |
| 1       | login  | 5             | 2024-01-01 | 2024-01-05 |
+---------+--------+---------------+------------+------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>用户 1：</strong>
    <ul>
    	<li>从 2024 年 1 月 1 日至 2024 年 1 月 5 日连续五天执行&nbsp;<code>login</code>&nbsp;操作</li>
    	<li>每一天都恰好有一个操作，且操作相同</li>
    	<li>连续长度 = 5（满足最小要求）</li>
    	<li>行动在 2024-01-06 发生变化，结束连续计数</li>
    </ul>
    </li>
    <li><strong>用户 2：</strong>
    <ul>
    	<li>只连续执行了 4 天&nbsp;<code>click</code>&nbsp;操作</li>
    	<li>不满足最小连续计数 5 天的要求</li>
    	<li>从结果排除</li>
    </ul>
    </li>
    <li><strong>用户 3：</strong>
    <ul>
    	<li>连续 7 天执行了&nbsp;<code>view</code>&nbsp;操作</li>
    	<li>这是此用户的最长有效序列</li>
    	<li>包含在结果中</li>
    </ul>
    </li>
</ul>

<p>结果表按 streak_length 降序排序，然后按 user_id 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：筛选 + 分组 + 聚合

> **思考**
>
> 行为稳定要求存在连续至少 $5$ 天、每天恰好一个且相同的操作。同一用户可能有多段，只保留最长段。
>
> 先排除一天内多条操作的日期，否则连续性定义被破坏。
>
> 对 $(\textit{user\_id},\textit{action})$ 按日期排序后，用日期减去行号的经典手法把连续日期归到同一 $\textit{grp}$。
>
> 按组聚合长度并筛 $\ge 5$，再对每用户按长度取第一名，最后按长度与编号排序。

我们首先需要筛选出每天仅有单一操作的用户日期，然后识别这些日期中的连续区间，最后聚合这些区间以计算连续长度并筛选出符合条件的记录。

## Solution Explanation (English)

### Solution 1: Filtering + Grouping + Aggregation

> **Thinking**
>
> A stable user has at least five consecutive days with exactly one action, always the same. Several streaks may exist; only the longest is kept.
>
> Days with more than one action must be dropped, or consecutiveness is ill-defined.
>
> After sorting each $(\textit{user\_id},\textit{action})$ by date, date minus row number groups contiguous days into one $\textit{grp}$.
>
> Aggregate lengths, keep those $\ge 5$, rank one streak per user, and sort by length then id.

We first need to filter user dates with only a single action per day, then identify consecutive intervals among these dates, and finally aggregate these intervals to calculate the streak length and filter records that meet the criteria.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入活动表 activity"]) --> A["CTE 按 (user_id, action_date) 过滤出每日仅 1 条记录的行"]
    A --> B["按 (user_id, action) 分区以日期排序并生成行号 rn"]
    B --> C["利用 DATE_SUB(action_date, rn) 归并连续日期为同组 grp"]
    C --> D["按组统计连续天数，HAVING 筛选天数 ≥ 5"]
    D --> E["窗口排序每用户取最长连续段并按要求排序输出"]
    E --> Z(["返回持续行为模式用户列表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3832 Find Users with Persistent Behavior Patterns.sql](./3832%20Find%20Users%20with%20Persistent%20Behavior%20Patterns.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-users-with-persistent-behavior-patterns/description/

# Write your MySQL query statement below
WITH
    daily_counts AS (
        -- Step 1: Filter user dates with exactly one record per day (meeting the requirement of "exactly one action per day")
        SELECT
            user_id,
            action_date,
            action,
            COUNT(*) OVER (PARTITION BY user_id, action_date) AS cnt
        FROM activity
    ),
    filtered_activity AS (
        -- Step 2: Filter out data with multiple actions on the same day
        SELECT user_id, action_date, action
        FROM daily_counts
        WHERE cnt = 1
    ),
    streak_groups AS (
        -- Step 3: Group consecutive dates using the method of subtracting row number from date
        SELECT
            user_id,
            action,
            action_date,
            DATE_SUB(
                action_date,
                INTERVAL ROW_NUMBER() OVER (
                    PARTITION BY user_id, action
                    ORDER BY action_date
                ) DAY
            ) AS grp
        FROM filtered_activity
    ),
    streak_summary AS (
        -- Step 4: Calculate the length of each consecutive segment and only keep records with length >= 5
        SELECT
            user_id,
            action,
            COUNT(*) AS streak_length,
            MIN(action_date) AS start_date,
            MAX(action_date) AS end_date,
            -- Sort different streaks for each user to facilitate getting the maximum value later
            ROW_NUMBER() OVER (
                PARTITION BY user_id
                ORDER BY COUNT(*) DESC
            ) AS rnk
        FROM streak_groups
        GROUP BY user_id, action, grp
        HAVING streak_length >= 5
    )
-- Step 5: Extract the longest record for each qualified user and sort
SELECT user_id, action, streak_length, start_date, end_date
FROM streak_summary
WHERE rnk = 1
ORDER BY streak_length DESC, user_id ASC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3832](https://leetcode.cn/problems/find-users-with-persistent-behavior-patterns/description/) · [LeetCode #3832](https://leetcode.com/problems/find-users-with-persistent-behavior-patterns/description/)。
