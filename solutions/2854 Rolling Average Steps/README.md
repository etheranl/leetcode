# [2854. 滚动平均步数 (Rolling Average Steps) 🔒](https://leetcode.cn/problems/rolling-average-steps/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/rolling-average-steps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rolling-average-steps/description/) | 源码：[SQL](./2854%20Rolling%20Average%20Steps.sql)

## 题目描述

<p>表：&nbsp;<code><font face="monospace">Steps</font></code></p>

<pre>
+-------------+------+ 
| Column Name | Type | 
+-------------+------+ 
| user_id     | int  | 
| steps_count | int  |
| steps_date  | date |
+-------------+------+
(user_id, steps_date) 是此表的主键。
该表的每一行包含 user_id、steps_count 和 steps_date。
</pre>

<p>编写一个解决方案，计算出每个用户的&nbsp;<code>3-day</code> <strong>滚动平均步数&nbsp;</strong>。</p>

<p>计算 <code>n-day</code> <strong>滚动平均值 </strong>的计算方式如下：</p>

<ul>
	<li>对于每一天，如果有可用数据的情况下，我们会计算以该天为结束的 <code>n</code> 天连续步数的平均值，否则，对于该天来说，<code>n</code> 天滚动平均步数是未定义的。</li>
</ul>

<p>输出 <code>user_id</code>&nbsp;、 <code>steps_date</code><em> </em>和滚动平均值。并将滚动平均值四舍五入到&nbsp;<strong>两位小数</strong>。</p>

<p>返回结果表以<code>user_id</code><em>&nbsp;</em>和 <code>steps_date</code><em>&nbsp;</em><strong>升序</strong><em>&nbsp;</em>排序。</p>

<p>结果的格式如下示例。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<b>输入：</b>
Steps table:
+---------+-------------+------------+
| user_id | steps_count | steps_date |
+---------+-------------+------------+
| 1       | 687         | 2021-09-02 |
| 1       | 395         | 2021-09-04 |
| 1       | 499         | 2021-09-05 |
| 1       | 712         | 2021-09-06 |
| 1       | 576         | 2021-09-07 |
| 2       | 153         | 2021-09-06 |
| 2       | 171         | 2021-09-07 |
| 2       | 530         | 2021-09-08 |
| 3       | 945         | 2021-09-04 |
| 3       | 120         | 2021-09-07 |
| 3       | 557         | 2021-09-08 |
| 3       | 840         | 2021-09-09 |
| 3       | 627         | 2021-09-10 |
| 5       | 382         | 2021-09-05 |
| 6       | 480         | 2021-09-01 |
| 6       | 191         | 2021-09-02 |
| 6       | 303         | 2021-09-05 |
+---------+-------------+------------+
<b>输出：</b>
+---------+------------+-----------------+
| user_id | steps_date | rolling_average | 
+---------+------------+-----------------+
| 1       | 2021-09-06 | 535.33          | 
| 1       | 2021-09-07 | 595.67          | 
| 2       | 2021-09-08 | 284.67          |
| 3       | 2021-09-09 | 505.67          |
| 3       | 2021-09-10 | 674.67          |    
+---------+------------+-----------------+
<b>解释：</b>
- 对于 ID 为 1 的用户，截止到 2021-09-06 的三天连续的步数可用。因此，该日期的滚动平均值计算为 (395 + 499 + 712) / 3 = 535.33。
- 对于 ID 为 1 的用户，截止到 2021-09-07 的三天连续的步数可用。因此，该日期的滚动平均值计算为 (499 + 712 + 576) / 3 = 595.67。
- 对于 ID 为 2 的用户，截止到 2021-09-08 的三天连续的步数可用。因此，该日期的滚动平均值计算为 (153 + 171 + 530) / 3 = 284.67。
- 对于 ID 为 3 的用户，截止到 2021-09-09 的三天连续的步数可用。因此，该日期的滚动平均值计算为 (120 + 557 + 840) / 3 = 505.67。
- 对于 ID 为 3 的用户，截止到 2021-09-10 的三天连续的步数可用。因此，该日期的滚动平均值计算为 (557 + 840 + 627) / 3 = 674.67。
- 对于 ID 为 4 和 5 的用户，由于连续三天的数据不足，无法计算滚动平均值。结果表按 user_id 和 steps_date 升序排序。</pre>

## 解题思路（中文）

### 方法一：窗口函数

> **思考**
>
> 滚动平均要求同一用户连续三天都有记录。按用户、日期排序后，`ROWS 2 PRECEDING` 的窗口平均给出三天均值，再用 `LAG(...,2)` 的日期差是否为 $2$ 判定这三天是否连续。

我们用窗口函数 `LAG() OVER()` 来计算每个用户当前日期与上上个日期之间的天数差，如果为 $2$，说明这两个日期之间有连续 $3$ 天的数据，我们可以利用窗口函数 `AVG() OVER()` 来计算这 $3$ 个数据的平均值。

## Solution Explanation (English)

### Solution 1: Window Functions

> **Thinking**
>
> A rolling average needs three consecutive days for the same user. After ordering by user and date, a `ROWS 2 PRECEDING` average is the three-day mean, and `LAG(...,2)` being exactly two days apart certifies consecutiveness.

We can use the window function `LAG() OVER()` to calculate the difference in days between the current date and the date before the last date for each user. If the difference is $2$, it means that there are continuous data for $3$ days between these two dates. We can use the window function `AVG() OVER()` to calculate the average of these $3$ data.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Steps 表"]) --> A["按 user_id 分区并按 steps_date 排序"]
    A --> B["用 AVG OVER(ROWS 2 PRECEDING) 计算近 3 条均值并保留两位小数"]
    B --> C["用 DATEDIFF 配合 LAG(steps_date, 2) 校验是否相隔 2 天"]
    C --> D["外层筛选连续 3 天条件成立的记录"]
    D --> Z(["按 user_id, steps_date 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2854 Rolling Average Steps.sql](./2854%20Rolling%20Average%20Steps.sql)

```sql
-- @desc see:https://leetcode.com/problems/rolling-average-steps/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            user_id,
            steps_date,
            ROUND(
                AVG(steps_count) OVER (
                    PARTITION BY user_id
                    ORDER BY steps_date
                    ROWS 2 PRECEDING
                ),
                2
            ) AS rolling_average,
            DATEDIFF(
                steps_date,
                LAG(steps_date, 2) OVER (
                    PARTITION BY user_id
                    ORDER BY steps_date
                )
            ) = 2 AS st
        FROM Steps
    )
SELECT
    user_id,
    steps_date,
    rolling_average
FROM T
WHERE st = 1
ORDER BY 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2854](https://leetcode.cn/problems/rolling-average-steps/description/) · [LeetCode #2854](https://leetcode.com/problems/rolling-average-steps/description/)。
