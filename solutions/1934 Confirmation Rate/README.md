# [1934. 确认率 (Confirmation Rate)](https://leetcode.cn/problems/confirmation-rate/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/confirmation-rate/description/) · [LeetCode 英文题面](https://leetcode.com/problems/confirmation-rate/description/) | 源码：[SQL](./1934%20Confirmation%20Rate.sql)

## 题目描述

<p>表: <code>Signups</code></p>

<pre>
+----------------+----------+
| Column Name    | Type     |
+----------------+----------+
| user_id        | int      |
| time_stamp     | datetime |
+----------------+----------+
User_id是该表的主键。
每一行都包含ID为user_id的用户的注册时间信息。
</pre>

<p>&nbsp;</p>

<p>表: <code>Confirmations</code></p>

<pre>
+----------------+----------+
| Column Name    | Type     |
+----------------+----------+
| user_id        | int      |
| time_stamp     | datetime |
| action         | ENUM     |
+----------------+----------+
(user_id, time_stamp)是该表的主键。
user_id是一个引用到注册表的外键。
action是类型为('confirmed'， 'timeout')的ENUM
该表的每一行都表示ID为user_id的用户在time_stamp请求了一条确认消息，该确认消息要么被确认('confirmed')，要么被过期('timeout')。
</pre>

<p>&nbsp;</p>

<p>用户的 <strong>确认率</strong>&nbsp;是 <code>'confirmed'</code>&nbsp;消息的数量除以请求的确认消息的总数。没有请求任何确认消息的用户的确认率为&nbsp;<code>0</code> 。确认率四舍五入到 <strong>小数点后两位</strong> 。</p>

<p>编写一个SQL查询来查找每个用户的 确认率 。<br />
<br />
以 任意顺序&nbsp;返回结果表。<br />
<br />
查询结果格式如下所示。<br />
<br />
<strong>示例1:</strong></p>

<pre>
<b>输入：</b>
Signups 表:
+---------+---------------------+
| user_id | time_stamp          |
+---------+---------------------+
| 3       | 2020-03-21 10:16:13 |
| 7       | 2020-01-04 13:57:59 |
| 2       | 2020-07-29 23:09:44 |
| 6       | 2020-12-09 10:39:37 |
+---------+---------------------+
Confirmations 表:
+---------+---------------------+-----------+
| user_id | time_stamp          | action    |
+---------+---------------------+-----------+
| 3       | 2021-01-06 03:30:46 | timeout   |
| 3       | 2021-07-14 14:00:00 | timeout   |
| 7       | 2021-06-12 11:57:29 | confirmed |
| 7       | 2021-06-13 12:58:28 | confirmed |
| 7       | 2021-06-14 13:59:27 | confirmed |
| 2       | 2021-01-22 00:00:00 | confirmed |
| 2       | 2021-02-28 23:59:59 | timeout   |
+---------+---------------------+-----------+
<strong>输出:</strong> 
+---------+-------------------+
| user_id | confirmation_rate |
+---------+-------------------+
| 6       | 0.00              |
| 3       | 0.00              |
| 7       | 1.00              |
| 2       | 0.50              |
+---------+-------------------+
<strong>解释:
</strong>用户 6 没有请求任何确认消息。确认率为 0。
用户 3 进行了 2 次请求，都超时了。确认率为 0。
用户 7 提出了 3 个请求，所有请求都得到了确认。确认率为 1。
用户 2 做了 2 个请求，其中一个被确认，另一个超时。确认率为 1 / 2 = 0.5。</pre>

## 解题思路（中文）

### 方法一：左连接 + 分组统计

> **思考**
>
> 确认率是该用户 $\texttt{confirmed}$ 次数除以确认记录总数，无记录者应为 $0.00$。内连接会丢掉从未确认的注册用户。
>
> 因此以 $\texttt{Signups}$ 左连接 $\texttt{Confirmations}$，按 $\texttt{user\_id}$ 分组，用条件求和比上计数，空组由 $\texttt{IFNULL}$ 置零并保留两位小数。

我们可以使用左连接，将 `Signups` 表和 `Confirmations` 表按照 `user_id` 进行连接，然后使用 `GROUP BY` 对 `user_id` 进行分组统计。

## Solution Explanation (English)

### Solution 1: Left Join + Grouping

> **Thinking**
>
> The rate is confirmed actions over all confirmation rows; users with no rows must show $0.00$. An inner join would drop those signups.
>
> Left-join $\texttt{Confirmations}$ onto $\texttt{Signups}$, group by $\texttt{user\_id}$, and take a conditional sum over the count, filling nulls with $\texttt{IFNULL}$ and rounding to two decimals.

We can use a left join to join the `Signups` table and the `Confirmations` table on `user_id`, and then use `GROUP BY` to group by `user_id` for aggregation.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Signups 与 Confirmations 表"]) --> A["Signups 按 user_id LEFT JOIN Confirmations"]
    A --> B["按 user_id 分组统计记录"]
    B --> C["计算确认数 SUM(action='confirmed') 除以总次数 COUNT(1)"]
    C --> D["用 IFNULL 将无记录用户置 0，ROUND 保留两位小数"]
    D --> Z(["输出 user_id 与 confirmation_rate"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1934 Confirmation Rate.sql](./1934%20Confirmation%20Rate.sql)

```sql
-- @desc see:https://leetcode.com/problems/confirmation-rate/description/

# Write your MySQL query statement below
SELECT
    user_id,
    ROUND(IFNULL(SUM(action = 'confirmed') / COUNT(1), 0), 2) AS confirmation_rate
FROM SignUps
LEFT JOIN Confirmations USING (user_id)
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1934](https://leetcode.cn/problems/confirmation-rate/description/) · [LeetCode #1934](https://leetcode.com/problems/confirmation-rate/description/)。
