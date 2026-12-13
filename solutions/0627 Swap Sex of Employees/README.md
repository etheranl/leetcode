# [627. 变更性别 (Swap Sex of Employees)](https://leetcode.cn/problems/swap-sex-of-employees/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/swap-sex-of-employees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/swap-sex-of-employees/description/) | 源码：[SQL](./627%20Swap%20Sex%20of%20Employees.sql)

## 题目描述

<div class="original__bRMd">
<div>
<p><code>Salary</code> 表：</p>

<pre>
+-------------+----------+
| Column Name | Type     |
+-------------+----------+
| id          | int      |
| name        | varchar  |
| sex         | ENUM     |
| salary      | int      |
+-------------+----------+
id 是这个表的主键（具有唯一值的列）。
sex 这一列的值是 ENUM 类型，只能从 ('m', 'f') 中取。
本表包含公司雇员的信息。
</pre>

<p>&nbsp;</p>

<p>请你编写一个解决方案来交换所有的 <code>'f'</code> 和 <code>'m'</code> （即，将所有 <code>'f'</code> 变为 <code>'m'</code> ，反之亦然），仅使用 <strong>单个 update 语句</strong> ，且不产生中间临时表。</p>

<p>注意，你必须仅使用一条 update 语句，且 <strong>不能</strong> 使用 select 语句。</p>

<p>结果如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Salary 表：
+----+------+-----+--------+
| id | name | sex | salary |
+----+------+-----+--------+
| 1  | A    | m   | 2500   |
| 2  | B    | f   | 1500   |
| 3  | C    | m   | 5500   |
| 4  | D    | f   | 500    |
+----+------+-----+--------+
<strong>输出：</strong>
+----+------+-----+--------+
| id | name | sex | salary |
+----+------+-----+--------+
| 1  | A    | f   | 2500   |
| 2  | B    | m   | 1500   |
| 3  | C    | f   | 5500   |
| 4  | D    | m   | 500    |
+----+------+-----+--------+
<strong>解释：</strong>
(1, A) 和 (3, C) 从 'm' 变为 'f' 。
(2, B) 和 (4, D) 从 'f' 变为 'm' 。</pre>
</div>
</div>

## 解题思路（中文）

### 方法一：使用单个 update 语句交换性别

> **思考**
>
> 只需把 `'f'`/`'m'` 对调，且要求一条 `UPDATE`。
>
> `SET sex = IF(sex='f','m','f')` 对每一行就地翻转即可。

根据题目要求，我们只需要使用一条 update 语句来交换所有员工的性别。我们可以使用 SQL 中的条件表达式来实现这一点。

## Solution Explanation (English)

### Solution 1: Swap Sex Using a Single UPDATE Statement

> **Thinking**
>
> Every `'f'`/`'m'` must flip, and the problem asks for a single `UPDATE`.
>
> `SET sex = IF(sex='f','m','f')` rewrites each row in place.

According to the problem requirements, we only need to use a single UPDATE statement to swap the sex of all employees. We can achieve this using conditional expressions in SQL.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Salary 表"]) --> A["执行单条 UPDATE Salary"]
    A --> B{"当前行 sex 等于 'f'?"}
    B -->|"是"| C["IF 翻转为 'm'"]
    B -->|"否"| D["IF 翻转为 'f'"]
    C --> Z(["全表就地更新完成"])
    D --> Z
```

## 代码实现 / Implementation

### SQL

> 源码：[627 Swap Sex of Employees.sql](./627%20Swap%20Sex%20of%20Employees.sql)

```sql
-- @desc see:https://leetcode.com/problems/swap-sex-of-employees/description/

# Write your MySQL query statement below
UPDATE Salary
SET sex = IF(sex = 'f', 'm', 'f');
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #627](https://leetcode.cn/problems/swap-sex-of-employees/description/) · [LeetCode #627](https://leetcode.com/problems/swap-sex-of-employees/description/)。
