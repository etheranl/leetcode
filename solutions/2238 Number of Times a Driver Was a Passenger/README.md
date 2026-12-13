# [2238. 司机成为乘客的次数 (Number of Times a Driver Was a Passenger) 🔒](https://leetcode.cn/problems/number-of-times-a-driver-was-a-passenger/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-times-a-driver-was-a-passenger/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-times-a-driver-was-a-passenger/description/) | 源码：[SQL](./2238%20Number%20of%20Times%20a%20Driver%20Was%20a%20Passenger.sql)

## 题目描述

<p>表: <code>Rides</code></p>

<pre>
+--------------+------+
| Column Name  | Type |
+--------------+------+
| ride_id      | int  |
| driver_id    | int  |
| passenger_id | int  |
+--------------+------+
ride_id 是该表的主键（具有唯一值的列）。
该表的每一行都包含驾驶员的 ID 和在 ride_id 中乘车的乘客的 ID。
注意 driver_id != passenger_id。</pre>

<p>&nbsp;</p>

<p>编写解决方案，获取每个司机的 ID 和他们作为乘客的次数。</p>

<p data-group="1-1">以&nbsp;<strong>任意顺序&nbsp;</strong>返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Rides 表:
+---------+-----------+--------------+
| ride_id | driver_id | passenger_id |
+---------+-----------+--------------+
| 1       | 7         | 1            |
| 2       | 7         | 2            |
| 3       | 11        | 1            |
| 4       | 11        | 7            |
| 5       | 11        | 7            |
| 6       | 11        | 3            |
+---------+-----------+--------------+
<strong>输出:</strong> 
+-----------+-----+
| driver_id | cnt |
+-----------+-----+
| 7         | 2   |
| 11        | 0   |
+-----------+-----+
<strong>解释:</strong> 
在所有给定的行程中有两名司机: 7 和 11.
ID = 7 的司机曾两次成为乘客。
ID = 11 的司机从来不是乘客。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 对每位出现过的司机，统计他作为乘客出现的次数；从未当过乘客则为 $0$。直接在 $\textit{Rides}$ 上按乘客分组会丢掉只当司机、从未坐车的人。
>
> 先取出所有不同的 $\textit{driver\_id}$，再左连接 $\textit{Rides}$，连接条件是「该司机等于某行的乘客」。分组计数 $\textit{passenger\_id}$ 即可，左连接保证零次乘客仍保留。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> For every driver that appears, count how many times that person rode as a passenger; the count is $0$ if they never did. Grouping $\textit{Rides}$ by passenger would drop people who only drove.
>
> Take distinct $\textit{driver\_id}$ values and left-join $\textit{Rides}$ on $\textit{driver\_id} = \textit{passenger\_id}$. Counting $\textit{passenger\_id}$ keeps the zeros.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Rides 表"]) --> A["提取所有不重复的 driver_id 构成临时表 T"]
    A --> B["T 左连接 Rides，连接条件 t.driver_id = r.passenger_id"]
    B --> C["按 t.driver_id 分组"]
    C --> D["用 COUNT(r.passenger_id) 统计乘车次数（未乘车为 0）"]
    D --> Z(["输出 driver_id 与 cnt"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2238 Number of Times a Driver Was a Passenger.sql](./2238%20Number%20of%20Times%20a%20Driver%20Was%20a%20Passenger.sql)

```sql
-- @desc see:https://leetcode.com/problems/number-of-times-a-driver-was-a-passenger/description/

# Write your MySQL query statement below
WITH T AS (SELECT DISTINCT driver_id FROM Rides)
SELECT t.driver_id, COUNT(passenger_id) AS cnt
FROM T AS t
LEFT JOIN Rides AS r ON t.driver_id = r.passenger_id
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2238](https://leetcode.cn/problems/number-of-times-a-driver-was-a-passenger/description/) · [LeetCode #2238](https://leetcode.com/problems/number-of-times-a-driver-was-a-passenger/description/)。
