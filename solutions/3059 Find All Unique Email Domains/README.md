# [3059. 找到所有不同的邮件域名 (Find All Unique Email Domains) 🔒](https://leetcode.cn/problems/find-all-unique-email-domains/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-unique-email-domains/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-unique-email-domains/description/) | 源码：[SQL](./3059%20Find%20All%20Unique%20Email%20Domains.sql)

## 题目描述

<p>表：<code>Emails</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| email       | varchar |
+-------------+---------+
id 是这张表的主键（有不同值的列）。
这张表的每一行包含一个电子邮件地址。电子邮件地址不包含大写字母。
</pre>

<p>编写一个解决方案来找到所有 <strong>不同的电子邮件域名</strong> 并且计数与每个域名相关联的 <strong>记录</strong>。<strong>只考虑</strong> 以 <strong>.com</strong> <strong>结尾</strong> 的域名。</p>

<p>返回结果表以 email_domains <strong>升序</strong> 排列。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入：</strong> 
Emails 表：
+-----+-----------------------+
| id  | email                 |
+-----+-----------------------+
| 336 | hwkiy@test.edu        |
| 489 | adcmaf@outlook.com    |
| 449 | vrzmwyum@yahoo.com    |
| 95  | tof@test.edu          |
| 320 | jxhbagkpm@example.org |
| 411 | zxcf@outlook.com      |
+----+------------------------+
<strong>输出：</strong> 
+--------------+-------+
| email_domain | count |
+--------------+-------+
| outlook.com  | 2     |
| yahoo.com    | 1     |  
+--------------+-------+
<strong>解释：</strong> 
- 以“.com”结束的合法域名只有“outlook.com”和“yahoo.com”，数量分别为 2 和 1。
输出表以 email_domains 升序排列。
</pre>

## 解题思路（中文）

### 方法一：使用 `SUBSTRING_INDEX` 函数 + 分组统计

> **思考**
>
> 统计以 `.com` 结尾的邮箱域名次数。域名是 `@` 之后的部分。
>
> 拆出域名后再过滤 `.com`，避免把本地域名误计入。按域名分组计数。
>
> 实现上用分割取最后一段，再 `endswith('.com')` 后分组。

我们先筛选出所有以 `.com` 结尾的邮箱，然后使用 `SUBSTRING_INDEX` 函数提取出邮箱的域名，最后使用 `GROUP BY` 统计每个域名的个数。

## Solution Explanation (English)

### Solution 1: Using `SUBSTRING_INDEX` Function + Grouping Statistics

> **Thinking**
>
> Count domains of addresses that end with `.com`. The domain is the part after `@`.
>
> Split out the domain, then keep `.com` so local hosts are dropped. Group and count by domain.
>
> The code takes the last split segment, filters with `endswith('.com')`, and groups.

First, we filter out all emails ending with `.com`, then use the `SUBSTRING_INDEX` function to extract the domain name of the email. Finally, we use `GROUP BY` to count the number of each domain.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Emails 表"]) --> A["WHERE 过滤以 .com 结尾的邮箱"]
    A --> B["SUBSTRING_INDEX 提取 @ 后的域名部分"]
    B --> C["GROUP BY 域名统计出现次数 COUNT(1)"]
    C --> Z(["按 email_domain 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3059 Find All Unique Email Domains.sql](./3059%20Find%20All%20Unique%20Email%20Domains.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-all-unique-email-domains/description/

# Write your MySQL query statement below
SELECT SUBSTRING_INDEX(email, '@', -1) AS email_domain, COUNT(1) AS count
FROM Emails
WHERE email LIKE '%.com'
GROUP BY 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3059](https://leetcode.cn/problems/find-all-unique-email-domains/description/) · [LeetCode #3059](https://leetcode.com/problems/find-all-unique-email-domains/description/)。
