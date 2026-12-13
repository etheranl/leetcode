# [3278. 寻找数据科学家职位的候选人 II (Find Candidates for Data Scientist Position II) 🔒](https://leetcode.cn/problems/find-candidates-for-data-scientist-position-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-candidates-for-data-scientist-position-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-candidates-for-data-scientist-position-ii/description/) | 源码：[SQL](./3278%20Find%20Candidates%20for%20Data%20Scientist%20Position%20II.sql)

## 题目描述

<p>表：<font face="monospace"><code>Candidates</code></font></p>

<pre>
+--------------+---------+ 
| Column Name  | Type    | 
+--------------+---------+ 
| candidate_id | int     | 
| skill        | varchar |
| proficiency  | int     |
+--------------+---------+
是这张表的主键（有不同值的列）。 
每一行包括 candidate_id 和技能，以及熟练程度（1-5）。
</pre>

<p>表：<font face="monospace"><code>Projects</code></font></p>

<pre>
+--------------+---------+ 
| Column Name  | Type    | 
+--------------+---------+ 
| project_id   | int     | 
| skill        | varchar |
| importance   | int     |
+--------------+---------+
(project_id, skill) 是这张表的主键。
每一行包括 project_id，所需技能，以及项目的重要性（1-5）。
</pre>

<p>Leetcode 正在为多个数据科学项目招聘人员。编写一个解决方案来根据以下条件为 <strong>每一个项目</strong> 找到 <strong>最佳候选人</strong>：</p>

<ol>
	<li>候选人必须拥有项目所需的 <strong>所有</strong>&nbsp;技能。</li>
	<li>为每个候选人-项目对计算如下的 <strong>分数</strong>：
	<ul>
		<li>从&nbsp;<code>100</code>&nbsp;分<strong>&nbsp;开始。</strong></li>
		<li>对于每一个技能，当 <b>熟练程度 &gt; 重要性 加</b>&nbsp;<code>10</code>&nbsp;分。</li>
		<li>对于每一个技能，当&nbsp;<strong>熟练程度 &lt; 重要性 减</strong>&nbsp;<code>5</code>&nbsp;分。</li>
		<li>如果候选人的技能熟练程度 <strong>等于</strong> 项目的技能重要性，则分数保持不变</li>
	</ul>
	</li>
</ol>

<p>仅包括每个项目的最佳候选人（最高分）。如果 <strong>相同</strong>，选择有 <strong>更小</strong>&nbsp;<code>candidate_id</code>&nbsp;的候选人。如果一个项目 <strong>没有适合的候选人</strong>，<strong>不要返回 </strong>那个项目。</p>

<p>返回结果表以&nbsp;<code>project_id</code>&nbsp;升序排序。</p>

<p>输出格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p><code>Candidates</code> 表：</p>

<pre class="example-io">
+--------------+-----------+-------------+
| candidate_id | skill     | proficiency |
+--------------+-----------+-------------+
| 101          | Python    | 5           |
| 101          | Tableau   | 3           |
| 101          | PostgreSQL| 4           |
| 101          | TensorFlow| 2           |
| 102          | Python    | 4           |
| 102          | Tableau   | 5           |
| 102          | PostgreSQL| 4           |
| 102          | R         | 4           |
| 103          | Python    | 3           |
| 103          | Tableau   | 5           |
| 103          | PostgreSQL| 5           |
| 103          | Spark     | 4           |
+--------------+-----------+-------------+
</pre>

<p><code>Projects</code> 表：</p>

<pre class="example-io">
+-------------+-----------+------------+
| project_id  | skill     | importance |
+-------------+-----------+------------+
| 501         | Python    | 4          |
| 501         | Tableau   | 3          |
| 501         | PostgreSQL| 5          |
| 502         | Python    | 3          |
| 502         | Tableau   | 4          |
| 502         | R         | 2          |
+-------------+-----------+------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-------------+--------------+-------+
| project_id  | candidate_id | score |
+-------------+--------------+-------+
| 501         | 101          | 105   |
| 502         | 102          | 130   |
+-------------+--------------+-------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>对于项目 501, 候选人 101 有最高的 105 分。所有其他的候选人有相同的分数，但候选人 101 有比他们更小的 candidate_id。</li>
	<li>对于项目 502，候选人&nbsp;102 有最高的 130&nbsp;分。</li>
</ul>

<p>输出表以 project_id 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：等值连接 + 分组统计 + 窗口函数

> **思考**
>
> 候选人必须覆盖项目全部技能，分数由熟练度与重要性比较加减后再加 $100$，每项目取分数最高且编号较小者。连接后分组即可同时得到匹配数与分数。
>
> `Candidates` 与 `Projects` 按技能等值连接，分组得到匹配数与分数；再与项目所需技能数对齐，筛「匹配数相等」者，窗口按分数、编号排名，取 $rk=1$。

我们可以将表 `Candidates` 和表 `Projects` 通过 `skill` 列进行等值连接，统计每个候选人在每个项目中匹配的技能数量、总分数，记录在表 `S` 中。

然后我们再次统计每个项目所需的技能数量，记录在表 `T` 中。

接着我们将表 `S` 和表 `T` 通过 `project_id` 列进行等值连接，筛选出匹配的技能数量等于所需技能数量的候选人，记录在表 `P` 中，并计算每个项目的候选人排名，字段为 `rk`。

最后我们筛选出每个项目的排名为 1 的候选人，即为最佳候选人。

## Solution Explanation (English)

### Solution 1: Equi-Join + Group Statistics + Window Function

> **Thinking**
>
> A candidate must cover every skill of a project; the score adjusts $100$ by proficiency versus importance, and each project takes the highest score then the smaller id. A join plus group yields both the match count and the score.
>
> Equi-join on skill, aggregate matches and score, keep rows whose match count equals the project's skill count, rank by score and id, and keep $rk=1$.

We can perform an equi-join of the `Candidates` table and the `Projects` table on the `skill` column, counting the number of matched skills and calculating the total score for each candidate in each project, which is recorded in table `S`.

Next, we count the required number of skills for each project, recording the results in table `T`.

Then, we perform an equi-join of tables `S` and `T` on the `project_id` column, filtering out candidates whose number of matched skills equals the required number of skills, and recording them in table `P`. We calculate the rank (`rk`) for each candidate within each project.

Finally, we filter out the candidates with rank $rk = 1$ for each project, identifying them as the best candidates.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Candidates 与 Projects 表"]) --> A["按 skill 等值连接两表，统计每候选人匹配数与项目得分"]
    A --> B["另按 project_id 统计每个项目所需技能总数"]
    B --> C["筛选匹配技能数等于项目所需技能数的全覆盖候选"]
    C --> D["RANK() 窗口按项目分组，依得分降序、编号升序排名"]
    D --> E["取排名 rk = 1 并按 project_id 排序"]
    E --> Z(["输出各项目最佳候选人"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3278 Find Candidates for Data Scientist Position II.sql](./3278%20Find%20Candidates%20for%20Data%20Scientist%20Position%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-candidates-for-data-scientist-position-ii/description/

WITH
    S AS (
        SELECT
            candidate_id,
            project_id,
            COUNT(*) matched_skills,
            SUM(
                CASE
                    WHEN proficiency > importance THEN 10
                    WHEN proficiency < importance THEN -5
                    ELSE 0
                END
            ) + 100 AS score
        FROM Candidates
        JOIN Projects USING (skill)
        GROUP BY 1, 2
    ),
    T AS (
        SELECT project_id, COUNT(1) required_skills
        FROM Projects
        GROUP BY 1
    ),
    P AS (
        SELECT
            project_id,
            candidate_id,
            score,
            RANK() OVER (
                PARTITION BY project_id
                ORDER BY score DESC, candidate_id
            ) rk
        FROM S
        JOIN T USING (project_id)
        WHERE matched_skills = required_skills
    )
SELECT project_id, candidate_id, score
FROM P
WHERE rk = 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3278](https://leetcode.cn/problems/find-candidates-for-data-scientist-position-ii/description/) · [LeetCode #3278](https://leetcode.com/problems/find-candidates-for-data-scientist-position-ii/description/)。
