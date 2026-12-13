# [1107. 每日新用户统计 (New Users Daily Count) 🔒](https://leetcode.cn/problems/new-users-daily-count/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/new-users-daily-count/description/) · [LeetCode 英文题面](https://leetcode.com/problems/new-users-daily-count/description/) | 源码：[SQL](./1107%20New%20Users%20Daily%20Count.sql)

## 题目描述

<p><code>Traffic</code>&nbsp;表：</p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| user_id       | int     |
| activity      | enum    |
| activity_date | date    |
+---------------+---------+
该表可能有重复的行。
activity 列是 ENUM 类型，可能取 ('login', 'logout', 'jobs', 'groups', 'homepage') 几个值之一。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出从今天起最多 <code>90</code> 天内，每个日期首次登录的用户数。假设今天是&nbsp;<strong>2019-06-30 </strong>。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Traffic 表：
+---------+----------+---------------+
| user_id | activity | activity_date |
+---------+----------+---------------+
| 1       | login    | 2019-05-01    |
| 1       | homepage | 2019-05-01    |
| 1       | logout   | 2019-05-01    |
| 2       | login    | 2019-06-21    |
| 2       | logout   | 2019-06-21    |
| 3       | login    | 2019-01-01    |
| 3       | jobs     | 2019-01-01    |
| 3       | logout   | 2019-01-01    |
| 4       | login    | 2019-06-21    |
| 4       | groups   | 2019-06-21    |
| 4       | logout   | 2019-06-21    |
| 5       | login    | 2019-03-01    |
| 5       | logout   | 2019-03-01    |
| 5       | login    | 2019-06-21    |
| 5       | logout   | 2019-06-21    |
+---------+----------+---------------+
<strong>输出：</strong>
+------------+-------------+
| login_date | user_count  |
+------------+-------------+
| 2019-05-01 | 1           |
| 2019-06-21 | 2           |
+------------+-------------+
<strong>解释：</strong>
请注意，我们只关心用户数非零的日期.
ID 为 5 的用户第一次登陆于 2019-03-01，因此他不算在 2019-06-21 的的统计内。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 「新用户」指该用户在 `Traffic` 中最早一次 `login`。窗口函数 `MIN(activity_date) OVER (PARTITION BY user_id)` 可在一行内得到每人的首次登录日，再筛出距 `2019-06-30` 不超过 $90$ 天的日期，按日 `COUNT(DISTINCT user_id)`。
>
> 先取首次登录再聚合，避免把同一用户日后的 login 重复计入某日。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A new user is defined by that user's earliest `login` in `Traffic`. `MIN(activity_date) OVER (PARTITION BY user_id)` yields each first login; keep dates within $90$ days of `2019-06-30` and `COUNT(DISTINCT user_id)` per day.
>
> Computing the first login before aggregating prevents later logins of the same user from being counted again.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Traffic 表并过滤 activity = login"]) --> A["窗口 MIN(activity_date) OVER(PARTITION BY user_id) 求首次登录日"]
    A --> B["过滤距 2019-06-30 不超过 90 天的首次登录日期"]
    B --> C["按 login_date 分组统计 COUNT(DISTINCT user_id)"]
    C --> Z(["输出每日新增登录用户数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1107 New Users Daily Count.sql](./1107%20New%20Users%20Daily%20Count.sql)

```sql
-- @desc see:https://leetcode.com/problems/new-users-daily-count/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            user_id,
            MIN(activity_date) OVER (PARTITION BY user_id) AS login_date
        FROM Traffic
        WHERE activity = 'login'
    )
SELECT login_date, COUNT(DISTINCT user_id) AS user_count
FROM T
WHERE DATEDIFF('2019-06-30', login_date) <= 90
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1107](https://leetcode.cn/problems/new-users-daily-count/description/) · [LeetCode #1107](https://leetcode.com/problems/new-users-daily-count/description/)。
