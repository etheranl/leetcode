# [2118. 建立方程 (Build the Equation) 🔒](https://leetcode.cn/problems/build-the-equation/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/build-the-equation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/build-the-equation/description/) | 源码：[SQL](./2118%20Build%20the%20Equation.sql)

## 题目描述

<p>表: <code>Terms</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| power       | int  |
| factor      | int  |
+-------------+------+
power 是该表具有唯一值的列。
该表的每一行包含关于方程的一项的信息。
power 是范围为 [0, 100] 的整数。
factor 是范围为 [-100,100] 的整数，且不能为零。
</pre>

<p>&nbsp;</p>

<p>你有一个非常强大的程序，可以解决世界上任何单变量的方程。传递给程序的方程必须格式化如下:</p>

<ul>
	<li>左边 (LHS) 应该包含所有的术语。</li>
	<li>右边 (RHS) 应该是零。</li>
	<li>LHS 的每一项应遵循 <code>"&lt;sign&gt;&lt;fact&gt;X^&lt;pow&gt;"</code>&nbsp;的格式，其中:
	<ul>
		<li><code>&lt;sign&gt;</code> 是 <code>"+"</code> 或者&nbsp;<code>"-"</code>。</li>
		<li><code>&lt;fact&gt;</code>&nbsp;是&nbsp;<code>factor</code>&nbsp;的 <strong>绝对值</strong>。</li>
		<li><code>&lt;pow&gt;</code> 是 <code>power</code>&nbsp;的值。</li>
	</ul>
	</li>
	<li>如果幂是 <code>1</code>, 不要加上&nbsp;<code>"^&lt;pow&gt;"</code>.
	<ul>
		<li>例如, 如果&nbsp;<code>power = 1</code> 并且&nbsp;<code>factor = 3</code>, 将有 <code>"+3X"</code>。</li>
	</ul>
	</li>
	<li>如果幂是 <code>0</code>,&nbsp;不要加上&nbsp;<code>"X"</code> 和&nbsp;<code>"^&lt;pow&gt;"</code>.
	<ul>
		<li>例如, 如果&nbsp;<code>power = 0</code> 并且&nbsp;<code>factor = -3</code>, 将有 <code>"-3"</code>。</li>
	</ul>
	</li>
	<li>LHS 中的幂应该按 <strong>降序排序</strong>。</li>
</ul>

<p data-group="1-1">编写一个解决方案来构建方程。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Terms 表:
+-------+--------+
| power | factor |
+-------+--------+
| 2     | 1      |
| 1     | -4     |
| 0     | 2      |
+-------+--------+
<strong>输出:</strong> 
+--------------+
| equation     |
+--------------+
| +1X^2-4X+2=0 |
+--------------+
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入:</strong> 
Terms 表:
+-------+--------+
| power | factor |
+-------+--------+
| 4     | -4     |
| 2     | 1      |
| 1     | -1     |
+-------+--------+
<strong>输出:</strong> 
+-----------------+
| equation        |
+-----------------+
| -4X^4+1X^2-1X=0 |
+-----------------+
</pre>

<p>&nbsp;</p>

<p><strong>扩展:</strong> 如果幂函数不是主键，但每个幂函数在答案中都是唯一的，那么解决方案中需要改变什么?</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要把多项式各项按幂次从高到低拼成一行，并处理常数项、一次项与高次项的系数符号。若在应用层循环拼串，顺序与符号分支容易出错。
>
> 用 $\texttt{CASE}$ 按 $\textit{power}$ 生成每一项的文本：零次只写系数，一次写系数与 `X`，其余写 `X^` 与次数；正系数补 `+`。
>
> 再按幂次降序 $\texttt{GROUP\_CONCAT}$，末尾接 `=0` 即得方程。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The polynomial must be printed from highest power to lowest, with different text for the constant, linear, and higher terms, plus signs on positive coefficients. Building that in application code is easy to get wrong.
>
> A $\texttt{CASE}$ on $\textit{power}$ formats each term: coefficient only for degree $0$, coefficient and `X` for degree $1$, otherwise `X^` plus the exponent, with a leading `+` when the factor is positive.
>
> $\texttt{GROUP\_CONCAT}$ in descending power, then append `=0`, yields the equation.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Terms 表 (power, factor)"]) --> A["按 power 分支用 CASE 拼接系数符号与 X 或 X^power"]
    A --> B["正系数前补加号, 零次项不带 X, 一次项省略幂次"]
    B --> C["按 power 降序使用 GROUP_CONCAT 无分隔连接各项"]
    C --> D["在拼接字符串末尾附加 =0"]
    D --> Z(["输出完整多项式方程"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2118 Build the Equation.sql](./2118%20Build%20the%20Equation.sql)

```sql
-- @desc see:https://leetcode.com/problems/build-the-equation/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            power,
            CASE power
                WHEN 0 THEN IF(factor > 0, CONCAT('+', factor), factor)
                WHEN 1 THEN CONCAT(
                    IF(factor > 0, CONCAT('+', factor), factor),
                    'X'
                )
                ELSE CONCAT(
                    IF(factor > 0, CONCAT('+', factor), factor),
                    'X^',
                    power
                )
            END AS it
        FROM Terms
    )
SELECT
    CONCAT(GROUP_CONCAT(it ORDER BY power DESC SEPARATOR ""), '=0') AS equation
FROM T;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2118](https://leetcode.cn/problems/build-the-equation/description/) · [LeetCode #2118](https://leetcode.com/problems/build-the-equation/description/)。
