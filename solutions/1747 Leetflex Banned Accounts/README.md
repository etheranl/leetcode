# [1747. 应该被禁止的 Leetflex 账户 (Leetflex Banned Accounts) 🔒](https://leetcode.cn/problems/leetflex-banned-accounts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/leetflex-banned-accounts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/leetflex-banned-accounts/description/) | 源码：[SQL](./1747%20Leetflex%20Banned%20Accounts.sql)

## 题目描述

<p>表: <code>LogInfo</code></p>

<pre>
+-------------+----------+
| Column Name | Type     |
+-------------+----------+
| account_id  | int      |
| ip_address  | int      |
| login       | datetime |
| logout      | datetime |
+-------------+----------+
该表可能包含重复项。
该表包含有关Leetflex帐户的登录和注销日期的信息。 它还包含了该账户用于登录和注销的网络地址的信息。
题目确保每一个注销时间都在登录时间之后。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，查找那些应该被禁止的Leetflex帐户编号 <code>account_id</code> 。 如果某个帐户在某一时刻从两个不同的网络地址登录了，则这个帐户应该被禁止。</p>

<p>可以以 <strong>任何顺序 </strong>返回结果。</p>

<p>查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
LogInfo table:
+------------+------------+---------------------+---------------------+
| account_id | ip_address | login               | logout              |
+------------+------------+---------------------+---------------------+
| 1          | 1          | 2021-02-01 09:00:00 | 2021-02-01 09:30:00 |
| 1          | 2          | 2021-02-01 08:00:00 | 2021-02-01 11:30:00 |
| 2          | 6          | 2021-02-01 20:30:00 | 2021-02-01 22:00:00 |
| 2          | 7          | 2021-02-02 20:30:00 | 2021-02-02 22:00:00 |
| 3          | 9          | 2021-02-01 16:00:00 | 2021-02-01 16:59:59 |
| 3          | 13         | 2021-02-01 17:00:00 | 2021-02-01 17:59:59 |
| 4          | 10         | 2021-02-01 16:00:00 | 2021-02-01 17:00:00 |
| 4          | 11         | 2021-02-01 17:00:00 | 2021-02-01 17:59:59 |
+------------+------------+---------------------+---------------------+
<strong>输出：
</strong>+------------+
| account_id |
+------------+
| 1          |
| 4          |
+------------+
<strong>解释：</strong>
Account ID 1 --&gt; 该账户从 "2021-02-01 09:00:00" 到 "2021-02-01 09:30:00" 在两个不同的网络地址(1 and 2)上激活了。它应该被禁止.
Account ID 2 --&gt; 该账户在两个不同的网络地址 (6, 7) 激活了，但在不同的时间上.
Account ID 3 --&gt; 该账户在两个不同的网络地址 (9, 13) 激活了，虽然是同一天，但时间上没有交集.
Account ID 4 --&gt; 该账户从 "2021-02-01 17:00:00" 到 "2021-02-01 17:00:00" 在两个不同的网络地址 (10 and 11)上激活了。它应该被禁止.</pre>

## 解题思路（中文）

### 方法一：自连接

> **思考**
>
> 同一账号在重叠时间段从不同 IP 登录即违规。需要找出这样的账号。
>
> 自连接 $\textit{LogInfo}$：账号相同、地址不同，且一次 $\textit{login}$ 落在另一次 $[\textit{login},\textit{logout}]$ 内。对账号去重。

我们可以通过自连接的方式，找出每个账户在同一天内，从不同的网络地址登录的情况。连接的条件是：

- 账户编号相同
- 网络地址不同
- 一次登录的时间在另一次“登录-退出”的时间范围内

## Solution Explanation (English)

### Solution 1: Self-Join

> **Thinking**
>
> An account is banned if two overlapping sessions use different IPs. We need those account ids.
>
> Self-join $\textit{LogInfo}$ on the same account, different IPs, and one $\textit{login}$ falling inside the other $[\textit{login},\textit{logout}]$. Distinct the ids.

We can use a self-join to find out the cases where each account logs in from different IP addresses on the same day. The conditions for joining are:

- The account numbers are the same.
- The IP addresses are different.
- The login time of one record is within the login-logout time range of another record.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 LogInfo 登录日志表"]) --> A["将 LogInfo 自连接为表 a 与表 b"]
    A --> B["限定条件：账号相同且 ip_address 不同"]
    B --> C["判断 a.login 落在 b.login 与 b.logout 闭区间内"]
    C --> D["对满足重叠登录的 account_id 使用 DISTINCT 去重"]
    D --> Z(["返回应被禁止的账号列表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1747 Leetflex Banned Accounts.sql](./1747%20Leetflex%20Banned%20Accounts.sql)

```sql
-- @desc see:https://leetcode.com/problems/leetflex-banned-accounts/description/

# Write your MySQL query statement below
SELECT DISTINCT a.account_id
FROM LogInfo AS a
JOIN LogInfo AS b
    ON a.account_id = b.account_id
    AND a.ip_address != b.ip_address
    AND a.login BETWEEN b.login AND b.logout;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1747](https://leetcode.cn/problems/leetflex-banned-accounts/description/) · [LeetCode #1747](https://leetcode.com/problems/leetflex-banned-accounts/description/)。
