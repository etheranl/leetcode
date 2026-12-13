# [3808. 寻找情绪一致的用户 (Find Emotionally Consistent Users)](https://leetcode.cn/problems/find-emotionally-consistent-users/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-emotionally-consistent-users/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-emotionally-consistent-users/description/) | 源码：[SQL](./3808%20Find%20Emotionally%20Consistent%20Users.sql)

## 题目描述

<p>表：<code>reactions</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| user_id      | int     |
| content_id   | int     |
| reaction     | varchar |
+--------------+---------+
(user_id, content_id) 是这张表的主键（值互不相同）。
每一行代表用户对某条内容的反应。
</pre>

<p>根据以下要求编写一个解决方案，以识别 <strong>情绪一致的用户</strong>：</p>

<ul>
	<li>为每个用户统计他们发送的总反应次数。</li>
	<li>仅包含 <strong>至少对 </strong><code>5</code><strong> 个不同内容项</strong> 作出反应的用户。</li>
	<li>如果用户 <strong>至少</strong> <code>60%</code> 的反应属于 <strong>同一种类型</strong>，则认为其 <strong>情绪一致</strong>。</li>
</ul>

<p>返回结果表按&nbsp;<code>reaction_ratio</code> <strong>降序</strong>&nbsp;排序，然后按&nbsp;<code>user_id</code> <strong>升序</strong>&nbsp;排序。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><code>reaction_ratio</code>&nbsp;应该舍入到&nbsp;<code>2</code>&nbsp;位小数</li>
</ul>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>reactions 表：</p>

<pre class="example-io">
+---------+------------+----------+
| user_id | content_id | reaction |
+---------+------------+----------+
| 1       | 101        | like     |
| 1       | 102        | like     |
| 1       | 103        | like     |
| 1       | 104        | wow      |
| 1       | 105        | like     |
| 2       | 201        | like     |
| 2       | 202        | wow      |
| 2       | 203        | sad      |
| 2       | 204        | like     |
| 2       | 205        | wow      |
| 3       | 301        | love     |
| 3       | 302        | love     |
| 3       | 303        | love     |
| 3       | 304        | love     |
| 3       | 305        | love     |
+---------+------------+----------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+---------+-------------------+----------------+
| user_id | dominant_reaction | reaction_ratio |
+---------+-------------------+----------------+
| 3       | love              | 1.00           |
| 1       | like              | 0.80           |
+---------+-------------------+----------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>用户 1：</strong>
    <ul>
    	<li>总反应数&nbsp;= 5</li>
    	<li>'like' 出现了 4 次</li>
    	<li>reaction_ratio = 4 / 5 = 0.80</li>
    	<li>满足 60% 一致的要求</li>
    </ul>
    </li>
    <li><strong>用户 2：</strong>
    <ul>
    	<li>总反应数 = 5</li>
    	<li>出现最多的反应只出现了 2 次</li>
    	<li>reaction_ratio = 2 / 5 = 0.40</li>
    	<li>不满足一致的要求</li>
    </ul>
    </li>
    <li><strong>用户 3：</strong>
    <ul>
    	<li>总反应数 = 5</li>
    	<li>'love' 出现了 5 次</li>
    	<li>reaction_ratio = 5 / 5 = 1.00</li>
    	<li>满足一致的要求</li>
    </ul>
    </li>
</ul>

<p>结果表按 reaction_ratio 降序排序，然后按 user_id 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：分组统计 + 连接查询

> **思考**
>
> 需按用户统计反应次数、主导反应及其占比，并筛掉反应不足 $5$ 次或占比低于 $0.60$ 的用户。直接在原表上多次扫描会重复聚合。
>
> 同一用户的多种反应要同时参与「最大次数」与「总次数」的计算，再回表取出达到最大次数的反应类型。
>
> 为此先按 $(\textit{user\_id},\textit{reaction})$ 分组得到次数表 $t$，再在 $t$ 上按用户聚合出最大次数与比例，筛入 $s$。
>
> 最后用 $s$ 与 $t$ 按用户连接、保留次数等于最大值的行，并按比例与编号排序。分组后再连接，避免在明细上反复过滤。

我们首先统计每个用户对每种反应的计数，记录在临时表 $t$ 中。然后，我们在临时表 $t$ 的基础上，统计每个用户的最大反应计数和总反应计数，计算出反应比例，并筛选出满足条件的用户，记录在临时表 $s$ 中。最后，我们将临时表 $s$ 和 $t$ 进行连接查询，找出每个用户的主导反应，并按要求排序输出结果。

## Solution Explanation (English)

### Solution 1: Grouping Statistics + Join Query

> **Thinking**
>
> We must count reactions per user, find the dominant type and its ratio, and drop users with fewer than $5$ reactions or a ratio below $0.60$. Repeated scans of the raw table recompute the same aggregates.
>
> Several reaction types of one user must feed both the maximum count and the total, then we look up which type attains that maximum.
>
> Group by $(\textit{user\_id},\textit{reaction})$ into $t$, then aggregate $t$ by user into $s$ with the max count and ratio filter.
>
> Join $s$ back to $t$ on the user, keep rows whose count equals the maximum, and sort by ratio then id. Grouping before the join avoids filtering the detail rows over and over.

We first count the number of each reaction for every user and record it in a temporary table $t$. Then, based on the temporary table $t$, we calculate the maximum reaction count and total reaction count for each user, compute the reaction ratio, and filter out the users who meet the conditions, recording them in a temporary table $s$. Finally, we join the temporary tables $s$ and $t$ to find the dominant reaction for each user and sort the results as required.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入反应记录表 reactions"]) --> A["CTE t 按 (user_id, reaction) 分组统计次数 cnt"]
    A --> B["CTE s 按 user_id 聚合计算总反应数与最大次数"]
    B --> C["HAVING 筛总次数 ≥ 5 且主导占比 ≥ 0.60"]
    C --> D["s 与 t 按 user_id 及最大次数等值连接取回反应类型"]
    D --> E["按占比降序和 user_id 升序排列"]
    E --> Z(["输出情绪一致的用户记录"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3808 Find Emotionally Consistent Users.sql](./3808%20Find%20Emotionally%20Consistent%20Users.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-emotionally-consistent-users/description/

# Write your MySQL query statement below
WITH
    t AS (
        SELECT
            user_id,
            reaction,
            COUNT(1) cnt
        FROM reactions
        GROUP BY 1, 2
    ),
    s AS (
        SELECT
            user_id,
            MAX(cnt) mx_cnt,
            ROUND(MAX(cnt) / SUM(cnt), 2) reaction_ratio
        FROM t
        GROUP BY 1
        HAVING 5 * MAX(cnt) >= 3 * SUM(cnt) AND SUM(cnt) >= 5
    )
SELECT user_id, reaction dominant_reaction, reaction_ratio
FROM s
JOIN t USING (user_id)
WHERE cnt = mx_cnt
ORDER BY 3 DESC, 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3808](https://leetcode.cn/problems/find-emotionally-consistent-users/description/) · [LeetCode #3808](https://leetcode.com/problems/find-emotionally-consistent-users/description/)。
