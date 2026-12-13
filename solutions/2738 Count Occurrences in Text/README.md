# [2738. 统计文本中单词的出现次数 (Count Occurrences in Text) 🔒](https://leetcode.cn/problems/count-occurrences-in-text/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/count-occurrences-in-text/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-occurrences-in-text/description/) | 源码：[SQL](./2738%20Count%20Occurrences%20in%20Text.sql)

## 题目描述

<p>表：<font face="monospace"><code>Files</code></font></p>

<pre>
+-------------+---------+
| 列名        | 类型    |
+-- ----------+---------+
| file_name   | varchar |
| content     | text    |
+-------------+---------+
file_name 为该表的主键（具有唯一值的列）。
每行包含 file_name 和该文件的内容。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出单词 <strong>'bull' </strong>和 <strong>'bear'</strong> 作为 <strong>独立词</strong> 有出现的文件数量，不考虑任何它出现在两侧没有空格的情况（例如，'bullet',&nbsp;'bears', 'bull.'，或者 'bear'&nbsp;在句首或句尾&nbsp;<strong>不会</strong> 被考虑）。</p>

<p>返回单词 'bull' 和 'bear' 以及它们对应的出现文件数量，<strong>顺序没有限制</strong>&nbsp;。</p>

<p>结果的格式如下所示：</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>
Files 表:
+------------+----------------------------------------------------------------------------------+
| file_name  | content                                                                         | 
+------------+----------------------------------------------------------------------------------+
| draft1.txt | The stock exchange predicts a bull market which would make many investors happy. | 
| draft2.txt | The stock exchange predicts a bull market which would make many investors happy, |
|&nbsp;           | but analysts warn of possibility of too much optimism and that in fact we are    |
|&nbsp;           | awaiting a bear market.                                                          | 
| draft3.txt | The stock exchange predicts a bull market which would make many investors happy, |
|&nbsp;           | but analysts warn of possibility of too much optimism and that in fact we are    |
|&nbsp;           | awaiting a bear market. As always predicting the future market is an uncertain   |
|            | game and all investors should follow their instincts and best practices.         | 
+------------+----------------------------------------------------------------------------------+
<strong>输出：</strong>&nbsp;
+------+-------+
| word | count | &nbsp;
+------+-------+
| bull |&nbsp;3     |&nbsp;
| bear |&nbsp;2     | 
+------+-------+
<b>解释：</b>
- 单词 "bull" 在 "draft1.txt" 中出现1次，在 "draft2.txt" 中出现 1 次，在 "draft3.txt" 中出现 1 次。因此，单词 "bull" 出现在 3 个文件中。
- 单词 "bear" 在 "draft2.txt" 中出现1次，在 "draft3.txt" 中出现 1 次。因此，单词 "bear" 出现在 2 个文件中。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 统计文本中作为独立单词出现的 $\textit{bull}$ 与 $\textit{bear}$。用正则拆词再过滤可行，但目标词只有两个，且必须左右为空格。
>
> 对两词分别用 $\textit{LIKE}\ '\%\ \textit{word}\ \%'$ 计数，再用 $\textit{UNION}$ 拼成两行结果，避免把词的子串误计入。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count standalone occurrences of $\textit{bull}$ and $\textit{bear}$. Tokenizing with a regular expression works, but there are only two target words and they must be space-delimited.
>
> Count each word with $\textit{LIKE}\ '\%\ \textit{word}\ \%'$ and $\textit{UNION}$ the two rows, so substrings inside other tokens are not counted.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数据表 Files"]) --> A["筛选 content LIKE '% bull %' 计数"]
    A --> B["筛选 content LIKE '% bear %' 计数"]
    B --> C["用 UNION 合并两词的统计行"]
    C --> Z(["输出 word 与 count 结果集"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2738 Count Occurrences in Text.sql](./2738%20Count%20Occurrences%20in%20Text.sql)

```sql
-- @desc see:https://leetcode.com/problems/count-occurrences-in-text/description/

# Write your MySQL query statement below
SELECT 'bull' AS word, COUNT(*) AS count
FROM Files
WHERE content LIKE '% bull %'
UNION
SELECT 'bear' AS word, COUNT(*) AS count
FROM Files
WHERE content LIKE '% bear %';
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2738](https://leetcode.cn/problems/count-occurrences-in-text/description/) · [LeetCode #2738](https://leetcode.com/problems/count-occurrences-in-text/description/)。
