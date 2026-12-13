# [1623. 三人国家代表队 (All Valid Triplets That Can Represent a Country) 🔒](https://leetcode.cn/problems/all-valid-triplets-that-can-represent-a-country/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/all-valid-triplets-that-can-represent-a-country/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-valid-triplets-that-can-represent-a-country/description/) | 源码：[SQL](./1623%20All%20Valid%20Triplets%20That%20Can%20Represent%20a%20Country.sql)

## 题目描述

<p>表: <code>SchoolA</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| student_id    | int     |
| student_name  | varchar |
+---------------+---------+
student_id 是该表具有唯一值的列
表中的每一行包含了学校 A 中每一个学生的名字和 ID
所有 student_name 在表中都是独一无二的
</pre>

<p>&nbsp;</p>

<p>表: <code>SchoolB</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| student_id    | int     |
| student_name  | varchar |
+---------------+---------+
student_id 是该表具有唯一值的列
表中的每一行包含了学校 B 中每一个学生的名字和 ID
所有 student_name 在表中都是独一无二的
</pre>

<p>&nbsp;</p>

<p>表: <code>SchoolC</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| student_id    | int     |
| student_name  | varchar |
+---------------+---------+
student_id 是该表具有唯一值的列
表中的每一行包含了学校 C 中每一个学生的名字和 ID
所有 student_name 在表中都是独一无二的
</pre>

<p>&nbsp;</p>

<p>有一个国家只有三所学校，这个国家的每一个学生只会注册&nbsp;<strong>一所学校</strong>。</p>

<p>这个国家正在参加一个竞赛，他们希望从这三所学校中各选出一个学生来组建一支三人的代表队。例如：</p>

<ul>
	<li><code>member_A</code>&nbsp;是从 <code>SchoolA</code>&nbsp;中选出的</li>
	<li><code>member_B</code>&nbsp;是从 <code>SchoolB</code>&nbsp;中选出的</li>
	<li><code>member_C</code>&nbsp;是从 <code>SchoolC</code>&nbsp;中选出的</li>
	<li>被选中的学生具有不同的名字和 ID（没有任何两个学生拥有相同的名字、没有任何两个学生拥有相同的 ID）</li>
</ul>

<p>使用上述条件，编写一个解决方案来找到所有可能的三人国家代表队组合。</p>

<p>返回结果 <strong>无顺序要求</strong>。</p>

<p>结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
<code>SchoolA</code> table:
+------------+--------------+
| student_id | student_name |
+------------+--------------+
| 1          | Alice        |
| 2          | Bob          |
+------------+--------------+
<code>SchoolB</code> table:
+------------+--------------+
| student_id | student_name |
+------------+--------------+
| 3          | Tom          |
+------------+--------------+
<code>SchoolC</code> table:
+------------+--------------+
| student_id | student_name |
+------------+--------------+
| 3          | Tom          |
| 2          | Jerry        |
| 10         | Alice        |
+------------+--------------+
<strong>输出：</strong>
+----------+----------+----------+
| member_A | member_B | member_C |
+----------+----------+----------+
| Alice    | Tom      | Jerry    |
| Bob      | Tom      | Alice    |
+----------+----------+----------+
<strong>解释：</strong>
让我们看看有哪些可能的组合：
- (Alice, Tom, Tom) --&gt; 不适用，因为member_B（Tom）和member_C（Tom）有相同的名字和ID
- (Alice, Tom, Jerry) --&gt; 可能的组合
- (Alice, Tom, Alice) --&gt; 不适用，因为member_A和member_C有相同的名字
- (Bob, Tom, Tom) --&gt; 不适用，因为member_B和member_C有相同的名字和ID
- (Bob, Tom, Jerry) --&gt; 不适用，因为member_A和member_C有相同的ID
- (Bob, Tom, Alice) --&gt; 可能的组合.</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要从三所学校各选一名学生，且三人学号互不相同、姓名互不相同。表规模很小，三重笛卡尔积再过滤即可。
>
> 在 $\texttt{WHERE}$ 中同时限制三对 $\texttt{student\_id}$ 与三对 $\texttt{student\_name}$ 均不相等，选出的 $(\texttt{member\_A},\texttt{member\_B},\texttt{member\_C})$ 即为全部合法三人组。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We pick one student from each school with pairwise-distinct ids and names. The tables are small, so a three-way Cartesian product plus filters is enough.
>
> The $\texttt{WHERE}$ clause requires all three id pairs and all three name pairs to differ; the selected names are every valid triplet.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 SchoolA, SchoolB, SchoolC"]) --> A["三表做笛卡尔积连接别名 a, b, c"]
    A --> B["WHERE 过滤三对 student_id 互不相等"]
    B --> C["同时过滤三对 student_name 互不相等"]
    C --> Z(["输出合法组合 member_A, member_B, member_C"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1623 All Valid Triplets That Can Represent a Country.sql](./1623%20All%20Valid%20Triplets%20That%20Can%20Represent%20a%20Country.sql)

```sql
-- @desc see:https://leetcode.com/problems/all-valid-triplets-that-can-represent-a-country/description/

# Write your MySQL query statement below
SELECT
    a.student_name AS member_A,
    b.student_name AS member_B,
    c.student_name AS member_C
FROM
    SchoolA AS a,
    SchoolB AS b,
    SchoolC AS c
WHERE
    a.student_name != b.student_name
    AND a.student_name != c.student_name
    AND b.student_name != c.student_name
    AND a.student_id != b.student_id
    AND a.student_id != c.student_id
    AND b.student_id != c.student_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1623](https://leetcode.cn/problems/all-valid-triplets-that-can-represent-a-country/description/) · [LeetCode #1623](https://leetcode.com/problems/all-valid-triplets-that-can-represent-a-country/description/)。
