# [1308. 不同性别每日分数总计 (Running Total for Different Genders) 🔒](https://leetcode.cn/problems/running-total-for-different-genders/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/running-total-for-different-genders/description/) · [LeetCode 英文题面](https://leetcode.com/problems/running-total-for-different-genders/description/) | 源码：[SQL](./1308%20Running%20Total%20for%20Different%20Genders.sql)

## 题目描述

<p>表: <code>Scores</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| player_name   | varchar |
| gender        | varchar |
| day           | date    |
| score_points  | int     |
+---------------+---------+
(gender, day)是该表的主键(具有唯一值的列的组合)
一场比赛是在女队和男队之间举行的
该表的每一行表示一个名叫 (player_name) 性别为 (gender) 的参赛者在某一天获得了 (score_points) 的分数
如果参赛者是女性，那么 gender 列为 'F'，如果参赛者是男性，那么 gender 列为 'M'
</pre>

<p>&nbsp;</p>

<p>编写解决方案统计每种性别在每一天的总分。</p>

<p>返回按&nbsp;<code>gender</code>&nbsp;和&nbsp;<code>day</code>&nbsp;对查询结果 <strong>升序排序</strong>&nbsp;的结果。</p>

<p>查询结果格式的示例如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Scores表:
+-------------+--------+------------+--------------+
| player_name | gender | day        | score_points |
+-------------+--------+------------+--------------+
| Aron        | F      | 2020-01-01 | 17           |
| Alice       | F      | 2020-01-07 | 23           |
| Bajrang     | M      | 2020-01-07 | 7            |
| Khali       | M      | 2019-12-25 | 11           |
| Slaman      | M      | 2019-12-30 | 13           |
| Joe         | M      | 2019-12-31 | 3            |
| Jose        | M      | 2019-12-18 | 2            |
| Priya       | F      | 2019-12-31 | 23           |
| Priyanka    | F      | 2019-12-30 | 17           |
+-------------+--------+------------+--------------+
<strong>输出：</strong>
+--------+------------+-------+
| gender | day        | total |
+--------+------------+-------+
| F      | 2019-12-30 | 17    |
| F      | 2019-12-31 | 40    |
| F      | 2020-01-01 | 57    |
| F      | 2020-01-07 | 80    |
| M      | 2019-12-18 | 2     |
| M      | 2019-12-25 | 13    |
| M      | 2019-12-30 | 26    |
| M      | 2019-12-31 | 29    |
| M      | 2020-01-07 | 36    |
+--------+------------+-------+
<strong>解释：</strong>
女性队伍:
第一天是 2019-12-30，Priyanka 获得 17 分，队伍的总分是 17 分
第二天是 2019-12-31, Priya 获得 23 分，队伍的总分是 40 分
第三天是 2020-01-01, Aron 获得 17 分，队伍的总分是 57 分
第四天是 2020-01-07, Alice 获得 23 分，队伍的总分是 80 分

男性队伍：
第一天是 2019-12-18, Jose 获得 2 分，队伍的总分是 2 分
第二天是 2019-12-25, Khali 获得 11 分，队伍的总分是 13 分
第三天是 2019-12-30, Slaman 获得 13 分，队伍的总分是 26 分
第四天是 2019-12-31, Joe 获得 3 分，队伍的总分是 29 分
第五天是 2020-01-07, Bajrang 获得 7 分，队伍的总分是 36 分</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 同一性别下按日期的累计得分，若对每个 $(\textit{gender},\textit{day})$ 再扫一遍历史行，会重复聚合。窗口 $\textit{SUM}$ 按性别分区、按日期排序后，当前行之前（含自身）的得分会自动累加，一次扫描即可得到 $\textit{total}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A running score per gender and day would re-scan earlier rows if computed from scratch for every pair. A window $\textit{SUM}$ partitioned by gender and ordered by day accumulates every preceding (and current) score in one pass, which is exactly $\textit{total}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Scores 表"]) --> A["按 gender 分区 PARTITION BY gender"]
    A --> B["组内按 day 升序排序 ORDER BY day"]
    B --> C["窗口函数 SUM(score_points) OVER 累计求和"]
    C --> Z(["输出 gender, day 与累计得分 total"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1308 Running Total for Different Genders.sql](./1308%20Running%20Total%20for%20Different%20Genders.sql)

```sql
-- @desc see:https://leetcode.com/problems/running-total-for-different-genders/description/

# Write your MySQL query statement below
SELECT
    gender,
    day,
    SUM(score_points) OVER (
        PARTITION BY gender
        ORDER BY gender, day
    ) AS total
FROM Scores;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1308](https://leetcode.cn/problems/running-total-for-different-genders/description/) · [LeetCode #1308](https://leetcode.com/problems/running-total-for-different-genders/description/)。
