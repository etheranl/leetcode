# [2020. 无流量的帐户数 (Number of Accounts That Did Not Stream) 🔒](https://leetcode.cn/problems/number-of-accounts-that-did-not-stream/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-accounts-that-did-not-stream/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-accounts-that-did-not-stream/description/) | 源码：[SQL](./2020%20Number%20of%20Accounts%20That%20Did%20Not%20Stream.sql)

## 题目描述

<p>表: <code>Subscriptions</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| account_id  | int  |
| start_date  | date |
| end_date    | date |
+-------------+------+
account_id 是此表的主键列。
此表的每一行都表示帐户订阅的开始和结束日期。
请注意，始终开始日期 &lt; 结束日期。</pre>

<p>&nbsp;</p>

<p>表: <code>Streams</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| session_id  | int  |
| account_id  | int  |
| stream_date | date |
+-------------+------+
session_id是该表的主键列。
account_id是订阅表中的外键。
此表的每一行都包含与会话相关联的帐户和日期的信息。</pre>

<p>&nbsp;</p>

<p>编写SQL查询以报告在 <code>2021</code> 购买订阅但没有任何会话的帐 户数。<br />
查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例1：</strong></p>

<pre>
<strong>输入:</strong> 
Subscriptions table:
+------------+------------+------------+
| account_id | start_date | end_date   |
+------------+------------+------------+
| 9          | 2020-02-18 | 2021-10-30 |
| 3          | 2021-09-21 | 2021-11-13 |
| 11         | 2020-02-28 | 2020-08-18 |
| 13         | 2021-04-20 | 2021-09-22 |
| 4          | 2020-10-26 | 2021-05-08 |
| 5          | 2020-09-11 | 2021-01-17 |
+------------+------------+------------+
Streams table:
+------------+------------+-------------+
| session_id | account_id | stream_date |
+------------+------------+-------------+
| 14         | 9          | 2020-05-16  |
| 16         | 3          | 2021-10-27  |
| 18         | 11         | 2020-04-29  |
| 17         | 13         | 2021-08-08  |
| 19         | 4          | 2020-12-31  |
| 13         | 5          | 2021-01-05  |
+------------+------------+-------------+
<strong>输出:</strong> 
+----------------+
| accounts_count |
+----------------+
| 2              |
+----------------+
<strong>解释：</strong>用户 4 和 9 在 2021 没有会话。
用户 11 在 2021 没有订阅。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要统计「2021 年订过阅、但同年没有有效观看」的账户。订阅与观看分属两表，用账户号左连接即可保留未观看的订阅。
>
> 订阅读跨 2021 当且仅当年份满足 $\textit{start} \le 2021 \le \textit{end}$。观看无效包括日期不在 2021，或观看日晚于订阅结束。
>
> `COUNT` 统计满足 `WHERE` 的订阅行即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count accounts subscribed in 2021 that have no valid 2021 stream. A left join on account id keeps subscriptions without streams.
>
> A subscription covers 2021 iff $\textit{start} \le 2021 \le \textit{end}$. A stream is invalid if its year is not 2021 or it falls after `end_date`.
>
> `COUNT` then tallies rows passing the `WHERE`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Subscriptions 与 Streams 表"]) --> A["按 account_id 将 Subscriptions 左连接 Streams"]
    A --> B["筛选 2021 年内有效订阅（start_date 到 end_date 跨过 2021）"]
    B --> C["筛选未在 2021 年观看或观看晚于订阅结束的记录"]
    C --> D["使用 COUNT(account_id) 统计符合条件的账户数"]
    D --> Z(["输出 accounts_count"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2020 Number of Accounts That Did Not Stream.sql](./2020%20Number%20of%20Accounts%20That%20Did%20Not%20Stream.sql)

```sql
-- @desc see:https://leetcode.com/problems/number-of-accounts-that-did-not-stream/description/

# Write your MySQL query statement below
SELECT COUNT(sub.account_id) AS accounts_count
FROM Subscriptions AS sub
LEFT JOIN Streams USING (account_id)
WHERE
    YEAR(start_date) <= 2021
    AND YEAR(end_date) >= 2021
    AND (YEAR(stream_date) != 2021 OR stream_date > end_date);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2020](https://leetcode.cn/problems/number-of-accounts-that-did-not-stream/description/) · [LeetCode #2020](https://leetcode.com/problems/number-of-accounts-that-did-not-stream/description/)。
