# [3053. 根据长度分类三角形 (Classifying Triangles by Lengths) 🔒](https://leetcode.cn/problems/classifying-triangles-by-lengths/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`、`多边形`
>
> [力扣中文题面](https://leetcode.cn/problems/classifying-triangles-by-lengths/description/) · [LeetCode 英文题面](https://leetcode.com/problems/classifying-triangles-by-lengths/description/) | 源码：[SQL](./3053%20Classifying%20Triangles%20by%20Lengths.sql)

## 题目描述

<p>表：<font face="monospace"><code>Triangles</code></font></p>

<pre>
+-------------+------+ 
| Column Name | Type | 
+-------------+------+ 
| A           | int  | 
| B           | int  |
| C           | int  |
+-------------+------+
(A, B, C) 是这张表的主键。
每一行包含三角形三边的长度。
</pre>

<p>编写一个查询来找到 <strong>三角形</strong> 的类型。对于每一行输出下面的其中一个：</p>

<ul>
	<li><strong>Equilateral</strong>：<code>3</code>&nbsp;边长度相同的三角形。</li>
	<li><strong>Isosceles</strong>：<code>2</code>&nbsp;边长度相同的三角形。</li>
	<li><strong>Scalene</strong>：<code>3</code>&nbsp;边长度不同的三角形。</li>
	<li><strong>Not A Triangle</strong>：给定的&nbsp;<code>A</code>&nbsp;，<code>B</code>，<code>C</code>&nbsp;的值不能形成三角形。</li>
</ul>

<p>以 <strong>任何顺序</strong> 返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入:</strong> 
Triangles 表：
+----+----+----+
| A  | B  | C  |
+----+----+----+
| 20 | 20 | 23 |
| 20 | 20 | 20 |
| 20 | 21 | 22 |
| 13 | 14 | 30 |
+----+----+----+
<strong>输出：</strong> 
+----------------+
| triangle_type  | 
+----------------+
| Isosceles      | 
| Equilateral    |
| Scalene        |
| Not A Triangle |
+----------------+
<strong>解释：</strong> 
- 第一行的值形成了等腰三角形，因为 A = B。
- 第二行的值形成了等边三角形，因为 A = B = C.
- 第三行的值形成了斜三角形，因为 A != B != C.
- 第四行中的值不能形成三角形，因为边 A 和边 B 的和不大于边 C。</pre>

## 解题思路（中文）

### 方法一：使用 CASE WHEN 语句

> **思考**
>
> 三边在一行给出，需区分无法构成、等边、等腰与不等边。用一条 $\texttt{CASE}$ 按优先级判断即可。
>
> 先否定三角形不等式，再看三边相等，再看恰有两边相等。
>
> 布尔相加 $(A=B)+(B=C)+(A=C)=1$ 用来识别等腰而不误伤等边。

我们可以使用 `CASE WHEN` 语句来判断三角形的类型。

首先，我们需要判断三个边是否能够构成一个三角形。如果不能，我们返回 `Not A Triangle`。

然后，我们判断三个边的长度是否相等。如果相等，我们返回 `Equilateral`。

接着，我们判断是否有两个边的长度相等。如果有，我们返回 `Isosceles`。

否则，说明三个边的长度都不相等，我们返回 `Scalene`。

## Solution Explanation (English)

### Solution 1: Using CASE WHEN Statement

> **Thinking**
>
> Three sides sit on one row. We distinguish impossible, equilateral, isosceles, and scalene with a single prioritized $\texttt{CASE}$.
>
> Reject the triangle inequality first, then test three equal sides, then exactly one equal pair.
>
> The sum $(A=B)+(B=C)+(A=C)=1$ marks isosceles without catching equilateral.

We can use the `CASE WHEN` statement to determine the type of the triangle.

First, we need to determine whether the three sides can form a triangle. If not, we return `Not A Triangle`.

Then, we check if the lengths of the three sides are equal. If they are, we return `Equilateral`.

Next, we check if there are two sides with equal length. If there are, we return `Isosceles`.

Otherwise, it means that the lengths of the three sides are all different, so we return `Scalene`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Triangles 表各行 A, B, C"]) --> A{"任两边之和 ≤ 第三边?"}
    A -->|"是"| B["输出 Not A Triangle"]
    A -->|"否"| C{"A = B 且 B = C?"}
    C -->|"是"| D["输出 Equilateral"]
    C -->|"否"| E{"恰有两边相等?"}
    E -->|"是"| F["输出 Isosceles"]
    E -->|"否"| G["输出 Scalene"]
    B --> Z(["返回分类结果"])
    D --> Z
    F --> Z
    G --> Z
```

## 代码实现 / Implementation

### SQL

> 源码：[3053 Classifying Triangles by Lengths.sql](./3053%20Classifying%20Triangles%20by%20Lengths.sql)

```sql
-- @desc see:https://leetcode.com/problems/classifying-triangles-by-lengths/description/

# Write your MySQL query statement below
SELECT CASE
    WHEN A + B <= C OR A + C <= B OR B + C <= A THEN 'Not A Triangle'
    WHEN A = B AND B = c THEN 'Equilateral'
    WHEN (A = B) + (B = C) + (A = C) = 1 THEN 'Isosceles'
    ELSE 'Scalene'
END AS triangle_type
FROM Triangles;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3053](https://leetcode.cn/problems/classifying-triangles-by-lengths/description/) · [LeetCode #3053](https://leetcode.com/problems/classifying-triangles-by-lengths/description/)。
