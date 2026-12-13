# [2893. 计算每个区间内的订单 (Calculate Orders Within Each Interval) 🔒](https://leetcode.cn/problems/calculate-orders-within-each-interval/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/calculate-orders-within-each-interval/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculate-orders-within-each-interval/description/) | 源码：[SQL](./2893%20Calculate%20Orders%20Within%20Each%20Interval.sql)

## 题目描述

<p>表：&nbsp;<code><font face="monospace">Orders</font></code></p>

<pre>
+-------------+------+ 
| Column Name | Type | 
+-------------+------+ 
| minute      | int  | 
| order_count | int  |
+-------------+------+
minute 是该表的主键。
该表的每一行包含分钟数以及在特定分钟数内收到的订单数量。总行数将是 6 的倍数。</pre>

<p>编写一个查询，计算每个&nbsp;<strong>区间</strong><b>&nbsp;</b>内的&nbsp;<b>总订单数量。</b>&nbsp;每个区间被定义为&nbsp;<code>6</code>&nbsp;分钟的组合。</p>

<ul>
	<li>&nbsp;<code>1</code>&nbsp;到&nbsp;<code>6</code>&nbsp;分钟属于第&nbsp;<code>1</code>&nbsp;个区间，而&nbsp;<code>7</code>&nbsp;到&nbsp;<code>12</code>&nbsp;分钟属于第&nbsp;<code>2</code>&nbsp;个区间，以此类推。</li>
</ul>

<p>按 <em><strong>升序顺序</strong></em> <em>返回</em><em>结果表，</em>按<em>&nbsp;<strong>interval_no</strong>&nbsp;排序。</em></p>

<p>结果表的格式如下示例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b>
Orders table:
+--------+-------------+
| minute | order_count | 
+--------+-------------+
| 1      | 0           |
| 2      | 2           | 
| 3      | 4           | 
| 4      | 6           | 
| 5      | 1           | 
| 6      | 4           | 
| 7      | 1           | 
| 8      | 2           | 
| 9      | 4           | 
| 10     | 1           | 
| 11     | 4           | 
| 12     | 6           | 
+--------+-------------+
<b>输出：</b>
+-------------+--------------+
| interval_no | total_orders | 
+-------------+--------------+
| 1           | 17           | 
| 2           | 18           |    
+-------------+--------------+
<b>解释：</b>
- 区间号 1 包括从 1 到 6 分钟的时间。这 6 分钟内的总订单数量为 (0 + 2 + 4 + 6 + 1 + 4) = 17。
- 区间号 2 包括从 7 到 12 分钟的时间。这 6 分钟内的总订单数量为 (1 + 2 + 4 + 1 + 4 + 6) = 18。
按升序顺序返回结果表，按 interval_no 排序。</pre>

## 解题思路（中文）

### 方法一：按区间分组

> **思考**
>
> 区间按分钟的取值划分， $1$ 到 $6$ 为区间 $1$， $7$ 到 $12$ 为区间 $2$。六行窗口默认分钟从 $1$ 起连续，并且每一段的右端落在 $6$ 的倍数上。一旦出现空缺，或这一段并不以 $6$ 的倍数结束，窗口就会漏掉区间，或把相邻区间加在一起。
>
> $\lfloor (\textit{minute}+5)/6 \rfloor$ 把每个分钟送进所属区间。按这个值分组并对 `order_count` 求和，得到该区间的订单总数，再按区间号升序输出。

按 $\lfloor (\textit{minute} + 5) / 6 \rfloor$ 把每分钟划入对应区间，再对区间内的 `order_count` 求和，并按区间号升序输出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Minutes $1$ through $6$ are interval $1$ and minutes $7$ through $12$ are interval $2$, so the interval number comes from the minute value itself. A six-row window assumes every minute from $1$ onward is present and that each block ends on a multiple of $6$; a gap, or a block that does not, drops an interval or mixes two of them.
>
> $\lfloor (\textit{minute}+5)/6 \rfloor$ sends each minute into its interval. Group on that value, sum `order_count`, and sort by the interval number.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["读取 Orders 表"]) --> A["计算区间号 (minute + 5) DIV 6"]
    A --> B["按 interval_no 分组聚合 SUM(order_count)"]
    B --> C["按 interval_no 升序排列"]
    C --> Z(["输出各区间订单总数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2893 Calculate Orders Within Each Interval.sql](./2893%20Calculate%20Orders%20Within%20Each%20Interval.sql)

```sql
-- @desc see:https://leetcode.com/problems/calculate-orders-within-each-interval/description/

# Write your MySQL query statement below
SELECT
    (minute + 5) DIV 6 AS interval_no,
    SUM(order_count) AS total_orders
FROM Orders
GROUP BY 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2893](https://leetcode.cn/problems/calculate-orders-within-each-interval/description/) · [LeetCode #2893](https://leetcode.com/problems/calculate-orders-within-each-interval/description/)。
