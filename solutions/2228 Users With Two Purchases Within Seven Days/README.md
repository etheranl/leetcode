# [2228. 7 天内两次购买的用户 (Users With Two Purchases Within Seven Days) 🔒](https://leetcode.cn/problems/users-with-two-purchases-within-seven-days/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/users-with-two-purchases-within-seven-days/description/) · [LeetCode 英文题面](https://leetcode.com/problems/users-with-two-purchases-within-seven-days/description/) | 源码：[SQL](./2228%20Users%20With%20Two%20Purchases%20Within%20Seven%20Days.sql)

## 题目描述

<p>表: <code>Purchases</code></p>

<pre>
+---------------+------+
| Column Name   | Type |
+---------------+------+
| purchase_id   | int  |
| user_id       | int  |
| purchase_date | date |
+---------------+------+
purchase_id 包含唯一值。
该表包含用户从某个零售商购买的日期的日志。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，获取&nbsp;<strong>最多&nbsp;</strong>间隔 <code>7</code> 天进行两次购买的用户的 id。</p>

<p data-group="1-1">返回<em>按 <code>user_id</code>&nbsp;排序的结果表。</em></p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Purchases 表:
+-------------+---------+---------------+
| purchase_id | user_id | purchase_date |
+-------------+---------+---------------+
| 4           | 2       | 2022-03-13    |
| 1           | 5       | 2022-02-11    |
| 3           | 7       | 2022-06-19    |
| 6           | 2       | 2022-03-20    |
| 5           | 7       | 2022-06-19    |
| 2           | 2       | 2022-06-08    |
+-------------+---------+---------------+
<strong>输出:</strong> 
+---------+
| user_id |
+---------+
| 2       |
| 7       |
+---------+
<strong>解释:</strong> 
用户 2 在 2022-03-13 和 2022-03-20 有两次购买。由于第二次购买是在第一次购买后的 7 天内，我们添加了他们的 ID。
用户 5 只购买了 1 次。
用户 7 在同一天有两次购买，所以我们添加了他们的 ID。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要找出存在两次购买日期相差不超过 $7$ 天的用户。若对每个用户做自连接比较全部购买对，同一用户购买次数较多时会重复计数。只需看按时间排序后的相邻两次是否已经落入窗口。
>
> 窗口函数 $\textit{LAG}(\textit{purchase\_date})$ 按 $\textit{user\_id}$ 分区、按日期排序，得到与上一笔的天数差。筛选 $d \le 7$ 后再对 $\textit{user\_id}$ 去重即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need users who have two purchases at most $7$ days apart. A self-join on every pair of a user's rows overcounts when someone buys often. Adjacent purchases after sorting already contain any window of length $7$.
>
> $\textit{LAG}(\textit{purchase\_date})$ partitioned by $\textit{user\_id}$ and ordered by date yields the gap to the previous buy. Keep rows with $d \le 7$ and take distinct user ids.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Purchases 表"]) --> A["按 user_id 分区并按 purchase_date 排序"]
    A --> B["用 LAG() 取上一笔购买日期并计算 DATEDIFF 天数差 d"]
    B --> C["筛选满足 d ≤ 7 的记录"]
    C --> D["对 user_id 去重并升序排序"]
    D --> Z(["输出符合条件的 user_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2228 Users With Two Purchases Within Seven Days.sql](./2228%20Users%20With%20Two%20Purchases%20Within%20Seven%20Days.sql)

```sql
-- @desc see:https://leetcode.com/problems/users-with-two-purchases-within-seven-days/description/

# Write your MySQL query statement below
WITH
    t AS (
        SELECT
            user_id,
            DATEDIFF(
                purchase_date,
                LAG(purchase_date, 1) OVER (
                    PARTITION BY user_id
                    ORDER BY purchase_date
                )
            ) AS d
        FROM Purchases
    )
SELECT DISTINCT user_id
FROM t
WHERE d <= 7
ORDER BY user_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2228](https://leetcode.cn/problems/users-with-two-purchases-within-seven-days/description/) · [LeetCode #2228](https://leetcode.com/problems/users-with-two-purchases-within-seven-days/description/)。
