# [1709. 访问日期之间最大的空档期 (Biggest Window Between Visits) 🔒](https://leetcode.cn/problems/biggest-window-between-visits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/biggest-window-between-visits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/biggest-window-between-visits/description/) | 源码：[SQL](./1709%20Biggest%20Window%20Between%20Visits.sql)

## 题目描述

<p>表：&nbsp;<code>UserVisits</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| user_id     | int  |
| visit_date  | date |
+-------------+------+
该表没有主键，它可能有重复的行
该表包含用户访问某特定零售商的日期日志。</pre>

<p>&nbsp;</p>

<p>假设今天的日期是&nbsp;<code>'2021-1-1'</code>&nbsp;。</p>

<p>编写解决方案，对于每个&nbsp;<code>user_id</code>&nbsp;，求出每次访问及其下一个访问（若该次访问是最后一次，则为今天）之间最大的空档期天数&nbsp;<code>window</code>&nbsp;。</p>

<p>返回结果表，按用户编号&nbsp;<code>user_id</code>&nbsp;排序。</p>

<p>结果格式如下示例所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
UserVisits 表：
+---------+------------+
| user_id | visit_date |
+---------+------------+
| 1       | 2020-11-28 |
| 1       | 2020-10-20 |
| 1       | 2020-12-3  |
| 2       | 2020-10-5  |
| 2       | 2020-12-9  |
| 3       | 2020-11-11 |
+---------+------------+
<strong>输出：</strong>
+---------+---------------+
| user_id | biggest_window|
+---------+---------------+
| 1       | 39            |
| 2       | 65            |
| 3       | 51            |
+---------+---------------+
<strong>解释：</strong>
对于第一个用户，问题中的空档期在以下日期之间：
    - 2020-10-20 至 2020-11-28 ，共计 39 天。
    - 2020-11-28 至 2020-12-3 ，共计 5 天。
    - 2020-12-3 至 2021-1-1 ，共计 29 天。
由此得出，最大的空档期为 39 天。
对于第二个用户，问题中的空档期在以下日期之间：
    - 2020-10-5 至 2020-12-9 ，共计 65 天。
    - 2020-12-9 至 2021-1-1 ，共计 23 天。
由此得出，最大的空档期为 65 天。
对于第三个用户，问题中的唯一空档期在 2020-11-11 至 2021-1-1 之间，共计 51 天。</pre>

## 解题思路（中文）

### 方法一：窗口函数

> **思考**
>
> 每个用户的最大访问间隔等于相邻访问日之差的最大值，最后一次访问还要与 $2021$-$01$-$01$ 比较。
>
> 窗口函数 $\textit{LEAD}$ 按 $\textit{user\_id}$ 分区、按日期排序，可取出下一次访问日（缺省为 $2021$-$1$-$1$）。 $\textit{DATEDIFF}$ 得到间隔后再按用户取 $\textit{MAX}$。

我们可以使用窗口函数 $\textit{LEAD}$ 来获取每个用户每次访问的下一次访问的日期（如果下一次访问的日期不存在，则视为 `2021-1-1`），然后利用 $\textit{DATEDIFF}$ 函数来计算两次访问之间的天数差值，最后对每个用户的天数差值求最大值即可。

## Solution Explanation (English)

### Solution 1: Window Function

> **Thinking**
>
> A user's largest visit gap is the maximum difference between consecutive visit dates, with the last visit compared against $2021$-$01$-$01$.
>
> $\textit{LEAD}$ partitioned by $\textit{user\_id}$ and ordered by date yields the next visit (defaulting to $2021$-$1$-$1$). $\textit{DATEDIFF}$ produces the gaps; $\textit{MAX}$ per user is the answer.

We can use the window function $\textit{LEAD}$ to obtain the date of the next visit for each user (if the date of the next visit does not exist, it is considered as `2021-1-1`), and then use the $\textit{DATEDIFF}$ function to calculate the number of days between two visits. Finally, we can take the maximum value of the number of days between visits for each user.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 UserVisits 表"]) --> A["按 user_id 分区、visit_date 排序，用 LEAD 取下次访问日"]
    A --> B["无下次访问时默认取 2021-01-01"]
    B --> C["用 DATEDIFF 计算每次间隔天数 diff"]
    C --> D["按 user_id 分组取 MAX(diff) 并按用户编号升序"]
    D --> Z(["输出每个用户的最大空档期"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1709 Biggest Window Between Visits.sql](./1709%20Biggest%20Window%20Between%20Visits.sql)

```sql
-- @desc see:https://leetcode.com/problems/biggest-window-between-visits/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            user_id,
            DATEDIFF(
                LEAD(visit_date, 1, '2021-1-1') OVER (
                    PARTITION BY user_id
                    ORDER BY visit_date
                ),
                visit_date
            ) AS diff
        FROM UserVisits
    )
SELECT user_id, MAX(diff) AS biggest_window
FROM T
GROUP BY 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1709](https://leetcode.cn/problems/biggest-window-between-visits/description/) · [LeetCode #1709](https://leetcode.com/problems/biggest-window-between-visits/description/)。
