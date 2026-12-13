# [1142. 查询近 30 天活跃用户数 II (User Activity for the Past 30 Days II) 🔒](https://leetcode.cn/problems/user-activity-for-the-past-30-days-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/user-activity-for-the-past-30-days-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/user-activity-for-the-past-30-days-ii/description/) | 源码：[SQL](./1142%20User%20Activity%20for%20the%20Past%2030%20Days%20II.sql)

## 题目描述

<p><code>Activity</code> 表：</p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| user_id       | int     |
| session_id    | int     |
| activity_date | date    |
| activity_type | enum    |
+---------------+---------+
该表没有主键，它可能有重复的行。
activity_type 列是 ENUM 类型，可以取（“ open_session”，“ end_session”，“ scroll_down”，“ send_message”）四种活动类型之一。
该表显示了社交媒体网站的用户活动。
请注意，每个会话只属于一个用户。</pre>

<p>&nbsp;</p>

<p>编写解决方案，统计截至 <code>2019-07-27</code>（含）的 <code>30</code> 天内每个用户的平均会话数，<strong>四舍五入到小数点后两位</strong>。只统计那些会话期间用户至少进行一项活动的有效会话。</p>

<p>结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
Activity 表：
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
| 3       | 5          | 2019-07-21    | open_session  |
| 3       | 5          | 2019-07-21    | scroll_down   |
| 3       | 5          | 2019-07-21    | end_session   |
| 4       | 3          | 2019-06-25    | open_session  |
| 4       | 3          | 2019-06-25    | end_session   |
+---------+------------+---------------+---------------+
<strong>输出：</strong>
+---------------------------+ 
| average_sessions_per_user |
+---------------------------+ 
| 1.33                      |
+---------------------------+
<strong>解释：</strong>用户 1 和 2 每人在过去 30 天有 1 个会话，而用户 3 有 2 个会话。所以平均是 (1 + 1 + 2) / 3 = 1.33 。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 先按用户统计窗口内不同 `session_id` 个数，再对这些会话数取平均，空表时用 `IFNULL` 得到 $0$。窗口条件与上一题相同。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count distinct `session_id` per user inside the date window, then average those session counts. `IFNULL` turns an empty table into $0$. The window matches the previous problem.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Activity 用户活动表"]) --> A["WHERE 过滤 2019-07-27 前近 30 天记录"]
    A --> B["按 user_id 分组统计去重 session_id 数"]
    B --> C["外层求用户平均会话数 AVG 并 ROUND 两位"]
    C --> D["IFNULL 处理空表默认返回 0"]
    D --> Z(["输出平均会话数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1142 User Activity for the Past 30 Days II.sql](./1142%20User%20Activity%20for%20the%20Past%2030%20Days%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/user-activity-for-the-past-30-days-ii/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT COUNT(DISTINCT session_id) AS sessions
        FROM Activity
        WHERE activity_date <= '2019-07-27' AND DATEDIFF('2019-07-27', activity_date) < 30
        GROUP BY user_id
    )
SELECT IFNULL(ROUND(AVG(sessions), 2), 0) AS average_sessions_per_user
FROM T;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1142](https://leetcode.cn/problems/user-activity-for-the-past-30-days-ii/description/) · [LeetCode #1142](https://leetcode.com/problems/user-activity-for-the-past-30-days-ii/description/)。
