# [1440. 计算布尔表达式的值 (Evaluate Boolean Expression) 🔒](https://leetcode.cn/problems/evaluate-boolean-expression/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/evaluate-boolean-expression/description/) · [LeetCode 英文题面](https://leetcode.com/problems/evaluate-boolean-expression/description/) | 源码：[SQL](./1440%20Evaluate%20Boolean%20Expression.sql)

## 题目描述

<p>表 <code>Variables</code>:</p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| name          | varchar |
| value         | int     |
+---------------+---------+
在 SQL 中，name 是该表主键.
该表包含了存储的变量及其对应的值.
</pre>

<p>&nbsp;</p>

<p>表 <code>Expressions</code>:</p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| left_operand  | varchar |
| operator      | enum    |
| right_operand | varchar |
+---------------+---------+
在 SQL 中，(left_operand, operator, right_operand) 是该表主键.
该表包含了需要计算的布尔表达式.
operator 是枚举类型, 取值于('&lt;', '&gt;', '=')
left_operand 和 right_operand 的值保证存在于 Variables 表单中.
</pre>

<p>&nbsp;</p>

<p>计算表 <code>Expressions</code>&nbsp;中的布尔表达式。</p>

<p>返回的结果表 <strong>无顺序要求</strong> 。</p>

<p>结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Variables 表:
+------+-------+
| name | value |
+------+-------+
| x    | 66    |
| y    | 77    |
+------+-------+

Expressions 表:
+--------------+----------+---------------+
| left_operand | operator | right_operand |
+--------------+----------+---------------+
| x            | &gt;        | y             |
| x            | &lt;        | y             |
| x            | =        | y             |
| y            | &gt;        | x             |
| y            | &lt;        | x             |
| x            | =        | x             |
+--------------+----------+---------------+

<strong>输出:</strong>
+--------------+----------+---------------+-------+
| left_operand | operator | right_operand | value |
+--------------+----------+---------------+-------+
| x            | &gt;        | y             | false |
| x            | &lt;        | y             | true  |
| x            | =        | y             | false |
| y            | &gt;        | x             | true  |
| y            | &lt;        | x             | false |
| x            | =        | x             | true  |
+--------------+----------+---------------+-------+
<strong>解释：</strong>
如上所示, 你需要通过使用 Variables 表来找到 Expressions 表中的每一个布尔表达式的值.
</pre>

## 解题思路（中文）

### 方法一：等值连接 + CASE 表达式

> **思考**
>
> 表达式表只存变量名，数值在 `Variables` 中。需要把左右操作数都换成具体值再比较。对 `Variables` 做两次等值连接，分别绑定左、右操作数。
>
> `CASE` 按 `=`、`>`、`<` 三种运算符判断，成立则输出 `true`，否则 `false`。

我们可以通过等值连接，将 `Expressions` 表中的每一行与 `Variables` 表中的两行进行关联，关联的条件是 `left_operand = name` 和 `right_operand = name`，然后通过 `CASE` 表达式来判断布尔表达式的值。如果 `operator` 为 `=`，则判断两个值是否相等；如果 `operator` 为 `>`，则判断左值是否大于右值；如果 `operator` 为 `<`，则判断左值是否小于右值。若是，那么布尔表达式的值为 `true`，否则为 `false`。

## Solution Explanation (English)

### Solution 1: Equi-Join + CASE Expression

> **Thinking**
>
> `Expressions` stores names; values live in `Variables`. Join `Variables` twice to bind the left and right operands.
>
> A `CASE` evaluates `=`, `>`, and `<`, emitting `true` or `false`.

We can associate each row in the `Expressions` table with two rows in the `Variables` table using an equi-join, where the conditions for the association are `left_operand = name` and `right_operand = name`. Then, we can use a `CASE` expression to determine the value of the boolean expression. If the `operator` is `=`, we check if the two values are equal. If the `operator` is `>`, we check if the left value is greater than the right value. If the `operator` is `<`, we check if the left value is less than the right value. If the condition is true, the boolean expression evaluates to `true`, otherwise it evaluates to `false`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Variables 与 Expressions 表"]) --> A["Expressions 两次 JOIN Variables 分别绑定左、右操作数值 v1, v2"]
    A --> B["使用 CASE 表达式根据 operator 判断运算关系"]
    B --> C{"满足 =、大于 或 小于 对应数值比较?"}
    C -->|"是"| D["赋值列 value 为 'true'"]
    C -->|"否"| E["赋值列 value 为 'false'"]
    D --> Z(["输出表达式四元组及计算结果"])
    E --> Z
```

## 代码实现 / Implementation

### SQL

> 源码：[1440 Evaluate Boolean Expression.sql](./1440%20Evaluate%20Boolean%20Expression.sql)

```sql
-- @desc see:https://leetcode.com/problems/evaluate-boolean-expression/description/

# Write your MySQL query statement below
SELECT
    left_operand,
    operator,
    right_operand,
    CASE
        WHEN
            (
                (operator = '=' AND v1.value = v2.value)
                OR (operator = '>' AND v1.value > v2.value)
                OR (operator = '<' AND v1.value < v2.value)
            )
        THEN
            'true'
        ELSE 'false'
    END AS value
FROM Expressions AS e
JOIN Variables AS v1 ON e.left_operand = v1.name
JOIN Variables AS v2 ON e.right_operand = v2.name;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1440](https://leetcode.cn/problems/evaluate-boolean-expression/description/) · [LeetCode #1440](https://leetcode.com/problems/evaluate-boolean-expression/description/)。
