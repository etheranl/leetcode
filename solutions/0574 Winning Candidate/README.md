# [574. 当选者 (Winning Candidate) 🔒](https://leetcode.cn/problems/winning-candidate/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/winning-candidate/description/) · [LeetCode 英文题面](https://leetcode.com/problems/winning-candidate/description/) | 源码：[SQL](./574%20Winning%20Candidate.sql)

## 题目描述

<p>表: <code>Candidate</code></p>

<pre>
+-------------+----------+
| Column Name | Type     |
+-------------+----------+
| id          | int      |
| name        | varchar  |
+-------------+----------+
id 是该表中具有唯一值的列
该表的每一行都包含关于候选对象的id和名称的信息。</pre>

<p>&nbsp;</p>

<p>表:&nbsp;<code>Vote</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| id          | int  |
| candidateId | int  |
+-------------+------+
id 是自动递增的主键(具有唯一值的列)。
candidateId是id来自Candidate表的外键(reference 列)。
该表的每一行决定了在选举中获得第i张选票的候选人。</pre>

<p>&nbsp;</p>

<p>编写解决方案来报告获胜候选人的名字(即获得最多选票的候选人)。</p>

<p>生成的测试用例保证&nbsp;<strong>只有一个候选人赢得&nbsp;</strong>选举。</p>

<p>返回结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Candidate table:
+----+------+
| id | name |
+----+------+
| 1  | A    |
| 2  | B    |
| 3  | C    |
| 4  | D    |
| 5  | E    |
+----+------+
Vote table:
+----+-------------+
| id | candidateId |
+----+-------------+
| 1  | 2           |
| 2  | 4           |
| 3  | 3           |
| 4  | 2           |
| 5  | 5           |
+----+-------------+
<strong>输出:</strong> 
+------+
| name |
+------+
| B    |
+------+
<strong>解释:</strong> 
候选人B有2票。候选人C、D、E各有1票。
获胜者是候选人B。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 得票最多的候选人获胜。先按 `CandidateId` 计数排序取第一，再连接姓名。
>
> 内层分组计数、`ORDER BY COUNT DESC LIMIT 1` 得到胜者 id，外层与 `Candidate` 连接出 `Name`。票数相同时题目保证唯一胜者。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The winner has the most votes. Count by `CandidateId`, take the top id, then join the name.
>
> The inner group-count with `ORDER BY COUNT DESC LIMIT 1` yields the id; the outer join reads `Name`. Ties are promised not to happen.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Vote 与 Candidate 表"]) --> A["Vote 按 CandidateId 分组计数"]
    A --> B["按得票数降序排序取 LIMIT 1 得胜者 id"]
    B --> C["与 Candidate 表按 id 内连接"]
    C --> Z(["输出当选者 Name"])
```

## 代码实现 / Implementation

### SQL

> 源码：[574 Winning Candidate.sql](./574%20Winning%20Candidate.sql)

```sql
-- @desc see:https://leetcode.com/problems/winning-candidate/description/

# Write your MySQL query statement below
SELECT Name
FROM (
    SELECT CandidateId AS id
    FROM Vote
    GROUP BY CandidateId
    ORDER BY COUNT(id) DESC
    LIMIT 1
) AS t
INNER JOIN Candidate AS c ON t.id = c.id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #574](https://leetcode.cn/problems/winning-candidate/description/) · [LeetCode #574](https://leetcode.com/problems/winning-candidate/description/)。
