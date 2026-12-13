# [3358. 评分为 NULL 的图书 (Books with NULL Ratings) 🔒](https://leetcode.cn/problems/books-with-null-ratings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/books-with-null-ratings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/books-with-null-ratings/description/) | 源码：[SQL](./3358%20Books%20with%20NULL%20Ratings.sql)

## 题目描述

<p>表：<code>books</code></p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| book_id        | int     |
| title          | varchar |
| author         | varchar |
| published_year | int     |
| rating         | decimal |
+----------------+---------+
book_id 是这张表的唯一主键。
这张表的每一行包含关于一本书的唯一 ID，题目，作者，出版年份以及评分的信息。
评分可能为 NULL，表示这本书还没有被评分。
</pre>

<p>编写一个解决方案来找到所有还没有被评分的图书。（即评分为 <strong>NULL</strong>）</p>

<p>返回结果表以&nbsp;<code>book_id</code>&nbsp;<strong>升序&nbsp;</strong>排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>books 表：</p>

<pre class="example-io">
+---------+------------------------+------------------+----------------+--------+
| book_id | title                  | author           | published_year | rating |
+---------+------------------------+------------------+----------------+--------+
| 1       | The Great Gatsby       | F. Scott         | 1925           | 4.5    |
| 2       | To Kill a Mockingbird  | Harper Lee       | 1960           | NULL   |
| 3       | Pride and Prejudice    | Jane Austen      | 1813           | 4.8    |
| 4       | The Catcher in the Rye | J.D. Salinger    | 1951           | NULL   |
| 5       | Animal Farm            | George Orwell    | 1945           | 4.2    |
| 6       | Lord of the Flies      | William Golding  | 1954           | NULL   |
+---------+------------------------+------------------+----------------+--------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+---------+------------------------+------------------+----------------+
| book_id | title                  | author           | published_year |
+---------+------------------------+------------------+----------------+
| 2       | To Kill a Mockingbird  | Harper Lee       | 1960           |
| 4       | The Catcher in the Rye | J.D. Salinger    | 1951           |
| 6       | Lord of the Flies      | William Golding  | 1954           |
+---------+------------------------+------------------+----------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>book_id 为 2，4，6 的书评分为 NULL。</li>
	<li>这些书被包含在结果表中。</li>
	<li>其它书（book_id 为 1，3，5）有评分并且没有被包含。</li>
</ul>
结果以 book_id 升序排序。</div>

## 解题思路（中文）

### 方法一：条件筛选

> **思考**
>
> 只需列出评分缺失的书，并按 $\textit{book\_id}$ 升序输出指定列。
>
> 用 $\textit{isnull}$ 过滤 $\textit{rating}$，再选取四列排序即可，无需连接或聚合。

我们直接筛选出 $\textit{rating}$ 为 `NULL` 的书籍，然后按照 $\textit{book\_id}$ 升序排序即可。

注意，结果集中只包含 $\textit{book\_id}$、`title`、`author` 和 `published_year` 四个字段。

## Solution Explanation (English)

### Solution 1: Conditional Filtering

> **Thinking**
>
> We list books whose rating is missing, ordered by $\textit{book\_id}$, and keep only the requested columns.
>
> Filter with $\textit{isnull}$ on $\textit{rating}$, select the four columns, and sort. No join or aggregation is required.

We directly filter out books where $\textit{rating}$ is `NULL`, then sort them in ascending order by $\textit{book\_id}$.

Note that the result set should only include the fields $\textit{book\_id}$, `title`, `author`, and `published_year`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 books 表"]) --> A["WHERE rating IS NULL 过滤缺失评分图书"]
    A --> B["筛选保留 book_id, title, author, published_year"]
    B --> C["按 book_id 升序排列结果"]
    C --> Z(["输出符合条件的图书记录"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3358 Books with NULL Ratings.sql](./3358%20Books%20with%20NULL%20Ratings.sql)

```sql
-- @desc see:https://leetcode.com/problems/books-with-null-ratings/description/

# Write your MySQL query statement below
SELECT book_id, title, author, published_year
FROM books
WHERE rating IS NULL
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3358](https://leetcode.cn/problems/books-with-null-ratings/description/) · [LeetCode #3358](https://leetcode.com/problems/books-with-null-ratings/description/)。
