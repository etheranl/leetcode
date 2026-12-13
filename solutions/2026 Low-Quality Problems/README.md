# [2026. 低质量的问题 (Low-Quality Problems) 🔒](https://leetcode.cn/problems/low-quality-problems/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/low-quality-problems/description/) · [LeetCode 英文题面](https://leetcode.com/problems/low-quality-problems/description/) | 源码：[SQL](./2026%20Low-Quality%20Problems.sql)

## 题目描述

<p>表：&nbsp;<code>Problems</code></p>

<pre>
+-------------+------+
| 列名         | 类型 |
+-------------+------+
| problem_id  | int  |
| likes       | int  |
| dislikes    | int  |
+-------------+------+
在 SQL 中，problem_id 是这张表的主键。
该表的每一行都表示一个力扣问题的喜欢和不喜欢的数量。
</pre>

<p>&nbsp;</p>

<p>找出&nbsp;<strong>低质量&nbsp;</strong>问题的 ID 集合。如果一个力扣问题的喜欢率（喜欢数除以总投票数）<strong>严格低于&nbsp;</strong><code>60%</code><strong>&nbsp;</strong>，则该问题为<strong>低质量</strong>问题。</p>

<p>按&nbsp;<code>problem_id</code> 升序排列返回结果表。</p>

<p>结果表的格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> 
Problems 表:
+------------+-------+----------+
| problem_id | likes | dislikes |
+------------+-------+----------+
| 6          | 1290  | 425      |
| 11         | 2677  | 8659     |
| 1          | 4446  | 2760     |
| 7          | 8569  | 6086     |
| 13         | 2050  | 4164     |
| 10         | 9002  | 7446     |
+------------+-------+----------+
<strong>输出:</strong> 
+------------+
| problem_id |
+------------+
| 7          |
| 10         |
| 11         |
| 13         |
+------------+
<strong>解释:</strong> 喜欢的比率如下:
- 问题 1: (4446 / (4446 + 2760)) * 100 = 61.69858%
- 问题 6: (1290 / (1290 + 425)) * 100 = 75.21866%
- 问题 7: (8569 / (8569 + 6086)) * 100 = 58.47151%
- 问题 10: (9002 / (9002 + 7446)) * 100 = 54.73006%
- 问题 11: (2677 / (2677 + 8659)) * 100 = 23.61503%
- 问题 13: (2050 / (2050 + 4164)) * 100 = 32.99002%
问题 7, 10, 11, 和 13 是低质量问题，因为它们的同类百分比低于60%。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 质量定义为 $\textit{likes}/(\textit{likes}+\textit{dislikes})$，筛出严格小于 $0.6$ 的题目并按编号排序。聚合与连接都不必，单表过滤即可。
>
> `WHERE` 写出该比值条件，`ORDER BY problem_id` 满足输出顺序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Quality is $\textit{likes}/(\textit{likes}+\textit{dislikes})$; we want ids strictly below $0.6$, sorted. No join or grouping is required.
>
> A single `WHERE` encodes the ratio and `ORDER BY problem_id` fixes the order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Problems 表"]) --> A["读取每道题目的 likes 与 dislikes 计数"]
    A --> B["WHERE 过滤赞踩比 likes / (likes + dislikes) 小于 0.6"]
    B --> C["按 problem_id 升序排序 ORDER BY problem_id"]
    C --> Z(["输出所有低质量问题的 problem_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2026 Low-Quality Problems.sql](./2026%20Low-Quality%20Problems.sql)

```sql
-- @desc see:https://leetcode.com/problems/low-quality-problems/description/

# Write your MySQL query statement below
SELECT problem_id
FROM Problems
WHERE likes / (likes + dislikes) < 0.6
ORDER BY problem_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2026](https://leetcode.cn/problems/low-quality-problems/description/) · [LeetCode #2026](https://leetcode.com/problems/low-quality-problems/description/)。
