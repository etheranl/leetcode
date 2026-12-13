# [3436. 查找合法邮箱 (Find Valid Emails)](https://leetcode.cn/problems/find-valid-emails/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-valid-emails/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-valid-emails/description/) | 源码：[SQL](./3436%20Find%20Valid%20Emails.sql)

## 题目描述

<p>表：<code>Users</code></p>

<pre>
+-----------------+---------+
| Column Name     | Type    |
+-----------------+---------+
| user_id         | int     |
| email           | varchar |
+-----------------+---------+
(user_id) 是这张表的唯一主键。
每一行包含用户的唯一 ID 和邮箱地址。
</pre>

<p>编写一个解决方案来查找所有 <b>合法邮箱地址</b>。一个合法的邮箱地址符合下述条件：</p>

<ul>
	<li>只包含一个&nbsp;<code>@</code>&nbsp;符号。</li>
	<li>以&nbsp;<code>.com</code>&nbsp;结尾。</li>
	<li><code>@</code>&nbsp;符号前面的部分只包含&nbsp;<strong>字母数字</strong>&nbsp;字符和&nbsp;<strong>下划线</strong>。</li>
	<li><code>@</code>&nbsp;符号后面与&nbsp;<code>.com</code>&nbsp;前面的部分 包含 <strong>只有字母&nbsp;</strong>的域名。</li>
</ul>

<p>返回结果表以&nbsp;<code>user_id</code> <strong>升序</strong>&nbsp;排序。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>Users 表：</p>

<pre class="example-io">
+---------+---------------------+
| user_id | email               |
+---------+---------------------+
| 1       | alice@example.com   |
| 2       | bob_at_example.com  |
| 3       | charlie@example.net |
| 4       | david@domain.com    |
| 5       | eve@invalid         |
+---------+---------------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+---------+-------------------+
| user_id | email             |
+---------+-------------------+
| 1       | alice@example.com |
| 4       | david@domain.com  |
+---------+-------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>alice@example.com</strong>&nbsp;是合法的因为它包含一个&nbsp;<code>@</code>，alice 是只有字母数字的，并且&nbsp;example.com 以字母开始并以 .com&nbsp;结束。</li>
	<li><strong>bob_at_example.com</strong>&nbsp;是不合法的因为它包含下划线但没有&nbsp;<code>@</code>。</li>
	<li><strong>charlie@example.net</strong>&nbsp;是不合法的因为域名没有以&nbsp;<code>.com</code>&nbsp;结尾。</li>
	<li><strong>david@domain.com</strong>&nbsp;是合法的因为它满足所有条件。</li>
	<li><strong>eve@invalid</strong>&nbsp;是不合法的因为域名没有以&nbsp;<code>.com</code>&nbsp;结尾。</li>
</ul>

<p>结果表以 user_id 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：正则表达式

> **思考**
>
> 邮箱格式由题面给出：本地部分只含字母数字下划线，域名以字母开头并以 `.com` 结尾。手写拆分容易漏掉边界。
>
> 一条锚定整串的正则即可同时约束起止与字符类，避免部分匹配把非法串放行。
>
> 模式 `^[A-Za-z0-9_]+@[A-Za-z]+\.com$` 过滤后按 $\textit{user\_id}$ 排序。

我们可以使用正则表达式，通过 `REGEXP` 来匹配符合条件的邮箱地址。

## Solution Explanation (English)

### Solution 1: Regular Expression

> **Thinking**
>
> The statement fixes the email shape: the local part is alphanumerics and underscores; the domain starts with a letter and ends with `.com`. Manual splits miss edge cases.
>
> A fully anchored regular expression enforces both ends and the character classes at once.
>
> We keep rows matching `^[A-Za-z0-9_]+@[A-Za-z]+\.com$` and sort by $\textit{user\_id}$.

We can use a regular expression with `REGEXP` to match valid email addresses.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the input string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Users 表"]) --> A["使用 REGEXP 过滤合法格式 email（字母数字下划线 + @ + 字母域名 + .com）"]
    A --> B["保留 user_id 与 email 列"]
    B --> C["按 user_id 升序排序"]
    C --> Z(["返回合法邮箱结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3436 Find Valid Emails.sql](./3436%20Find%20Valid%20Emails.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-valid-emails/description/

# Write your MySQL query statement below
SELECT user_id, email
FROM Users
WHERE email REGEXP '^[A-Za-z0-9_]+@[A-Za-z]+\\.com$'
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3436](https://leetcode.cn/problems/find-valid-emails/description/) · [LeetCode #3436](https://leetcode.com/problems/find-valid-emails/description/)。
