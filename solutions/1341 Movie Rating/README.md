# [1341. 电影评分 (Movie Rating)](https://leetcode.cn/problems/movie-rating/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/movie-rating/description/) · [LeetCode 英文题面](https://leetcode.com/problems/movie-rating/description/) | 源码：[SQL](./1341%20Movie%20Rating.sql)

## 题目描述

<p>表：<code>Movies</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| movie_id      | int     |
| title         | varchar |
+---------------+---------+
movie_id 是这个表的主键(具有唯一值的列)。
title 是电影的名字。
每部电影都有一个唯一的 title。</pre>

<p>表：<code>Users</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| user_id       | int     |
| name          | varchar |
+---------------+---------+
user_id 是表的主键(具有唯一值的列)。
'name' 列具有唯一值。</pre>

<p>表：<code>MovieRating</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| movie_id      | int     |
| user_id       | int     |
| rating        | int     |
| created_at    | date    |
+---------------+---------+
(movie_id, user_id) 是这个表的主键(具有唯一值的列的组合)。
这个表包含用户在其评论中对电影的评分 rating 。
created_at 是用户的点评日期。 
</pre>

<p>&nbsp;</p>

<p>请你编写一个解决方案：</p>

<ul>
	<li>查找评论电影数量最多的用户名。如果出现平局，返回字典序较小的用户名。</li>
	<li>查找在 <code>February 2020</code><strong> 平均评分最高</strong> 的电影名称。如果出现平局，返回字典序较小的电影名称。</li>
</ul>

<p><strong>字典序</strong> ，即按字母在字典中出现顺序对字符串排序，字典序较小则意味着排序靠前。</p>

<p>返回结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Movies 表：
+-------------+--------------+
| movie_id    |  title       |
+-------------+--------------+
| 1           | Avengers     |
| 2           | Frozen 2     |
| 3           | Joker        |
+-------------+--------------+
Users 表：
+-------------+--------------+
| user_id     |  name        |
+-------------+--------------+
| 1           | Daniel       |
| 2           | Monica       |
| 3           | Maria        |
| 4           | James        |
+-------------+--------------+
MovieRating 表：
+-------------+--------------+--------------+-------------+
| movie_id    | user_id      | rating       | created_at  |
+-------------+--------------+--------------+-------------+
| 1           | 1            | 3            | 2020-01-12  |
| 1           | 2            | 4            | 2020-02-11  |
| 1           | 3            | 2            | 2020-02-12  |
| 1           | 4            | 1            | 2020-01-01  |
| 2           | 1            | 5            | 2020-02-17  | 
| 2           | 2            | 2            | 2020-02-01  | 
| 2           | 3            | 2            | 2020-03-01  |
| 3           | 1            | 3            | 2020-02-22  | 
| 3           | 2            | 4            | 2020-02-25  | 
+-------------+--------------+--------------+-------------+
<strong>输出：</strong>
Result 表：
+--------------+
| results      |
+--------------+
| Daniel       |
| Frozen 2     |
+--------------+
<strong>解释：</strong>
Daniel 和 Monica 都点评了 3 部电影（"Avengers", "Frozen 2" 和 "Joker"） 但是 Daniel 字典序比较小。
Frozen 2 和 Joker 在 2 月的评分都是 3.5，但是 Frozen 2 的字典序比较小。
</pre>

## 解题思路（中文）

### 方法一：Union all

> **思考**
>
> 两问结果竖着拼成一列：评分数最多的用户名（并列取字典序最小），以及 $2020$ 年 $2$ 月均分最高的电影名（并列同样取最小）。分别 $\textit{JOIN}$ 后 $\textit{GROUP BY}$、排序并 $\textit{LIMIT}\,1$，再用 $\textit{UNION ALL}$ 上下拼接。

分别查询两个结果，然后使用 `union all` 合并结果集。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Two scalars stacked as one column: the user with the most ratings (lexicographically smallest on a tie) and the February $2020$ movie with the highest average (same tie-break). Each side is a join, group, order, and $\textit{LIMIT}\,1$; $\textit{UNION ALL}$ concatenates them.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Movies、Users、MovieRating 表"]) --> A["子查询 1: 连接 Users 并按人分组统计评分数"]
    A --> B["按次数降序、用户名升序取 LIMIT 1"]
    S --> C["子查询 2: 过滤 2020-02 记录并连接 Movies"]
    C --> D["按均值降序、片名升序取 LIMIT 1"]
    B --> E["使用 UNION ALL 合并两行结果"]
    D --> E
    E --> Z(["返回用户名与电影名"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1341 Movie Rating.sql](./1341%20Movie%20Rating.sql)

```sql
-- @desc see:https://leetcode.com/problems/movie-rating/description/

# Write your MySQL query statement below
(
    SELECT name AS results
    FROM Users
    JOIN MovieRating USING (user_id)
    GROUP BY user_id
    ORDER BY COUNT(1) DESC, name
    LIMIT 1
)
UNION ALL
(
    SELECT title
    FROM MovieRating
    JOIN Movies USING (movie_id)
    WHERE DATE_FORMAT(created_at, '%Y-%m') = '2020-02'
    GROUP BY movie_id
    ORDER BY AVG(rating) DESC, title
    LIMIT 1
);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1341](https://leetcode.cn/problems/movie-rating/description/) · [LeetCode #1341](https://leetcode.com/problems/movie-rating/description/)。
