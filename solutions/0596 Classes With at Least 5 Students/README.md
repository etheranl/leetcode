# [596. 至少 5 名学生的课 (Classes With at Least 5 Students)](https://leetcode.cn/problems/classes-with-at-least-5-students/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/classes-with-at-least-5-students/description/) · [LeetCode 英文题面](https://leetcode.com/problems/classes-with-at-least-5-students/description/) | 源码：[SQL](./596%20Classes%20With%20at%20Least%205%20Students.sql)

## 题目描述

<p>表:&nbsp;<code>Courses</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| student     | varchar |
| class       | varchar |
+-------------+---------+
(student, class)是该表的主键（不同值的列的组合）。
该表的每一行表示学生的名字和他们注册的课程。
</pre>

<p>&nbsp;</p>

<p>查询&nbsp;<strong>至少有 5 个学生</strong> 的所有课程。</p>

<p>以 <strong>任意顺序 </strong>返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Courses 表:
+---------+----------+
| student | class    |
+---------+----------+
| A       | Math     |
| B       | English  |
| C       | Math     |
| D       | Biology  |
| E       | Math     |
| F       | Computer |
| G       | Math     |
| H       | Math     |
| I       | Math     |
+---------+----------+
<strong>输出:</strong> 
+---------+ 
| class &nbsp; | 
+---------+ 
| Math &nbsp; &nbsp;| 
+---------+
<strong>解释: </strong>
-数学课有 6 个学生，所以我们包括它。
-英语课有 1 名学生，所以我们不包括它。
-生物课有 1 名学生，所以我们不包括它。
-计算机课有 1 个学生，所以我们不包括它。</pre>

## 解题思路（中文）

### 方法一：分组统计

> **思考**
>
> 班级至少五名学生。按课分组计数，用 `HAVING` 过滤即可，不必先子查询。
>
> `GROUP BY class` 后 `HAVING COUNT(*) >= 5`。`HAVING` 作用在分组结果上，与 `WHERE` 过滤行的时机不同。

我们可以使用 `GROUP BY` 语句，按照班级分组，然后使用 `HAVING` 语句，筛选出学生数量大于等于 $5$ 的班级。

## Solution Explanation (English)

### Solution 1: Grouping and Aggregation

> **Thinking**
>
> Classes with at least five students. Group-count and filter with `HAVING`; a subquery is unnecessary.
>
> `GROUP BY class` then `HAVING COUNT(*) >= 5`. `HAVING` runs after grouping, unlike `WHERE`.

We can use the `GROUP BY` statement to group by class and then use the `HAVING` statement to filter out the classes with a student count greater than or equal to $5$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Courses 表"]) --> A["按 class 字段分组"]
    A --> B["统计每班学生数 COUNT(1)"]
    B --> C["HAVING COUNT(1) ≥ 5 过滤"]
    C --> Z(["输出满足条件的 class"])
```

## 代码实现 / Implementation

### SQL

> 源码：[596 Classes With at Least 5 Students.sql](./596%20Classes%20With%20at%20Least%205%20Students.sql)

```sql
-- @desc see:https://leetcode.com/problems/classes-with-at-least-5-students/description/

# Write your MySQL query statement below
SELECT class
FROM Courses
GROUP BY 1
HAVING COUNT(1) >= 5;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #596](https://leetcode.cn/problems/classes-with-at-least-5-students/description/) · [LeetCode #596](https://leetcode.com/problems/classes-with-at-least-5-students/description/)。
