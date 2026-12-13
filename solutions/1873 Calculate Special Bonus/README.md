# [1873. 计算特殊奖金 (Calculate Special Bonus)](https://leetcode.cn/problems/calculate-special-bonus/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/calculate-special-bonus/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculate-special-bonus/description/) | 源码：[SQL](./1873%20Calculate%20Special%20Bonus.sql)

## 题目描述

<p>表: <code>Employees</code></p>

<pre>
+-------------+---------+
| 列名        | 类型     |
+-------------+---------+
| employee_id | int     |
| name        | varchar |
| salary      | int     |
+-------------+---------+
employee_id 是这个表的主键(具有唯一值的列)。
此表的每一行给出了雇员id ，名字和薪水。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，计算每个雇员的奖金。如果一个雇员的 id 是 <strong>奇数</strong> 并且他的名字不是以 <code>'M'</code> <strong>开头</strong>，那么他的奖金是他工资的 <code>100%</code> ，否则奖金为 <code>0</code> 。</p>

<p>返回的结果按照&nbsp;<code>employee_id</code>&nbsp;排序。</p>

<p>返回结果格式如下面的例子所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Employees 表:
+-------------+---------+--------+
| employee_id | name    | salary |
+-------------+---------+--------+
| 2           | Meir    | 3000   |
| 3           | Michael | 3800   |
| 7           | Addilyn | 7400   |
| 8           | Juan    | 6100   |
| 9           | Kannon  | 7700   |
+-------------+---------+--------+
<strong>输出：</strong>
+-------------+-------+
| employee_id | bonus |
+-------------+-------+
| 2           | 0     |
| 3           | 0     |
| 7           | 7400  |
| 8           | 0     |
| 9           | 7700  |
+-------------+-------+
<strong>解释：</strong>
因为雇员id是偶数，所以雇员id 是2和8的两个雇员得到的奖金是0。
雇员id为3的因为他的名字以'M'开头，所以，奖金是0。
其他的雇员得到了百分之百的奖金。</pre>

## 解题思路（中文）

### 方法一：IF 语句 + ORDER BY 子句

> **思考**
>
> 奇数学工号且姓名不以 $M$ 开头的雇员拿全额奖金，其余为 $0$，并按工号排序。规则可在投影时直接写出。
>
> 用 $\textit{IF}$ 把「工号为偶数或姓名以 $M$ 开头」映射为 $0$，否则取 $\textit{salary}$，再 $\textit{ORDER BY}$ $\textit{employee\_id}$。

我们可以使用 $\textit{IF}$ 语句来判断奖金的计算方式，然后使用 `ORDER BY` 将结果按照 $\textit{employee\_id}$ 排序。

## Solution Explanation (English)

### Solution 1: IF Statement + ORDER BY Clause

> **Thinking**
>
> Employees with an odd id whose name does not start with $M$ receive their salary as a bonus; others get $0$. The rule belongs in the select list.
>
> $\textit{IF}$ maps an even id or a name starting with $M$ to $0$, otherwise $\textit{salary}$, then $\textit{ORDER BY}$ $\textit{employee\_id}$.

We can use the $\textit{IF}$ statement to determine the calculation method of the bonus, and then use `ORDER BY` to sort the results by $\textit{employee\_id}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 employees 表"]) --> A{"employee_id 为偶数 或 name 以 'M' 开头?"}
    A -->|"是"| B["IF 计算 bonus = 0"]
    A -->|"否"| C["IF 计算 bonus = salary"]
    B --> D["按 employee_id 升序排列"]
    C --> D
    D --> Z(["输出 employee_id 与 bonus"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1873 Calculate Special Bonus.sql](./1873%20Calculate%20Special%20Bonus.sql)

```sql
-- @desc see:https://leetcode.com/problems/calculate-special-bonus/description/

# Write your MySQL query statement below
SELECT
    employee_id,
    IF(employee_id % 2 = 0 OR LEFT(name, 1) = 'M', 0, salary) AS bonus
FROM employees
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1873](https://leetcode.cn/problems/calculate-special-bonus/description/) · [LeetCode #1873](https://leetcode.com/problems/calculate-special-bonus/description/)。
