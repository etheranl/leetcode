# [180. 连续出现的数字 (Consecutive Numbers)](https://leetcode.cn/problems/consecutive-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/consecutive-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/consecutive-numbers/description/) | 源码：[SQL](./180%20Consecutive%20Numbers.sql)

## 题目描述

<p>表：<code>Logs</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| num         | varchar |
+-------------+---------+
在 SQL 中，id 是该表的主键。
id 是一个自增列。</pre>

<p>&nbsp;</p>

<p>找出所有至少连续出现三次的数字。</p>

<p>返回的结果表中的数据可以按 <strong>任意顺序</strong> 排列。</p>

<p>结果格式如下面的例子所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Logs 表：
+----+-----+
| id | num |
+----+-----+
| 1  | 1   |
| 2  | 1   |
| 3  | 1   |
| 4  | 2   |
| 5  | 1   |
| 6  | 2   |
| 7  | 2   |
+----+-----+
<strong>输出：</strong>
Result 表：
+-----------------+
| ConsecutiveNums |
+-----------------+
| 1               |
+-----------------+
<strong>解释：</strong>1 是唯一连续出现至少三次的数字。</pre>

## 解题思路（中文）

### 方法一：两次连接

> **思考**
>
> 找出至少连续三次出现的数字。把日志自连接两次，约束相邻行 $id$ 相差 $1$ 且 $\textit{num}$ 相同，即可锁住长度为 $3$ 的窗口，再对数字去重。

我们可以使用两次连接来解决这个问题。

我们首先进行一次自连接，连接条件是 `l1.num = l2.num` 并且 `l1.id = l2.id - 1`，这样我们就可以找出所有至少连续出现两次的数字。然后，我们再进行一次自连接，连接条件是 `l2.num = l3.num` 并且 `l2.id = l3.id - 1`，这样我们就可以找出所有至少连续出现三次的数字。最后，我们只需要筛选出去重的 `l2.num` 即可。

## Solution Explanation (English)

### Solution 1: Two Joins

> **Thinking**
>
> Find numbers that appear at least three times in a row. Self-join the log twice, requiring adjacent $id$s to differ by $1$ and $\textit{num}$ to match. That pins a window of length $3$; then distinct the values.

We can use two joins to solve this problem.

First, we perform a self-join with the condition `l1.num = l2.num` and `l1.id = l2.id - 1`, so that we can find all numbers that appear at least twice in a row. Then, we perform another self-join with the condition `l2.num = l3.num` and `l2.id = l3.id - 1`, so that we can find all numbers that appear at least three times in a row. Finally, we only need to select the distinct `l2.num`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Logs 日志表"]) --> A["自连接 l1 与 l2: l1.id = l2.id - 1 且同 num"]
    A --> B["再自连接 l3: l2.id = l3.id - 1 且同 num"]
    B --> C["锁住连续出现 3 次的数字窗口"]
    C --> D["对 l2.num 执行 DISTINCT 去重"]
    D --> Z(["输出 ConsecutiveNums"])
```

## 代码实现 / Implementation

### SQL

> 源码：[180 Consecutive Numbers.sql](./180%20Consecutive%20Numbers.sql)

```sql
-- @desc see:https://leetcode.com/problems/consecutive-numbers/description/

# Write your MySQL query statement below
SELECT DISTINCT l2.num AS ConsecutiveNums
FROM Logs AS l1
JOIN Logs AS l2 ON l1.id = l2.id - 1 AND l1.num = l2.num
JOIN Logs AS l3 ON l2.id = l3.id - 1 AND l2.num = l3.num;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #180](https://leetcode.cn/problems/consecutive-numbers/description/) · [LeetCode #180](https://leetcode.com/problems/consecutive-numbers/description/)。
