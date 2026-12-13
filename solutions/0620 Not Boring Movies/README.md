# [620. 有趣的电影 (Not Boring Movies)](https://leetcode.cn/problems/not-boring-movies/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/not-boring-movies/description/) · [LeetCode 英文题面](https://leetcode.com/problems/not-boring-movies/description/) | 源码：[SQL](./620%20Not%20Boring%20Movies.sql)

## 题目描述

<p>表：<code>cinema</code></p>

<pre>
+----------------+----------+
| Column Name    | Type     |
+----------------+----------+
| id             | int      |
| movie          | varchar  |
| description    | varchar  |
| rating         | float    |
+----------------+----------+
id 是该表的主键(具有唯一值的列)。
每行包含有关电影名称、类型和评级的信息。
评级为 [0,10] 范围内的小数点后 2 位浮点数。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出所有影片描述为&nbsp;<strong>非</strong>&nbsp;<code>boring</code>&nbsp;(不无聊)&nbsp;的并且<strong> id 为奇数&nbsp;</strong>的影片。</p>

<p>返回结果按&nbsp;<code>rating</code>&nbsp;<strong>降序排列</strong>。</p>

<p>结果格式如下示例。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
+---------+-----------+--------------+-----------+
|   id    | movie     |  description |  rating   |
+---------+-----------+--------------+-----------+
|   1     | War       |   great 3D   |   8.9     |
|   2     | Science   |   fiction    |   8.5     |
|   3     | irish     |   boring     |   6.2     |
|   4     | Ice song  |   Fantacy    |   8.6     |
|   5     | House card|   Interesting|   9.1     |
<strong>+---------+-----------+--------------+-----------+
输出：</strong>
+---------+-----------+--------------+-----------+
|   id    | movie     |  description |  rating   |
+---------+-----------+--------------+-----------+
|   5     | House card|   Interesting|   9.1     |
|   1     | War       |   great 3D   |   8.9     |
+---------+-----------+--------------+-----------+
<strong>解释：</strong>
我们有三部电影，它们的 id 是奇数:1、3 和 5。id = 3 的电影是 boring 的，所以我们不把它包括在答案中。
</pre>

## 解题思路（中文）

### 方法一：条件筛选 + 排序

> **思考**
>
> 筛选条件相互独立：描述不是 `boring`，且 `id` 为奇数，再按评分降序。
>
> `WHERE description != 'boring' AND id & 1 = 1` 一次过滤，`ORDER BY rating DESC` 即可。

我们可以使用 `WHERE` 子句筛选出 `description` 不为 `boring`，并且 `id` 为奇数的记录，然后使用 `ORDER BY` 子句对结果按照 `rating` 降序排序。

## Solution Explanation (English)

### Solution 1: Conditional Filtering + Sorting

> **Thinking**
>
> The filters are independent: description is not `boring`, and `id` is odd; then sort by rating.
>
> `WHERE description != 'boring' AND id & 1 = 1` plus `ORDER BY rating DESC` is the whole query.

We can use the `WHERE` clause to filter out the records where `description` is not `boring` and `id` is odd, and then use the `ORDER BY` clause to sort the result in descending order by `rating`.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Cinema 表"]) --> A["WHERE 过滤 description ≠ 'boring'"]
    A --> B["AND 过滤 id & 1 = 1 保留奇数号"]
    B --> C["按 rating 降序排列"]
    C --> Z(["输出满足条件的电影记录"])
```

## 代码实现 / Implementation

### SQL

> 源码：[620 Not Boring Movies.sql](./620%20Not%20Boring%20Movies.sql)

```sql
-- @desc see:https://leetcode.com/problems/not-boring-movies/description/

# Write your MySQL query statement below
SELECT *
FROM Cinema
WHERE description != 'boring' AND id & 1 = 1
ORDER BY 4 DESC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #620](https://leetcode.cn/problems/not-boring-movies/description/) · [LeetCode #620](https://leetcode.com/problems/not-boring-movies/description/)。
