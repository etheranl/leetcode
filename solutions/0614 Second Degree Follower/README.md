# [614. 二级关注者 (Second Degree Follower) 🔒](https://leetcode.cn/problems/second-degree-follower/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/second-degree-follower/description/) · [LeetCode 英文题面](https://leetcode.com/problems/second-degree-follower/description/) | 源码：[SQL](./614%20Second%20Degree%20Follower.sql)

## 题目描述

<p>表：<code>Follow</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| followee    | varchar |
| follower    | varchar |
+-------------+---------+
(followee, follower) 是该表的主键(具有唯一值的列的组合)。
该表的每一行表示关注者关注了社交网络上的被关注者。
不会有用户关注他们自己。
</pre>

<p>&nbsp;</p>

<p><strong>二级关注者</strong> 是指满足以下条件的用户:</p>

<ul>
	<li>关注至少一个用户，</li>
	<li>被至少一个用户关注。</li>
</ul>

<p>编写一个解决方案来报告 <strong>二级用户</strong> 及其关注者的数量。</p>

<p>返回按 <code>follower</code> <strong>字典序排序&nbsp;</strong>的结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>
Follow table:
+----------+----------+
| followee | follower |
+----------+----------+
| Alice    | Bob      |
| Bob      | Cena     |
| Bob      | Donald   |
| Donald   | Edward   |
+----------+----------+
<b>输出：</b>
+----------+-----+
| follower | num |
+----------+-----+
| Bob      | 2   |
| Donald   | 1   |
+----------+-----+
<b>解释：</b>
用户 Bob 有 2 个关注者。Bob 是二级关注者，因为他关注了 Alice，所以我们把他包括在结果表中。
用户 Donald 有 1 个关注者。Donald 是二级关注者，因为他关注了 Bob，所以我们把他包括在结果表中。
用户 Alice 有 1 个关注者。Alice 不是二级关注者，但是她不关注任何人，所以我们不把她包括在结果表中。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 二度关注者是「自己关注了某人、且自己也被关注」的人，直接扫单表无法同时看到两跳。
>
> 自连接 `f1.follower = f2.followee` 得到其关注列表，再按 `follower` 对 `followee` 去重计数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A second-degree follower follows someone and is also followed. One scan of the table cannot see both hops.
>
> Join `f1.follower = f2.followee` to list their followees, then `COUNT(DISTINCT followee)` per follower.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Follow 表"]) --> A["自连接 f1.follower = f2.followee 找二级关注"]
    A --> B["按 f1.follower 分组"]
    B --> C["统计去重关注者数 COUNT(DISTINCT f2.follower)"]
    C --> Z(["按 follower 升序输出及人数 num"])
```

## 代码实现 / Implementation

### SQL

> 源码：[614 Second Degree Follower.sql](./614%20Second%20Degree%20Follower.sql)

```sql
-- @desc see:https://leetcode.com/problems/second-degree-follower/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT f1.follower AS follower, f2.follower AS followee
        FROM Follow AS f1
        JOIN Follow AS f2 ON f1.follower = f2.followee
    )
SELECT follower, COUNT(DISTINCT followee) AS num
FROM T
GROUP BY 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #614](https://leetcode.cn/problems/second-degree-follower/description/) · [LeetCode #614](https://leetcode.com/problems/second-degree-follower/description/)。
