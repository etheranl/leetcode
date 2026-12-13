# [3140. 连续空余座位 II (Consecutive Available Seats II) 🔒](https://leetcode.cn/problems/consecutive-available-seats-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/consecutive-available-seats-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/consecutive-available-seats-ii/description/) | 源码：[SQL](./3140%20Consecutive%20Available%20Seats%20II.sql)

## 题目描述

<p>表：<code>Cinema</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| seat_id     | int  |
| free        | bool |
+-------------+------+
seat_id 是这张表中的自增列。
这张表的每一行表示第 i 个作为是否空余。1 表示空余，而 0 表示被占用。
</pre>

<p>编写一个解决方案来找到电影院中 <strong>最长的空余座位</strong> 的 <strong>长度</strong>。</p>

<p>注意：</p>

<ul>
	<li>保证 <strong>最多有一个</strong> 最长连续序列。</li>
	<li>如果有 <strong>多个</strong> <strong>相同长度</strong> 的连续序列，将它们全部输出。</li>
</ul>

<p>返回结果表以&nbsp;<code>first_seat_id</code>&nbsp;<strong>升序排序</strong>。</p>

<p>结果表的格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>Cinema 表：</p>

<pre class="example-io">
+---------+------+
| seat_id | free |
+---------+------+
| 1       | 1    |
| 2       | 0    |
| 3       | 1    |
| 4       | 1    |
| 5       | 1    |
+---------+------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-----------------+----------------+-----------------------+
| first_seat_id   | last_seat_id   | consecutive_seats_len |
+-----------------+----------------+-----------------------+
| 3               | 5              | 3                     |
+-----------------+----------------+-----------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>可用座位的最长连续序列从座位 3 开始，到座位 5 结束，长度为 3。</li>
</ul>
输出表以 first_seat_id 升序排序。</div>

## 解题思路（中文）

### 方法一：使用窗口函数

> **思考**
>
> 需要所有最长的连续空座区间。用变量扫一遍可以做，但 SQL 中更自然的是把连续编号归到同一组。
>
> 空座的 $\textit{seat\_id}$ 减去其名次后，同一段连续座位得到相同差值，可作分组键。
>
> 因此筛出 $\textit{free}=1$，按 $\textit{seat\_id}-\textit{RANK}()$ 分组求最小、最大编号与长度，再取长度最大的组并按左端排序。

我们首先找到所有空闲座位，然后将座位进行分组，分组的依据是座位的编号减去它的排名。这样一来，连续的空闲座位将会被分到同一组。接着我们找到每组中的最小座位编号、最大座位编号和连续座位的长度。最后我们找到连续座位长度最大的组，输出这个组的最小座位编号、最大座位编号和连续座位的长度。

## Solution Explanation (English)

### Solution 1: Using Window Function

> **Thinking**
>
> Every longest run of free seats is required. A procedural scan works, but SQL groups consecutive ids more naturally.
>
> Subtracting a free seat's rank from $\textit{seat\_id}$ yields a constant on each contiguous run, which becomes the group key.
>
> Keep $\textit{free}=1$, group by $\textit{seat\_id}-\textit{RANK}()$, compute min, max, and length, then keep the maximum-length groups ordered by the left seat.

First, we find all the vacant seats, and then group the seats. The grouping is based on the seat number minus its ranking. In this way, consecutive vacant seats will be grouped together. Then we find the minimum seat number, maximum seat number, and length of consecutive seats in each group. Finally, we find the group with the longest length of consecutive seats, and output the minimum seat number, maximum seat number, and length of consecutive seats in this group.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Cinema 座位表"]) --> A["过滤 free = 1 的空闲座位"]
    A --> B["计算分组键 gid = seat_id - RANK()"]
    B --> C["按 gid 分组统计首座、末座及连续长度"]
    C --> D["对连续长度用 RANK() 降序排名"]
    D --> Z(["筛选排名为 1 的区间按首座升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3140 Consecutive Available Seats II.sql](./3140%20Consecutive%20Available%20Seats%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/consecutive-available-seats-ii/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            *,
            seat_id - (RANK() OVER (ORDER BY seat_id)) AS gid
        FROM Cinema
        WHERE free = 1
    ),
    P AS (
        SELECT
            MIN(seat_id) AS first_seat_id,
            MAX(seat_id) AS last_seat_id,
            COUNT(1) AS consecutive_seats_len,
            RANK() OVER (ORDER BY COUNT(1) DESC) AS rk
        FROM T
        GROUP BY gid
    )
SELECT first_seat_id, last_seat_id, consecutive_seats_len
FROM P
WHERE rk = 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3140](https://leetcode.cn/problems/consecutive-available-seats-ii/description/) · [LeetCode #3140](https://leetcode.com/problems/consecutive-available-seats-ii/description/)。
