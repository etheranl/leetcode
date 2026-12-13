# [3087. 查找热门话题标签 (Find Trending Hashtags) 🔒](https://leetcode.cn/problems/find-trending-hashtags/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-trending-hashtags/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-trending-hashtags/description/) | 源码：[SQL](./3087%20Find%20Trending%20Hashtags.sql)

## 题目描述

<p>表：<code>Tweets</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| user_id     | int     |
| tweet_id    | int     |
| tweet_date  | date    |
| tweet       | varchar |
+-------------+---------+
tweet_id 是这张表的主键 (值互不相同的列)。
这张表的每一行都包含 user_id, tweet_id, tweet_date 和 tweet。
</pre>

<p>编写一个解决方案来找到&nbsp;<code>2024</code>&nbsp;年 <strong>二月&nbsp;</strong>的 <strong>前</strong>&nbsp;<code>3</code>&nbsp;热门话题 <strong>标签</strong>。每条推文只包含一个标签。</p>

<p>返回结果表，根据标签的数量和名称&nbsp;<strong>降序</strong> 排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><b>输入：</b></p>

<p>Tweets 表：</p>

<pre class="example-io">
+---------+----------+----------------------------------------------+------------+
| user_id | tweet_id | tweet                                        | tweet_date |
+---------+----------+----------------------------------------------+------------+
| 135     | 13       | Enjoying a great start to the day! #HappyDay | 2024-02-01 |
| 136     | 14       | Another #HappyDay with good vibes!           | 2024-02-03 |
| 137     | 15       | Productivity peaks! #WorkLife                | 2024-02-04 |
| 138     | 16       | Exploring new tech frontiers. #TechLife      | 2024-02-04 |
| 139     | 17       | Gratitude for today's moments. #HappyDay     | 2024-02-05 |
| 140     | 18       | Innovation drives us. #TechLife              | 2024-02-07 |
| 141     | 19       | Connecting with nature's serenity. #Nature   | 2024-02-09 |
+---------+----------+----------------------------------------------+------------+
 </pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-----------+--------------+
| hashtag   | hashtag_count|
+-----------+--------------+
| #HappyDay | 3            |
| #TechLife | 2            |
| #WorkLife | 1            |
+-----------+--------------+

</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>#HappyDay：</strong>在 ID 为 13，14，17 的推文中出现，总共提及&nbsp;3 次。</li>
	<li><strong>#TechLife：</strong>在 ID 为 16，18 的推文中出现，总共提及 2&nbsp;次。</li>
	<li><strong>#WorkLife：</strong>在 ID 为 15 的推文中出现，总共提及 1&nbsp;次。</li>
</ul>

<p><b>注意：</b>输出表分别按 hashtag_count 和 hashtag 降序排序。</p>

## 解题思路（中文）

### 方法一：提取子串 + 分组

> **思考**
>
> 统计 $2024$ 年 $2$ 月推文中的标签，按次数与字典序取前三。每条推文取第一个 `#` 词即可。
>
> 先按月份过滤，再用正则抽出标签并加上 `#`，最后 $\texttt{value\_counts}$ 排序取头三行。

我们可以查询得到 2024 年 2 月的所有 tweet，利用 `SUBSTRING_INDEX` 函数提取 Hashtag，然后使用 `GROUP BY` 和 `COUNT` 函数统计每个 Hashtag 出现的次数，最后按照出现次数降序、Hashtag 降序排序，取前三个热门 Hashtag。

## Solution Explanation (English)

### Solution 1: Extract Substring + Grouping

> **Thinking**
>
> Count hashtags in February $2024$ tweets and keep the top three by frequency then name. Each tweet contributes its first `#` word.
>
> Filter by month, extract the tag with a regular expression, prepend `#`, and take the first three rows of a sorted $\texttt{value\_counts}$.

We can query all tweets from February 2024, use the `SUBSTRING_INDEX` function to extract Hashtags, then use the `GROUP BY` and `COUNT` functions to count the occurrences of each Hashtag. Finally, we sort by the number of occurrences in descending order and by Hashtag in descending order, and take the top three popular Hashtags.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Tweets 表"]) --> A["按 tweet_date 过滤 2024 年 2 月推文"]
    A --> B["SUBSTRING_INDEX 提取首个井号标签"]
    B --> C["拼接井号并按 hashtag 分组 COUNT"]
    C --> D["按次数降序及标签字典序降序排列"]
    D --> Z(["LIMIT 3 输出前三热门标签"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3087 Find Trending Hashtags.sql](./3087%20Find%20Trending%20Hashtags.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-trending-hashtags/description/

# Write your MySQL query statement below
SELECT
    CONCAT('#', SUBSTRING_INDEX(SUBSTRING_INDEX(tweet, '#', -1), ' ', 1)) AS hashtag,
    COUNT(1) AS hashtag_count
FROM Tweets
WHERE DATE_FORMAT(tweet_date, '%Y%m') = '202402'
GROUP BY 1
ORDER BY 2 DESC, 1 DESC
LIMIT 3;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3087](https://leetcode.cn/problems/find-trending-hashtags/description/) · [LeetCode #3087](https://leetcode.com/problems/find-trending-hashtags/description/)。
