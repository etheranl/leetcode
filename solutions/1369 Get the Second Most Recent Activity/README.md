# [1369. 获取最近第二次的活动 (Get the Second Most Recent Activity) 🔒](https://leetcode.cn/problems/get-the-second-most-recent-activity/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/get-the-second-most-recent-activity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/get-the-second-most-recent-activity/description/) | 源码：[SQL](./1369%20Get%20the%20Second%20Most%20Recent%20Activity.sql)

## 题目描述

<p>表: <code>UserActivity</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| username      | varchar |
| activity      | varchar |
| startDate     | Date    |
| endDate       | Date    |
+---------------+---------+
该表可能有重复的行
该表包含每个用户在一段时间内进行的活动的信息
名为 username 的用户在 startDate 到 endDate 日内有一次活动
</pre>

<p>&nbsp;</p>

<p>编写解决方案展示每一位用户 <strong>最近第二次</strong> 的活动</p>

<p>如果用户仅有一次活动，返回该活动</p>

<p>一个用户不能同时进行超过一项活动，以<strong> 任意 </strong>顺序返回结果</p>

<p>下面是返回结果格式的例子。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<code><strong>输入：</strong>
UserActivity</code> 表:
+------------+--------------+-------------+-------------+
| username   | activity     | startDate   | endDate     |
+------------+--------------+-------------+-------------+
| Alice      | Travel       | 2020-02-12  | 2020-02-20  |
| Alice      | Dancing      | 2020-02-21  | 2020-02-23  |
| Alice      | Travel       | 2020-02-24  | 2020-02-28  |
| Bob        | Travel       | 2020-02-11  | 2020-02-18  |
+------------+--------------+-------------+-------------+
<strong>输出：</strong>
+------------+--------------+-------------+-------------+
| username   | activity     | startDate   | endDate     |
+------------+--------------+-------------+-------------+
| Alice      | Dancing      | 2020-02-21  | 2020-02-23  |
| Bob        | Travel       | 2020-02-11  | 2020-02-18  |
+------------+--------------+-------------+-------------+
<strong>解释：</strong>
Alice 最近一次的活动是从 2020-02-24 到 2020-02-28 的旅行, 在此之前的 2020-02-21 到 2020-02-23 她进行了舞蹈
Bob 只有一条记录，我们就取这条记录</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每人要第二近的一条活动；若只有一条则返回该条。窗口 $\textit{RANK}$ 按用户分区、开始日期降序给出名次，同时 $\textit{COUNT}$ 得到该用户行数。筛选名次为 $2$，或行数恰为 $1$ 的行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each user needs their second-most-recent activity, or the only one if they have a single row. A window $\textit{RANK}$ partitioned by user and ordered by start date descending, together with a window $\textit{COUNT}$, lets us keep rank $2$ or a count of $1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入用户活动表 UserActivity"]) --> A["窗口函数 RANK() 按用户分区、开始日期降序编号 rk"]
    A --> B["窗口函数 COUNT() 统计各用户总活动数 cnt"]
    B --> C["外层查询筛选 rk = 2 或 cnt = 1 的记录"]
    C --> Z(["返回最近第二次或唯一的活动"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1369 Get the Second Most Recent Activity.sql](./1369%20Get%20the%20Second%20Most%20Recent%20Activity.sql)

```sql
-- @desc see:https://leetcode.com/problems/get-the-second-most-recent-activity/description/

SELECT
    username,
    activity,
    startdate,
    enddate
FROM (
    SELECT
        *,
        RANK() OVER (
            PARTITION BY username
            ORDER BY startdate DESC
        ) AS rk,
        COUNT(username) OVER (PARTITION BY username) AS cnt
    FROM UserActivity
) AS a
WHERE a.rk = 2 OR a.cnt = 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1369](https://leetcode.cn/problems/get-the-second-most-recent-activity/description/) · [LeetCode #1369](https://leetcode.com/problems/get-the-second-most-recent-activity/description/)。
