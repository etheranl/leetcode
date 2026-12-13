# [2199. 找到每篇文章的主题 (Finding the Topic of Each Post) 🔒](https://leetcode.cn/problems/finding-the-topic-of-each-post/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/finding-the-topic-of-each-post/description/) · [LeetCode 英文题面](https://leetcode.com/problems/finding-the-topic-of-each-post/description/) | 源码：[SQL](./2199%20Finding%20the%20Topic%20of%20Each%20Post.sql)

## 题目描述

<p>表: <code>Keywords</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| topic_id    | int     |
| word        | varchar |
+-------------+---------+
(topic_id, word) 是该表的主键（具有唯一值的列的组合）。
该表的每一行都包含一个主题的 id 和一个用于表达该主题的词。
可以用多个词来表达同一个主题，也可以用一个词来表达多个主题。
</pre>

<p>&nbsp;</p>

<p>表: <code>Posts</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| post_id     | int     |
| content     | varchar |
+-------------+---------+
post_id 是该表的主键（具有唯一值的列）。
该表的每一行都包含一个帖子的 ID 及其内容。
内容仅由英文字母和空格组成。
</pre>

<p>&nbsp;</p>

<p>Leetcode 从其社交媒体网站上收集了一些帖子，并对每个帖子的主题感兴趣。每个主题可以由一个或多个关键字表示。如果某个主题的关键字存在于一个帖子的内容中 (不区分大小写)，那么这个帖子就有这个主题。</p>

<p>编写解决方案，根据以下规则查找每篇文章的主题:</p>

<ul>
	<li>如果帖子没有来自任何主题的关键词，那么它的主题应该是&nbsp;<code>"Ambiguous!"</code>。</li>
	<li>如果该帖子至少有一个主题的关键字，其主题应该是其主题的 id 按升序排列并以逗号 '，' 分隔的字符串。字符串不应该包含重复的 id。</li>
</ul>

<p>以&nbsp;<strong>任意顺序&nbsp;</strong>返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Keywords 表:
+----------+----------+
| topic_id | word     |
+----------+----------+
| 1        | handball |
| 1        | football |
| 3        | WAR      |
| 2        | Vaccine  |
+----------+----------+
Posts 表:
+---------+------------------------------------------------------------------------+
| post_id | content                                                                |
+---------+------------------------------------------------------------------------+
| 1       | We call it soccer They call it football hahaha                         |
| 2       | Americans prefer basketball while Europeans love handball and football |
| 3       | stop the war and play handball                                         |
| 4       | warning I planted some flowers this morning and then got vaccinated    |
+---------+------------------------------------------------------------------------+
<strong>输出:</strong> 
+---------+------------+
| post_id | topic      |
+---------+------------+
| 1       | 1          |
| 2       | 1          |
| 3       | 1,3        |
| 4       | Ambiguous! |
+---------+------------+
<strong>解释:</strong> 
1: "We call it soccer They call it football hahaha"
"football" 表示主题 1。没有其他词能表示任何其他主题。

2: "Americans prefer basketball while Europeans love handball and football"
"handball" 表示主题 1。"football" 表示主题 1。
没有其他词能表示任何其他主题。

3: "stop the war and play handball"
"war" 表示主题 3。 "handball" 表示主题 1。
没有其他词能表示任何其他主题。

4: "warning I planted some flowers this morning and then got vaccinated"
这个句子里没有一个词能表示任何主题。注意 “warning” 和 “war” 不同，尽管它们有一个共同的前缀。
所以这篇文章 “Ambiguous!”
请注意，可以使用一个词来表达多个主题。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 一篇帖子的主题是内容里作为整词出现的关键词；没有匹配则为 `Ambiguous!`。需要避免把关键词当作更长单词的子串。
>
> 左右补空格后用 $\texttt{INSTR}$ 做整词匹配，左连接保证没有关键词的帖子仍保留。按 $\textit{post\_id}$ 分组，把去重后的 $\textit{topic\_id}$ 拼成列表，空则用 $\texttt{IFNULL}$ 填默认值。
>
> $\texttt{GROUP\_CONCAT(DISTINCT\ldots)}$ 完成主题列表。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A post’s topics are keywords that appear as whole words in its content; otherwise the topic is `Ambiguous!`. A raw substring test would match inside a longer word.
>
> Pad both the content and the keyword with spaces and use $\texttt{INSTR}$ for a whole-word test. A left join keeps posts with no keyword. Group by $\textit{post\_id}$ and concatenate distinct $\textit{topic\_id}$s, replacing a null list with the default label.
>
> $\texttt{GROUP\_CONCAT(DISTINCT\ldots)}$ builds the topic list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Posts 与 Keywords 表"]) --> A["在 content 与 word 两端补空格做整词匹配"]
    A --> B["Posts 左连接 Keywords 保留无匹配帖子"]
    B --> C["按 post_id 分组并使用 GROUP_CONCAT 去重拼接 topic_id"]
    C --> D["用 IFNULL 将空主题替换为 Ambiguous!"]
    D --> Z(["输出 post_id 与 topic"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2199 Finding the Topic of Each Post.sql](./2199%20Finding%20the%20Topic%20of%20Each%20Post.sql)

```sql
-- @desc see:https://leetcode.com/problems/finding-the-topic-of-each-post/description/

# Write your MySQL query statement below
SELECT
    post_id,
    IFNULL(GROUP_CONCAT(DISTINCT topic_id), 'Ambiguous!') AS topic
FROM Posts
LEFT JOIN Keywords ON INSTR(CONCAT(' ', content, ' '), CONCAT(' ', word, ' ')) > 0
GROUP BY post_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2199](https://leetcode.cn/problems/finding-the-topic-of-each-post/description/) · [LeetCode #2199](https://leetcode.com/problems/finding-the-topic-of-each-post/description/)。
