# [3124. 查找最长的电话 (Find Longest Calls) 🔒](https://leetcode.cn/problems/find-longest-calls/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-longest-calls/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-longest-calls/description/) | 源码：[SQL](./3124%20Find%20Longest%20Calls.sql)

## 题目描述

<p>表：<code>Contacts</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| first_name  | varchar |
| last_name   | varchar |
+-------------+---------+
id 是这张表的主键（有不同值的列）。
id 是 Calls 表的外键（引用列）。
这张表的每一行都包含 id，first_name 和 last_name。
</pre>

<p>表：<code>Calls</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| contact_id  | int  |
| type        | enum |
| duration    | int  |
+-------------+------+
(contact_id, type, duration) 是这张表的主键（有不同值的列）。
type 字段是 ('incoming', 'outgoing') 的 ENUM (category)。
这张表的每一行包含有 calls, 包括 contact_id，type 和以秒为单位的 duration 的信息。
</pre>

<p>编写一个解决方案来找到&nbsp;<strong>三个最长的呼入</strong>&nbsp;和&nbsp;<strong>呼出</strong>&nbsp;电话。</p>

<p>返回结果表，以&nbsp;<code>type</code>，<code>duration</code>&nbsp;和&nbsp;<code>first_name</code>&nbsp;<em><strong>降序排序</strong>&nbsp;，<code>duration</code>&nbsp;的格式必须为&nbsp;<strong>HH:MM:SS</strong>。</em></p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><b>输入：</b></p>

<p>Contacts 表：</p>

<pre class="example-io">
+----+------------+-----------+
| id | first_name | last_name |
+----+------------+-----------+
| 1  | John       | Doe       |
| 2  | Jane       | Smith     |
| 3  | Alice      | Johnson   |
| 4  | Michael    | Brown     |
| 5  | Emily      | Davis     |
+----+------------+-----------+        
</pre>

<p>Calls 表：</p>

<pre class="example-io">
+------------+----------+----------+
| contact_id | type     | duration |
+------------+----------+----------+
| 1          | incoming | 120      |
| 1          | outgoing | 180      |
| 2          | incoming | 300      |
| 2          | outgoing | 240      |
| 3          | incoming | 150      |
| 3          | outgoing | 360      |
| 4          | incoming | 420      |
| 4          | outgoing | 200      |
| 5          | incoming | 180      |
| 5          | outgoing | 280      |
+------------+----------+----------+
        </pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-----------+----------+-------------------+
| first_name| type     | duration_formatted|
+-----------+----------+-------------------+
| Michael   | incoming | 00:07:00          |
| Jane      | incoming | 00:05:00          |
| Emily     | incoming | 00:03:00          |
| Alice     | outgoing | 00:06:00          |
| Emily     | outgoing | 00:04:40          |
| Jane      | outgoing | 00:04:00          |
+-----------+----------+-------------------+
        </pre>

<p><strong>解释:</strong></p>

<ul>
	<li>Michael 有一通长达 7 分钟的呼入电话。</li>
	<li>Jane 有一通长达 5&nbsp;分钟的呼入电话。</li>
	<li>Emily 有一通长达 3&nbsp;分钟的呼入电话。</li>
	<li>Alice 有一通长达 6&nbsp;分钟的呼出电话。</li>
	<li>Emily 有一通长达 4&nbsp;分 40 秒的呼出电话。</li>
	<li>Jane 有一通长达 4&nbsp;分钟的呼出电话。</li>
</ul>

<p><b>注意：</b>输出表以&nbsp;type，duration&nbsp;和 first_name 降序排序。</p>
</div>

## 解题思路（中文）

### 方法一：等值连接 + 窗口函数

> **思考**
>
> 每种通话类型要保留时长前三名，并按类型、格式化时长和姓名降序输出。密集名次会在前面出现并列时把更短的通话也留在前三名里。
>
> 联系人与通话按编号等值连接后，在类型内对 $\textit{duration}$ 做 $\textit{RANK}$。并列共用名次，下一名次跳过，只保留名次不超过 $3$ 的行。
>
> 秒数格式化为时分秒后，三列都按降序排列。窗口排名决定入选，排序只决定输出顺序。

我们可以使用等值连接将两张表连接起来，然后使用窗口函数 `RANK()` 计算每个类型的电话的排名。最后，我们只需要筛选出排名前三的电话即可。

## Solution Explanation (English)

### Solution 1: Equi-Join + Window Function

> **Thinking**
>
> Each call type keeps its three longest calls, then the rows are sorted by type, formatted duration, and first name, all descending. A dense rank would keep a shorter call once earlier ties fill the first places.
>
> Equi-join contacts to calls and assign $\textit{RANK}$ by $\textit{duration}$ within each type. Ties share a rank and the next rank skips, so only ranks of at most $3$ remain.
>
> Format the seconds as `HH:MM:SS` and sort all three output columns descending. The window decides membership; the sort decides order.

We can use equi-join to connect the two tables, and then use the window function `RANK()` to calculate the ranking of each type of phone. Finally, we just need to filter out the top three phones.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Calls 与 Contacts 表"]) --> A["按 contact_id 等于 id 等值连接两表"]
    A --> B["SEC_TO_TIME 格式化通话时长为时分秒"]
    B --> C["按 type 分区 duration 降序计算 RANK 名次"]
    C --> D["过滤名次 rk ≤ 3 的记录"]
    D --> Z(["按 type、时长与姓名降序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3124 Find Longest Calls.sql](./3124%20Find%20Longest%20Calls.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-longest-calls/description/

WITH
    T AS (
        SELECT
            first_name,
            type,
            DATE_FORMAT(SEC_TO_TIME(duration), "%H:%i:%s") AS duration_formatted,
            RANK() OVER (
                PARTITION BY type
                ORDER BY duration DESC
            ) AS rk
        FROM Calls AS c1
        JOIN Contacts AS c2 ON c1.contact_id = c2.id
    )
SELECT
    first_name,
    type,
    duration_formatted
FROM T
WHERE rk <= 3
ORDER BY 2 DESC, 3 DESC, 1 DESC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3124](https://leetcode.cn/problems/find-longest-calls/description/) · [LeetCode #3124](https://leetcode.com/problems/find-longest-calls/description/)。
