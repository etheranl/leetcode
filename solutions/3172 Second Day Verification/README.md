# [3172. 第二天验证 (Second Day Verification) 🔒](https://leetcode.cn/problems/second-day-verification/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/second-day-verification/description/) · [LeetCode 英文题面](https://leetcode.com/problems/second-day-verification/description/) | 源码：[SQL](./3172%20Second%20Day%20Verification.sql)

## 题目描述

<p>表：<code>emails</code></p>

<pre>
+-------------+----------+
| Column Name | Type     | 
+-------------+----------+
| email_id    | int      |
| user_id     | int      |
| signup_date | datetime |
+-------------+----------+
(email_id, user_id) 是这张表的主键（有不同值的列的组合）。
这张表的每一行包含 email ID，user ID 和注册日期。
</pre>

<p>表：<code>texts</code></p>

<pre>
+---------------+----------+
| Column Name   | Type     | 
+---------------+----------+
| text_id       | int      |
| email_id      | int      |
| signup_action | enum     |
| action_date   | datetime |
+---------------+----------+
(text_id, email_id) 是这张表的主键（有不同值的列的组合）。
signup_action 是 ('Verified', 'Not Verified') 的枚举类型。
这张表的每一行包含 text ID，email ID，注册操作和操作日期。
</pre>

<p>编写一个解决方案来找到&nbsp;<strong>第二天验证注册</strong>&nbsp;的用户 ID。</p>

<p>返回结果表以&nbsp;<code>user_id</code> <strong>升序&nbsp;</strong>排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><b>输入：</b></p>

<p>emails 表：</p>

<pre class="example-io">
+----------+---------+---------------------+
| email_id | user_id | signup_date         |
+----------+---------+---------------------+
| 125      | 7771    | 2022-06-14 09:30:00|
| 433      | 1052    | 2022-07-09 08:15:00|
| 234      | 7005    | 2022-08-20 10:00:00|
+----------+---------+---------------------+
</pre>

<p>texts 表：</p>

<pre class="example-io">
+---------+----------+--------------+---------------------+
| text_id | email_id | signup_action| action_date         |
+---------+----------+--------------+---------------------+
| 1       | 125      | Verified     | 2022-06-15 08:30:00|
| 2       | 433      | Not Verified | 2022-07-10 10:45:00|
| 4       | 234      | Verified     | 2022-08-21 09:30:00|
+---------+----------+--------------+---------------------+
    </pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+---------+
| user_id |
+---------+
| 7005    |
| 7771    |
+---------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>user_id 为 7005 的用户在 2022-08-20 10:00:00 注册并且在第二天验证。</li>
	<li>user_id 为 7771 的用户在 2022-06-14 09:30:00 注册并且在第二天验证。</li>
</ul>
</div>

## 解题思路（中文）

### 方法一：双表关联

> **思考**
>
> 要找注册次日即验证成功的用户。两表分别存邮箱与短信，条件分散在连接与日期差上。
>
> 内连 $\textit{email\_id}$，并要求 $\textit{DATEDIFF}=1$ 且操作为 `Verified`，一次即可筛出。
>
> 选出 $\textit{user\_id}$ 并升序排列。无需分组或窗口。

我们可以通过内连接两个表，然后根据 $\textit{DATEDIFF}$ 函数计算出注册日期和操作日期的差值是否等于 1，以及注册操作是否为 `Verified`，来筛选出满足条件的用户 ID。

## Solution Explanation (English)

### Solution 1: Joining Two Tables

> **Thinking**
>
> Users who verified on the day after signup are required. Emails and texts live in two tables.
>
> Inner-join on $\textit{email\_id}$ with $\textit{DATEDIFF}=1$ and `signup_action='Verified'` applies every constraint at once.
>
> Select $\textit{user\_id}$ in ascending order. No grouping is needed.

We can join the two tables and then use the $\textit{DATEDIFF}$ function to calculate whether the difference between the registration date and the operation date is equal to 1, and whether the registration operation is `Verified`, to filter out the user IDs that meet the conditions.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Emails 与 texts 表"]) --> A["按 email_id 内连接两表"]
    A --> B["过滤 DATEDIFF(action_date, signup_date) = 1"]
    B --> C["过滤 signup_action = 'Verified'"]
    C --> D["选取符合条件的 user_id"]
    D --> Z(["按 user_id 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3172 Second Day Verification.sql](./3172%20Second%20Day%20Verification.sql)

```sql
-- @desc see:https://leetcode.com/problems/second-day-verification/description/

# Write your MySQL query statement below
SELECT user_id
FROM Emails AS e
JOIN texts AS t
    ON e.email_id = t.email_id
    AND DATEDIFF(action_date, signup_date) = 1
    AND signup_action = 'Verified'
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3172](https://leetcode.cn/problems/second-day-verification/description/) · [LeetCode #3172](https://leetcode.com/problems/second-day-verification/description/)。
