# [3617. 查找具有螺旋学习模式的学生 (Find Students with Study Spiral Pattern)](https://leetcode.cn/problems/find-students-with-study-spiral-pattern/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-students-with-study-spiral-pattern/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-students-with-study-spiral-pattern/description/) | 源码：[SQL](./3617%20Find%20Students%20with%20Study%20Spiral%20Pattern.sql)

## 题目描述

<p>表：<code>students</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| student_id   | int     |
| student_name | varchar |
| major        | varchar |
+--------------+---------+
student_id 是这张表的唯一主键。
每一行包含有关学生及其学术专业的信息。
</pre>

<p>表：<code>study_sessions</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| session_id    | int     |
| student_id    | int     |
| subject       | varchar |
| session_date  | date    |
| hours_studied | decimal |
+---------------+---------+
session_id 是这张表的唯一主键。
每一行代表一个学生针对特定学科的学习时段。
</pre>

<p>编写一个解决方案来找出遵循 <strong>螺旋学习模式</strong> 的学生——即那些持续学习多个学科并按循环周期进行学习的学生。</p>

<ul>
	<li>螺旋学习模式意味着学生以重复的顺序学习至少 <code>3</code> 个 <strong>不同的学科</strong>。</li>
	<li>模式必须重复 <strong>至少</strong><strong>&nbsp;</strong><code>2</code><strong>&nbsp;个完整周期</strong>（最少&nbsp;<code>6</code>&nbsp;次学习记录）。</li>
	<li>两次学习记录必须是间隔不超过&nbsp;<code>2</code>&nbsp;天的 <strong>连续日期</strong>。</li>
	<li>计算 <strong>循环长度</strong>（模式中不同的学科数量）。</li>
	<li>计算模式中所有学习记录的 <strong>总学习时长</strong>。</li>
	<li>仅包含循环长度 <strong>至少为&nbsp;</strong><strong>&nbsp;</strong><code>3</code><strong>&nbsp;门学科</strong>&nbsp;的学生。</li>
</ul>

<p>返回结果表按循环长度 <strong>降序</strong>&nbsp;排序，然后按总学习时间 <strong>降序</strong>&nbsp;排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>students 表：</p>

<pre class="example-io">
+------------+--------------+------------------+
| student_id | student_name | major            |
+------------+--------------+------------------+
| 1          | Alice Chen   | Computer Science |
| 2          | Bob Johnson  | Mathematics      |
| 3          | Carol Davis  | Physics          |
| 4          | David Wilson | Chemistry        |
| 5          | Emma Brown   | Biology          |
+------------+--------------+------------------+
</pre>

<p>study_sessions 表：</p>

<pre class="example-io">
+------------+------------+------------+--------------+---------------+
| session_id | student_id | subject    | session_date | hours_studied |
+------------+------------+------------+--------------+---------------+
| 1          | 1          | Math       | 2023-10-01   | 2.5           |
| 2          | 1          | Physics    | 2023-10-02   | 3.0           |
| 3          | 1          | Chemistry  | 2023-10-03   | 2.0           |
| 4          | 1          | Math       | 2023-10-04   | 2.5           |
| 5          | 1          | Physics    | 2023-10-05   | 3.0           |
| 6          | 1          | Chemistry  | 2023-10-06   | 2.0           |
| 7          | 2          | Algebra    | 2023-10-01   | 4.0           |
| 8          | 2          | Calculus   | 2023-10-02   | 3.5           |
| 9          | 2          | Statistics | 2023-10-03   | 2.5           |
| 10         | 2          | Geometry   | 2023-10-04   | 3.0           |
| 11         | 2          | Algebra    | 2023-10-05   | 4.0           |
| 12         | 2          | Calculus   | 2023-10-06   | 3.5           |
| 13         | 2          | Statistics | 2023-10-07   | 2.5           |
| 14         | 2          | Geometry   | 2023-10-08   | 3.0           |
| 15         | 3          | Biology    | 2023-10-01   | 2.0           |
| 16         | 3          | Chemistry  | 2023-10-02   | 2.5           |
| 17         | 3          | Biology    | 2023-10-03   | 2.0           |
| 18         | 3          | Chemistry  | 2023-10-04   | 2.5           |
| 19         | 4          | Organic    | 2023-10-01   | 3.0           |
| 20         | 4          | Physical   | 2023-10-05   | 2.5           |
+------------+------------+------------+--------------+---------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+------------+--------------+------------------+--------------+-------------------+
| student_id | student_name | major            | cycle_length | total_study_hours |
+------------+--------------+------------------+--------------+-------------------+
| 2          | Bob Johnson  | Mathematics      | 4            | 26.0              |
| 1          | Alice Chen   | Computer Science | 3            | 15.0              |
+------------+--------------+------------------+--------------+-------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>Alice Chen (student_id = 1):</strong>
    <ul>
    	<li>学习序列：Math → Physics → Chemistry → Math → Physics → Chemistry</li>
    	<li>模式：3 门学科（Math，Physics，Chemistry）重复 2 个完整周期</li>
    	<li>连续日期：十月 1-6，没有超过 2 天的间隔</li>
    	<li>循环长度：3 门学科</li>
    	<li>总时间：2.5 + 3.0 + 2.0 + 2.5 + 3.0 + 2.0 = 15.0 小时</li>
    </ul>
    </li>
    <li><strong>Bob Johnson (student_id = 2):</strong>
    <ul>
    	<li>学习序列：Algebra → Calculus → Statistics → Geometry → Algebra → Calculus → Statistics → Geometry</li>
    	<li>模式：4 门学科（Algebra，Calculus，Statistics，Geometry）重复 2 个完整周期</li>
    	<li>连续日期：十月 1-8，没有超过 2 天的间隔</li>
    	<li>循环长度：4 门学科</li>
    	<li>总时间：4.0 + 3.5 + 2.5 + 3.0 + 4.0 + 3.5 + 2.5 + 3.0 = 26.0&nbsp;小时</li>
    </ul>
    </li>
    <li><strong>未包含学生：</strong>
    <ul>
    	<li>Carol Davis (student_id = 3)：仅 2 门学科（生物，化学）- 未满足至少 3 门学科的要求</li>
    	<li>David Wilson (student_id = 4)：仅 2 次学习课程，间隔 4 天 - 不符合连续日期要求</li>
    	<li>Emma Brown (student_id = 5)：没有记录学习课程</li>
    </ul>
    </li>
</ul>

<p>结果表以 cycle_length 降序排序，然后以 total_study_hours 降序排序。</p>
</div>

## 解题思路（中文）

### 方法一

> **思考**
>
> 若把周期长度理解成段长的任意约数，A、B、A、C 重复两轮会被记成 $4$，但这段只有 $3$ 门不同的课，与题目对周期长度的定义不符。
>
> 间隔约束作用在该学生按时间排好的全部记录上。相邻两次学习只要有一次间隔大于 $2$ 天，这些记录就不是一段连续日期；同一天的场次再按 $\textit{session\_id}$ 区分先后。前面隔开很久的一节课，不能把后面碰巧重复的科目单独截出来当作螺旋。
>
> 整段都连续时，周期长度取不同科目的个数 $k$。仅当 $k\ge 3$、记录数不少于 $2k$ 且能被 $k$ 整除时，才可能构成至少两轮完整循环。
>
> 此时比较每个位置是否等于首轮中的对应科目。整段都由这 $k$ 门课按原顺序重复，才记下周期长度与总学时，再与学生表连接，按周期长度、总学时降序输出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Enumerating every divisor of the session list and treating it as the cycle length accepts a block such as A, B, A, C repeated twice with length $4$, even though only three subjects appear. The statement defines cycle length as the number of distinct subjects.
>
> The two-day limit applies to every adjacent pair in that student's full date order. One gap longer than two days means the sessions are not one consecutive run, so a later fragment is not reported on its own. Sessions on the same date are ordered by $\textit{session\_id}$.
>
> When the whole record stays within that limit, the cycle length $k$ is the number of distinct subjects. At least two complete cycles require $k\ge 3$, at least $2k$ sessions, and a length divisible by $k$.
>
> Each session is then compared with the subject at the same offset in the first cycle. When the whole record repeats those $k$ subjects, record $k$ and the total hours, join the student table, and sort by cycle length and hours, both descending.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 study_sessions 与 students 表"]) --> A["窗口函数按学生与日期/session_id 排序求间隔 date_diff"]
    A --> B["过滤全段相邻学习间隔均 ≤ 2 天的学生"]
    B --> C["统计不同科目数 k 要求 k ≥ 3 且总次数 ≥ 2k 且整除 k"]
    C --> D["按行号模 k 校验螺旋重复周期是否一致"]
    D --> E["汇总总学习时长并连接学生信息表"]
    E --> Z(["按周期长度降序、总时长降序返回"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3617 Find Students with Study Spiral Pattern.sql](./3617%20Find%20Students%20with%20Study%20Spiral%20Pattern.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-students-with-study-spiral-pattern/description/

# Write your MySQL query statement below
WITH
    ranked_sessions AS (
        SELECT
            ss.student_id,
            ss.session_id,
            ss.session_date,
            ss.subject,
            ss.hours_studied,
            DATEDIFF(
                ss.session_date,
                LAG(ss.session_date) OVER (
                    PARTITION BY ss.student_id
                    ORDER BY ss.session_date, ss.session_id
                )
            ) AS date_diff,
            ROW_NUMBER() OVER (
                PARTITION BY ss.student_id
                ORDER BY ss.session_date, ss.session_id
            ) AS session_index
        FROM study_sessions ss
    ),
    contiguous_students AS (
        SELECT student_id
        FROM ranked_sessions
        GROUP BY student_id
        HAVING
            SUM(
                CASE
                    WHEN date_diff > 2 THEN 1
                    ELSE 0
                END
            ) = 0
    ),
    student_stats AS (
        SELECT
            r.student_id,
            COUNT(*) AS session_count,
            COUNT(DISTINCT r.subject) AS cycle_length,
            SUM(r.hours_studied) AS total_hours
        FROM ranked_sessions r
        JOIN contiguous_students c ON c.student_id = r.student_id
        GROUP BY r.student_id
        HAVING
            cycle_length >= 3
            AND session_count >= cycle_length * 2
            AND session_count % cycle_length = 0
    )
SELECT
    s.student_id,
    s.student_name,
    s.major,
    st.cycle_length,
    st.total_hours AS total_study_hours
FROM student_stats st
JOIN students s ON s.student_id = st.student_id
WHERE
    NOT EXISTS (
        SELECT 1
        FROM ranked_sessions cur
        JOIN ranked_sessions cyc
            ON cyc.student_id = cur.student_id
            AND cyc.session_index = (cur.session_index - 1) % st.cycle_length + 1
        WHERE cur.student_id = st.student_id AND NOT (cur.subject <=> cyc.subject)
    )
ORDER BY st.cycle_length DESC, st.total_hours DESC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3617](https://leetcode.cn/problems/find-students-with-study-spiral-pattern/description/) · [LeetCode #3617](https://leetcode.com/problems/find-students-with-study-spiral-pattern/description/)。
