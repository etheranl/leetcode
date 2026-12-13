# [3051. 寻找数据科学家职位的候选人 (Find Candidates for Data Scientist Position) 🔒](https://leetcode.cn/problems/find-candidates-for-data-scientist-position/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-candidates-for-data-scientist-position/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-candidates-for-data-scientist-position/description/) | 源码：[SQL](./3051%20Find%20Candidates%20for%20Data%20Scientist%20Position.sql)

## 题目描述

<p>表：<font face="monospace"><code>Candidates</code></font></p>

<pre>
+--------------+---------+ 
| Column Name  | Type    | 
+--------------+---------+ 
| candidate_id | int     | 
| skill        | varchar |
+--------------+---------+
(candidate_id, skill) 是这张表的主键（有不同值的列）。
每一行包括 candidate_id 和 skill。
</pre>

<p>编写一个查询来找到最适合数据科学家职位的 <strong>候选人</strong>。应聘者必须精通 <strong>Python</strong>，<strong>Tableau </strong>和&nbsp;<strong>PostgreSQL</strong>。</p>

<p>返回结果表，以<em>&nbsp;</em><code>candidate_id</code>&nbsp;<strong>升序</strong> 排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong> 
Candidates 表：
+---------------+--------------+
| candidate_id  | skill        | 
+---------------+--------------+
| 123           | Python       |
| 234           | R            | 
| 123           | Tableau      | 
| 123           | PostgreSQL   | 
| 234           | PowerBI      | 
| 234           | SQL Server   | 
| 147           | Python       | 
| 147           | Tableau      | 
| 147           | Java         |
| 147           | PostgreSQL   |
| 256           | Tableau      |
| 102           | DataAnalysis |
+---------------+--------------+
<strong>输出：</strong> 
+--------------+
| candidate_id |  
+--------------+
| 123          |  
| 147          | 
+--------------+
<strong>解释：</strong> 
- 候选人 123 和 147 具备数据科学家职位必要的 Python，Tableau 和 PostgreSQL 技能。
- 候选人 234 和 102 不具备该职位所需的任何技能。
- 候选人 256 精通 Tableau 但没有掌握 Python 和 PostgreSQL。
输出表以 candidate_id 升序排序。
</pre>

## 解题思路（中文）

### 方法一：条件筛选 + 分组统计

> **思考**
>
> 候选人需同时具备 Python、Tableau、PostgreSQL。技能在多行存储，不能用单行的三个等值条件。
>
> 先筛出这三种技能，再按候选人分组，计数恰好为 $3$ 即同时具备。
>
> 分组后用 $\texttt{HAVING COUNT}=3$，并按编号排序。

我们首先筛选出具备 `Python`, `Tableau`, `PostgreSQL` 这三个技能的候选人，然后按照 `candidate_id` 进行分组统计，统计每个候选人具备的技能数量，最后筛选出具备这三个技能的候选人，并且按照 `candidate_id` 进行升序排序。

## Solution Explanation (English)

### Solution 1: Conditional Filtering + Grouping Statistics

> **Thinking**
>
> A candidate must have Python, Tableau, and PostgreSQL. Skills sit on separate rows, so three equalities on one row do not work.
>
> Filter to those three skills, group by candidate, and keep groups whose count is exactly $3$.
>
> $\texttt{HAVING COUNT}=3$ after the group, then sort by id.

First, we filter out candidates who have the skills `Python`, `Tableau`, and `PostgreSQL`. Then, we group by `candidate_id` and count the number of skills each candidate has. Finally, we filter out candidates who have these three skills and sort them in ascending order by `candidate_id`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Candidates 表"]) --> A["WHERE 过滤 skill 为 Python/Tableau/PostgreSQL"]
    A --> B["GROUP BY candidate_id 分组"]
    B --> C["HAVING COUNT(1) = 3 筛选全具备者"]
    C --> Z(["按 candidate_id 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3051 Find Candidates for Data Scientist Position.sql](./3051%20Find%20Candidates%20for%20Data%20Scientist%20Position.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-candidates-for-data-scientist-position/description/

# Write your MySQL query statement below
SELECT candidate_id
FROM Candidates
WHERE skill IN ('Python', 'Tableau', 'PostgreSQL')
GROUP BY 1
HAVING COUNT(1) = 3
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3051](https://leetcode.cn/problems/find-candidates-for-data-scientist-position/description/) · [LeetCode #3051](https://leetcode.com/problems/find-candidates-for-data-scientist-position/description/)。
