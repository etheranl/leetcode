# [1141. 查询近 30 天活跃用户数 I (User Activity for the Past 30 Days I)](https://leetcode.cn/problems/user-activity-for-the-past-30-days-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/user-activity-for-the-past-30-days-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/user-activity-for-the-past-30-days-i/description/) | 源码：[SQL](./1141%20User%20Activity%20for%20the%20Past%2030%20Days%20I.sql)

## 题目描述

<p>表：<code>Activity</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| user_id       | int     |
| session_id    | int     |
| activity_date | date    |
| activity_type | enum    |
+---------------+---------+
该表可能包含重复数据。
activity_type 列是 ENUM(category) 类型， 从 ('open_session'， 'end_session'， 'scroll_down'， 'send_message') 取值。
该表记录社交媒体网站的用户活动。
注意，每个会话只属于一个用户。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，统计截至&nbsp;<code>2019-07-27</code>（包含2019-07-27），近<strong>&nbsp;</strong><code>30</code> 天的每日活跃用户数（当天只要有一条活动记录，即为活跃用户）。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果示例如下。</p>

<p><strong>注意</strong>：（<code>'open_session'</code>，<code>'end_session'</code>，<code>'scroll_down'</code>，<code>'send_message'</code>）中的任何活动将被视为用户在某一天活跃的有效活动。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Activity table:
+---------+------------+---------------+---------------+
| user_id | session_id | activity_date | activity_type |
+---------+------------+---------------+---------------+
| 1       | 1          | 2019-07-20    | open_session  |
| 1       | 1          | 2019-07-20    | scroll_down   |
| 1       | 1          | 2019-07-20    | end_session   |
| 2       | 4          | 2019-07-20    | open_session  |
| 2       | 4          | 2019-07-21    | send_message  |
| 2       | 4          | 2019-07-21    | end_session   |
| 3       | 2          | 2019-07-21    | open_session  |
| 3       | 2          | 2019-07-21    | send_message  |
| 3       | 2          | 2019-07-21    | end_session   |
| 4       | 3          | 2019-06-25    | open_session  |
| 4       | 3          | 2019-06-25    | end_session   |
+---------+------------+---------------+---------------+
<strong>输出：</strong>
+------------+--------------+ 
| day        | active_users |
+------------+--------------+ 
| 2019-07-20 | 2            |
| 2019-07-21 | 2            |
+------------+--------------+ <strong>
解释：</strong>注意非活跃用户的记录不需要展示。</pre>

## 解题思路（中文）

### 方法一：GROUP BY + HAVING

> **思考**
>
> 统计截止 `2019-07-27` 的 $30$ 天内每日去重用户数。`WHERE` 同时约束上界与日差，再按日期 `GROUP BY` 并对 `user_id` 做 `COUNT(DISTINCT ...)`。

我们查询出所有在 `2019-07-27` 且在 $30$ 天内的所有活动记录，然后按照日期分组，统计每天的去重活跃用户数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count distinct users per day in the $30$ days ending `2019-07-27`. The `WHERE` clause bounds the date window, then `GROUP BY` the day and `COUNT(DISTINCT user_id)`.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Activity 用户活动表"]) --> A["WHERE 过滤 2019-07-27 前近 30 天记录"]
    A --> B["按 activity_date 分组"]
    B --> C["统计每日 COUNT(DISTINCT user_id)"]
    C --> Z(["输出日期与活跃用户数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1141 User Activity for the Past 30 Days I.sql](./1141%20User%20Activity%20for%20the%20Past%2030%20Days%20I.sql)

```sql
-- @desc see:https://leetcode.com/problems/user-activity-for-the-past-30-days-i/description/

# Write your MySQL query statement below
SELECT activity_date AS day, COUNT(DISTINCT user_id) AS active_users
FROM Activity
WHERE activity_date <= '2019-07-27' AND DATEDIFF('2019-07-27', activity_date) < 30
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1141](https://leetcode.cn/problems/user-activity-for-the-past-30-days-i/description/) · [LeetCode #1141](https://leetcode.com/problems/user-activity-for-the-past-30-days-i/description/)。
