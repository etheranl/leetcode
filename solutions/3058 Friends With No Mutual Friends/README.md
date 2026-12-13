# [3058. 没有共同朋友的朋友 (Friends With No Mutual Friends) 🔒](https://leetcode.cn/problems/friends-with-no-mutual-friends/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/friends-with-no-mutual-friends/description/) · [LeetCode 英文题面](https://leetcode.com/problems/friends-with-no-mutual-friends/description/) | 源码：[SQL](./3058%20Friends%20With%20No%20Mutual%20Friends.sql)

## 题目描述

<p>表：<code>Friends</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| user_id1    | int  |
| user_id2    | int  |
+-------------+------+
(user_id1, user_id2) 是这张表的主键（有不同值的列组合）。
每一行包含 user id1, user id2，两人都是朋友。
</pre>

<p>编写一个解决方案来找到彼此是朋友但 <strong>没有共同 </strong>朋友的 <strong>所有用户对</strong>。</p>

<p>以&nbsp;<code>user_id1,</code> <code>user_id2</code><em>&nbsp;<strong>升序</strong> </em>返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Friends 表：
+----------+----------+
| user_id1 | user_id2 | 
+----------+----------+
| 1        | 2        | 
| 2        | 3        | 
| 2        | 4        | 
| 1        | 5        | 
| 6        | 7        | 
| 3        | 4        | 
| 2        | 5        | 
| 8        | 9        | 
+----------+----------+
<strong>输出：</strong>
+----------+----------+
| user_id1 | user_id2 | 
+----------+----------+
| 6        | 7        | 
| 8        | 9        | 
+----------+----------+
<strong>解释：</strong> 
- 用户 1 和 2 是彼此的好友，但他们有一个用户 ID 为 5 的共同好友，因此结果不包含这一对。
- 用户 2 和 3 是朋友，他们有一个用户 ID 为 4 的共同好友，因此排除，类似地，对于具有用户 ID 为 3 的共同朋友的用户 2 和 4，也因此不包括在内。
- 用户 1 和 5 是彼此的好友，但他们有一个用户 ID 为 2 的共同好友，所以结果不包含这一对。
- 用户 6 和 7，与用户 8 和 9 一样，是彼此的好友，同时他们没有共同的好友，因此包含在结果中。
- 用户 3 和 4 是彼此的朋友，但他们有用户 ID 为 2 的共同好友，与用户 2 和 5 有用户 ID 为 1 的共同好友一样，因此被排除。
输出表以 user_id1 升序排列。</pre>

## 解题思路（中文）

### 方法一：子查询

> **思考**
>
> 无向好友对中，若两人没有共同好友则保留。关系只存一次，需先补成双向。
>
> 在双向表上按中间人自连接，得到所有「经一人两两相邻」的点对，即共同好友对。原表中不在该集合里的边即为答案。
>
> 拼出无向边的两个方向，自连接后用成员关系过滤原表。

我们先把所有的朋友关系都列出来，记录在 `T` 表中。然后再找出 没有共同朋友的朋友 🔒 对。

接下来，我们可以使用子查询来找出没有共同朋友的朋友 🔒 对，即这个朋友对不属于其他某个人的朋友。

## Solution Explanation (English)

### Solution 1: Subquery

> **Thinking**
>
> Keep an undirected friendship when the two users share no friend. The table stores each edge once, so we first add the reverse edges.
>
> A self-join on the middle user lists every pair that shares a neighbor. Edges of the original table outside that set are the answer.
>
> Concatenate both directions, self-join, and filter the original pairs by membership.

First, we list all the friend relationships and record them in table `T`. Then we find the pairs of friends who do not have common friends.

Next, we can use a subquery to find pairs of friends who do not have common friends, i.e., this pair of friends does not belong to any other person's friends.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Friends 表"]) --> A["UNION ALL 构造双向好友关系表 T"]
    A --> B["T 自连接按中间好友 t1.user_id2 = t2.user_id2"]
    B --> C["得到存在共同好友的所有点对子查询集合"]
    C --> D["原表过滤 (user_id1, user_id2) NOT IN 该集合"]
    D --> Z(["按 user_id1, user_id2 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3058 Friends With No Mutual Friends.sql](./3058%20Friends%20With%20No%20Mutual%20Friends.sql)

```sql
-- @desc see:https://leetcode.com/problems/friends-with-no-mutual-friends/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT user_id1, user_id2 FROM Friends
        UNION ALL
        SELECT user_id2, user_id1 FROM Friends
    )
SELECT user_id1, user_id2
FROM Friends
WHERE
    (user_id1, user_id2) NOT IN (
        SELECT t1.user_id1, t2.user_id1
        FROM T AS t1
        JOIN T AS t2 ON t1.user_id2 = t2.user_id2
    )
ORDER BY 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3058](https://leetcode.cn/problems/friends-with-no-mutual-friends/description/) · [LeetCode #3058](https://leetcode.com/problems/friends-with-no-mutual-friends/description/)。
