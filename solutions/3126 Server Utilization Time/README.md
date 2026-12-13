# [3126. 服务器利用时间 (Server Utilization Time) 🔒](https://leetcode.cn/problems/server-utilization-time/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/server-utilization-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/server-utilization-time/description/) | 源码：[SQL](./3126%20Server%20Utilization%20Time.sql)

## 题目描述

<p>表：<code>Servers</code></p>

<pre>
+----------------+----------+
| Column Name    | Type     |
+----------------+----------+
| server_id      | int      |
| status_time    | datetime |
| session_status | enum     |
+----------------+----------+
(server_id, status_time, session_status) 是这张表的主键（有不同值的列的组合）。
session_status 是 ('start', 'stop') 的 ENUM (category)。
这张表的每一行包含 server_id, status_time 和 session_status。
</pre>

<p>编写一个解决方案来查找服务器 <strong>运行</strong> 的 <strong>总时间</strong>。输出应向下舍入为最接近的 <strong>整天数</strong>。</p>

<p>以 <strong>任意</strong> 顺序返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>Servers 表：</p>

<pre class="example-io">
+-----------+---------------------+----------------+
| server_id | status_time         | session_status |
+-----------+---------------------+----------------+
| 3         | 2023-11-04 16:29:47 | start          |
| 3         | 2023-11-05 01:49:47 | stop           |
| 3         | 2023-11-25 01:37:08 | start          |
| 3         | 2023-11-25 03:50:08 | stop           |
| 1         | 2023-11-13 03:05:31 | start          |
| 1         | 2023-11-13 11:10:31 | stop           |
| 4         | 2023-11-29 15:11:17 | start          |
| 4         | 2023-11-29 15:42:17 | stop           |
| 4         | 2023-11-20 00:31:44 | start          |
| 4         | 2023-11-20 07:03:44 | stop           |
| 1         | 2023-11-20 00:27:11 | start          |
| 1         | 2023-11-20 01:41:11 | stop           |
| 3         | 2023-11-04 23:16:48 | start          |
| 3         | 2023-11-05 01:15:48 | stop           |
| 4         | 2023-11-30 15:09:18 | start          |
| 4         | 2023-11-30 20:48:18 | stop           |
| 4         | 2023-11-25 21:09:06 | start          |
| 4         | 2023-11-26 04:58:06 | stop           |
| 5         | 2023-11-16 19:42:22 | start          |
| 5         | 2023-11-16 21:08:22 | stop           |
+-----------+---------------------+----------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-------------------+
| total_uptime_days |
+-------------------+
| 1                 |
+-------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 server ID 3：
	<ul>
		<li>从 2023-11-04 16:29:47 到 2023-11-05 01:49:47: ~9.3 小时</li>
		<li>从 2023-11-25 01:37:08 到 2023-11-25 03:50:08: ~2.2 小时</li>
		<li>从 2023-11-04 23:16:48 到 2023-11-05 01:15:48: ~1.98 小时</li>
	</ul>
	server 3 共计：~13.48 小时</li>
	<li>对于 server ID 1：
	<ul>
		<li>从 2023-11-13 03:05:31 到 2023-11-13 11:10:31: ~8 小时</li>
		<li>从 2023-11-20 00:27:11 到 2023-11-20 01:41:11: ~1.23 小时</li>
	</ul>
	server 1 共计：~9.23 小时</li>
	<li>对于 server ID 4:
	<ul>
		<li>从 2023-11-29 15:11:17 到 2023-11-29 15:42:17: ~0.52 小时</li>
		<li>从 2023-11-20 00:31:44 到 2023-11-20 07:03:44: ~6.53 小时</li>
		<li>从 2023-11-30 15:09:18 到 2023-11-30 20:48:18: ~5.65 小时</li>
		<li>从 2023-11-25 21:09:06 到 2023-11-26 04:58:06: ~7.82 小时</li>
	</ul>
	server 4 共计：~20.52 小时</li>
	<li>对于 server ID 5:
	<ul>
		<li>从 2023-11-16 19:42:22 到 2023-11-16 21:08:22: ~1.43 小时</li>
	</ul>
	server 5 共计：~1.43 小时</li>
</ul>
所有服务器的累积运行时间总计约为 44.46 小时，相当于一整天加上一些额外的小时。然而，由于我们只考虑整天，因此最终输出四舍五入为 1 整天。</div>

## 解题思路（中文）

### 方法一：运行深度配对

> **思考**
>
> 样例中同一台服务器会连续写入两次 $\texttt{start}$，再写入两次 $\texttt{stop}$。把每条 $\texttt{start}$ 配到下一行，会得到 $\texttt{start}$ 到下一次 $\texttt{start}$ 的间隔，外层 $\texttt{stop}$ 则不会进入任何一段。
>
> 题解给出的区间是后出现的 $\texttt{start}$ 先被 $\texttt{stop}$ 关闭： $23{:}16{:}48$ 配到 $01{:}15{:}48$， $16{:}29{:}47$ 配到 $01{:}49{:}47$。这与栈的出入顺序一致。
>
> 按时间维护深度， $\texttt{start}$ 为 $+1$、 $\texttt{stop}$ 为 $-1$。每条 $\texttt{start}$ 匹配其后第一条深度恰好比它小 $1$ 的 $\texttt{stop}$。各段秒数求和后整除 $86400$。

同一台服务器上的 $\texttt{start}$ 与 $\texttt{stop}$ 可能嵌套。按时间计算深度后，每条 $\texttt{start}$ 与其后第一条深度少 $1$ 的 $\texttt{stop}$ 组成一段运行时间。把全部段的秒数相加，再向下取整到整天。

## Solution Explanation (English)

### Solution 1: Running-Depth Pairing

> **Thinking**
>
> The sample writes two $\texttt{start}$ rows before the matching $\texttt{stop}$ rows. Pairing each $\texttt{start}$ with the next row measures a start-to-start gap and never reaches the outer $\texttt{stop}$.
>
> The listed intervals close the later $\texttt{start}$ first: $23{:}16{:}48$ with $01{:}15{:}48$, and $16{:}29{:}47$ with $01{:}49{:}47$. That is stack order.
>
> A running depth treats $\texttt{start}$ as $+1$ and $\texttt{stop}$ as $-1$. Each $\texttt{start}$ matches the earliest later $\texttt{stop}$ whose depth is one smaller. Sum those seconds and floor-divide by $86400$.

Starts and stops on one server may nest. After a running depth is computed in time order, each $\texttt{start}$ forms an interval with the earliest later $\texttt{stop}$ whose depth is one less. The seconds in those intervals are added and floored to whole days.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Servers 日志表"]) --> A["按 server_id 分区排序计算启停累计深度 depth"]
    A --> B["start 记 +1, stop 记 -1 配对内外层会话"]
    B --> C["按配对后的区间计算每段运行秒数"]
    C --> D["汇总所有会话秒数除以 3600 向下取整"]
    D --> Z(["输出总利用小时数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3126 Server Utilization Time.sql](./3126%20Server%20Utilization%20Time.sql)

```sql
-- @desc see:https://leetcode.com/problems/server-utilization-time/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            server_id,
            status_time,
            session_status,
            SUM(IF(session_status = 'start', 1, -1)) OVER (
                PARTITION BY server_id
                ORDER BY status_time, session_status
                ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
            ) AS depth
        FROM Servers
    )
SELECT FLOOR(SUM(TIMESTAMPDIFF(SECOND, start_time, stop_time)) / 86400) AS total_uptime_days
FROM (
    SELECT
        s.status_time AS start_time,
        MIN(t.status_time) AS stop_time
    FROM T AS s
    JOIN T AS t
        ON s.server_id = t.server_id
        AND t.session_status = 'stop'
        AND t.depth = s.depth - 1
        AND t.status_time > s.status_time
    WHERE s.session_status = 'start'
    GROUP BY s.server_id, s.status_time
) AS p;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3126](https://leetcode.cn/problems/server-utilization-time/description/) · [LeetCode #3126](https://leetcode.com/problems/server-utilization-time/description/)。
