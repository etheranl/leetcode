# [3103. 查找热门话题标签 II (Find Trending Hashtags II ) 🔒](https://leetcode.cn/problems/find-trending-hashtags-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-trending-hashtags-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-trending-hashtags-ii/description/) | 源码：[SQL](./3103%20Find%20Trending%20Hashtags%20II.sql)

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
题目保证所有 tweet_date 都是 2024 年 2 月的合法日期。</pre>

<p>编写一个解决方案来找到&nbsp;<code>2024</code>&nbsp;年 <strong>二月&nbsp;</strong>的 <strong>前</strong>&nbsp;<code>3</code>&nbsp;热门话题 <strong>标签</strong>。一条推文可能含有 <strong>多个标签</strong>。</p>

<p>返回结果表，根据标签的数量和名称&nbsp;<strong>降序</strong> 排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>Tweets 表：</p>

<pre class="example-io">
+---------+----------+------------------------------------------------------------+------------+
| user_id | tweet_id | tweet                                                      | tweet_date |
+---------+----------+------------------------------------------------------------+------------+
| 135     | 13       | Enjoying a great start to the day. #HappyDay #MorningVibes | 2024-02-01 |
| 136     | 14       | Another #HappyDay with good vibes! #FeelGood               | 2024-02-03 |
| 137     | 15       | Productivity peaks! #WorkLife #ProductiveDay               | 2024-02-04 |
| 138     | 16       | Exploring new tech frontiers. #TechLife #Innovation        | 2024-02-04 |
| 139     | 17       | Gratitude for today's moments. #HappyDay #Thankful         | 2024-02-05 |
| 140     | 18       | Innovation drives us. #TechLife #FutureTech                | 2024-02-07 |
| 141     | 19       | Connecting with nature's serenity. #Nature #Peaceful       | 2024-02-09 |
+---------+----------+------------------------------------------------------------+------------+
 </pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-----------+-------+
| hashtag   | count |
+-----------+-------+
| #HappyDay | 3     |
| #TechLife | 2     |
| #WorkLife | 1     |
+-----------+-------+

</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>#HappyDay：</strong>在 ID 为 13，14，17 的推文中出现，总共提及&nbsp;3 次。</li>
	<li><strong>#TechLife：</strong>在 ID 为 16，18 的推文中出现，总共提及 2&nbsp;次。</li>
	<li><strong>#WorkLife：</strong>在 ID 为 15 的推文中出现，总共提及 1&nbsp;次。</li>
</ul>

<p><b>注意：</b>输出表分别按 count 和 hashtag 降序排序。</p>
</div>

## 解题思路（中文）

### 方法一：正则匹配

> **思考**
>
> 需要从二月推文中抽出全部标签并按频次与字典序取出前三。逐字符手写扫描可以完成，但标签边界与重复出现使解析容易出错。
>
> 标签均以 `#` 开头且由单词字符构成，这一形态可由正则一次性捕获。日期过滤则可先把范围限制在 $2024$ 年二月。
>
> 因此先筛出二月推文，再用 `findall` 抽出标签、摊平后计数，并按次数与标签名降序排列后取前三行。聚合与排序都交给表操作完成。

我们可以使用正则表达式来匹配每条推文中的所有标签，然后统计每个标签的出现次数。最后，我们可以按标签出现的次数降序排序，如果出现次数相同，则按标签名称降序排序，返回前三个标签。

## Solution Explanation (English)

### Solution 1: Regular Expression Matching

> **Thinking**
>
> The task is to extract every hashtag from February tweets and return the top three by frequency and name. A hand-written character scan works but easily mishandles tag boundaries and repeats.
>
> Hashtags start with `#` and consist of word characters, so a regular expression can capture them in one pass. Date filtering first restricts the rows to February $2024$.
>
> Filter the February tweets, run `findall` to extract tags, flatten and count them, then sort by count and tag name descending and keep the first three rows.

We can use regular expressions to match all tags in each tweet, and then count the occurrence of each tag. Finally, we can sort the tags in descending order by the number of occurrences. If the number of occurrences is the same, we sort them in descending order by the tag name, and return the top three tags.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Tweets 表"]) --> A["递归 CTE 从推文中逐个拆分出全部井号标签"]
    A --> B["过滤 tweet_date 属于 2024 年 2 月"]
    B --> C["按标签 hashtag 分组统计 COUNT"]
    C --> D["按频次降序及标签字典序降序排列"]
    D --> Z(["LIMIT 3 输出前三标签"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3103 Find Trending Hashtags II.sql](./3103%20Find%20Trending%20Hashtags%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-trending-hashtags-ii/description/

# Time:  O(n * l^2 + (n * l) * log(n * l))
# Space: O(n * l^2)

# recursive cte
WITH RECURSIVE hashtag_cte AS (
    SELECT CONCAT('#', SUBSTRING_INDEX(SUBSTRING_INDEX(tweet, '#', -1), ' ', 1)) AS hashtag,
           SUBSTRING(tweet, 1, LENGTH(tweet) - LOCATE('#', REVERSE(tweet))) AS remain,
           tweet_date
    FROM Tweets
    UNION ALL
    SELECT CONCAT('#', SUBSTRING_INDEX(SUBSTRING_INDEX(remain, '#', -1), ' ', 1)) AS hashtag,
           SUBSTRING(remain, 1, LENGTH(remain) - LOCATE('#', REVERSE(remain))) AS remain,
           tweet_date
    FROM hashtag_cte
    WHERE LOCATE('#', remain) > 0
)

SELECT hashtag, COUNT(*) AS count
FROM hashtag_cte
WHERE tweet_date BETWEEN "2024-02-01" AND "2024-02-29"
GROUP BY hashtag
ORDER BY 2 DESC, 1 DESC
LIMIT 3;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3103](https://leetcode.cn/problems/find-trending-hashtags-ii/description/) · [LeetCode #3103](https://leetcode.com/problems/find-trending-hashtags-ii/description/)。
