# [1951. 查询具有最多共同关注者的所有两两结对组 (All the Pairs With the Maximum Number of Common Followers) 🔒](https://leetcode.cn/problems/all-the-pairs-with-the-maximum-number-of-common-followers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/all-the-pairs-with-the-maximum-number-of-common-followers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-the-pairs-with-the-maximum-number-of-common-followers/description/) | 源码：[SQL](./1951%20All%20the%20Pairs%20With%20the%20Maximum%20Number%20of%20Common%20Followers.sql)

## 题目描述

<p>表: <code>Relations</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| user_id     | int  |
| follower_id | int  |
+-------------+------+
(user_id, follower_id) 是这个表的主键.
这个表的每一行，表示这个user_id的用户和他的关注者，关注者的id 就是本表的 user_id.
</pre>

<p>&nbsp;</p>

<p>写出一个查询语句，找到具有最多共同关注者的所有两两结对组。换句话说，如果有两个用户的共同关注者是最大的，我们应该返回所有具有此最大值的两两结对组</p>

<p>结果返回表，每一行应该包含<code>user1_id</code>和&nbsp;<code>user2_id，</code>其中<code>user1_id &lt; user2_id</code>.</p>

<p>返回结果&nbsp;<strong>不要求顺序</strong>&nbsp;。</p>

<p>查询结果格式如下例：</p>

<p>&nbsp;</p>

<pre>
Relations 表:
+---------+-------------+
| user_id | follower_id |
+---------+-------------+
| 1       | 3           |
| 2       | 3           |
| 7       | 3           |
| 1       | 4           |
| 2       | 4           |
| 7       | 4           |
| 1       | 5           |
| 2       | 6           |
| 7       | 5           |
+---------+-------------+

Result 表:
+----------+----------+
| user1_id | user2_id |
+----------+----------+
| 1        | 7        |
+----------+----------+

用户1 和用户 2 有2个共同的关注者（3和4）。
用户1 和用户 7 有3个共同的关注者（3，4和5）。
用户2 和用户7 有2个共同的关注者（3和4）。
既然两两结对的所有组队的最大共同关注者的数值是3，所以，我们应该返回所有拥有3个共同关注者的两两组队，这就是仅有的一对(1, 7).
我们返回的是(1, 7).，而不是(7, 1).
注意，我们没有关于用户3，4，5的任何关注者信息，我们认为他们有0个关注者。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两两用户的共同关注者数量取最大后输出所有并列者。若在应用层枚举用户对，连接次数过多。
>
> 将 $\texttt{Relations}$ 按 $\textit{follower\_id}$ 自连接，限制 $\textit{user}_1<\textit{user}_2$，按用户对计数，再用窗口函数按计数降序排名，取名为 $1$ 的行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need every user pair that attains the maximum number of shared followers. Enumerating pairs outside SQL is unnecessary.
>
> Self-join $\texttt{Relations}$ on $\textit{follower\_id}$ with $\textit{user}_1<\textit{user}_2$, count per pair, rank by that count descending, and keep rank $1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Relations 表"]) --> A["按 follower_id 自连接且限制 r1.user_id 小于 r2.user_id"]
    A --> B["按两两用户对 (user1_id, user2_id) 分组统计共同关注数"]
    B --> C["窗口函数 RANK() OVER (ORDER BY COUNT(1) DESC) 计算排名 rk"]
    C --> D["外层筛选 WHERE rk = 1"]
    D --> Z(["输出共同关注者最多的所有用户对"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1951 All the Pairs With the Maximum Number of Common Followers.sql](./1951%20All%20the%20Pairs%20With%20the%20Maximum%20Number%20of%20Common%20Followers.sql)

```sql
-- @desc see:https://leetcode.com/problems/all-the-pairs-with-the-maximum-number-of-common-followers/description/

# Write your MySQL query statement below
WITH
    t AS (
        SELECT
            r1.user_id AS user1_id,
            r2.user_id AS user2_id,
            RANK() OVER (ORDER BY COUNT(1) DESC) AS rk
        FROM Relations AS r1
        JOIN Relations AS r2 ON r1.follower_id = r2.follower_id AND r1.user_id < r2.user_id
        GROUP BY r1.user_id, r2.user_id
    )
SELECT
    user1_id,
    user2_id
FROM t
WHERE rk = 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1951](https://leetcode.cn/problems/all-the-pairs-with-the-maximum-number-of-common-followers/description/) · [LeetCode #1951](https://leetcode.com/problems/all-the-pairs-with-the-maximum-number-of-common-followers/description/)。
