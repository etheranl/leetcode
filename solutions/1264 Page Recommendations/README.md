# [1264. 页面推荐 (Page Recommendations) 🔒](https://leetcode.cn/problems/page-recommendations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/page-recommendations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/page-recommendations/description/) | 源码：[SQL](./1264%20Page%20Recommendations.sql)

## 题目描述

<p>朋友关系列表：&nbsp;<code>Friendship</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| user1_id      | int     |
| user2_id      | int     |
+---------------+---------+
(user1_id, user2_id) 是这张表具有唯一值的列的组合。
这张表的每一行代表着 user1_id 和 user2_id 之间存在着朋友关系。
</pre>

<p>&nbsp;</p>

<p>喜欢列表：&nbsp;<code>Likes</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| user_id     | int     |
| page_id     | int     |
+-------------+---------+
(user_id, page_id) 是这张表具有唯一值的列的组合。
这张表的每一行代表着 user_id 喜欢 page_id。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，向<code>user_id</code> = 1 的用户，推荐其朋友们喜欢的页面。不要推荐该用户已经喜欢的页面。</p>

<p>以 <strong>任意顺序</strong> 返回结果，其中不应当包含重复项。</p>

<p>返回结果的格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Friendship table:
+----------+----------+
| user1_id | user2_id |
+----------+----------+
| 1        | 2        |
| 1        | 3        |
| 1        | 4        |
| 2        | 3        |
| 2        | 4        |
| 2        | 5        |
| 6        | 1        |
+----------+----------+
 
Likes table:
+---------+---------+
| user_id | page_id |
+---------+---------+
| 1       | 88      |
| 2       | 23      |
| 3       | 24      |
| 4       | 56      |
| 5       | 11      |
| 6       | 33      |
| 2       | 77      |
| 3       | 77      |
| 6       | 88      |
+---------+---------+

<strong>输出：</strong>
+------------------+
| recommended_page |
+------------------+
| 23               |
| 24               |
| 56               |
| 33               |
| 77               |
+------------------+
<strong>解释：</strong>
用户1 同 用户2, 3, 4, 6 是朋友关系。
推荐页面为： 页面23 来自于 用户2, 页面24 来自于 用户3, 页面56 来自于 用户3 以及 页面33 来自于 用户6。
页面77 同时被 用户2 和 用户3 推荐。
页面88 没有被推荐，因为 用户1 已经喜欢了它。</pre>

## 解题思路（中文）

### 方法一：合并 + 等值连接 + 子查询

> **思考**
>
> 推荐页是好友喜欢而自己未喜欢的页面。好友关系无向，先把与用户 $1$ 相连的两端并成好友表，再连接 $\textit{Likes}$，最后用子查询排除用户 $1$ 已喜欢的 $\textit{page\_id}$。

我们先查出所有与 `user_id = 1` 的用户是朋友的用户，记录在 `T` 表中，然后再查出所有在 `T` 表中的用户喜欢的页面，最后排除掉 `user_id = 1` 喜欢的页面即可。

## Solution Explanation (English)

### Solution 1: Union + Equi-Join + Subquery

> **Thinking**
>
> A recommendation is a page a friend likes that user $1$ does not. Friendship is undirected, so we union both ends incident to user $1$, join $\textit{Likes}$, and exclude $\textit{page\_id}$s already liked by user $1$.

First, we query all users who are friends with `user_id = 1` and record them in the `T` table. Then, we query all pages that users in the `T` table like, and finally exclude the pages that `user_id = 1` likes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Friendship 与 Likes 表"]) --> A["UNION 合并用户 1 的全部好友 T"]
    A --> B["T 按 user_id 等值连接 Likes"]
    B --> C["子查询查出用户 1 已喜欢的 page_id"]
    C --> D["WHERE NOT IN 排除用户 1 已喜欢页面"]
    D --> Z(["DISTINCT 输出 recommended_page"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1264 Page Recommendations.sql](./1264%20Page%20Recommendations.sql)

```sql
-- @desc see:https://leetcode.com/problems/page-recommendations/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT user1_id AS user_id FROM Friendship WHERE user2_id = 1
        UNION
        SELECT user2_id AS user_id FROM Friendship WHERE user1_id = 1
    )
SELECT DISTINCT page_id AS recommended_page
FROM T
JOIN Likes USING (user_id)
WHERE page_id NOT IN (SELECT page_id FROM Likes WHERE user_id = 1);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1264](https://leetcode.cn/problems/page-recommendations/description/) · [LeetCode #1264](https://leetcode.com/problems/page-recommendations/description/)。
