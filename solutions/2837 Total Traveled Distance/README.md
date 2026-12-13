# [2837. 总旅行距离 (Total Traveled Distance) 🔒](https://leetcode.cn/problems/total-traveled-distance/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/total-traveled-distance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-traveled-distance/description/) | 源码：[SQL](./2837%20Total%20Traveled%20Distance.sql)

## 题目描述

<p>表：<code><font face="monospace">Users</font></code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| user_id     | int     |
| name        | varchar |
+-------------+---------+
user_id 是此表中具有唯一值的列。 
此表的每一行包含用户 id 和姓名。
</pre>

<p>表：<code>Rides</code></p>

<pre>
+--------------+------+
| Column Name  | Type |
+--------------+------+
| ride_id      | int  |
| user_id      | int  | 
| distance     | int  |
+--------------+------+
ride_id 是此表中具有唯一值的列。 
此表中的每一行包含乘车 id、用户 id 和旅行距离。
</pre>

<p>编写一个解决方案，计算每个用户的旅行距离&nbsp;<code>distance</code> 。如果有用户没有任何旅行记录，那么他们的 <code>distance</code>&nbsp;应被视为 <code>0</code> 。输出 <code>user_id</code>,&nbsp;<code>name</code>&nbsp;和总旅行距离&nbsp;<code>traveled distance</code> 。</p>

<p>按 <strong>升序排序</strong> 的 <code>user_id</code> 返回结果表。</p>

<p>结果格式如下示例。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>
Users table:
+---------+---------+
| user_id | name    |
+---------+---------+
| 17      | Addison |
| 14      | Ethan   |
| 4       | Michael |
| 2       | Avery   |
| 10      | Eleanor |
+---------+---------+
Rides table:
+---------+---------+----------+
| ride_id | user_id | distance |
+---------+---------+----------+
| 72      | 17      | 160      |
| 42      | 14      | 161      |
| 45      | 4       | 59       |
| 32      | 2       | 197      |
| 15      | 4       | 357      |
| 56      | 2       | 196      |
| 10      | 14      | 25       |
+---------+---------+----------+
<b>输出：</b>
+---------+---------+-------------------+
| user_id | name    | traveled distance |
+---------+---------+-------------------+
| 2       | Avery   | 393               |
| 4       | Michael | 416               |
| 10      | Eleanor | 0                 |
| 14      | Ethan   | 186               |
| 17      | Addison | 160               |
+---------+---------+-------------------+
<b>解释：</b>
-  User id 为 2 的用户完成了两次旅行，分别为 197 和 196，总旅行距离为 393。
-  User id 为 4 的用户完成了两次旅行，分别为 59 和 357，总旅行距离为 416。
-  User id 为 14 的用户完成了两次旅行，分别为 161 和 25，总旅行距离为 186。
-  User id 为 16 的用户只完成了一次旅行，距离为 160。
-  User id 为 10 的用户没有完成任何旅行，因此总旅行距离为 0。
按升序排序的 <code>user_id</code> 返回结果表</pre>

## 解题思路（中文）

### 方法一：左连接 + 分组求和

> **思考**
>
> 需要每位用户的骑行总里程，无骑行者应记 $0$。左连接保留全部用户，再按 `user_id` 对 `distance` 求和，并用 `IFNULL` 把空和换成 $0$。

我们可以使用左连接将两张表连接起来，然后使用分组求和的方式计算每个用户的总距离。注意，如果用户没有完成任何骑行，那么他的距离应该被视为 $0$。

## Solution Explanation (English)

### Solution 1: Left Join + Group By Sum

> **Thinking**
>
> We need each user's total ride distance, counting users with no rides as $0$. A left join keeps every user; `SUM(distance)` grouped by `user_id` with `IFNULL` turns a null sum into zero.

We can use a left join to connect the two tables, and then use group by sum to calculate the total distance for each user. Note that if a user has not completed any rides, their distance should be considered as $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Users 与 Rides 表"]) --> A["以 user_id 对 Users 左连接 Rides"]
    A --> B["按 user_id, name 分组"]
    B --> C["用 SUM(distance) 聚合并使用 IFNULL(..., 0)"]
    C --> D["按 user_id 升序排列"]
    D --> Z(["输出 user_id, name 与 traveled distance"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2837 Total Traveled Distance.sql](./2837%20Total%20Traveled%20Distance.sql)

```sql
-- @desc see:https://leetcode.com/problems/total-traveled-distance/description/

# Write your MySQL query statement below
SELECT user_id, name, IFNULL(SUM(distance), 0) AS 'traveled distance'
FROM Users
LEFT JOIN Rides USING (user_id)
GROUP BY 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2837](https://leetcode.cn/problems/total-traveled-distance/description/) · [LeetCode #2837](https://leetcode.com/problems/total-traveled-distance/description/)。
