# [626. 换座位 (Exchange Seats)](https://leetcode.cn/problems/exchange-seats/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/exchange-seats/description/) · [LeetCode 英文题面](https://leetcode.com/problems/exchange-seats/description/) | 源码：[SQL](./626%20Exchange%20Seats.sql)

## 题目描述

<p>表:&nbsp;<code>Seat</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| student     | varchar |
+-------------+---------+
<code>id</code> 是该表的主键（唯一值）列。
该表的每一行都表示学生的姓名和 ID。
ID 序列始终从 1 开始并连续增加。
</pre>

<p>&nbsp;</p>

<p>编写解决方案来交换每两个连续的学生的座位号。如果学生的数量是奇数，则最后一个学生的id不交换。</p>

<p>按 <code>id</code> <strong>升序</strong> 返回结果表。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Seat 表:
+----+---------+
| id | student |
+----+---------+
| 1  | Abbot   |
| 2  | Doris   |
| 3  | Emerson |
| 4  | Green   |
| 5  | Jeames  |
+----+---------+
<strong>输出:</strong> 
+----+---------+
| id | student |
+----+---------+
| 1  | Doris   |
| 2  | Abbot   |
| 3  | Green   |
| 4  | Emerson |
| 5  | Jeames  |
+----+---------+
<strong>解释:
</strong>请注意，如果学生人数为奇数，则不需要更换最后一名学生的座位。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 相邻奇偶座位互换，最后一人若落单则不动。自连接可按「配对 id」取对方姓名。
>
> `(id+1)^1-1` 把奇数映到下一偶数、偶数映到上一奇数。左连接后 `COALESCE` 在没有搭档时保留原名。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Adjacent odd/even seats swap, and a leftover last seat stays. A self-join can fetch the partner's name.
>
> `(id+1)^1-1` maps an odd id to the next even and an even id to the previous odd. `COALESCE` keeps the original name when the join misses.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Seat 表"]) --> A["左连接自身 s2 ON (s1.id + 1) ^ 1 - 1 = s2.id"]
    A --> B["奇数行配下一偶数行, 偶数行配上一奇数行"]
    B --> C["COALESCE(s2.student, s1.student) 处理落单末位"]
    C --> Z(["按 s1.id 升序输出换座结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[626 Exchange Seats.sql](./626%20Exchange%20Seats.sql)

```sql
-- @desc see:https://leetcode.com/problems/exchange-seats/description/

# Write your MySQL query statement below
SELECT s1.id, COALESCE(s2.student, s1.student) AS student
FROM Seat AS s1
LEFT JOIN Seat AS s2 ON (s1.id + 1) ^ 1 - 1 = s2.id
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #626](https://leetcode.cn/problems/exchange-seats/description/) · [LeetCode #626](https://leetcode.com/problems/exchange-seats/description/)。
