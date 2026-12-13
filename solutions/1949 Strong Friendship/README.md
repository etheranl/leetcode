# [1949. 坚定的友谊 (Strong Friendship) 🔒](https://leetcode.cn/problems/strong-friendship/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/strong-friendship/description/) · [LeetCode 英文题面](https://leetcode.com/problems/strong-friendship/description/) | 源码：[SQL](./1949%20Strong%20Friendship.sql)

## 题目描述

<p>表名: <code>Friendship</code></p>

<pre>
+-------------+------+
| 列名         | 类型 |
+-------------+------+
| user1_id    | int  |
| user2_id    | int  |
+-------------+------+
(user1_id, user2_id) 是这个表的主键（具有唯一值的列的组合）。
这张表的每一行都表示用户 user1_id 和 user2_id 是朋友。
请注意，user1_id &lt; user2_id。
</pre>

<p>&nbsp;</p>

<p>如果 <code>x</code>&nbsp; 和&nbsp;<code>y</code>&nbsp;为&nbsp;<strong>朋友&nbsp;</strong>且他们&nbsp;<strong>至少&nbsp;</strong>有三个共同的朋友 ，那么&nbsp;<code>x</code> 和&nbsp;<code>y</code> 之间的友谊就是&nbsp;<strong>坚定的</strong>。</p>

<p>写一个解决方案来找到所有的&nbsp;<strong>坚定的友谊</strong>。</p>

<p>注意，结果表不应该包含重复的行，并且 <code>user1_id &lt; user2_id</code>。</p>

<p>以&nbsp;<strong>任何顺序&nbsp;</strong>返回结果表。</p>

<p>返回结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> 
Friendship table:
+----------+----------+
| user1_id | user2_id |
+----------+----------+
| 1        | 2        |
| 1        | 3        |
| 2        | 3        |
| 1        | 4        |
| 2        | 4        |
| 1        | 5        |
| 2        | 5        |
| 1        | 7        |
| 3        | 7        |
| 1        | 6        |
| 3        | 6        |
| 2        | 6        |
+----------+----------+
<strong>输出:</strong> 
+----------+----------+---------------+
| user1_id | user2_id | common_friend |
+----------+----------+---------------+
| 1        | 2        | 4             |
| 1        | 3        | 3             |
+----------+----------+---------------+
<strong>解释:</strong> 
用户 1 和 2 有 4 个共同的朋友（3，4，5，和 6）。
用户 1 和 3 有 3 个共同的朋友（2，6，和 7）。
但这里不包括用户 2 和 3 的友谊，因为他们只有两个共同的朋友（1 和 6）。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 强好友是彼此为好友且至少有三名共同好友。 $\texttt{Friendship}$ 无向，单向存表会漏掉反向邻居。
>
> 先把边展开为双向，再三次自连接：沿 $u\to v$、 $v\to w$、 $u\to w$ 形成三角形，并限制 $u<v$ 以免重复。
>
> 按好友对计数公共邻居，不少于 $3$ 即输出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A strong pair are friends who share at least three common friends. The table is undirected, so we need both orientations.
>
> Union the reverse edges, then join three copies so $u\to v$, $v\to w$, and $u\to w$ form a triangle, keeping $u<v$ to avoid duplicates.
>
> Count common neighbors per pair and keep those with count at least $3$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Friendship 表"]) --> A["UNION ALL 展开为双向好友关系表 t"]
    A --> B["三次自连接 t1, t2, t3 构成 u-v-w 三角形 (u 小于 v)"]
    B --> C["按好友对 (t1.user1_id, t1.user2_id) 分组"]
    C --> D["筛选共同好友数 HAVING COUNT(1) ≥ 3"]
    D --> Z(["输出坚定好友对及共同好友数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1949 Strong Friendship.sql](./1949%20Strong%20Friendship.sql)

```sql
-- @desc see:https://leetcode.com/problems/strong-friendship/description/

# Write your MySQL query statement below
WITH
    t AS (
        SELECT *
        FROM Friendship
        UNION ALL
        SELECT
            user2_id,
            user1_id
        FROM Friendship
    )
SELECT
    t1.user1_id,
    t1.user2_id,
    COUNT(1) AS common_friend
FROM t AS t1
JOIN t AS t2 ON t1.user2_id = t2.user1_id
JOIN t AS t3 ON t1.user1_id = t3.user1_id
WHERE t3.user2_id = t2.user2_id AND t1.user1_id < t1.user2_id
GROUP BY t1.user1_id, t1.user2_id
HAVING COUNT(1) >= 3;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1949](https://leetcode.cn/problems/strong-friendship/description/) · [LeetCode #1949](https://leetcode.com/problems/strong-friendship/description/)。
