# [2989. 班级表现 (Class Performance) 🔒](https://leetcode.cn/problems/class-performance/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/class-performance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/class-performance/description/) | 源码：[SQL](./2989%20Class%20Performance.sql)

## 题目描述

<p>表：&nbsp;<code>Scores</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| student_id   | int     |
| student_name | varchar |
| assignment1  | int     |
| assignment2  | int     |
| assignment3  | int     |
+--------------+---------+
student_id 是这张表具有唯一值的列。
该表包含 student_id, student_name, assignment1, assignment2,和 assignment3。
</pre>

<p>编写一个查询，计算学生获得的&nbsp;<strong>最高总分&nbsp;</strong>和&nbsp;<strong>最低总分&nbsp;</strong>之间的&nbsp;<strong>差</strong>（<code>3</code> 次作业的总和）。</p>

<p>以 <em><strong>任意</strong> 顺序返回结果表。</em></p>

<p>结果表的格式如下示例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b>
Scores 表：
+------------+--------------+-------------+-------------+-------------+
| student_id | student_name | assignment1 | assignment2 | assignment3 |
+------------+--------------+-------------+-------------+-------------+
| 309        | Owen         | 88          | 47          | 87          |
| 321        | Claire       | 98          | 95          | 37          |     
| 338        | Julian       | 100         | 64          | 43          |  
| 423        | Peyton       | 60          | 44          | 47          |  
| 896        | David        | 32          | 37          | 50          | 
| 235        | Camila       | 31          | 53          | 69          | 
+------------+--------------+-------------+-------------+-------------+
<b>输出</b>
+---------------------+
| difference_in_score | 
+---------------------+
| 111                 | 
+---------------------+
<b>解释</b>
- student_id 309 的总分为 88 + 47 + 87 = 222。
- student_id 321 的总分为 98 + 95 + 37 = 230。
- student_id 338 的总分为 100 + 64 + 43 = 207。
- student_id 423 的总分为 60 + 44 + 47 = 151。
- student_id 896 的总分为 32 + 37 + 50 = 119。
- student_id 235 的总分为 31 + 53 + 69 = 153。
student_id 321 拥有最高分为 230，而 student_id 896 拥有最低分为 119。因此，它们之间的差异为 111。
</pre>

## 解题思路（中文）

### 方法一：最大值最小值

> **思考**
>
> 分数差是三项作业之和的极差。对表达式 $\textit{assignment1}+\textit{assignment2}+\textit{assignment3}$ 同时取 $\textit{MAX}$ 与 $\textit{MIN}$ 再相减，一次表扫描即可。
>
> 无需按学生分组。

我们可以使用 $\textit{MAX}$ 和 $\textit{MIN}$ 函数来分别获取 $\textit{assignment1}$、 $\textit{assignment2}$、 $\textit{assignment3}$ 的和的最大值和最小值，然后相减即可。

## Solution Explanation (English)

### Solution 1: Maximum and Minimum

> **Thinking**
>
> The spread is the range of the three-assignment totals. $\textit{MAX}$ and $\textit{MIN}$ of the same sum, subtracted, need one scan.
>
> No per-student group is required.

We can use the $\textit{MAX}$ and $\textit{MIN}$ functions to get the maximum and minimum sums of `assignment1`, `assignment2`, and `assignment3`, respectively. Then, subtract the minimum from the maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Scores 成绩表"]) --> A["计算每行总分 s = assignment1 + assignment2 + assignment3"]
    A --> B["全表聚合同时求 MAX(s) 与 MIN(s)"]
    B --> C["作差得 MAX(s) - MIN(s)"]
    C --> Z(["输出分数极差 difference_in_score"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2989 Class Performance.sql](./2989%20Class%20Performance.sql)

```sql
-- @desc see:https://leetcode.com/problems/class-performance/description/

# Write your MySQL query statement below
SELECT MAX(assignment1 + assignment2 + assignment3) - MIN(
    assignment1 + assignment2 + assignment3
) AS difference_in_score
FROM Scores;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2989](https://leetcode.cn/problems/class-performance/description/) · [LeetCode #2989](https://leetcode.com/problems/class-performance/description/)。
