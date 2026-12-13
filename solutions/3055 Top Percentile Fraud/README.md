# [3055. 最高欺诈百分位数 (Top Percentile Fraud) 🔒](https://leetcode.cn/problems/top-percentile-fraud/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/top-percentile-fraud/description/) · [LeetCode 英文题面](https://leetcode.com/problems/top-percentile-fraud/description/) | 源码：[SQL](./3055%20Top%20Percentile%20Fraud.sql)

## 题目描述

<p>表：<code>Fraud</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| policy_id   | int     |
| state       | varchar |
| fraud_score | int     |
+-------------+---------+
policy_id 是这张表中具有不同值的列。
这张表包含 policy id，state 和 fraud score。
</pre>

<p>Leetcode 保险公司开发了一个 ML 驱动的 <strong>预测模型</strong> 来检测欺诈索赔的 <strong>可能性</strong>。因此，他们分配了经验最丰富的理赔员来处理前 <code>5%</code> <strong>被标记</strong> 的索赔。</p>

<p>编写一个解决方案来找出 <strong>每个州</strong> 索赔的前 <code>5</code> <strong>百分位数</strong>。</p>

<p>返回结果表，以&nbsp;<code>state</code>&nbsp;<strong>升序&nbsp;</strong>排序，<code>fraud_score</code>&nbsp;<strong>降序</strong> 排序，<code>policy_id</code>&nbsp;<strong>升序</strong> 排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Fraud 表：
+-----------+------------+-------------+
| policy_id | state      | fraud_score | 
+-----------+------------+-------------+
| 1         | California | 0.92        | 
| 2         | California | 0.68        |   
| 3         | California | 0.17        | 
| 4         | New York   | 0.94        | 
| 5         | New York   | 0.81        | 
| 6         | New York   | 0.77        |  
| 7         | Texas      | 0.98        |  
| 8         | Texas      | 0.97        | 
| 9         | Texas      | 0.96        | 
| 10        | Florida    | 0.97        |  
| 11        | Florida    | 0.98        | 
| 12        | Florida    | 0.78        | 
| 13        | Florida    | 0.88        | 
| 14        | Florida    | 0.66        | 
+-----------+------------+-------------+
<strong>输出：</strong> 
+-----------+------------+-------------+
| policy_id | state      | fraud_score |
+-----------+------------+-------------+
| 1         | California | 0.92        | 
| 11        | Florida    | 0.98        | 
| 4         | New York   | 0.94        | 
| 7         | Texas      | 0.98        |  
+-----------+------------+-------------+
<strong>解释：</strong>
- 对于 California 州，只有 ID 为 1 的保单的欺诈分数为 0.92，属于该州的前 5%。
- 对于 Florida 州，只有 ID 为 11 的保单的欺诈分数为 0.98，属于该州的前 5%。
- 对于 New York 州，只有 ID 为 4 的保单的欺诈分数为 0.94，属于该州的前 5%。
- 对于 Texas 州，只有 ID 为 7 的保单的欺诈分数为 0.98，属于该州的前 5%。
输出表以&nbsp;<code>state</code>&nbsp;升序排序，<code>fraud_score</code>&nbsp;降序排序，<code>policy_id</code>&nbsp;升序排序。
</pre>

## 解题思路（中文）

### 方法一：使用窗口函数

> **思考**
>
> 每个州要取出欺诈分最高的保单，并列最高分全部保留。排序窗口比子查询更直接。
>
> $\texttt{RANK}$ 按州分组、按分数降序，名为 $1$ 的行即该州最高分（含并列）。
>
> 筛 $rk=1$ 后再按州、分数、保单号排序。

我们可以使用 `RANK()` 窗口函数来计算每个州的欺诈分数的排名，然后筛选出排名为 1 的记录，并且按照题目要求排序。

## Solution Explanation (English)

### Solution 1: Using Window Function

> **Thinking**
>
> Each state keeps the policies with the highest fraud score, including ties. A ranking window is more direct than a subquery.
>
> $\texttt{RANK}$ partitioned by state and ordered by score descending marks every top score as rank $1$.
>
> Keep $rk=1$ and sort by state, score, and policy id.

We can use the `RANK()` window function to calculate the ranking of fraud scores for each state, then filter out the records with a rank of 1, and sort them as required by the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Fraud 表"]) --> A["PARTITION BY state 分区"]
    A --> B["ORDER BY fraud_score DESC 生成并列排名 rk"]
    B --> C["外层查询过滤 rk = 1 的保单"]
    C --> Z(["按 state, fraud_score DESC, policy_id 输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3055 Top Percentile Fraud.sql](./3055%20Top%20Percentile%20Fraud.sql)

```sql
-- @desc see:https://leetcode.com/problems/top-percentile-fraud/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            *,
            RANK() OVER (
                PARTITION BY state
                ORDER BY fraud_score DESC
            ) AS rk
        FROM Fraud
    )
SELECT policy_id, state, fraud_score
FROM T
WHERE rk = 1
ORDER BY 2, 3 DESC, 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3055](https://leetcode.cn/problems/top-percentile-fraud/description/) · [LeetCode #3055](https://leetcode.com/problems/top-percentile-fraud/description/)。
