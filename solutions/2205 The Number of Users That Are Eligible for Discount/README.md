# [2205. 有资格享受折扣的用户数量 (The Number of Users That Are Eligible for Discount) 🔒](https://leetcode.cn/problems/the-number-of-users-that-are-eligible-for-discount/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/the-number-of-users-that-are-eligible-for-discount/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-number-of-users-that-are-eligible-for-discount/description/) | 源码：[SQL](./2205%20The%20Number%20of%20Users%20That%20Are%20Eligible%20for%20Discount.sql)

## 题目描述

<p>表: <code>Purchases</code></p>

<pre>
+-------------+----------+
| Column Name | Type     |
+-------------+----------+
| user_id     | int      |
| time_stamp  | datetime |
| amount      | int      |
+-------------+----------+
(user_id, time_stamp) 是该表的主键。
每一行都包含 ID 为 user_id 的用户的购买时间和支付金额的信息。
</pre>

<p>&nbsp;</p>

<p>如果用户在时间间隔 <code>[startDate, endDate]</code> 内进行过一次购买了至少 <code>minAmount</code> 金额的商品，则有资格获得折扣。若要将日期转换为时间，两个日期都应该被视为一天的&nbsp;<strong>开始</strong> (即 <code>endDate = 2022-03-05</code>&nbsp;应该被视为时间 <code>2022-03-05 00:00:00</code>)。</p>

<p>编写一个 SQL 来查询有资格享受折扣的用户数量。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Purchases 表:
+---------+---------------------+--------+
| user_id | time_stamp          | amount |
+---------+---------------------+--------+
| 1       | 2022-04-20 09:03:00 | 4416   |
| 2       | 2022-03-19 19:24:02 | 678    |
| 3       | 2022-03-18 12:03:09 | 4523   |
| 3       | 2022-03-30 09:43:42 | 626    |
+---------+---------------------+--------+
startDate = 2022-03-08, endDate = 2022-03-20, minAmount = 1000
<strong>输出:</strong> 
+----------+
| user_cnt |
+----------+
| 1        |
+----------+
<strong>解释:</strong>
在这三个用户中，只有用户 3 有资格享受折扣。
 - 用户 1 有一次购买的金额大于 minAmount，但不在时间间隔内。
 - 用户 2 在时间间隔内有一次购买，但金额小于 minAmount。
 - 用户 3 是唯一一个购买行为同时满足这两个条件的用户。</pre>

<p>&nbsp;</p>

<p><b>重要提示：</b>此问题与 <a href="https://leetcode.cn/problems/the-users-that-are-eligible-for-discount/">2230. 查找可享受优惠的用户</a>&nbsp;基本相同。</p>

## 解题思路（中文）

### 方法一：使用 count(distinct) 函数

> **思考**
>
> 需要统计在闭区间 $[\textit{startDate}, \textit{endDate}]$ 内、单笔金额不小于 $\textit{minAmount}$ 的用户个数，同一用户多笔只计一次。若先按用户分组再对金额求和，会把多笔小额误判为达标，与题意不符。
>
> 因此过滤条件应写在行级：时间戳落在区间内且 $\textit{amount} \ge \textit{minAmount}$。去重交给 $\textit{COUNT}(\textit{DISTINCT user\_id})$，函数直接返回该标量。

注意需要判断的是单次购买金额是否大于等于 $\textit{minAmount}$，而不是累计购买金额是否大于等于 $\textit{minAmount}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must count users who have at least one purchase in $[\textit{startDate}, \textit{endDate}]$ with amount at least $\textit{minAmount}$. Summing a user's purchases would treat several small orders as one large one, which the statement forbids.
>
> Filter at row level: the timestamp lies in the interval and $\textit{amount} \ge \textit{minAmount}$. Deduplicate with $\textit{COUNT}(\textit{DISTINCT user\_id})$ and return that scalar from the function.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Purchases 表与参数"]) --> A["行级过滤 time_stamp 落在起止日期闭区间"]
    A --> B["继续过滤单笔 amount ≥ minAmount"]
    B --> C["对符合条件的 user_id 执行 COUNT(DISTINCT)"]
    C --> Z(["返回符合条件的用户数量"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2205 The Number of Users That Are Eligible for Discount.sql](./2205%20The%20Number%20of%20Users%20That%20Are%20Eligible%20for%20Discount.sql)

```sql
-- @desc see:https://leetcode.com/problems/the-number-of-users-that-are-eligible-for-discount/description/

CREATE FUNCTION getUserIDs(startDate DATE, endDate DATE, minAmount INT) RETURNS INT
BEGIN
  RETURN (
      SELECT COUNT(DISTINCT user_id) AS user_cnt
      FROM Purchases
      WHERE time_stamp BETWEEN startDate AND endDate AND amount >= minAmount
  );
END
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2205](https://leetcode.cn/problems/the-number-of-users-that-are-eligible-for-discount/description/) · [LeetCode #2205](https://leetcode.com/problems/the-number-of-users-that-are-eligible-for-discount/description/)。
