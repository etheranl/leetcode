# [2041. 面试中被录取的候选人 (Accepted Candidates From the Interviews) 🔒](https://leetcode.cn/problems/accepted-candidates-from-the-interviews/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/accepted-candidates-from-the-interviews/description/) · [LeetCode 英文题面](https://leetcode.com/problems/accepted-candidates-from-the-interviews/description/) | 源码：[SQL](./2041%20Accepted%20Candidates%20From%20the%20Interviews.sql)

## 题目描述

<p>表：<code>Candidates</code></p>

<pre>
+--------------+----------+
| Column Name  | Type     |
+--------------+----------+
| candidate_id | int      |
| name         | varchar  |
| years_of_exp | int      |
| interview_id | int      |
+--------------+----------+
candidate_id 是这个表的主键（具有唯一值的列）。
该表的每一行都表示候选人的姓名、工作年限以及面试 ID 。
</pre>

<p>&nbsp;</p>

<p>表：<code>Rounds</code></p>

<pre>
+--------------+------+
| Column Name  | Type |
+--------------+------+
| interview_id | int  |
| round_id     | int  |
| score        | int  |
+--------------+------+
(interview_id, round_id）是本表的主键（具有唯一值的列的组合）。
本表的每一行都表示一轮面试的分数
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出 <strong>至少有两年</strong> 工作经验、且面试分数之和 <strong>严格大于 <code>15</code>&nbsp;</strong>的候选人的 ID<strong> 。</strong></p>

<p>可以以 <strong>任何顺序 </strong>返回结果表。</p>

<p>查询结果的格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Candidates table:
+--------------+---------+--------------+--------------+
| candidate_id | name    | years_of_exp | interview_id |
+--------------+---------+--------------+--------------+
| 11           | Atticus | 1            | 101          |
| 9            | Ruben   | 6            | 104          |
| 6            | Aliza   | 10           | 109          |
| 8            | Alfredo | 0            | 107          |
+--------------+---------+--------------+--------------+
Rounds table:
+--------------+----------+-------+
| interview_id | round_id | score |
+--------------+----------+-------+
| 109          | 3        | 4     |
| 101          | 2        | 8     |
| 109          | 4        | 1     |
| 107          | 1        | 3     |
| 104          | 3        | 6     |
| 109          | 1        | 4     |
| 104          | 4        | 7     |
| 104          | 1        | 2     |
| 109          | 2        | 1     |
| 104          | 2        | 7     |
| 107          | 2        | 3     |
| 101          | 1        | 8     |
+--------------+----------+-------+
<strong>输出：</strong>
+--------------+
| candidate_id |
+--------------+
| 9            |
+--------------+
<strong>解释：</strong>
- 候选人 11 ：总分是 16 ，1 年工作经验。由于工作年限，不列入结果表。
- 候选人 9 ：总分是 22 ，6 年工作经验。列入结果表。
- 候选人 6 ：总分是 10 ，10 年工作经验。由于分数不足，不列入结果表。
- 候选人 8 ：总分是 6 ，0 年工作经验。由于工作年限和分数，不列入结果表。
</pre>

## 解题思路（中文）

### 方法一：连接表 + 分组 + 过滤

> **思考**
>
> 录取条件是工龄至少两年且各轮分数之和大于 $15$。候选人与轮次通过 `interview_id` 相连。
>
> 先过滤工龄，再按 `candidate_id` 分组求和，`HAVING` 留下总分超 $15$ 者。SQL 与 pandas 路径同一聚合。

我们可以将 `Candidates` 表和 `Rounds` 表按照 `interview_id` 进行连接，筛选出工作年限至少为 2 年的候选人，然后按照 `candidate_id` 进行分组，计算每个候选人的总分，最后筛选出总分大于 15 分的候选人。

## Solution Explanation (English)

### Solution 1: Join Tables + Grouping + Filtering

> **Thinking**
>
> A hire needs at least two years' experience and a total interview score above $15$. Candidates join rounds on `interview_id`.
>
> Filter experience, group by `candidate_id`, and `HAVING` the sum $>15$. The pandas path is the same aggregation.

We can join the `Candidates` table and the `Rounds` table based on `interview_id`, filter out candidates with at least 2 years of work experience, then group by `candidate_id` to calculate the total score for each candidate, and finally filter out candidates with a total score greater than 15.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Candidates 与 Rounds 表"]) --> A["按 interview_id 内连接两表"]
    A --> B["WHERE 过滤工龄 years_of_exp ≥ 2"]
    B --> C["按 candidate_id 分组并汇总 SUM(score)"]
    C --> D["HAVING 筛选总分大于 15 的候选人"]
    D --> Z(["输出满足条件的 candidate_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2041 Accepted Candidates From the Interviews.sql](./2041%20Accepted%20Candidates%20From%20the%20Interviews.sql)

```sql
-- @desc see:https://leetcode.com/problems/accepted-candidates-from-the-interviews/description/

# Write your MySQL query statement below
SELECT candidate_id
FROM Candidates
JOIN Rounds USING (interview_id)
WHERE years_of_exp >= 2
GROUP BY 1
HAVING SUM(score) > 15;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2041](https://leetcode.cn/problems/accepted-candidates-from-the-interviews/description/) · [LeetCode #2041](https://leetcode.com/problems/accepted-candidates-from-the-interviews/description/)。
