# [1355. 活动参与者 (Activity Participants) 🔒](https://leetcode.cn/problems/activity-participants/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/activity-participants/description/) · [LeetCode 英文题面](https://leetcode.com/problems/activity-participants/description/) | 源码：[SQL](./1355%20Activity%20Participants.sql)

## 题目描述

<p>表: <code>Friends</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| name          | varchar |
| activity      | varchar |
+---------------+---------+
id 是朋友的 id，并且在 SQL 中，是该表的主键
name 是朋友的名字
activity 是朋友参加的活动的名字
</pre>

<p>&nbsp;</p>

<p>表: <code>Activities</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| name          | varchar |
+---------------+---------+
在 SQL 中，id 是该表的主键
name 是活动的名字
</pre>

<p>&nbsp;</p>

<p>找出那些既没有最多，也没有最少参与者的活动的名字。</p>

<p><code>Activities</code> 表中的任意活动都有在&nbsp;<code>Friends</code> 中参与过。</p>

<p>可以以 <strong>任何顺序</strong> 返回结果。</p>

<p>下面是返回结果格式的例子。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Friends 表:
+------+--------------+---------------+
| id   | name         | activity      |
+------+--------------+---------------+
| 1    | Jonathan D.  | Eating        |
| 2    | Jade W.      | Singing       |
| 3    | Victor J.    | Singing       |
| 4    | Elvis Q.     | Eating        |
| 5    | Daniel A.    | Eating        |
| 6    | Bob B.       | Horse Riding  |
+------+--------------+---------------+
Activities 表:
+------+--------------+
| id   | name         |
+------+--------------+
| 1    | Eating       |
| 2    | Singing      |
| 3    | Horse Riding |
+------+--------------+
<strong>输出：</strong>
+--------------+
| activity     |
+--------------+
| Singing      |
+--------------+
<strong>解释：</strong>
Eating 活动有三个人参加, 是最多人参加的活动 (Jonathan D. , Elvis Q. and Daniel A.)
Horse Riding 活动有一个人参加, 是最少人参加的活动 (Bob B.)
Singing 活动有两个人参加 (Victor J. and Jade W.)</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 找出参加人数既不是最多也不是最少的活动。先按活动分组计数，再与全局最小、最大人数比较，留下严格介于两者之间的活动名。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Activities whose participant count is neither the maximum nor the minimum. Count friends per activity, then keep names whose count is strictly between the global min and max.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Friends 活动参与表"]) --> A["CTE t 按 activity 分组统计参与人数 cnt"]
    A --> B["求子查询全局最小人数 MIN(cnt) 与最大人数 MAX(cnt)"]
    B --> C["筛选 cnt 严格介于 MIN(cnt) 与 MAX(cnt) 的活动"]
    C --> Z(["输出中间活动名称"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1355 Activity Participants.sql](./1355%20Activity%20Participants.sql)

```sql
-- @desc see:https://leetcode.com/problems/activity-participants/description/

# Write your MySQL query statement below
WITH
    t AS (
        SELECT activity, COUNT(1) AS cnt
        FROM Friends
        GROUP BY activity
    )
SELECT activity
FROM t
WHERE cnt > (SELECT MIN(cnt) FROM t) AND cnt < (SELECT MAX(cnt) FROM t);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1355](https://leetcode.cn/problems/activity-participants/description/) · [LeetCode #1355](https://leetcode.com/problems/activity-participants/description/)。
