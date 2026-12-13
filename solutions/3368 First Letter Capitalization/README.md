# [3368. 首字母大写 (First Letter Capitalization) 🔒](https://leetcode.cn/problems/first-letter-capitalization/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/first-letter-capitalization/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-letter-capitalization/description/) | 源码：[SQL](./3368%20First%20Letter%20Capitalization.sql)

## 题目描述

<p>表：<code>user_content</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| content_id  | int     |
| content_text| varchar |
+-------------+---------+
content_id 是这张表的唯一主键。
每一行包含一个不同的 ID 以及对应的文本内容。
</pre>

<p>编写一个解决方案来通过应用以下规则来转换&nbsp;<code>content_text</code>&nbsp;列中的文本：</p>

<ul>
	<li>把每个单词的首字母变成大写</li>
	<li>其它字母保持小写</li>
	<li>保留所有现有空格</li>
</ul>

<p><b>注意：</b><code>content_text</code>&nbsp;中没有特殊字符。</p>

<p>返回结果表，同时包含原来的<em>&nbsp;<code>content_text</code>&nbsp;</em>以及将所有单词首字母变成大写的修改后文本。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>user_content 表：</p>

<pre class="example-io">
+------------+-----------------------------------+
| content_id | content_text                      |
+------------+-----------------------------------+
| 1          | hello world of Sql                |
| 2          | the QUICK brown fox               |
| 3          | data science AND machine learning |
| 4          | TOP rated programming BOOKS       |
+------------+-----------------------------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+------------+-----------------------------------+-----------------------------------+
| content_id | original_text                     | converted_text                    |
+------------+-----------------------------------+-----------------------------------+
| 1          | hello world of Sql                | Hello World Of Sql                |
| 2          | the QUICK brown fox               | The Quick Brown Fox               |
| 3          | data science AND machine learning | Data Science And Machine Learning |
| 4          | TOP rated programming BOOKS       | Top Rated Programming Books       |
+------------+-----------------------------------+-----------------------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 content_id = 1:
	<ul>
		<li>每个单词的首字母都已经大写：Hello World Of Sql</li>
	</ul>
	</li>
	<li>对于 content_id = 2:
	<ul>
		<li>原来混合大小写的文本变为首字母大写：The Quick Brown Fox</li>
	</ul>
	</li>
	<li>对于 content_id = 3:
	<ul>
		<li>单词 AND 被转换为 "And"："Data Science And Machine Learning"</li>
	</ul>
	</li>
	<li>对于 content_id = 4:
	<ul>
		<li>正确处理单词 TOP rated：Top Rated</li>
		<li>将 BOOKS 从全大写改为首字母大写：Books</li>
	</ul>
	</li>
</ul>
</div>

## 解题思路（中文）

### 方法一

> **思考**
>
> 把每个单词的首字母大写、其余小写。按空格切分后对每个词调用 $\textit{capitalize}$，再拼回即可。
>
> 空格分隔的连续空段应保持，因此用 $\textit{split}(\texttt{' '})$ 而不是默认的任意空白切分。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each word should start with a capital and continue in lowercase. Split on spaces, $\textit{capitalize}$ every token, and join them back.
>
> Consecutive spaces must be preserved, so we split on $\texttt{' '}$ rather than on arbitrary whitespace.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取表 content_text"]) --> A["递归 CTE 按空格逐词拆出首词与余串"]
    A --> B{"余串是否为空?"}
    B -->|"否"| A
    B -->|"是"| C["首词取首字母转大写并拼接其余小写"]
    C --> D["按原词序以空格 GROUP_CONCAT 拼接"]
    D --> Z(["输出 content_id 与规范化文本"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3368 First Letter Capitalization.sql](./3368%20First%20Letter%20Capitalization.sql)

```sql
-- @desc see:https://leetcode.com/problems/first-letter-capitalization/description/

WITH RECURSIVE
    capitalized_words AS (
        SELECT
            content_id,
            content_text,
            SUBSTRING_INDEX(content_text, ' ', 1) AS word,
            SUBSTRING(
                content_text,
                LENGTH(SUBSTRING_INDEX(content_text, ' ', 1)) + 2
            ) AS remaining_text,
            CONCAT(
                UPPER(LEFT(SUBSTRING_INDEX(content_text, ' ', 1), 1)),
                LOWER(SUBSTRING(SUBSTRING_INDEX(content_text, ' ', 1), 2))
            ) AS processed_word
        FROM user_content
        UNION ALL
        SELECT
            c.content_id,
            c.content_text,
            SUBSTRING_INDEX(c.remaining_text, ' ', 1),
            SUBSTRING(c.remaining_text, LENGTH(SUBSTRING_INDEX(c.remaining_text, ' ', 1)) + 2),
            CONCAT(
                c.processed_word,
                ' ',
                CONCAT(
                    UPPER(LEFT(SUBSTRING_INDEX(c.remaining_text, ' ', 1), 1)),
                    LOWER(SUBSTRING(SUBSTRING_INDEX(c.remaining_text, ' ', 1), 2))
                )
            )
        FROM capitalized_words c
        WHERE c.remaining_text != ''
    )
SELECT
    content_id,
    content_text AS original_text,
    MAX(processed_word) AS converted_text
FROM capitalized_words
GROUP BY 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3368](https://leetcode.cn/problems/first-letter-capitalization/description/) · [LeetCode #3368](https://leetcode.com/problems/first-letter-capitalization/description/)。
