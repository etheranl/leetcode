# [1127. 用户购买平台 (User Purchase Platform) 🔒](https://leetcode.cn/problems/user-purchase-platform/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/user-purchase-platform/description/) · [LeetCode 英文题面](https://leetcode.com/problems/user-purchase-platform/description/) | 源码：[SQL](./1127%20User%20Purchase%20Platform.sql)

## 题目描述

<p>支出表: <code>Spending</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| user_id     | int     |
| spend_date  | date    |
| platform    | enum    | 
| amount      | int     |
+-------------+---------+
这张表记录了用户在一个在线购物网站的支出历史，该在线购物平台同时拥有桌面端（'desktop'）和手机端（'mobile'）的应用程序。
(user_id, spend_date, platform) 是这张表的主键(具有唯一值的列的组合)。
平台列 platform 是一种 ENUM ，类型为（'desktop', 'mobile'）。</pre>

<p>&nbsp;</p>

<p>编写解决方案找出每天&nbsp;<strong>仅&nbsp;</strong>使用手机端用户、<strong>仅&nbsp;</strong>使用桌面端用户和&nbsp;<strong>同时&nbsp;</strong>使用桌面端和手机端的用户人数和总支出金额。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>返回结果格式如下例所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<code><strong>输入：</strong>
Spending</code> table:
+---------+------------+----------+--------+
| user_id | spend_date | platform | amount |
+---------+------------+----------+--------+
| 1       | 2019-07-01 | mobile   | 100    |
| 1       | 2019-07-01 | desktop  | 100    |
| 2       | 2019-07-01 | mobile   | 100    |
| 2       | 2019-07-02 | mobile   | 100    |
| 3       | 2019-07-01 | desktop  | 100    |
| 3       | 2019-07-02 | desktop  | 100    |
+---------+------------+----------+--------+
<strong>输出：</strong>
+------------+----------+--------------+-------------+
| spend_date | platform | total_amount | total_users |
+------------+----------+--------------+-------------+
| 2019-07-01 | desktop  | 100          | 1           |
| 2019-07-01 | mobile   | 100          | 1           |
| 2019-07-01 | both     | 200          | 1           |
| 2019-07-02 | desktop  | 100          | 1           |
| 2019-07-02 | mobile   | 100          | 1           |
| 2019-07-02 | both     | 0            | 0           |
+------------+----------+--------------+-------------+ 
<strong>解释：</strong>
在 2019-07-01, 用户1 <strong>同时 </strong>使用桌面端和手机端购买, 用户2 <strong>仅 </strong>使用了手机端购买，而用户3 <strong>仅 </strong>使用了桌面端购买。
在 2019-07-02, 用户2 <strong>仅 </strong>使用了手机端购买, 用户3 <strong>仅 </strong>使用了桌面端购买，且没有用户 <strong>同时 </strong>使用桌面端和手机端购买。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个用户每天只属于 `desktop`、`mobile` 或 `both` 之一，且日期上即使无人也要输出三类平台。先按用户与日期聚合：平台数为 $1$ 则沿用该平台，否则记为 `both`。
>
> 再用各日期与三类平台的笛卡尔骨架左连这笔汇总，空组补零，保证每一天三行齐全。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each user-day is `desktop`, `mobile`, or `both`, and every date must still emit all three platforms. Aggregate by user and date: one platform stays as-is, otherwise `both`.
>
> A skeleton of every date times the three labels left-joins that aggregate and fills zeros so each day has three rows.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Spending 消费记录表"]) --> A["CTE P 构造每日与三类平台骨架"]
    S --> B["CTE T 按 user_id 与 spend_date 聚合"]
    B --> C["单平台保留原名, 多平台记为 both"]
    A --> D["P 与 T 按日期和平台左连接"]
    C --> D
    D --> E["按日期与平台分组求和并计数去重用户"]
    E --> Z(["空值补 0 并输出三类汇总"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1127 User Purchase Platform.sql](./1127%20User%20Purchase%20Platform.sql)

```sql
-- @desc see:https://leetcode.com/problems/user-purchase-platform/description/

# Write your MySQL query statement below
WITH
    P AS (
        SELECT DISTINCT spend_date, 'desktop' AS platform FROM Spending
        UNION
        SELECT DISTINCT spend_date, 'mobile' FROM Spending
        UNION
        SELECT DISTINCT spend_date, 'both' FROM Spending
    ),
    T AS (
        SELECT
            user_id,
            spend_date,
            SUM(amount) AS amount,
            IF(COUNT(platform) = 1, platform, 'both') AS platform
        FROM Spending
        GROUP BY 1, 2
    )
SELECT
    p.*,
    IFNULL(SUM(amount), 0) AS total_amount,
    COUNT(t.user_id) AS total_users
FROM P AS p
LEFT JOIN T AS t USING (spend_date, platform)
GROUP BY 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1127](https://leetcode.cn/problems/user-purchase-platform/description/) · [LeetCode #1127](https://leetcode.com/problems/user-purchase-platform/description/)。
