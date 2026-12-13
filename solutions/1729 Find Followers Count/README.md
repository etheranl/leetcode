# [1729. 求关注者的数量 (Find Followers Count)](https://leetcode.cn/problems/find-followers-count/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-followers-count/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-followers-count/description/) | 源码：[SQL](./1729%20Find%20Followers%20Count.sql)

## 题目描述

<p>表：&nbsp;<code>Followers</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| user_id     | int  |
| follower_id | int  |
+-------------+------+
(user_id, follower_id) 是这个表的主键（具有唯一值的列的组合）。
该表包含一个关注关系中关注者和用户的编号，其中关注者关注用户。</pre>

<p>&nbsp;</p>

<p>编写解决方案，对于每一个用户，返回该用户的关注者数量。</p>

<p>按&nbsp;<code>user_id</code>&nbsp;的顺序返回结果表。</p>

<p>查询结果的格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Followers 表：
+---------+-------------+
| user_id | follower_id |
+---------+-------------+
| 0       | 1           |
| 1       | 0           |
| 2       | 0           |
| 2       | 1           |
+---------+-------------+
<strong>输出：</strong>
+---------+----------------+
| user_id | followers_count|
+---------+----------------+
| 0       | 1              |
| 1       | 1              |
| 2       | 2              |
+---------+----------------+
<strong>解释：</strong>
0 的关注者有 {1}
1 的关注者有 {0}
2 的关注者有 {0,1}</pre>

## 解题思路（中文）

### 方法一：分组统计

> **思考**
>
> 每行是一条关注关系，要按用户统计粉丝数并按 $\textit{user\_id}$ 排序。
>
> 对 $\textit{Followers}$ 按 $\textit{user\_id}$ 分组， $\textit{COUNT}$ 即粉丝数，再按第一列排序。

我们可以直接对 $\textit{Followers}$ 表按照 $\textit{user\_id}$ 进行分组，然后使用 $\textit{COUNT}$ 函数统计每个用户的关注者数量即可。

## Solution Explanation (English)

### Solution 1: Grouping and Aggregation

> **Thinking**
>
> Each row is a follow edge. We need follower counts per user, ordered by $\textit{user\_id}$.
>
> Group $\textit{Followers}$ by $\textit{user\_id}$, $\textit{COUNT}$ the rows, and order by the first column.

We can directly group the $\textit{Followers}$ table by $\textit{user\_id}$, and use the $\textit{COUNT}$ function to count the number of followers for each user.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Followers 关注关系表"]) --> A["按 user_id 执行 GROUP BY 分组"]
    A --> B["用 COUNT(1) 统计每组的关注者数量 followers_count"]
    B --> C["按 user_id 执行 ORDER BY 升序排序"]
    C --> Z(["输出每位用户的关注者数量"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1729 Find Followers Count.sql](./1729%20Find%20Followers%20Count.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-followers-count/description/

# Write your MySQL query statement below
SELECT user_id, COUNT(1) AS followers_count
FROM Followers
GROUP BY 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1729](https://leetcode.cn/problems/find-followers-count/description/) · [LeetCode #1729](https://leetcode.com/problems/find-followers-count/description/)。
