# [2072. 赢得比赛的大学 (The Winner University) 🔒](https://leetcode.cn/problems/the-winner-university/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/the-winner-university/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-winner-university/description/) | 源码：[SQL](./2072%20The%20Winner%20University.sql)

## 题目描述

<p>表： <code>NewYork</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| student_id  | int  |
| score       | int  |
+-------------+------+
在 SQL 中，student_id 是这个表的主键。
每一行包含纽约大学 (New York University) 中一名学生一次考试的成绩。
</pre>

<p>&nbsp;</p>

<p>表： <code>California</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| student_id  | int  |
| score       | int  |
+-------------+------+
在 SQL 中，student_id 是这个表的主键。
每一行包含加州大学 (California University) 中一名学生一次考试的成绩。
</pre>

<p>&nbsp;</p>

<p>纽约大学和加州大学之间举行了一场比赛。这场比赛由两所大学中相同数量的学生参加。拥有更多<strong>优秀学生</strong>的大学赢得这场比赛。如果两所大学的<strong>优秀学生</strong>数量相同，则这场比赛平局。</p>

<p><strong>优秀学生</strong>是指在考试中获得 <code>90</code>&nbsp;分或更高成绩的学生。</p>

<p>返回：</p>

<ul>
	<li><strong>"New York University"</strong> 若纽约大学赢得这场比赛。</li>
	<li><strong>"California University"</strong> 若加州大学赢得这场比赛。</li>
	<li><strong>"No Winner"</strong> 若这场比赛平局。</li>
</ul>

<p>返回结果格式如下示例所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
NewYork 表:
+------------+-------+
| student_id | score |
+------------+-------+
| 1          | 90    |
| 2          | 87    |
+------------+-------+
California 表:
+------------+-------+
| student_id | score |
+------------+-------+
| 2          | 89    |
| 3          | 88    |
+------------+-------+
<strong>输出:</strong> 
+---------------------+
| winner              |
+---------------------+
| New York University |
+---------------------+
<strong>解释:</strong>
纽约大学有 1 名优秀学生，加州大学有 0 名优秀学生。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> 
NewYork 表:
+------------+-------+
| student_id | score |
+------------+-------+
| 1          | 89    |
| 2          | 88    |
+------------+-------+
California 表:
+------------+-------+
| student_id | score |
+------------+-------+
| 2          | 90    |
| 3          | 87    |
+------------+-------+
<strong>输出:</strong> 
+-----------------------+
| winner                |
+-----------------------+
| California University |
+-----------------------+
<strong>解释:</strong>
纽约大学有 0 名优秀学生，加州大学有 1 名优秀学生。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> 
NewYork 表:
+------------+-------+
| student_id | score |
+------------+-------+
| 1          | 89    |
| 2          | 90    |
+------------+-------+
California 表:
+------------+-------+
| student_id | score |
+------------+-------+
| 2          | 87    |
| 3          | 99    |
+------------+-------+
<strong>输出:</strong> 
+-----------+
| winner    |
+-----------+
| No Winner |
+-----------+
<strong>解释:</strong>
纽约大学和加州大学均有 1 名优秀学生。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 比较两校分数 $\ge 90$ 的人数。两表结构相同，各自 `COUNT` 后用 `CASE` 输出校名或平局。
>
> 无需连接，笛卡尔积两个单行结果即可比大小。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Compare how many scores are $\ge 90$ at each university. Two identical tables: `COUNT` each, then `CASE` on which count is larger (or a tie).
>
> No join; a two-row Cartesian product of the aggregates is enough.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 NewYork 与 California 成绩表"]) --> A["子查询分别统计两校 score ≥ 90 的人数 cnt"]
    A --> B["将两单行统计结果做交叉联接比较"]
    B --> C{"根据 n1.cnt 与 n2.cnt 大小分支"}
    C -->|"n1 大于 n2"| D(["输出 New York University"])
    C -->|"n1 小于 n2"| E(["输出 California University"])
    C -->|"相等"| F(["输出 No Winner"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2072 The Winner University.sql](./2072%20The%20Winner%20University.sql)

```sql
-- @desc see:https://leetcode.com/problems/the-winner-university/description/

# Write your MySQL query statement below
SELECT CASE
    WHEN n1.cnt > n2.cnt THEN 'New York University'
    WHEN n1.cnt < n2.cnt THEN 'California University'
    ELSE 'No Winner'
END AS winner
FROM
    (SELECT COUNT(1) AS cnt FROM NewYork WHERE score >= 90) AS n1,
    (SELECT COUNT(1) AS cnt FROM California WHERE score >= 90) AS n2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2072](https://leetcode.cn/problems/the-winner-university/description/) · [LeetCode #2072](https://leetcode.com/problems/the-winner-university/description/)。
