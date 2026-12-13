# [2159. 分别排序两列 (Order Two Columns Independently) 🔒](https://leetcode.cn/problems/order-two-columns-independently/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/order-two-columns-independently/description/) · [LeetCode 英文题面](https://leetcode.com/problems/order-two-columns-independently/description/) | 源码：[SQL](./2159%20Order%20Two%20Columns%20Independently.sql)

## 题目描述

<p>表：<code>Data</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| first_col   | int  |
| second_col  | int  |
+-------------+------+
该表可能包含重复数据。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，使：</p>

<ul>
	<li><code>first_col</code> 按照<strong> 升序 </strong>排列。</li>
	<li><code>second_col</code> 按照 <strong>降序 </strong>排列。</li>
</ul>

<p>返回的结果格式如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Data 表：
+-----------+------------+
| first_col | second_col |
+-----------+------------+
| 4         | 2          |
| 2         | 3          |
| 3         | 1          |
| 1         | 4          |
+-----------+------------+
<strong>输出：</strong>
+-----------+------------+
| first_col | second_col |
+-----------+------------+
| 1         | 4          |
| 2         | 3          |
| 3         | 2          |
| 4         | 1          |
+-----------+------------+
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两列需分别排序：第一列升序，第二列降序，再按行对齐。不能按原行绑定排序。
>
> 用窗口函数分别给两列打名次，再按名次连接，即可把独立排序后的值配到同一行。
>
> $\textit{first\_col}$ 升序编号， $\textit{second\_col}$ 降序编号，等值连接 $rk$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The two columns must be sorted independently — the first ascending, the second descending — then aligned by row. Sorting the table as pairs would keep the original coupling.
>
> Window functions assign ranks in each column; a join on the rank lines up the independently ordered values.
>
> Number $\textit{first\_col}$ ascending and $\textit{second\_col}$ descending, then join on $rk$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Data 表两列数据"]) --> A["CTE S: 按 first_col 升序用 ROW_NUMBER() 生成名次 rk"]
    S --> B["CTE T: 按 second_col 降序用 ROW_NUMBER() 生成名次 rk"]
    A --> C["按名次字段 rk 对 S 与 T 做等值内连接"]
    B --> C
    C --> Z(["输出各自独立排序后重新对齐的两列"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2159 Order Two Columns Independently.sql](./2159%20Order%20Two%20Columns%20Independently.sql)

```sql
-- @desc see:https://leetcode.com/problems/order-two-columns-independently/description/

# Write your MySQL query statement below
WITH
    S AS (
        SELECT
            first_col,
            ROW_NUMBER() OVER (ORDER BY first_col) AS rk
        FROM Data
    ),
    T AS (
        SELECT
            second_col,
            ROW_NUMBER() OVER (ORDER BY second_col DESC) AS rk
        FROM Data
    )
SELECT first_col, second_col
FROM S
JOIN T USING (rk);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2159](https://leetcode.cn/problems/order-two-columns-independently/description/) · [LeetCode #2159](https://leetcode.com/problems/order-two-columns-independently/description/)。
