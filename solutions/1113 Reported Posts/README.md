# [1113. 报告的记录 (Reported Posts) 🔒](https://leetcode.cn/problems/reported-posts/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/reported-posts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reported-posts/description/) | 源码：[SQL](./1113%20Reported%20Posts.sql)

## 题目描述

<p>动作表：<code>Actions</code></p>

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
此表可能会有重复的行。
action 字段是 ENUM 类型的，包含:('view', 'like', 'reaction', 'comment', <em><strong>'</strong></em>report<em><strong>'</strong></em>, 'share')
extra 包含关于 action 的可选信息，例如举报的原因或反馈的类型。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，针对每个举报原因统计昨天的举报帖子数量。假设今天是&nbsp;<code>2019-07-05</code>&nbsp;。</p>

<p>返回结果表 <strong>无顺序要求 </strong>。</p>

<p>结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Actions table:
+---------+---------+-------------+--------+--------+
| user_id | post_id | action_date | action | extra  |
+---------+---------+-------------+--------+--------+
| 1       | 1       | 2019-07-01  | view   | null   |
| 1       | 1       | 2019-07-01  | like   | null   |
| 1       | 1       | 2019-07-01  | share  | null   |
| 2       | 4       | 2019-07-04  | view   | null   |
| 2       | 4       | 2019-07-04  | report | spam   |
| 3       | 4       | 2019-07-04  | view   | null   |
| 3       | 4       | 2019-07-04  | report | spam   |
| 4       | 3       | 2019-07-02  | view   | null   |
| 4       | 3       | 2019-07-02  | report | spam   |
| 5       | 2       | 2019-07-04  | view   | null   |
| 5       | 2       | 2019-07-04  | report | racism |
| 5       | 5       | 2019-07-04  | view   | null   |
| 5       | 5       | 2019-07-04  | report | racism |
+---------+---------+-------------+--------+--------+
<strong>输出：</strong>
+---------------+--------------+
| report_reason | report_count |
+---------------+--------------+
| spam          | 1            |
| racism        | 2            |
+---------------+--------------+ 
<strong>解释：</strong>注意，我们只关心举报帖数量非零的举报原因。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 统计指定日期上 `action = 'report'` 的每种 `extra`（举报原因）对应多少不同帖子。`WHERE` 先限定日期与动作，再按 `extra` 分组并对 `post_id` 做 `COUNT(DISTINCT ...)`，同一帖子被重复举报只计一次。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count distinct posts per `extra` (report reason) on the given date with `action = 'report'`. Filter date and action first, then `GROUP BY extra` and `COUNT(DISTINCT post_id)` so a post reported twice is counted once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Actions 行为表"]) --> A["WHERE 过滤 action_date = 2019-07-04 且 action = report"]
    A --> B["按举报原因 extra 进行 GROUP BY 分组"]
    B --> C["组内对 post_id 执行 COUNT(DISTINCT) 去重计数"]
    C --> Z(["输出 report_reason 与 report_count"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1113 Reported Posts.sql](./1113%20Reported%20Posts.sql)

```sql
-- @desc see:https://leetcode.com/problems/reported-posts/description/

# Write your MySQL query statement below
SELECT extra AS report_reason, COUNT(DISTINCT post_id) AS report_count
FROM Actions
WHERE action_date = '2019-07-04' AND action = 'report'
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1113](https://leetcode.cn/problems/reported-posts/description/) · [LeetCode #1113](https://leetcode.com/problems/reported-posts/description/)。
