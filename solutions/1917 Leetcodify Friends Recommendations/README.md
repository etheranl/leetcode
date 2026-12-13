# [1917. Leetcodify 好友推荐 (Leetcodify Friends Recommendations) 🔒](https://leetcode.cn/problems/leetcodify-friends-recommendations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/leetcodify-friends-recommendations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/leetcodify-friends-recommendations/description/) | 源码：[SQL](./1917%20Leetcodify%20Friends%20Recommendations.sql)

## 题目描述

<p>表： <code>Listens</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| user_id     | int     |
| song_id     | int     |
| day         | date    |
+-------------+---------+
这个表没有主键，可能存在重复项。
表中的每一行表示用户 user_id 在 day 这一天收听的歌曲 song_id。
</pre>

<p>&nbsp;</p>

<p>表： <code>Friendship</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| user1_id      | int     |
| user2_id      | int     |
+---------------+---------+
(user1_id, user2_id) 是这个表的主键。
表中的每一行表示 user1_id 和 user2_id 是好友。
注意，user1_id &lt; user2_id。
</pre>

<p>&nbsp;</p>

<p>写出 SQL 语句，为 Leetcodify 用户推荐好友。我们将符合下列条件的用户 <code>x</code> 推荐给用户 <code>y</code> ：</p>

<ul>
	<li>用户 <code>x</code> 和 <code>y</code> 不是好友，且</li>
	<li>用户 <code>x</code> 和 <code>y</code> 在<strong>同一天</strong>收听了相同的三首或更多不同歌曲。</li>
</ul>

<p>注意，好友推荐是<strong>单向</strong>的，这意味着如果用户 <code>x</code> 和用户 <code>y</code> 需要互相推荐给对方，结果表需要将用户 <code>x</code> 推荐给用户 <code>y</code> 并将用户 <code>y</code> 推荐给用户 <code>x</code>。另外，结果表不得出现重复项（即，用户 <code>y</code> 不可多次推荐给用户 <code>x</code> ）。</p>

<p>按<strong>任意顺序</strong>返回结果表。</p>

<p>查询格式如下示例所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Listens 表：
+---------+---------+------------+
| user_id | song_id | day        |
+---------+---------+------------+
| 1       | 10      | 2021-03-15 |
| 1       | 11      | 2021-03-15 |
| 1       | 12      | 2021-03-15 |
| 2       | 10      | 2021-03-15 |
| 2       | 11      | 2021-03-15 |
| 2       | 12      | 2021-03-15 |
| 3       | 10      | 2021-03-15 |
| 3       | 11      | 2021-03-15 |
| 3       | 12      | 2021-03-15 |
| 4       | 10      | 2021-03-15 |
| 4       | 11      | 2021-03-15 |
| 4       | 13      | 2021-03-15 |
| 5       | 10      | 2021-03-16 |
| 5       | 11      | 2021-03-16 |
| 5       | 12      | 2021-03-16 |
+---------+---------+------------+
Friendship 表：
+----------+----------+
| user1_id | user2_id |
+----------+----------+
| 1        | 2        |
+----------+----------+
<strong>输出：</strong>
+---------+----------------+
| user_id | recommended_id |
+---------+----------------+
| 1       | 3              |
| 2       | 3              |
| 3       | 1              |
| 3       | 2              |
+---------+----------------+
<strong>解释</strong>
用户 1 和 2 在同一天收听了歌曲 10、11 和 12，但他们已经是好友了。
用户 1 和 3 在同一天收听了歌曲 10、11 和 12。由于他们不是好友，所以我们给他们互相推荐为好友。
用户 1 和 4 没有收听三首相同的歌曲。
用户 1 和 5 收听了歌曲 10、11 和 12，但不是在同一天收听的。

类似地，我们可以发现用户 2 和 3 在同一天收听了歌曲 10、11 和 12，且他们不是好友，所以我们给他们互相推荐为好友。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 推荐条件是「同一天至少三首相同的歌」且尚非好友。 $\texttt{Friendship}$ 无向，而 $\texttt{Listens}$ 按用户记录，直接连接会漏掉反向边。
>
> 先把好友关系展开成有序对并集，再自连接 $\texttt{Listens}$，要求同一天、同一首歌、不同用户，并用 $\texttt{NOT EXISTS}$ 排除已是好友的对。
>
> 按天与用户对分组，对歌曲去重计数，不少于 $3$ 即输出。 $\texttt{DISTINCT}$ 避免同一对在多天重复出现。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A recommendation needs at least three shared songs on the same day and no existing friendship. Friendship is undirected, so a one-way table would miss the reverse edge.
>
> We union both directions of $\texttt{Friendship}$, self-join $\texttt{Listens}$ on day and song with distinct users, and reject pairs that already appear as friends.
>
> Grouping by day and user pair, counting distinct songs, and keeping those with count at least $3$ produces the recommendations; $\texttt{DISTINCT}$ collapses repeats across days.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Listens 与 Friendship 表"]) --> A["将 Friendship 与反向边 UNION 得双向好友表 T"]
    A --> B["自连接 Listens l1 与 l2 匹配同天同歌的不同用户"]
    B --> C["用 NOT EXISTS 排除 T 中已是好友的对"]
    C --> D["按日期与用户对分组，HAVING COUNT(DISTINCT song_id) ≥ 3"]
    D --> Z(["用 DISTINCT 去重输出推荐好友对"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1917 Leetcodify Friends Recommendations.sql](./1917%20Leetcodify%20Friends%20Recommendations.sql)

```sql
-- @desc see:https://leetcode.com/problems/leetcodify-friends-recommendations/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT user1_id, user2_id FROM Friendship
        UNION
        SELECT user2_id AS user1_id, user1_id AS user2_id FROM Friendship
    )
SELECT DISTINCT l1.user_id, l2.user_id AS recommended_id
FROM
    Listens AS l1,
    Listens AS l2
WHERE
    l1.day = l2.day
    AND l1.song_id = l2.song_id
    AND l1.user_id != l2.user_id
    AND NOT EXISTS (
        SELECT 1
        FROM T AS t
        WHERE l1.user_id = t.user1_id AND l2.user_id = t.user2_id
    )
GROUP BY l1.day, l1.user_id, l2.user_id
HAVING COUNT(DISTINCT l1.song_id) >= 3;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1917](https://leetcode.cn/problems/leetcodify-friends-recommendations/description/) · [LeetCode #1917](https://leetcode.com/problems/leetcodify-friends-recommendations/description/)。
