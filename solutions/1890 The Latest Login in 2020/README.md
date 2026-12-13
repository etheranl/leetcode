# [1890. 2020年最后一次登录 (The Latest Login in 2020)](https://leetcode.cn/problems/the-latest-login-in-2020/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/the-latest-login-in-2020/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-latest-login-in-2020/description/) | 源码：[SQL](./1890%20The%20Latest%20Login%20in%202020.sql)

## 题目描述

<p>表: <code>Logins</code></p>

<pre>
+----------------+----------+
| 列名           | 类型      |
+----------------+----------+
| user_id        | int      |
| time_stamp     | datetime |
+----------------+----------+
(user_id, time_stamp) 是这个表的主键(具有唯一值的列的组合)。
每一行包含的信息是user_id 这个用户的登录时间。
</pre>

<p>&nbsp;</p>

<p>编写解决方案以获取在 <code>2020</code> 年登录过的所有用户的本年度 <strong>最后一次 </strong>登录时间。结果集 <strong>不</strong> 包含 <code>2020</code> 年没有登录过的用户。</p>

<p>返回的结果集可以按 <strong>任意顺序 </strong>排列。</p>

<p>返回结果格式如下例。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Logins 表:
+---------+---------------------+
| user_id | time_stamp          |
+---------+---------------------+
| 6       | 2020-06-30 15:06:07 |
| 6       | 2021-04-21 14:06:06 |
| 6       | 2019-03-07 00:18:15 |
| 8       | 2020-02-01 05:10:53 |
| 8       | 2020-12-30 00:46:50 |
| 2       | 2020-01-16 02:49:50 |
| 2       | 2019-08-25 07:59:08 |
| 14      | 2019-07-14 09:00:00 |
| 14      | 2021-01-06 11:59:59 |
+---------+---------------------+
<strong>输出：</strong>
+---------+---------------------+
| user_id | last_stamp          |
+---------+---------------------+
| 6       | 2020-06-30 15:06:07 |
| 8       | 2020-12-30 00:46:50 |
| 2       | 2020-01-16 02:49:50 |
+---------+---------------------+
<strong>解释：</strong>
6号用户登录了3次，但是在2020年仅有一次，所以结果集应包含此次登录。
8号用户在2020年登录了2次，一次在2月，一次在12月，所以，结果集应该包含12月的这次登录。
2号用户登录了2次，但是在2020年仅有一次，所以结果集应包含此次登录。
14号用户在2020年没有登录，所以结果集不应包含。</pre>

## 解题思路（中文）

### 方法一：分组求最大值

> **思考**
>
> 求每名用户在 $2020$ 年的最后一次登录。过滤年份后按用户取最大时间戳即可。
>
> $\textit{WHERE YEAR}(\textit{time\_stamp})=2020$，再按 $\textit{user\_id}$ 分组取 $\textit{MAX}(\textit{time\_stamp})$。

我们可以先筛选出 2020 年的登录记录，并且按照 $\textit{user\_id}$ 分组，然后利用 `max` 函数求出每个用户的最大登录时间。

## Solution Explanation (English)

### Solution 1: Group By + Max Function

> **Thinking**
>
> We need each user's last login in $2020$. Filter the year, then take a per-user maximum timestamp.
>
> $\textit{WHERE YEAR}(\textit{time\_stamp})=2020$, $\textit{GROUP BY}$ $\textit{user\_id}$, and $\textit{MAX}(\textit{time\_stamp})$.

We can first filter out the login records in 2020, and then group by $\textit{user\_id}$, and use the `max` function to calculate the maximum login time for each user.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Logins 表"]) --> A["WHERE YEAR(time_stamp) = 2020 过滤年份"]
    A --> B["按 user_id 分组聚合"]
    B --> C["组内求 MAX(time_stamp)"]
    C --> Z(["输出 user_id 与 last_stamp"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1890 The Latest Login in 2020.sql](./1890%20The%20Latest%20Login%20in%202020.sql)

```sql
-- @desc see:https://leetcode.com/problems/the-latest-login-in-2020/description/

# Write your MySQL query statement below
SELECT user_id, MAX(time_stamp) AS last_stamp
FROM Logins
WHERE YEAR(time_stamp) = 2020
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1890](https://leetcode.cn/problems/the-latest-login-in-2020/description/) · [LeetCode #1890](https://leetcode.com/problems/the-latest-login-in-2020/description/)。
