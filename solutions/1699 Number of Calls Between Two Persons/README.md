# [1699. 两人之间的通话次数 (Number of Calls Between Two Persons) 🔒](https://leetcode.cn/problems/number-of-calls-between-two-persons/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-calls-between-two-persons/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-calls-between-two-persons/description/) | 源码：[SQL](./1699%20Number%20of%20Calls%20Between%20Two%20Persons.sql)

## 题目描述

<p>表：&nbsp;<code>Calls</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| from_id     | int     |
| to_id       | int     |
| duration    | int     |
+-------------+---------+
该表没有主键(具有唯一值的列)，它可能包含重复项。
该表包含 from_id 与 to_id 间的一次电话的时长。
from_id != to_id
</pre>

<p>&nbsp;</p>

<p>编写解决方案，统计每一对用户&nbsp;<code>(person1, person2)</code>&nbsp;之间的通话次数和通话总时长，其中&nbsp;<code>person1 &lt; person2</code>&nbsp;。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Calls 表：
+---------+-------+----------+
| from_id | to_id | duration |
+---------+-------+----------+
| 1       | 2     | 59       |
| 2       | 1     | 11       |
| 1       | 3     | 20       |
| 3       | 4     | 100      |
| 3       | 4     | 200      |
| 3       | 4     | 200      |
| 4       | 3     | 499      |
+---------+-------+----------+
<strong>输出：</strong>
+---------+---------+------------+----------------+
| person1 | person2 | call_count | total_duration |
+---------+---------+------------+----------------+
| 1       | 2       | 2          | 70             |
| 1       | 3       | 1          | 20             |
| 3       | 4       | 4          | 999            |
+---------+---------+------------+----------------+
<strong>解释：</strong>
用户 1 和 2 打过 2 次电话，总时长为 70 (59 + 11)。
用户 1 和 3 打过 1 次电话，总时长为 20。
用户 3 和 4 打过 4 次电话，总时长为 999 (100 + 200 + 200 + 499)。</pre>

## 解题思路（中文）

### 方法一：分组求和统计

> **思考**
>
> 通话无向， $(a,b)$ 与 $(b,a)$ 应算作同一对。把较小编号定为 $\texttt{person1}$、较大者为 $\texttt{person2}$ 再分组。
>
> $\texttt{IF}$ 规范化两端，按两列 $\texttt{GROUP BY}$，统计次数与时长之和。

我们可以用 `if` 函数或者 `least` 和 `greatest` 函数来将 `from_id` 和 `to_id` 转换成 `person1` 和 `person2`，然后按照 `person1` 和 `person2` 分组求和统计即可。

## Solution Explanation (English)

### Solution 1: Grouping and Summing

> **Thinking**
>
> Calls are undirected, so $(a,b)$ and $(b,a)$ are one pair. Normalize the smaller id as $\texttt{person1}$ and the larger as $\texttt{person2}$, then group.
>
> $\texttt{IF}$ canonicalizes the endpoints; $\texttt{GROUP BY}$ those two columns yields the count and total duration.

We can use the `if` function or the `least` and `greatest` functions to convert `from_id` and `to_id` into `person1` and `person2`, and then group by `person1` and `person2` and sum the values.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Calls 通话记录表"]) --> A["用 IF 规范化两端：小号为 person1，大号为 person2"]
    A --> B["按 person1 与 person2 执行 GROUP BY 分组"]
    B --> C["使用 COUNT(1) 统计通话次数 call_count"]
    C --> D["使用 SUM(duration) 汇总总时长 total_duration"]
    D --> Z(["返回每对用户的通话统计"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1699 Number of Calls Between Two Persons.sql](./1699%20Number%20of%20Calls%20Between%20Two%20Persons.sql)

```sql
-- @desc see:https://leetcode.com/problems/number-of-calls-between-two-persons/description/

# Write your MySQL query statement below
SELECT
    IF(from_id < to_id, from_id, to_id) AS person1,
    IF(from_id < to_id, to_id, from_id) AS person2,
    COUNT(1) AS call_count,
    SUM(duration) AS total_duration
FROM Calls
GROUP BY 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1699](https://leetcode.cn/problems/number-of-calls-between-two-persons/description/) · [LeetCode #1699](https://leetcode.com/problems/number-of-calls-between-two-persons/description/)。
