# [1495. 上月播放的儿童适宜电影 (Friendly Movies Streamed Last Month) 🔒](https://leetcode.cn/problems/friendly-movies-streamed-last-month/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/friendly-movies-streamed-last-month/description/) · [LeetCode 英文题面](https://leetcode.com/problems/friendly-movies-streamed-last-month/description/) | 源码：[SQL](./1495%20Friendly%20Movies%20Streamed%20Last%20Month.sql)

## 题目描述

<p>表: <code>TVProgram</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| program_date  | date    |
| content_id    | int     |
| channel       | varchar |
+---------------+---------+
(program_date, content_id) 是该表的主键(具有唯一值的列的组合)。
该表包含电视上的节目信息。
content_id 是电视一些频道上的节目的 id。</pre>

<p>&nbsp;</p>

<p>表: <code>Content</code></p>

<pre>
+------------------+---------+
| Column Name      | Type    |
+------------------+---------+
| content_id       | varchar |
| title            | varchar |
| Kids_content     | enum    |
| content_type     | varchar |
+------------------+---------+
content_id 是该表主键(具有唯一值的列)。
Kids_content 是枚举类型, 取值为('Y', 'N'), 其中: 
'Y' 表示儿童适宜内容, 而'N'表示儿童不宜内容。
content_type&nbsp;表示内容的类型, 比如电影, 电视剧等。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，&nbsp;报告在 2020 年 6 月份播放的儿童适宜电影的去重电影名.</p>

<p>返回的结果表单 <strong>没有顺序要求</strong> .</p>

<p>返回结果的格式如下例所示.</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<code><strong>输入：</strong>
TVProgram</code> 表:
+--------------------+--------------+-------------+
| program_date       | content_id   | channel     |
+--------------------+--------------+-------------+
| 2020-06-10 08:00   | 1            | LC-Channel  |
| 2020-05-11 12:00   | 2            | LC-Channel  |
| 2020-05-12 12:00   | 3            | LC-Channel  |
| 2020-05-13 14:00   | 4            | Disney Ch   |
| 2020-06-18 14:00   | 4            | Disney Ch   |
| 2020-07-15 16:00   | 5            | Disney Ch   |
+--------------------+--------------+-------------+
<code>Content</code> 表:
+------------+----------------+---------------+---------------+
| content_id | title          | Kids_content  | content_type  |
+------------+----------------+---------------+---------------+
| 1          | Leetcode Movie | N             | Movies        |
| 2          | Alg. for Kids  | Y             | Series        |
| 3          | Database Sols  | N             | Series        |
| 4          | Aladdin        | Y             | Movies        |
| 5          | Cinderella     | Y             | Movies        |
+------------+----------------+---------------+---------------+
<code><strong>输出：</strong></code>
+--------------+
| title        |
+--------------+
| Aladdin      |
+--------------+
<code><strong>解释：</strong></code>
"Leetcode Movie" 是儿童不宜的电影.
"Alg. for Kids" 不是电影.
"Database Sols" 不是电影
"Aladin" 是电影, 儿童适宜, 并且在 2020 年 6 月份播放.
"Cinderella" 不在 2020 年 6 月份播放.</pre>

## 解题思路（中文）

### 方法一：等值连接 + 条件筛选

> **思考**
>
> 节目表与内容表通过 `content_id` 连接，筛出 $2020$ 年 $6$ 月、儿童适宜且类型为电影的标题，`DISTINCT` 去重。

我们可以先通过等值连接将两张表按照 `content_id` 字段连接起来，然后再通过条件筛选出在 $2020$ 年 $6$ 月份播放的儿童适宜电影。

## Solution Explanation (English)

### Solution 1: Equi-Join + Conditional Filtering

> **Thinking**
>
> Join `TVProgram` to `Content` on `content_id`, keep June $2020$ kids movies, and `DISTINCT` the titles.

We can first use an equi-join to join the two tables based on the `content_id` field, and then use conditional filtering to select the child-friendly movies that were played in June 2020.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 TVProgram 与 Content 表"]) --> A["按 content_id 等值连接两表"]
    A --> B["筛选播放日期处于 2020 年 6 月"]
    B --> C["过滤 kids_content 为 Y 且类型为 Movies"]
    C --> Z(["使用 DISTINCT title 去重输出电影名"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1495 Friendly Movies Streamed Last Month.sql](./1495%20Friendly%20Movies%20Streamed%20Last%20Month.sql)

```sql
-- @desc see:https://leetcode.com/problems/friendly-movies-streamed-last-month/description/

# Write your MySQL query statement below
SELECT DISTINCT title
FROM TVProgram
JOIN Content USING (content_id)
WHERE
    DATE_FORMAT(program_date, '%Y%m') = '202006'
    AND kids_content = 'Y'
    AND content_type = 'Movies';
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1495](https://leetcode.cn/problems/friendly-movies-streamed-last-month/description/) · [LeetCode #1495](https://leetcode.com/problems/friendly-movies-streamed-last-month/description/)。
