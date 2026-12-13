# [1517. 查找拥有有效邮箱的用户 (Find Users With Valid E-Mails)](https://leetcode.cn/problems/find-users-with-valid-e-mails/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-users-with-valid-e-mails/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-users-with-valid-e-mails/description/) | 源码：[SQL](./1517%20Find%20Users%20With%20Valid%20E-Mails.sql)

## 题目描述

<p>表: <code>Users</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| user_id       | int     |
| name          | varchar |
| mail          | varchar |
+---------------+---------+
user_id 是该表的主键（具有唯一值的列）。
该表包含了网站已注册用户的信息。有一些电子邮件是无效的。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案，以查找具有有效电子邮件的用户。</p>

<p>一个有效的电子邮件具有前缀名称和域，其中：</p>

<ol>
	<li>&nbsp;<strong>前缀</strong> 名称是一个字符串，可以包含字母（大写或小写），数字，下划线 <code>'_'</code> ，点 <code>'.'</code> 和（或）破折号 <code>'-'</code> 。前缀名称 <strong>必须</strong> 以字母开头。</li>
	<li><strong>域</strong>&nbsp;必须是小写的&nbsp;<code>'@leetcode.com'</code>。</li>
</ol>

<p>以任何顺序返回结果表。</p>

<p>结果的格式如以下示例所示：</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>
Users 表:
+---------+-----------+-------------------------+
| user_id | name      | mail                    |
+---------+-----------+-------------------------+
| 1       | Winston   | winston@leetcode.com    |
| 2       | Jonathan  | jonathanisgreat         |
| 3       | Annabelle | bella-@leetcode.com     |
| 4       | Sally     | sally.come@leetcode.com |
| 5       | Marwan    | quarz#2020@leetcode.com |
| 6       | David     | david69@gmail.com       |
| 7       | Shapiro   | .shapo@leetcode.com     |
+---------+-----------+-------------------------+
<b>输出：</b>
+---------+-----------+-------------------------+
| user_id | name      | mail                    |
+---------+-----------+-------------------------+
| 1       | Winston   | winston@leetcode.com    |
| 3       | Annabelle | bella-@leetcode.com     |
| 4       | Sally     | sally.come@leetcode.com |
+---------+-----------+-------------------------+
<b>解释：</b>
用户 2 的电子邮件没有域。 
用户 5 的电子邮件带有不允许的 '#' 符号。
用户 6 的电子邮件没有 leetcode 域。 
用户 7 的电子邮件以点开头。
</pre>

## 解题思路（中文）

### 方法一：REGEXP 正则匹配

> **思考**
>
> 有效邮箱必须以前缀字母开头，中间仅含字母、数字、下划线、点号或减号，并以 $\texttt{@leetcode.com}$ 结尾。逐行手写判断分支多且易漏边界，而规则本身正是正则语言。
>
> 用正则 `^[A-Za-z][A-Za-z0-9_.-]*@leetcode\.com$` 匹配整串即可。SQL 中再辅以区分大小写的后缀检查，避免域名大小写不符；Pandas 路径则对 $\textit{mail}$ 列做同样的整串匹配。

我们可以使用正则表达式来匹配有效的电子邮件格式。正则表达式可以确保前缀名称符合要求，并且域名是固定的 `@leetcode.com`。

## Solution Explanation (English)

### Solution 1: REGEXP Pattern Matching

> **Thinking**
>
> A valid address must start with a letter, continue with letters, digits, underscores, dots, or hyphens, and end with $\texttt{@leetcode.com}$. Hand-written character checks branch heavily and miss edge cases, while the rule is a regular language.
>
> The pattern `^[A-Za-z][A-Za-z0-9_.-]*@leetcode\.com$` matches the whole string. In SQL a case-sensitive suffix check guards the domain; the Pandas path applies the same full-string match to the $\textit{mail}$ column.

We can use a regular expression to match valid email formats. The expression ensures that the username part meets the required rules and that the domain is fixed as `@leetcode.com`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Users 表"]) --> A["校验前缀以字母开头，中间仅含字母、数字、下划线、点或减号"]
    A --> B["使用 REGEXP 校验末尾匹配 @leetcode.com"]
    B --> C["结合 BINARY LIKE 确保域名严格小写"]
    C --> Z(["输出所有有效邮箱用户记录"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1517 Find Users With Valid E-Mails.sql](./1517%20Find%20Users%20With%20Valid%20E-Mails.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-users-with-valid-e-mails/description/

# Write your MySQL query statement below
SELECT *
FROM Users
WHERE mail REGEXP '^[a-zA-Z][a-zA-Z0-9_.-]*@leetcode\\.com$' AND BINARY mail LIKE '%@leetcode.com';
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1517](https://leetcode.cn/problems/find-users-with-valid-e-mails/description/) · [LeetCode #1517](https://leetcode.com/problems/find-users-with-valid-e-mails/description/)。
