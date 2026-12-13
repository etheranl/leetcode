# [602. 好友申请 II ：谁有最多的好友 (Friend Requests II: Who Has the Most Friends)](https://leetcode.cn/problems/friend-requests-ii-who-has-the-most-friends/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/friend-requests-ii-who-has-the-most-friends/description/) · [LeetCode 英文题面](https://leetcode.com/problems/friend-requests-ii-who-has-the-most-friends/description/) | 源码：[SQL](./602%20Friend%20Requests%20II%20Who%20Has%20the%20Most%20Friends.sql)

## 题目描述

<p><code>RequestAccepted</code> 表：</p>

<div class="original__bRMd">
<div>
<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| requester_id   | int     |
| accepter_id    | int     |
| accept_date    | date    |
+----------------+---------+
(requester_id, accepter_id) 是这张表的主键(具有唯一值的列的组合)。
这张表包含发送好友请求的人的 ID ，接收好友请求的人的 ID ，以及好友请求通过的日期。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出拥有最多的好友的人和他拥有的好友数目。</p>

<p>生成的测试用例保证拥有最多好友数目的只有 1 个人。</p>

<p>查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
RequestAccepted 表：
+--------------+-------------+-------------+
| requester_id | accepter_id | accept_date |
+--------------+-------------+-------------+
| 1            | 2           | 2016/06/03  |
| 1            | 3           | 2016/06/08  |
| 2            | 3           | 2016/06/08  |
| 3            | 4           | 2016/06/09  |
+--------------+-------------+-------------+
<strong>输出：</strong>
+----+-----+
| id | num |
+----+-----+
| 3  | 3   |
+----+-----+
<strong>解释：</strong>
编号为 3 的人是编号为 1 ，2 和 4 的人的好友，所以他总共有 3 个好友，比其他人都多。</pre>

<p>&nbsp;</p>

<p><strong>进阶：</strong>在真实世界里，可能会有多个人拥有好友数相同且最多，你能找到所有这些人吗？</p>
</div>
</div>

## 解题思路（中文）

### 方法一：合并 + 分组

> **思考**
>
> 好友关系无向，表中只记录一次接受。若只按 `requester_id` 或只按 `accepter_id` 分组，会漏掉另一侧的度数。
>
> 将 `(requester, accepter)` 与对向再 `UNION ALL` 一次，每人作为起点出现的次数即好友数。再按人数降序取一行即可。

我们可以将 `requester_id` 和 `accepter_id` 两列合并成一列，表示每个人的好友关系。然后对合并后的结果进行分组统计，找出拥有最多好友的人和好友数目。

## Solution Explanation (English)

### Solution 1: Union All + Group By

> **Thinking**
>
> Friendship is undirected, but each acceptance is stored once. Grouping only requesters or only accepters undercounts the other side.
>
> `UNION ALL` both directions so each person appears as a source once per friend, then `GROUP BY` and take the maximum count.

We can merge the `requester_id` and `accepter_id` columns into a single column, representing each person's friend relationships. Then we group the merged result and count, finding the person with the most friends and the number of friends.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["RequestAccepted 表"]) --> A["UNION ALL 合并双向 (req, acc) 与 (acc, req)"]
    A --> B["按人 id 分组并统计 COUNT(1) AS num"]
    B --> C["按好友数 num 降序排列"]
    C --> Z(["LIMIT 1 输出好友最多者"])
```

## 代码实现 / Implementation

### SQL

> 源码：[602 Friend Requests II Who Has the Most Friends.sql](./602%20Friend%20Requests%20II%20Who%20Has%20the%20Most%20Friends.sql)

```sql
-- @desc see:https://leetcode.com/problems/friend-requests-ii-who-has-the-most-friends/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT requester_id, accepter_id FROM RequestAccepted
        UNION ALL
        SELECT accepter_id, requester_id FROM RequestAccepted
    )
SELECT requester_id AS id, COUNT(1) AS num
FROM T
GROUP BY 1
ORDER BY 2 DESC
LIMIT 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #602](https://leetcode.cn/problems/friend-requests-ii-who-has-the-most-friends/description/) · [LeetCode #602](https://leetcode.com/problems/friend-requests-ii-who-has-the-most-friends/description/)。
