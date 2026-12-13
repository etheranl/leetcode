# [2356. 每位教师所教授的科目种类的数量 (Number of Unique Subjects Taught by Each Teacher)](https://leetcode.cn/problems/number-of-unique-subjects-taught-by-each-teacher/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-unique-subjects-taught-by-each-teacher/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-unique-subjects-taught-by-each-teacher/description/) | 源码：[SQL](./2356%20Number%20of%20Unique%20Subjects%20Taught%20by%20Each%20Teacher.sql)

## 题目描述

<p>表: <code>Teacher</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| teacher_id  | int  |
| subject_id  | int  |
| dept_id     | int  |
+-------------+------+
在 SQL 中，(subject_id, dept_id) 是该表的主键。
该表中的每一行都表示，该教师(teacher_id)在该系(dept_id)里教授的课程(subject_id)。
</pre>

<p>&nbsp;</p>

<p>查询每位老师在大学里教授的科目种类的数量。</p>

<p data-group="1-1">以 <strong>任意顺序</strong> 返回结果表。</p>

<p>查询结果格式示例如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Teacher 表:
+------------+------------+---------+
| teacher_id | subject_id | dept_id |
+------------+------------+---------+
| 1          | 2          | 3       |
| 1          | 2          | 4       |
| 1          | 3          | 3       |
| 2          | 1          | 1       |
| 2          | 2          | 1       |
| 2          | 3          | 1       |
| 2          | 4          | 1       |
+------------+------------+---------+
<strong>输出:</strong>  
+------------+-----+
| teacher_id | cnt |
+------------+-----+
| 1          | 2   |
| 2          | 4   |
+------------+-----+
<strong>解释:</strong> 
教师 1:
  - 他在 3、4 系教科目 2。
  - 他在 3 系教科目 3。
教师 2:
  - 他在 1 系教科目 1。
  - 他在 1 系教科目 2。
  - 他在 1 系教科目 3。
  - 他在 1 系教科目 4。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每位教师讲授的不同课程数。同一教师可能在不同院系重复同一科目，须去重。
>
> 按 $\textit{teacher\_id}$ 分组，对 $\textit{subject\_id}$ 做 $\textit{COUNT}(\textit{DISTINCT} \cdot)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count distinct subjects per teacher. The same subject may repeat across departments and must be unique’d.
>
> Group by $\textit{teacher\_id}$ and $\textit{COUNT}(\textit{DISTINCT} \textit{subject\_id})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Teacher 表"]) --> A["按 teacher_id 分组聚拢记录"]
    A --> B["组内对 subject_id 去重计数 COUNT(DISTINCT subject_id)"]
    B --> C["命名为 cnt"]
    C --> Z(["输出每位教师及教授科目数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2356 Number of Unique Subjects Taught by Each Teacher.sql](./2356%20Number%20of%20Unique%20Subjects%20Taught%20by%20Each%20Teacher.sql)

```sql
-- @desc see:https://leetcode.com/problems/number-of-unique-subjects-taught-by-each-teacher/description/

# Write your MySQL query statement below
SELECT teacher_id, COUNT(DISTINCT subject_id) AS cnt
FROM Teacher
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2356](https://leetcode.cn/problems/number-of-unique-subjects-taught-by-each-teacher/description/) · [LeetCode #2356](https://leetcode.com/problems/number-of-unique-subjects-taught-by-each-teacher/description/)。
