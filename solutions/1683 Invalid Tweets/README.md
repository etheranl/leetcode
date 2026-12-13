# [1683. 无效的推文 (Invalid Tweets)](https://leetcode.cn/problems/invalid-tweets/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/invalid-tweets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/invalid-tweets/description/) | 源码：[SQL](./1683%20Invalid%20Tweets.sql)

## 题目描述

<p>表：<code>Tweets</code></p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| tweet_id       | int     |
| content        | varchar |
+----------------+---------+
在 SQL 中，tweet_id 是这个表的主键。
content 只包含字母数字字符，'!'，' '，不包含其它特殊字符。
这个表包含某社交媒体 App 中所有的推文。</pre>

<p>&nbsp;</p>

<p>查询所有无效推文的编号（ID）。当推文内容中的字符数<strong>严格大于</strong> <code>15</code> 时，该推文是无效的。</p>

<p>以<strong>任意顺序</strong>返回结果表。</p>

<p>查询结果格式如下所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Tweets 表：
+----------+----------------------------------+
| tweet_id | content                          |
+----------+----------------------------------+
| 1        | Vote for Biden                   |
| 2        | Let us make America great again! |
+----------+----------------------------------+

<strong>输出：</strong>
+----------+
| tweet_id |
+----------+
| 2        |
+----------+
<strong>解释：</strong>
推文 1 的长度 length = 14。该推文是有效的。
推文 2 的长度 length = 32。该推文是无效的。
</pre>

## 解题思路（中文）

### 方法一：使用 `CHAR_LENGTH` 函数

> **思考**
>
> 无效推文是内容长度大于 $15$。应统计字符个数而非字节数，因而用 $\texttt{CHAR\_LENGTH}$ 而非 $\texttt{LENGTH}$。
>
> 筛选 $\texttt{CHAR\_LENGTH}(\texttt{content})>15$ 的 $\texttt{tweet\_id}$。

`CHAR_LENGTH()` 函数返回字符串的字符数，其中中文、数字、字母都算 $1$ 个字符。

`LENGTH()` 函数返回字符串的长度，其中 utf8 编码下，中文 $3$ 字节，数字、字母 $1$ 字节；gbk 编码下，中文 $2$ 字节，数字、字母 $1$ 字节。

对于本题，我们直接用 `CHAR_LENGTH` 函数获取字符数，筛选出长度大于 $15$ 的推文 ID 即可。

## Solution Explanation (English)

### Solution 1: Using `CHAR_LENGTH` Function

> **Thinking**
>
> A tweet is invalid when its content has more than $15$ characters. We need a character count, not a byte length, so $\texttt{CHAR\_LENGTH}$ rather than $\texttt{LENGTH}$.
>
> Select $\texttt{tweet\_id}$ where $\texttt{CHAR\_LENGTH}(\texttt{content})>15$.

The `CHAR_LENGTH()` function returns the number of characters in a string. A Chinese character, a digit, and a letter each count as $1$.

The `LENGTH()` function returns the length of a string, where under utf8 encoding, Chinese characters are counted as $3$ bytes, while numbers and letters are counted as $1$ byte; under gbk encoding, Chinese characters are counted as $2$ bytes, while numbers and letters are counted as $1$ byte.

For this problem, we use `CHAR_LENGTH` to count characters and keep the tweet IDs whose content is longer than $15$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Tweets 表"]) --> A["用 CHAR_LENGTH(content) 计算字符数"]
    A --> B{"字符数大于 15?"}
    B -->|"是"| C["筛选出该记录的 tweet_id"]
    B -->|"否"| D["过滤掉有效推文"]
    C --> Z(["返回无效推文的 tweet_id 列表"])
    D --> Z
```

## 代码实现 / Implementation

### SQL

> 源码：[1683 Invalid Tweets.sql](./1683%20Invalid%20Tweets.sql)

```sql
-- @desc see:https://leetcode.com/problems/invalid-tweets/description/

# Write your MySQL query statement below
SELECT tweet_id
FROM Tweets
WHERE CHAR_LENGTH(content) > 15;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1683](https://leetcode.cn/problems/invalid-tweets/description/) · [LeetCode #1683](https://leetcode.com/problems/invalid-tweets/description/)。
