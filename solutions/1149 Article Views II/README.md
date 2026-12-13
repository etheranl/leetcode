# [1149. 文章浏览 II (Article Views II) 🔒](https://leetcode.cn/problems/article-views-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/article-views-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/article-views-ii/description/) | 源码：[SQL](./1149%20Article%20Views%20II.sql)

## 题目描述

<p>表: <code>Views</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| article_id    | int     |
| author_id     | int     |
| viewer_id     | int     |
| view_date     | date    |
+---------------+---------+
此表可能会存在重复行。
此表的每一行都表示某人在某天浏览了某位作者的某篇文章。 
请注意，同一人的 author_id 和 viewer_id 是相同的。
</pre>

<p>&nbsp;</p>

<p>编写解决方案来找出在同一天阅读至少两篇文章的人。</p>

<p>结果按照 <code>id</code> 升序排序。</p>

<p>结果的格式如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Views 表:
+------------+-----------+-----------+------------+
| article_id | author_id | viewer_id | view_date  |
+------------+-----------+-----------+------------+
| 1          | 3         | 5         | 2019-08-01 |
| 3          | 4         | 5         | 2019-08-01 |
| 1          | 3         | 6         | 2019-08-02 |
| 2          | 7         | 7         | 2019-08-01 |
| 2          | 7         | 6         | 2019-08-02 |
| 4          | 7         | 1         | 2019-07-22 |
| 3          | 4         | 4         | 2019-07-21 |
| 3          | 4         | 4         | 2019-07-21 |
+------------+-----------+-----------+------------+
<strong>输出：</strong>
+------+
| id   |
+------+
| 5    |
| 6    |
+------+</pre>

## 解题思路（中文）

### 方法一：DISTINCT + GROUP BY + HAVING

> **思考**
>
> 同一天浏览不少于两篇不同文章的人。按 `viewer_id, view_date` 分组，`HAVING COUNT(DISTINCT article_id) > 1` 即满足，外层再 `DISTINCT` 观看者以免跨日重复。

我们将数据按照 `viewer_id` 和 `view_date` 分组，然后利用 `HAVING` 子句来筛选出浏览文章数大于 $1$ 的记录，最后按照 `id` 去重排序即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need viewers who read at least two distinct articles on one day. `GROUP BY viewer_id, view_date` with `HAVING COUNT(DISTINCT article_id) > 1`, then `DISTINCT` the viewer so multi-day hits appear once.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Views 浏览表"]) --> A["按 viewer_id 与 view_date 分组"]
    A --> B["HAVING COUNT(DISTINCT article_id) 大于 1"]
    B --> C["SELECT DISTINCT viewer_id 跨日去重"]
    C --> D["ORDER BY id 升序输出"]
    D --> Z(["输出满足条件的读者 id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1149 Article Views II.sql](./1149%20Article%20Views%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/article-views-ii/description/

# Write your MySQL query statement below
SELECT DISTINCT viewer_id AS id
FROM Views
GROUP BY viewer_id, view_date
HAVING COUNT(DISTINCT article_id) > 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1149](https://leetcode.cn/problems/article-views-ii/description/) · [LeetCode #1149](https://leetcode.com/problems/article-views-ii/description/)。
