# [3338. 第二高的薪水 II (Second Highest Salary II) 🔒](https://leetcode.cn/problems/second-highest-salary-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/second-highest-salary-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/second-highest-salary-ii/description/) | 源码：[SQL](./3338%20Second%20Highest%20Salary%20II.sql)

## 题目描述

<p>表：<code>employees</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| emp_id      | int     |
| salary      | int     |
| dept        | varchar |
+-------------+---------+
emp_id 是这张表的唯一主键。
这张表的每一行包含雇员信息，包括他们的 ID，薪水和部门。
</pre>

<p>编写一个解决方案来找到每个部门中 <strong>薪水第二高</strong> 的雇员。如果 <strong>有多个雇员有第二高的薪水，在结果中包含所有获得该薪水的雇员</strong>。</p>

<p>返回结果表以&nbsp;<code>emp_id</code> <strong>升序&nbsp;</strong>排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>employees 表：</p>

<pre class="example-io">
+--------+--------+-----------+
| emp_id | salary | dept      |
+--------+--------+-----------+
| 1      | 70000  | Sales     |
| 2      | 80000  | Sales     |
| 3      | 80000  | Sales     |
| 4      | 90000  | Sales     |
| 5      | 55000  | IT        |
| 6      | 65000  | IT        |
| 7      | 65000  | IT        |
| 8      | 50000  | Marketing |
| 9      | 55000  | Marketing |
| 10     | 55000  | HR        |
+--------+--------+-----------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+--------+-----------+
| emp_id | dept      |
+--------+-----------+
| 2      | Sales     |
| 3      | Sales     |
| 5      | IT        |
| 8      | Marketing |
+--------+-----------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><b>销售部门：</b>
	<ul>
		<li>最高薪水为 90000 (emp_id: 4)</li>
		<li>第二高的薪水为 80000 (emp_id: 2, 3)</li>
		<li>两个薪水为 80000 的雇员都被包含</li>
	</ul>
	</li>
	<li><strong>IT 部门：</strong>
	<ul>
		<li>最高薪水为 65000 (emp_id: 6, 7)</li>
		<li>第二高的薪水为 55000 (emp_id: 5)</li>
		<li>只有 emp_id 为 5 的雇员被包含，因为他的薪水第二高</li>
	</ul>
	</li>
	<li><b>市场部门：</b>
	<ul>
		<li>最高薪水为 55000 (emp_id: 9)</li>
		<li>第二高的薪水为 50000 (emp_id: 8)</li>
		<li>雇员 8 被包含</li>
	</ul>
	</li>
	<li><b>人力资源部门：</b>
	<ul>
		<li>只有一个雇员</li>
		<li>因为少于 2 个雇员，所以没有包含在结果中</li>
	</ul>
	</li>
</ul>
</div>

## 解题思路（中文）

### 方法一：窗口函数

> **思考**
>
> 每个部门要找出工资第二高的全部员工。并列工资应占同一名次，故用密集排名而非行号。
>
> 按部门对 $\textit{salary}$ 降序做 $\text{dense rank}$，筛 $rk=2$，再按 $\textit{emp\_id}$ 排序。
>
> 这样同一部门若有多人并列第二，都会出现在结果中。

我们可以使用 `DENSE_RANK()` 窗口函数来为每个部门的员工按照工资降序排名，然后筛选出排名为 $2$ 的员工即可。

## Solution Explanation (English)

### Solution 1: Window Function

> **Thinking**
>
> Each department needs every employee with the second-highest salary. Ties should share a rank, so we use a dense rank rather than a row number.
>
> Rank $\textit{salary}$ descending within $\textit{dept}$, keep $rk=2$, and sort by $\textit{emp\_id}$.
>
> Every employee tied for second in a department then appears in the result.

We can use the `DENSE_RANK()` window function to rank employees in each department by salary in descending order, and then filter out the employees with a rank of $2$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Employees 表"]) --> A["按 dept 分区并按 salary 降序"]
    A --> B["计算密集排名 DENSE_RANK() AS rk"]
    B --> C["筛选 rk = 2 的全部员工记录"]
    C --> Z(["按 emp_id 升序输出 emp_id 与 dept"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3338 Second Highest Salary II.sql](./3338%20Second%20Highest%20Salary%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/second-highest-salary-ii/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            emp_id,
            dept,
            DENSE_RANK() OVER (
                PARTITION BY dept
                ORDER BY salary DESC
            ) rk
        FROM Employees
    )
SELECT emp_id, dept
FROM T
WHERE rk = 2
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3338](https://leetcode.cn/problems/second-highest-salary-ii/description/) · [LeetCode #3338](https://leetcode.com/problems/second-highest-salary-ii/description/)。
