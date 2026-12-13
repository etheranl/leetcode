# [1132. 报告的记录 II (Reported Posts II) 🔒](https://leetcode.cn/problems/reported-posts-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/reported-posts-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reported-posts-ii/description/) | 源码：[SQL](./1132%20Reported%20Posts%20II.sql)

## 题目描述

<p>动作表：&nbsp;<code>Actions</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| user_id       | int     |
| post_id       | int     |
| action_date   | date    |
| action        | enum    |
| extra         | varchar |
+---------------+---------+
这张表可能存在重复的行。
action 列的类型是 ENUM，可能的值为 ('view', 'like', 'reaction', 'comment', 'report', 'share')。
extra 列拥有一些可选信息，例如：报告理由（a reason for report）或反应类型（a type of reaction）等。</pre>

<p>&nbsp;</p>

<p>移除表：&nbsp;<code>Removals</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| post_id       | int     |
| remove_date   | date    | 
+---------------+---------+
这张表的主键是 post_id（具有唯一值的列）。
这张表的每一行表示一个被移除的帖子，原因可能是由于被举报或被管理员审查。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，统计在被报告为垃圾广告的帖子中，被移除的帖子的每日平均占比，<strong>四舍五入到小数点后 2 位</strong>。</p>

<p>结果的格式如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Actions table:
+---------+---------+-------------+--------+--------+
| user_id | post_id | action_date | action | extra  |
+---------+---------+-------------+--------+--------+
| 1       | 1       | 2019-07-01  | view   | null   |
| 1       | 1       | 2019-07-01  | like   | null   |
| 1       | 1       | 2019-07-01  | share  | null   |
| 2       | 2       | 2019-07-04  | view   | null   |
| 2       | 2       | 2019-07-04  | report | spam   |
| 3       | 4       | 2019-07-04  | view   | null   |
| 3       | 4       | 2019-07-04  | report | spam   |
| 4       | 3       | 2019-07-02  | view   | null   |
| 4       | 3       | 2019-07-02  | report | spam   |
| 5       | 2       | 2019-07-03  | view   | null   |
| 5       | 2       | 2019-07-03  | report | racism |
| 5       | 5       | 2019-07-03  | view   | null   |
| 5       | 5       | 2019-07-03  | report | racism |
+---------+---------+-------------+--------+--------+
Removals table:
+---------+-------------+
| post_id | remove_date |
+---------+-------------+
| 2       | 2019-07-20  |
| 3       | 2019-07-18  |
+---------+-------------+
<strong>输出：</strong>
+-----------------------+
| average_daily_percent |
+-----------------------+
| 75.00                 |
+-----------------------+
<strong>解释：</strong>
2019-07-04 的垃圾广告移除率是 50%，因为有两张帖子被报告为垃圾广告，但只有一个得到移除。
2019-07-02 的垃圾广告移除率是 100%，因为有一张帖子被举报为垃圾广告并得到移除。
其余几天没有收到垃圾广告的举报，因此平均值为：(50 + 100) / 2 = 75%
注意，输出仅需要一个平均值即可，我们并不关注移除操作的日期。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 先按日计算「被移除的垃圾帖」占「当日垃圾举报帖」的比例，再对日比例取平均。`Actions` 中 `extra='spam'` 的帖按 `action_date` 分组，左连 `Removals` 后用两个 `COUNT(DISTINCT post_id)` 相除得到每日百分比，外层再 `AVG` 并四舍五入。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Compute each day's ratio of removed spam posts to spam-reported posts, then average those daily percentages. Group `Actions` with `extra='spam'` by `action_date`, left-join `Removals`, divide two `COUNT(DISTINCT post_id)` values, and `AVG` the daily percents with rounding.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Actions 与 Removals 表"]) --> A["筛选 extra='spam' 的举报记录"]
    A --> B["按 post_id 左连接 Removals 表"]
    B --> C["按 action_date 分组计算每日移除百分比"]
    C --> D["外层求每日百分比平均值 AVG"]
    D --> Z(["ROUND 保留两位小数输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1132 Reported Posts II.sql](./1132%20Reported%20Posts%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/reported-posts-ii/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT COUNT(DISTINCT t2.post_id) / COUNT(DISTINCT t1.post_id) * 100 AS percent
        FROM Actions AS t1
        LEFT JOIN Removals AS t2 ON t1.post_id = t2.post_id
        WHERE extra = 'spam'
        GROUP BY action_date
    )
SELECT ROUND(AVG(percent), 2) AS average_daily_percent
FROM T;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1132](https://leetcode.cn/problems/reported-posts-ii/description/) · [LeetCode #1132](https://leetcode.com/problems/reported-posts-ii/description/)。
