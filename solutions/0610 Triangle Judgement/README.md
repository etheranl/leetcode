# [610. 判断三角形 (Triangle Judgement)](https://leetcode.cn/problems/triangle-judgement/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/triangle-judgement/description/) · [LeetCode 英文题面](https://leetcode.com/problems/triangle-judgement/description/) | 源码：[SQL](./610%20Triangle%20Judgement.sql)

## 题目描述

<p>表:&nbsp;<code>Triangle</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| x           | int  |
| y           | int  |
| z           | int  |
+-------------+------+
在 SQL 中，(x, y, z)是该表的主键列。
该表的每一行包含三个线段的长度。
</pre>

<p>&nbsp;</p>

<p>对每三个线段报告它们是否可以形成一个三角形。</p>

<p>以&nbsp;<strong>任意顺序&nbsp;</strong>返回结果表。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Triangle 表:
+----+----+----+
| x  | y  | z  |
+----+----+----+
| 13 | 15 | 30 |
| 10 | 20 | 15 |
+----+----+----+
<strong>输出:</strong> 
+----+----+----+----------+
| x  | y  | z  | triangle |
+----+----+----+----------+
| 13 | 15 | 30 | No       |
| 10 | 20 | 15 | Yes      |
+----+----+----+----------+</pre>

## 解题思路（中文）

### 方法一：IF 语句 + 三角形判断条件

> **思考**
>
> 三条边能否构成三角形只取决于三边不等式，无需过程化循环。
>
> 对每行用 `IF` 同时检查 $x+y>z$、 $x+z>y$、 $y+z>x$ 即可标出 `Yes`/`No`。

三条边能否构成三角形的条件是：任意两边之和大于第三边。因此，我们可以使用 `IF` 语句来判断是否满足这个条件，如果满足则返回 `Yes`，否则返回 `No`。

## Solution Explanation (English)

### Solution 1: IF Statement + Triangle Inequality

> **Thinking**
>
> Three lengths form a triangle iff the three triangle inequalities hold.
>
> An `IF` on $x+y>z$, $x+z>y$, and $y+z>x$ labels each row `Yes` or `No`.

The condition for whether three sides can form a triangle is that the sum of any two sides is greater than the third side. Therefore, we can use an `IF` statement to determine whether this condition is satisfied. If it is satisfied, we return `Yes`, otherwise we return `No`.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Triangle 表"]) --> A["读取每行三边 x, y, z"]
    A --> B{"x+y 大于 z 且 x+z 大于 y 且 y+z 大于 x?"}
    B -->|"是"| C(["IF 输出 Yes"])
    B -->|"否"| D(["IF 输出 No"])
```

## 代码实现 / Implementation

### SQL

> 源码：[610 Triangle Judgement.sql](./610%20Triangle%20Judgement.sql)

```sql
-- @desc see:https://leetcode.com/problems/triangle-judgement/description/

# Write your MySQL query statement below
SELECT
    *,
    IF(x + y > z AND x + z > y AND y + z > x, 'Yes', 'No') AS triangle
FROM Triangle;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #610](https://leetcode.cn/problems/triangle-judgement/description/) · [LeetCode #610](https://leetcode.com/problems/triangle-judgement/description/)。
