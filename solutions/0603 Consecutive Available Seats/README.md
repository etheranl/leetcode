# [603. 连续空余座位 (Consecutive Available Seats) 🔒](https://leetcode.cn/problems/consecutive-available-seats/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/consecutive-available-seats/description/) · [LeetCode 英文题面](https://leetcode.com/problems/consecutive-available-seats/description/) | 源码：[SQL](./603%20Consecutive%20Available%20Seats.sql)

## 题目描述

<p>表:&nbsp;<code>Cinema</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| seat_id     | int  |
| free        | bool |
+-------------+------+
Seat_id 是该表的自动递增主键列。
在 PostgreSQL 中，<code>free</code> 存储为整数。请使用 <code>::boolean</code> 将其转换为布尔格式。
该表的每一行表示第 i 个座位是否空闲。1 表示空闲，0 表示被占用。</pre>

<p>&nbsp;</p>

<p>查找电影院所有连续可用的座位。</p>

<p>返回按 <code>seat_id</code> <strong>升序排序&nbsp;</strong>的结果表。</p>

<p>测试用例的生成使得两个以上的座位连续可用。</p>

<p>结果表格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Cinema 表:
+---------+------+
| seat_id | free |
+---------+------+
| 1       | 1    |
| 2       | 0    |
| 3       | 1    |
| 4       | 1    |
| 5       | 1    |
+---------+------+
<strong>输出:</strong> 
+---------+
| seat_id |
+---------+
| 3       |
| 4       |
| 5       |
+---------+</pre>

## 解题思路（中文）

### 方法一：自连接

> **思考**
>
> 空座需与左右至少一侧相邻且亦空。对每个座位再查邻居可用相关子查询，但会重复探邻。
>
> 自连接 `ABS(id 差)=1` 且两侧都 `free`，自然得到所有「有空邻座」的座位，去重后即答案。

我们可以使用自连接的方式，将相邻的两个座位连接起来，然后筛选出连续空余的座位并去重排序即可。

## Solution Explanation (English)

### Solution 1: Self-Join

> **Thinking**
>
> A free seat counts only if it has a neighboring free seat. A correlated lookup of neighbors repeats the same probes.
>
> Self-join seats whose ids differ by $1$ and are both free; distinct ids in that join are the answer.

We can use a self-join to join the `Seat` table with itself, and then filter out the records where the `id` of the left seat is equal to the `id` of the right seat minus $1$, and where both seats are empty.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Cinema 表"]) --> A["自连接 Cinema a JOIN b"]
    A --> B["连接条件 ABS(a.seat_id - b.seat_id) = 1 且两侧 free"]
    B --> C["对 a.seat_id 去重 DISTINCT"]
    C --> Z(["按 seat_id 升序输出连续空座"])
```

## 代码实现 / Implementation

### SQL

> 源码：[603 Consecutive Available Seats.sql](./603%20Consecutive%20Available%20Seats.sql)

```sql
-- @desc see:https://leetcode.com/problems/consecutive-available-seats/description/

# Write your MySQL query statement below
SELECT DISTINCT a.seat_id
FROM Cinema AS a
JOIN Cinema AS b ON ABS(a.seat_id - b.seat_id) = 1 AND a.free AND b.free
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #603](https://leetcode.cn/problems/consecutive-available-seats/description/) · [LeetCode #603](https://leetcode.com/problems/consecutive-available-seats/description/)。
