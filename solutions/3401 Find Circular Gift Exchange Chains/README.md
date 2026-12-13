# [3401. 寻找环形礼物交换链 (Find Circular Gift Exchange Chains) 🔒](https://leetcode.cn/problems/find-circular-gift-exchange-chains/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-circular-gift-exchange-chains/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-circular-gift-exchange-chains/description/) | 源码：[SQL](./3401%20Find%20Circular%20Gift%20Exchange%20Chains.sql)

## 题目描述

<p>表：<code>SecretSanta</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| giver_id    | int  |
| receiver_id | int  |
| gift_value  | int  |
+-------------+------+
(giver_id, receiver_id) 是这张表的唯一主键。
每一行表示两个员工之间的一次礼物交换记录，giver_id 表示给予礼物的员工，receiver_id 表示收到礼物的员工，gift_value 表示所给予礼物的价值。
</pre>

<p>编写一个解决方案来找到 <strong>总礼物价值</strong>&nbsp;以及 <strong>环形礼物交换链的长度</strong>：</p>

<p><strong>环形链</strong> 被定义为一系列交换，其中：</p>

<ul>
	<li>每位员工都正好向另 <strong>一位</strong> 员工赠送一份礼物。</li>
	<li>每位员工都正好从另 <strong>一位</strong> 员工那里收到一份礼物。</li>
	<li>交换形成一个连续的循环（即 员工 A 给 B 一份礼物，B 给 C，C 再给 A）。</li>
</ul>

<p>返回结果以链的长度和总礼物价值 <strong>降序</strong>&nbsp;排序。如果多个不同的链有相同的 <code>chain_length</code> 和 <code>total_gift_value</code>，则只包含该组合一次。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>SecretSanta 表：</p>

<pre class="example-io">
+----------+-------------+------------+
| giver_id | receiver_id | gift_value |
+----------+-------------+------------+
| 1        | 2           | 20         |
| 2        | 3           | 30         |
| 3        | 1           | 40         |
| 4        | 5           | 25         |
| 5        | 4           | 35         |
+----------+-------------+------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+----------+--------------+------------------+
| chain_id | chain_length | total_gift_value |
+----------+--------------+------------------+
| 1        | 3            | 90               |
| 2        | 2            | 60               |
+----------+--------------+------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>链 1</strong>&nbsp;包含员工 1，2 和 3：
    <ul>
    	<li>员工 1 给 2 一份礼物，员工&nbsp;2 给 3 一份礼物，员工 3 给 1 一份礼物。</li>
    	<li>这个链的总礼物价值 = 20 + 30 + 40 = 90。</li>
    </ul>
    </li>
    <li><strong>链 2</strong> 包含员工 4 和 5：
    <ul>
    	<li>员工 4 给 5 一份礼物，员工 5 给 4&nbsp;一份礼物。</li>
    	<li>这个链的总礼物价值 = 25 + 35 = 60。</li>
    </ul>
    </li>
</ul>

<p>结果表以链的长度和总礼物价值降序排序。</p>
</div>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每位员工恰好送出并收到一份礼物，交换关系构成若干个互不相交的有向环。若在应用层逐条走边，需要额外的过程逻辑，而本题要求用一条 SQL 查出每条环的长度与礼物价值和。
>
> 图的规模由交换记录决定，关键是把同一环上的边归到同一组，并避免把一条环重复输出多次。
>
> 因此可用递归 CTE 沿 $\textit{giver\_id}\to\textit{receiver\_id}$ 前进，以环上最小员工编号作为 $\textit{chain\_id}$，再按链聚合长度与 $\textit{gift\_value}$ 之和，最后按长度与总价值降序排列。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each employee gives and receives exactly one gift, so the exchanges form disjoint directed cycles. Walking the edges in application code would leave the cycle grouping outside SQL, but the task is a single query that reports each cycle's length and total gift value.
>
> The graph is only as large as the exchange table. The difficulty is to assign every edge of the same cycle to one group and to emit each cycle once.
>
> A recursive CTE can follow $\textit{giver\_id}\to\textit{receiver\_id}$, take the minimum employee id on the cycle as $\textit{chain\_id}$, aggregate length and $\textit{gift\_value}$, and sort by length and total value descending.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 SecretSanta 礼物表"]) --> A["用递归 CTE 沿 giver_id → receiver_id 追踪"]
    A --> B["限制路径节点编号不小于起点以定最小环首"]
    B --> C["筛选最终回到起点的闭合环记录"]
    C --> D["按环标识 chain_id 统计环长与礼物价值和"]
    D --> Z(["按环长与价值降序去重输出结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3401 Find Circular Gift Exchange Chains.sql](./3401%20Find%20Circular%20Gift%20Exchange%20Chains.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-circular-gift-exchange-chains/description/

# Time:  O(n^2)
# Space: O(n^2)

# recursive cte, window function
WITH RECURSIVE cycles_cte AS (
    SELECT giver_id, 
           receiver_id, 
           gift_value, 
           giver_id AS start
    FROM SecretSanta
    UNION
    SELECT s.giver_id, 
           s.receiver_id, 
           s.gift_value, 
           c.start
    FROM SecretSanta s
    INNER JOIN cycles_cte c ON s.giver_id = c.receiver_id AND s.giver_id != c.start
),
cycle_start_length_value_triples_cte AS (
    SELECT start, 
           COUNT(*) AS chain_length, 
           SUM(gift_value) AS total_gift_value
    FROM cycles_cte
    GROUP BY 1
    ORDER BY NULL
),
unique_cycle_length_value_pairs_cte AS (
    SELECT chain_length, total_gift_value
    FROM cycle_start_length_value_triples_cte
    GROUP BY 1, 2
    ORDER BY NULL
)
SELECT RANK() OVER (ORDER BY chain_length DESC, total_gift_value DESC) AS chain_id,
       chain_length,
       total_gift_value
FROM unique_cycle_length_value_pairs_cte;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3401](https://leetcode.cn/problems/find-circular-gift-exchange-chains/description/) · [LeetCode #3401](https://leetcode.com/problems/find-circular-gift-exchange-chains/description/)。
