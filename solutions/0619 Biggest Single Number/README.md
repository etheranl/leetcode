# [619. 只出现一次的最大数字 (Biggest Single Number)](https://leetcode.cn/problems/biggest-single-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/biggest-single-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/biggest-single-number/description/) | 源码：[SQL](./619%20Biggest%20Single%20Number.sql)

## 题目描述

<p><code>MyNumbers</code> 表：</p>

<div class="original__bRMd">
<div>
<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| num         | int  |
+-------------+------+
该表可能包含重复项（换句话说，在SQL中，该表没有主键）。
这张表的每一行都含有一个整数。
</pre>

<p>&nbsp;</p>

<p><strong>单一数字</strong> 是在 <code>MyNumbers</code> 表中只出现一次的数字。</p>

<p>找出最大的 <strong>单一数字</strong> 。如果不存在 <strong>单一数字</strong> ，则返回&nbsp;<code>null</code> 。</p>

<p>查询结果如下例所示。</p>
<ptable> </ptable>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
MyNumbers 表：
+-----+
| num |
+-----+
| 8   |
| 8   |
| 3   |
| 3   |
| 1   |
| 4   |
| 5   |
| 6   |
+-----+
<strong>输出：</strong>
+-----+
| num |
+-----+
| 6   |
+-----+
<strong>解释：</strong>单一数字有 1、4、5 和 6 。
6 是最大的单一数字，返回 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>
MyNumbers table:
+-----+
| num |
+-----+
| 8   |
| 8   |
| 7   |
| 7   |
| 3   |
| 3   |
| 3   |
+-----+
<strong>输出：</strong>
+------+
| num  |
+------+
| null |
+------+
<strong>解释：</strong>输入的表中不存在单一数字，所以返回 null 。
</pre>
</div>
</div>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：分组 + 子查询

> **思考**
>
> 只要出现一次的数中的最大者；出现多次的数应丢弃。分组即可得到频次。
>
> `GROUP BY num HAVING COUNT=1` 得到所有「单一数」，外层再 `MAX`。没有这样的数时 `MAX` 自然为 `NULL`。

我们可以先将 `MyNumbers` 表按照 `num` 进行分组统计，找出只出现一次的数字，然后使用子查询找出最大的数字即可。

## Solution Explanation (English)

### Solution 1: Grouping and Subquery

> **Thinking**
>
> We want the largest number that occurs exactly once. Grouping yields frequencies.
>
> `HAVING COUNT=1` keeps the singles; an outer `MAX` returns the largest, or `NULL` if none exist.

We can first group the `MyNumbers` table by `num` and count the number of occurrences of each number. Then, we can use a subquery to find the maximum number among the numbers that appear only once.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["MyNumbers 表"]) --> A["子查询按 num 分组"]
    A --> B["HAVING COUNT(1) = 1 筛出只出现一次的数字"]
    B --> C["外层求 MAX(num)"]
    C --> Z(["输出最大单一数字 (无则 NULL)"])
```

## 代码实现 / Implementation

### SQL

> 源码：[619 Biggest Single Number.sql](./619%20Biggest%20Single%20Number.sql)

```sql
-- @desc see:https://leetcode.com/problems/biggest-single-number/description/

# Write your MySQL query statement below
SELECT MAX(num) AS num
FROM (
    SELECT num
    FROM MyNumbers
    GROUP BY 1
    HAVING COUNT(1) = 1
) AS t;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #619](https://leetcode.cn/problems/biggest-single-number/description/) · [LeetCode #619](https://leetcode.com/problems/biggest-single-number/description/)。
