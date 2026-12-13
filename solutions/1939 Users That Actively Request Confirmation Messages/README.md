# [1939. 主动请求确认消息的用户 (Users That Actively Request Confirmation Messages) 🔒](https://leetcode.cn/problems/users-that-actively-request-confirmation-messages/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/users-that-actively-request-confirmation-messages/description/) · [LeetCode 英文题面](https://leetcode.com/problems/users-that-actively-request-confirmation-messages/description/) | 源码：[SQL](./1939%20Users%20That%20Actively%20Request%20Confirmation%20Messages.sql)

## 题目描述

<p>Table: <code>Signups</code></p>

<pre>+----------------+----------+
| Column Name    | Type     |
+----------------+----------+
| user_id        | int      |
| time_stamp     | datetime |
+----------------+----------+
user_id is the primary key for this table.
每行包含有关 ID 为 user_id 的用户的注册时间的信息。</pre>

<p>&nbsp;</p>

<p>Table: <code>Confirmations</code></p>

<pre>+----------------+----------+
| Column Name    | Type     |
+----------------+----------+
| user_id        | int      |
| time_stamp     | datetime |
| action         | ENUM     |
+----------------+----------+
(user_id, time_stamp) is the primary key for this table.
user_id is a foreign key with a reference to the Signups table.
action is an ENUM of the type ('confirmed', 'timeout')
此表的每一行都表示 ID 为 user_id 的用户在 time_stamp 请求了确认消息，并且该确认消息已被确认（'confirmed'）或已过期（'timeout'）。</pre>

<p>编写 SQL 查询以查找在 24 小时窗口内两次请求确认消息的用户的 ID。 两个正好相隔 24 小时的消息被认为是在窗口内。 该操作不会影响答案，只会影响请求时间。</p>

<p>以任意顺序返回结果表。</p>

<p>查询结果格式如下例：</p>

<pre>Signups table:
+---------+---------------------+
| user_id | time_stamp          |
+---------+---------------------+
| 3       | 2020-03-21 10:16:13 |
| 7       | 2020-01-04 13:57:59 |
| 2       | 2020-07-29 23:09:44 |
| 6       | 2020-12-09 10:39:37 |
+---------+---------------------+

Confirmations table:
+---------+---------------------+-----------+
| user_id | time_stamp          | action    |
+---------+---------------------+-----------+
| 3       | 2021-01-06 03:30:46 | timeout   |
| 3       | 2021-01-06 03:37:45 | timeout   |
| 7       | 2021-06-12 11:57:29 | confirmed |
| 7       | 2021-06-13 11:57:30 | confirmed |
| 2       | 2021-01-22 00:00:00 | confirmed |
| 2       | 2021-01-23 00:00:00 | timeout   |
| 6       | 2021-10-23 14:14:14 | confirmed |
| 6       | 2021-10-24 14:14:13 | timeout   |
+---------+---------------------+-----------+

Result table
+---------+
| user_id |
+---------+
| 2       |
| 3       |
| 6       |
+---------+
</pre>

<p>&nbsp;</p>

<p>用户 2 在彼此恰好 24 小时内请求了两条消息，因此我们将它们包括在内。 用户 3 在 6 分 59 秒内请求了两条消息，因此我们将它们包括在内。 用户 6 在 23 小时 59 分 59 秒内请求了两条消息，因此我们将它们包括在内。 用户 7 在 24 小时 1 秒内请求了两条消息，因此我们将它们从答案中排除。</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 活跃用户是存在两次确认时间差不超过 $24$ 小时。按用户排序再扫窗口可以，但用自连接更直接。
>
> 将 $\texttt{Confirmations}$ 按 $\texttt{user\_id}$ 自连接，限制 $c_1$ 早于 $c_2$ 且秒差不超过一天，对用户去重即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A user is active if two confirmation timestamps fall within $24$ hours. A self-join states that condition directly.
>
> Join $\texttt{Confirmations}$ to itself on $\texttt{user\_id}$ with $c_1$ earlier than $c_2$ and a second difference of at most one day, then take distinct users.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Confirmations 表"]) --> A["按 user_id 将 Confirmations 自连接为 c1 与 c2"]
    A --> B["限定 c1.time_stamp 小于 c2.time_stamp"]
    B --> C["过滤 TIMESTAMPDIFF 秒差 ≤ 86400 (24小时)"]
    C --> D["使用 DISTINCT 对 user_id 去重"]
    D --> Z(["输出活跃请求确认的用户 ID"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1939 Users That Actively Request Confirmation Messages.sql](./1939%20Users%20That%20Actively%20Request%20Confirmation%20Messages.sql)

```sql
-- @desc see:https://leetcode.com/problems/users-that-actively-request-confirmation-messages/description/

SELECT DISTINCT user_id
FROM Confirmations AS c1
JOIN Confirmations AS c2 USING (user_id)
WHERE
    c1.time_stamp < c2.time_stamp
    AND TIMESTAMPDIFF(SECOND, c1.time_stamp, c2.time_stamp) <= 24 * 60 * 60;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1939](https://leetcode.cn/problems/users-that-actively-request-confirmation-messages/description/) · [LeetCode #1939](https://leetcode.com/problems/users-that-actively-request-confirmation-messages/description/)。
