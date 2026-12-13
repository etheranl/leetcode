# [3374. 首字母大写 II (First Letter Capitalization II)](https://leetcode.cn/problems/first-letter-capitalization-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/first-letter-capitalization-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-letter-capitalization-ii/description/) | 源码：[SQL](./3374%20First%20Letter%20Capitalization%20II.sql)

## 题目描述

<p>表：<code>user_content</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| content_id   | int     |
| content_text | varchar |
+--------------+---------+
content_id 是该表的唯一键。
每一行包含一个唯一的 ID 以及对应的文本内容。
</pre>

<p><strong>单词</strong>是指不包含空格的极大非空字符序列。</p>

<p>编写一个解决方案，按照以下规则对 <code>content_text</code> 列中的文本进行转换，并对每个单词应用这些规则：</p>

<ul>
	<li>如果单词以一个<strong>不是</strong>英文字母的字符开头，则保持整个单词<strong>不变</strong>。</li>
	<li>否则，如果单词由两个或更多非空的英文字母部分通过连字符 <code>-</code> 连接而成，则将<strong>每个部分的首字母</strong>转换为大写，并将<strong>每个部分的其余字母</strong>转换为小写。例如，<code>top-rated</code> 转换为 <code>Top-Rated</code>，<code>FR-ONT-end</code> 转换为 <code>Fr-Ont-End</code>。</li>
	<li>否则，将单词的<strong>首字母</strong>转换为大写，并将其余所有<strong>英文字母</strong>转换为小写。所有特殊字符保持不变。</li>
</ul>

<p>所有其他<strong>格式</strong>和<strong>空格</strong>必须保持<strong>不变</strong>。</p>

<p>返回<em>结果表，其中同时包含原始的 <code>content_text</code> 以及按照上述规则转换后的文本</em>。</p>

<p>结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>user_content 表：</p>

<pre class="example-io">
+------------+---------------------------------+
| content_id | content_text                    |
+------------+---------------------------------+
| 1          | hello world of SQL              |
| 2          | the QUICK-brown fox             |
| 3          | modern-day DATA science         |
| 4          | web-based FRONT-end development |
+------------+---------------------------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+------------+---------------------------------+---------------------------------+
| content_id | original_text                   | converted_text                  |
+------------+---------------------------------+---------------------------------+
| 1          | hello world of SQL              | Hello World Of Sql              |
| 2          | the QUICK-brown fox             | The Quick-Brown Fox             |
| 3          | modern-day DATA science         | Modern-Day Data Science         |
| 4          | web-based FRONT-end development | Web-Based Front-End Development |
+------------+---------------------------------+---------------------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 content_id = 1：
	<ul>
		<li>将每个单词的首字母大写，得到 "Hello World Of Sql"。</li>
	</ul>
	</li>
	<li>对于 content_id = 2：
	<ul>
		<li>带连字符的单词 "QUICK-brown" 转换为 "Quick-Brown"。</li>
		<li>其他单词按照普通的大小写转换规则处理。</li>
	</ul>
	</li>
	<li>对于 content_id = 3：
	<ul>
		<li>带连字符的单词 "modern-day" 转换为 "Modern-Day"。</li>
		<li>"DATA" 转换为 "Data"。</li>
	</ul>
	</li>
	<li>对于 content_id = 4：
	<ul>
		<li>"web-based" 转换为 "Web-Based"。</li>
		<li>"FRONT-end" 转换为 "Front-End"。</li>
	</ul>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>content_text</code> 仅包含英文字母、空格以及字符 <code>\</code>、<code>@</code>、<code>-</code>、<code>/</code>、<code>^</code> 和 <code>,</code>。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 在 I 的按词首字母大写之外，连字符分隔的每一段也要单独首字母大写。
>
> 先按空格切词；词内若含 `-`，再按 `-` 切段并分别 $\textit{capitalize}$。
>
> 这样 `foo-bar` 变为 `Foo-Bar`，其余规则与 I 相同。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Besides capitalizing words as in part I, each hyphen-separated piece must be capitalized on its own.
>
> Split on spaces; if a token contains `-`, split again and $\textit{capitalize}$ each piece.
>
> Thus `foo-bar` becomes `Foo-Bar`, and the rest follows part I.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取待格式化文本表"]) --> A["递归 CTE 按空格和连字符拆出子片段"]
    A --> B{"仍存在未拆分分隔符?"}
    B -->|"是"| A
    B -->|"否"| C["各片段首字母转大写其余字母转小写"]
    C --> D["按原分隔符与切分顺序重组整句"]
    D --> Z(["返回结果集"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3374 First Letter Capitalization II.sql](./3374%20First%20Letter%20Capitalization%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/first-letter-capitalization-ii/description/

# Time:  O(n * l^2 + (n * l) * log(n * l))
# Space: O(n * l^2)

# recursive cte
WITH RECURSIVE splitted_word_cte AS (
    SELECT content_id,
           content_text,
           '^' AS delim,
           CASE
               WHEN INSTR(content_text, ' ') = 0 AND INSTR(content_text, '-') = 0 THEN
                   content_text
               WHEN INSTR(content_text, ' ') != 0 AND INSTR(content_text, '-') = 0 THEN
                   SUBSTRING(content_text, 1, INSTR(content_text, ' ') - 1)
               WHEN INSTR(content_text, ' ') = 0 AND INSTR(content_text, '-') != 0 THEN 
                   SUBSTRING(content_text, 1, INSTR(content_text, '-') - 1)
               WHEN INSTR(content_text, ' ') != 0 AND INSTR(content_text, '-') != 0 THEN
                   SUBSTRING(content_text, 1, INSTR(content_text, IF(INSTR(content_text, ' ') < INSTR(content_text, '-'), ' ', '-')) - 1)
           END AS word,
           CASE
               WHEN INSTR(content_text, ' ') = 0 AND INSTR(content_text, '-') = 0 THEN
                   ''
               WHEN INSTR(content_text, ' ') != 0 AND INSTR(content_text, '-') = 0 THEN
                   SUBSTRING(content_text, INSTR(content_text, ' '), 255)
               WHEN INSTR(content_text, ' ') = 0 AND INSTR(content_text, '-') != 0 THEN
                   SUBSTRING(content_text, INSTR(content_text, '-'), 255)
               WHEN INSTR(content_text, ' ') != 0 AND INSTR(content_text, '-') != 0 THEN
                   SUBSTRING(content_text, INSTR(content_text, IF(INSTR(content_text, ' ') < INSTR(content_text, '-'), ' ', '-')), 255)
           END AS remain,
        1 AS idx
    FROM user_content
    UNION ALL
    SELECT 
        content_id,
        content_text,
        SUBSTR(remain, 1, 1) AS delim,
        CASE
            WHEN INSTR(SUBSTRING(remain, 2, 255), ' ') = 0 AND INSTR(SUBSTRING(remain, 2, 255), '-') = 0 THEN 
                SUBSTRING(remain, 2, 255)
            WHEN INSTR(SUBSTRING(remain, 2, 255), ' ') != 0 AND INSTR(SUBSTRING(remain, 2, 255), '-') = 0 THEN 
                SUBSTRING(SUBSTRING(remain, 2, 255), 1, INSTR(SUBSTRING(remain, 2, 255), ' ') - 1)
            WHEN INSTR(SUBSTRING(remain, 2, 255), ' ') = 0 AND INSTR(SUBSTRING(remain, 2, 255), '-') != 0 THEN 
                SUBSTRING(SUBSTRING(remain, 2, 255), 1, INSTR(SUBSTRING(remain, 2, 255), '-') - 1)
            WHEN INSTR(SUBSTRING(remain, 2, 255), ' ') != 0 AND INSTR(SUBSTRING(remain, 2, 255), '-') != 0 THEN 
                SUBSTRING(SUBSTRING(remain, 2, 255), 1, INSTR(SUBSTRING(remain, 2, 255), IF(INSTR(SUBSTRING(remain, 2, 255), ' ') < INSTR(SUBSTRING(remain, 2, 255), '-'), ' ', '-')) - 1)
        END AS word,
        CASE
            WHEN INSTR(SUBSTRING(remain, 2, 255), ' ') = 0 AND INSTR(SUBSTRING(remain, 2, 255), '-') = 0 THEN
                ''
            WHEN INSTR(SUBSTRING(remain, 2, 255), ' ') != 0 AND INSTR(SUBSTRING(remain, 2, 255), '-') = 0 THEN 
                SUBSTRING(SUBSTRING(remain, 2, 255), INSTR(SUBSTRING(remain, 2, 255), ' '), 255)
            WHEN INSTR(SUBSTRING(remain, 2, 255), ' ') = 0 AND INSTR(SUBSTRING(remain, 2, 255), '-') != 0 THEN 
                SUBSTRING(SUBSTRING(remain, 2, 255), INSTR(SUBSTRING(remain, 2, 255), '-'), 255)
            WHEN INSTR(SUBSTRING(remain, 2, 255), ' ') != 0 AND INSTR(SUBSTRING(remain, 2, 255), '-') != 0 THEN 
                SUBSTRING(SUBSTRING(remain, 2, 255), INSTR(SUBSTRING(remain, 2, 255), IF(INSTR(SUBSTRING(remain, 2, 255), ' ') < INSTR(SUBSTRING(remain, 2, 255), '-'), ' ', '-')), 255)
        END AS remain,
        idx + 1
    FROM splitted_word_cte
    WHERE remain != ''
),
formatted_word_cte AS (
    SELECT content_id,
           content_text,
           idx,
           word,
           CONCAT(IF(delim = '^', '', delim), UPPER(SUBSTRING(word, 1, 1)), LOWER(SUBSTRING(word, 2, 255))) AS formatted_word
    FROM splitted_word_cte
)

SELECT content_id,
       content_text AS original_text,
       GROUP_CONCAT(formatted_word ORDER BY idx SEPARATOR '') AS converted_text
FROM formatted_word_cte
GROUP BY 1, 2
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3374](https://leetcode.cn/problems/first-letter-capitalization-ii/description/) · [LeetCode #3374](https://leetcode.com/problems/first-letter-capitalization-ii/description/)。
