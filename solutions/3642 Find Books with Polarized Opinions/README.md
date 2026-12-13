# [3642. 查找有两极分化观点的书籍 (Find Books with Polarized Opinions)](https://leetcode.cn/problems/find-books-with-polarized-opinions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-books-with-polarized-opinions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-books-with-polarized-opinions/description/) | 源码：[SQL](./3642%20Find%20Books%20with%20Polarized%20Opinions.sql)

## 题目描述

<p>表：<code>books</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| book_id     | int     |
| title       | varchar |
| author      | varchar |
| genre       | varchar |
| pages       | int     |
+-------------+---------+
book_id 是这张表的唯一主键。
每一行包含关于一本书的信息，包括其类型和页数。
</pre>

<p>表：<code>reading_sessions</code></p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| session_id     | int     |
| book_id        | int     |
| reader_name    | varchar |
| pages_read     | int     |
| session_rating | int     |
+----------------+---------+
session_id 是这张表的唯一主键。
每一行代表一次阅读事件，有人阅读了书籍的一部分。session_rating 在 1-5 的范围内。
</pre>

<p>编写一个解决方案来找到具有 <strong>两极分化观点</strong> 的书 - 同时获得不同读者极高和极低评分的书籍。</p>

<ul>
	<li>如果一本书有至少一个大于等于&nbsp;<code>4</code>&nbsp;的评分和至少一个小于等于&nbsp;<code>2</code>&nbsp;的评分则是有两极分化观点的书</li>
	<li>只考虑有至少 <code>5</code> 次阅读事件的书籍</li>
	<li>按&nbsp;<code>highest_rating - lowest_rating</code>&nbsp;计算评分差幅&nbsp;<strong>rating spread</strong></li>
	<li>按极端评分（评分小于等于 <code>2</code> 或大于等于 <code>4</code>）的数量除以总阅读事件计算 <strong>极化得分&nbsp;polarization score</strong></li>
	<li><strong>只包含</strong>&nbsp;极化得分大于等于&nbsp;<code>0.6</code>&nbsp;的书（至少&nbsp;<code>60%</code>&nbsp;极端评分）</li>
</ul>

<p>返回结果表按极化得分 <strong>降序</strong> 排序，然后按标题 <strong>降序</strong> 排序。</p>

<p>极化得分应舍入到 2 位小数。</p>

<p>返回格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>books 表：</p>

<pre class="example-io">
+---------+------------------------+---------------+----------+-------+
| book_id | title                  | author        | genre    | pages |
+---------+------------------------+---------------+----------+-------+
| 1       | The Great Gatsby       | F. Scott      | Fiction  | 180   |
| 2       | To Kill a Mockingbird  | Harper Lee    | Fiction  | 281   |
| 3       | 1984                   | George Orwell | Dystopian| 328   |
| 4       | Pride and Prejudice    | Jane Austen   | Romance  | 432   |
| 5       | The Catcher in the Rye | J.D. Salinger | Fiction  | 277   |
+---------+------------------------+---------------+----------+-------+
</pre>

<p>reading_sessions 表：</p>

<pre class="example-io">
+------------+---------+-------------+------------+----------------+
| session_id | book_id | reader_name | pages_read | session_rating |
+------------+---------+-------------+------------+----------------+
| 1          | 1       | Alice       | 50         | 5              |
| 2          | 1       | Bob         | 60         | 1              |
| 3          | 1       | Carol       | 40         | 4              |
| 4          | 1       | David       | 30         | 2              |
| 5          | 1       | Emma        | 45         | 5              |
| 6          | 2       | Frank       | 80         | 4              |
| 7          | 2       | Grace       | 70         | 4              |
| 8          | 2       | Henry       | 90         | 5              |
| 9          | 2       | Ivy         | 60         | 4              |
| 10         | 2       | Jack        | 75         | 4              |
| 11         | 3       | Kate        | 100        | 2              |
| 12         | 3       | Liam        | 120        | 1              |
| 13         | 3       | Mia         | 80         | 2              |
| 14         | 3       | Noah        | 90         | 1              |
| 15         | 3       | Olivia      | 110        | 4              |
| 16         | 3       | Paul        | 95         | 5              |
| 17         | 4       | Quinn       | 150        | 3              |
| 18         | 4       | Ruby        | 140        | 3              |
| 19         | 5       | Sam         | 80         | 1              |
| 20         | 5       | Tara        | 70         | 2              |
+------------+---------+-------------+------------+----------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+---------+------------------+---------------+-----------+-------+---------------+--------------------+
| book_id | title            | author        | genre     | pages | rating_spread | polarization_score |
+---------+------------------+---------------+-----------+-------+---------------+--------------------+
| 1       | The Great Gatsby | F. Scott      | Fiction   | 180   | 4             | 1.00               |
| 3       | 1984             | George Orwell | Dystopian | 328   | 4             | 1.00               |
+---------+------------------+---------------+-----------+-------+---------------+--------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>了不起的盖茨比（book_id = 1）：</strong>
    <ul>
    	<li>有 5 次阅读事件（满足最少要求）</li>
    	<li>评分：5, 1, 4, 2, 5</li>
    	<li>大于等于 4 的评分：5，4，5（3 次事件）</li>
    	<li>小于等于 2 的评分：1，2（2 次事件）</li>
    	<li>评分差：5 - 1 = 4</li>
    	<li>极端评分（≤2 或&nbsp;≥4）：所有 5 次事件（5，1，4，2，5）</li>
    	<li>极化得分：5/5 = 1.00（≥&nbsp;0.6，符合）</li>
    </ul>
    </li>
    <li><strong>1984 (book_id = 3):</strong>
    <ul>
    	<li>有 6&nbsp;次阅读事件（满足最少要求）</li>
    	<li>评分：2，1，2，1，4，5</li>
    	<li>大于等于 4 的评分：4，5（2 次事件）</li>
    	<li>小于等于 2 的评分：2，1，2，1（4&nbsp;次事件）</li>
    	<li>评分差：5 - 1 = 4</li>
    	<li>极端评分（≤2 或&nbsp;≥4）：所有 6&nbsp;次事件（2，1，2，1，4，5）</li>
    	<li>极化得分：6/6 = 1.00 (≥ 0.6，符合）</li>
    </ul>
    </li>
    <li><strong>未包含的书：</strong>
    <ul>
    	<li>杀死一只知更鸟（book_id = 2）：所有评分为 4-5，没有低分（≤2）</li>
    	<li>傲慢与偏见（book_id = 4）：只有&nbsp;2 次事件（&lt; 最少 5 次）</li>
    	<li>麦田里的守望者（book_id = 5）：只有&nbsp;2 次事件（&lt; 最少 5 次）</li>
    </ul>
    </li>
</ul>

<p>结果表按极化得分降序排序，然后按标题降序排序。</p>
</div>

## 解题思路（中文）

### 方法一：连接 + 分组聚合

> **思考**
>
> 极化同时依赖评分极值、会话次数与极端分占比，必须先按书聚合再过滤。连接 $\textit{books}$ 与会话表后按书分组。
>
> 一次聚合得到最高分、最低分、极差、会话数以及 $\le 2$ 或 $\ge 4$ 的次数，再算出四舍五入的极化比例。
>
> 保留会话不少于 $5$、同时出现高低分、且比例至少 $0.6$ 的书，按比例与书名降序输出。

我们可以通过连接 $\textit{books}$ 表和 `reading_sessions` 表，然后对结果进行分组和聚合来实现。

首先，我们需要计算每本书的评分范围、极端评分的数量和极端评分的比例。

然后，我们可以根据这些指标筛选出符合条件的书籍。

最后，按照极端评分比例和书名的降序排列结果。

## Solution Explanation (English)

### Solution 1: Join + Group Aggregation

> **Thinking**
>
> Polarization depends on rating extrema, session count, and the share of extreme scores, so books must be aggregated before filtering. Join $\textit{books}$ to sessions and group by book.
>
> One aggregation yields max, min, spread, session count, and the number of ratings $\le 2$ or $\ge 4$, then a half-up rounded polarization ratio.
>
> Keep books with at least five sessions, both a high and a low rating, and a ratio of at least $0.6$, ordered by ratio then title, both descending.

We can implement this by joining the $\textit{books}$ table with the `reading_sessions` table, then grouping and aggregating the results.

First, we need to calculate the rating range, the number of extreme ratings, and the proportion of extreme ratings for each book.

Then, we can filter out books that meet the criteria based on these metrics.

Finally, sort the results by extreme rating proportion and book title in descending order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 books 与 reading_sessions"]) --> A["按 book_id 内连接两表并分组"]
    A --> B["聚合最高最低分、极差、总次数"]
    B --> C["统计评分 ≤2 或 ≥4 的占比"]
    C --> D{"次数 ≥5 且有高低分且占比 ≥0.6?"}
    D -->|"是"| E["保留书籍并按占比与书名降序"]
    D -->|"否"| F["过滤该书分组"]
    E --> Z(["输出两极分化书籍列表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3642 Find Books with Polarized Opinions.sql](./3642%20Find%20Books%20with%20Polarized%20Opinions.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-books-with-polarized-opinions/description/

# Write your MySQL query statement below
SELECT
    book_id,
    title,
    author,
    genre,
    pages,
    (MAX(session_rating) - MIN(session_rating)) AS rating_spread,
    ROUND((SUM(session_rating <= 2) + SUM(session_rating >= 4)) / COUNT(1), 2) polarization_score
FROM books
JOIN reading_sessions USING (book_id)
GROUP BY book_id
HAVING
    COUNT(1) >= 5
    AND MAX(session_rating) >= 4
    AND MIN(session_rating) <= 2
    AND 5 * (SUM(session_rating <= 2) + SUM(session_rating >= 4)) >= 3 * COUNT(1)
ORDER BY polarization_score DESC, title DESC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3642](https://leetcode.cn/problems/find-books-with-polarized-opinions/description/) · [LeetCode #3642](https://leetcode.com/problems/find-books-with-polarized-opinions/description/)。
