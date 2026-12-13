# [3384. 球队传球成功的优势得分 (Team Dominance by Pass Success) 🔒](https://leetcode.cn/problems/team-dominance-by-pass-success/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/team-dominance-by-pass-success/description/) · [LeetCode 英文题面](https://leetcode.com/problems/team-dominance-by-pass-success/description/) | 源码：[SQL](./3384%20Team%20Dominance%20by%20Pass%20Success.sql)

## 题目描述

<p>表：<code>Teams</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| player_id   | int     |
| team_name   | varchar | 
+-------------+---------+
player_id 是这张表的唯一主键。
每一行包含队员的唯一标识以及在该场比赛中参赛的某支队伍的名称。

</pre>

<p>表：<code>Passes</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| pass_from   | int     |
| time_stamp  | varchar |
| pass_to     | int     |
+-------------+---------+
(pass_from, time_stamp) 是这张表的主键。
pass_from 是指向 Teams 表 player_id 字段的外键。
每一行代表比赛期间的一次传球，time_stamp 表示传球发生的分钟时间（00:00-90:00），
pass_to 表示 player_id 对应队员接球。

</pre>

<p>编写一个解决方案来计算每支球队&nbsp;<strong>在上下两个半场的优势得分</strong>。规则如下：</p>

<ul>
	<li>一场比赛分为两个半场：<strong>上半场</strong>（<code>00:00</code>-<code><font face="monospace">45:00</font></code>&nbsp;分钟）和&nbsp;<strong>下半场</strong>（<code>45:01</code>-<code>90:00</code>&nbsp;分钟）</li>
	<li>优势得分是根据成功和截获的传球来计算的：
	<ul>
		<li>当 pass_to 是 <strong>同球队</strong>&nbsp;的队员：+<code>1</code> 分</li>
		<li>当 pass_to 是 <strong>对方球队</strong>&nbsp;的队员（截获）：<code>-1</code> 分</li>
	</ul>
	</li>
	<li>更高的优势得分表明传球表现更好</li>
</ul>

<p>返回结果表以&nbsp;<code>team_name</code> 和&nbsp;<code>half_number</code> <strong>升序</strong>&nbsp;排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>Teams 表：</p>

<pre class="example-io">
+------------+-----------+
| player_id  | team_name |
+------------+-----------+
| 1          | Arsenal   |
| 2          | Arsenal   |
| 3          | Arsenal   |
| 4          | Chelsea   |
| 5          | Chelsea   |
| 6          | Chelsea   |
+------------+-----------+
</pre>

<p>Passes 表：</p>

<pre class="example-io">
+-----------+------------+---------+
| pass_from | time_stamp | pass_to |
+-----------+------------+---------+
| 1         | 00:15      | 2       |
| 2         | 00:45      | 3       |
| 3         | 01:15      | 1       |
| 4         | 00:30      | 1       |
| 2         | 46:00      | 3       |
| 3         | 46:15      | 4       |
| 1         | 46:45      | 2       |
| 5         | 46:30      | 6       |
+-----------+------------+---------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-----------+-------------+-----------+
| team_name | half_number | dominance |
+-----------+-------------+-----------+
| Arsenal   | 1           | 3         |
| Arsenal   | 2           | 1         |
| Chelsea   | 1           | -1        |
| Chelsea   | 2           | 1         |
+-----------+-------------+-----------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>前半场（00:00-45:00）：</strong>
    <ul>
    	<li>阿森纳的传球：
    	<ul>
    		<li>1 → 2 (00:15)：成功传球（+1）</li>
    		<li>2 → 3 (00:45)：成功传球（+1）</li>
    		<li>3 → 1 (01:15)：成功传球（+1）</li>
    	</ul>
    	</li>
    	<li>切尔西的传球：
    	<ul>
    		<li>4 → 1 (00:30): 被阿森纳截获（-1）</li>
    	</ul>
    	</li>
    </ul>
    </li>
    <li><strong>下半场（45:01-90:00）：</strong>
    <ul>
    	<li>阿森纳的传球：
    	<ul>
    		<li>2 → 3 (46:00)：成功传球（+1）</li>
    		<li>3 → 4 (46:15)：被切尔西截获&nbsp;(-1)</li>
    		<li>1 → 2 (46:45)：成功传球（+1）</li>
    	</ul>
    	</li>
    	<li>切尔西的传球：
    	<ul>
    		<li>5 → 6 (46:30)：成功传球（+1）</li>
    	</ul>
    	</li>
    </ul>
    </li>
    <li>结果以 team_name 和 half_number 升序排序</li>

</ul>
</div>

## 解题思路（中文）

### 方法一：等值连接 + 分组求和

> **思考**
>
> 同队传球得 $1$ 分，跨队传球得 $-1$ 分，按球队与上下半场合计。时间戳 $\le 45{:}00$ 为上半场。
>
> 传球表分别按发起者、接收者连接球队表，即可比较两队名并打出优势值。
>
> 再按发起方队名与半场分组求和，最后按队名、半场排序。

我们可以通过等值连接，找到每次传球的发起方和接收方所在的球队，然后根据传球的时间戳判断传球发生在上半场还是下半场，根据传球的发起方和接收方所在的球队是否相同，计算出每次传球的优势值，最后按照球队名称和半场编号进行分组求和，得到每支球队在上半场和下半场的优势值。

## Solution Explanation (English)

### Solution 1: Equi-Join + Group By and Sum

> **Thinking**
>
> A pass is $+1$ inside a team and $-1$ across teams, aggregated by team and half. Timestamps up to $45{:}00$ are the first half.
>
> Join the pass list to the team table on both player ids so the two team names can be compared.
>
> Group by the sender's team and the half, sum dominance, and sort by team then half.

We can use an equi-join to find the teams of both the passer and the receiver for each pass. Then, based on the timestamp, we determine whether the pass occurred in the first half or the second half. By checking if the passer and receiver belong to the same team, we calculate the advantage value for each pass. Finally, we group by team name and half number, and sum the advantage values to get the advantage value for each team in the first and second halves.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Passes 与 Teams 表"]) --> A["Passes 两次连接 Teams 获取双方队名"]
    A --> B["按 time_stamp ≤ 45:00 判定上下半场"]
    B --> C["判断传球双方队名相同记 +1 否则 -1"]
    C --> D["按发起队名与半场号分组求和 dominance"]
    D --> Z(["按队名和半场升序返回结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3384 Team Dominance by Pass Success.sql](./3384%20Team%20Dominance%20by%20Pass%20Success.sql)

```sql
-- @desc see:https://leetcode.com/problems/team-dominance-by-pass-success/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            t1.team_name,
            IF(time_stamp <= '45:00', 1, 2) half_number,
            IF(t1.team_name = t2.team_name, 1, -1) dominance
        FROM Passes p
        JOIN Teams t1 ON p.pass_from = t1.player_id
        JOIN Teams t2 ON p.pass_to = t2.player_id
    )
SELECT team_name, half_number, SUM(dominance) dominance
FROM T
GROUP BY 1, 2
ORDER BY 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3384](https://leetcode.cn/problems/team-dominance-by-pass-success/description/) · [LeetCode #3384](https://leetcode.com/problems/team-dominance-by-pass-success/description/)。
