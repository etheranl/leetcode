# [3465. 查找具有有效序列号的产品 (Find Products with Valid Serial Numbers)](https://leetcode.cn/problems/find-products-with-valid-serial-numbers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-products-with-valid-serial-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-products-with-valid-serial-numbers/description/) | 源码：[SQL](./3465%20Find%20Products%20with%20Valid%20Serial%20Numbers.sql)

## 题目描述

<p>表：<code>products</code></p>

<pre>
+--------------+------------+
| Column Name  | Type       |
+--------------+------------+
| product_id   | int        |
| product_name | varchar    |
| description  | varchar    |
+--------------+------------+
(product_id) 是这张表的唯一主键。
这张表的每一行表示一个产品的唯一 ID，名字和描述。
</pre>

<p>编写一个解决方案来找到所有描述中 <strong>包含一个有效序列号</strong>&nbsp;模式的产品。一个有效序列号符合下述规则：</p>

<ul>
	<li>以 <strong>SN </strong>字母开头（区分大小写）。</li>
	<li>后面有恰好&nbsp;<code>4</code>&nbsp;位数字。</li>
	<li>接着是一个短横（-）， 短横后面还有另一组 <code>4</code> <strong>位数字</strong></li>
	<li>序列号必须在描述内（可能不在描述的开头）</li>
</ul>

<p>返回结果表以&nbsp;<code>product_id</code> <strong>升序</strong>&nbsp;排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>products 表：</p>

<pre class="example-io">
+------------+--------------+------------------------------------------------------+
| product_id | product_name | description                                          |
+------------+--------------+------------------------------------------------------+
| 1          | Widget A     | This is a sample product with SN1234-5678            |
| 2          | Widget B     | A product with serial SN9876-1234 in the description |
| 3          | Widget C     | Product SN1234-56789 is available now                |
| 4          | Widget D     | No serial number here                                |
| 5          | Widget E     | Check out SN4321-8765 in this description            |
+------------+--------------+------------------------------------------------------+
    </pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+------------+--------------+------------------------------------------------------+
| product_id | product_name | description                                          |
+------------+--------------+------------------------------------------------------+
| 1          | Widget A     | This is a sample product with SN1234-5678            |
| 2          | Widget B     | A product with serial SN9876-1234 in the description |
| 5          | Widget E     | Check out SN4321-8765 in this description            |
+------------+--------------+------------------------------------------------------+
    </pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>产品 1：</strong>有效的序列号&nbsp;SN1234-5678</li>
	<li><strong>产品 2：</strong>有效的序列号 SN9876-1234</li>
	<li><strong>产品 3：</strong>无效的序列号&nbsp;SN1234-56789（短横后包含 5 位数字）</li>
	<li><strong>产品 4：</strong>描述中没有序列号</li>
	<li><strong>产品 5：</strong>有效的序列号 SN4321-8765</li>
</ul>

<p>结果表以 product_id 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：正则匹配

> **思考**
>
> 描述里要出现独立的序列号 $\textit{SN}$ 加四位、连字符、再四位。手写找子串容易和前后字母数字粘连。
>
> 词边界 $\b$ 保证序列号是单独记号，而不是更长记号的一段。
>
> 正则 `\bSN[0-9]{4}-[0-9]{4}\b` 过滤后按 $\textit{product\_id}$ 排序。

根据题意，我们需要找到所有包含有效序列号的产品，而有效序列号的规则是：

- 以 $\textit{SN}$ 开头（区分大小写）。
- 紧接着是 4 位数字。
- 必须有一个连字符 `-`，后面紧接着 4 位数字。

根据上述规则，我们可以使用正则表达式来匹配有效序列号，然后筛选出包含有效序列号的产品，最后按照 $\textit{product\_id}$ 升序排序。

## Solution Explanation (English)

### Solution 1: Regex Matching

> **Thinking**
>
> A description must contain a serial of the form $\textit{SN}$, four digits, a hyphen, and four more digits. A raw substring search can glue that pattern to neighboring alphanumerics.
>
> Word boundaries $\b$ keep the serial a standalone token.
>
> Filter with `\bSN[0-9]{4}-[0-9]{4}\b` and sort by $\textit{product\_id}$.

According to the problem statement, we need to find all products that contain a valid serial number, and the rules for a valid serial number are:

- Starts with $\textit{SN}$ (case-sensitive).
- Followed by 4 digits.
- Must have a hyphen `-`, followed by 4 digits.

Based on the above rules, we can use a regular expression to match valid serial numbers, then filter out the products that contain valid serial numbers, and finally sort them in ascending order by $\textit{product\_id}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 products 表"]) --> A["使用区分大小写正则匹配独立词边界 SN + 4位数字 + 连字符 + 4位数字"]
    A --> B["过滤出含有效序列号的产品记录"]
    B --> C["按 product_id 升序排序"]
    C --> Z(["返回筛选结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3465 Find Products with Valid Serial Numbers.sql](./3465%20Find%20Products%20with%20Valid%20Serial%20Numbers.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-products-with-valid-serial-numbers/description/

# Write your MySQL query statement below
SELECT product_id, product_name, description
FROM products
WHERE description REGEXP '(?-i)\\bSN[0-9]{4}-[0-9]{4}\\b'
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3465](https://leetcode.cn/problems/find-products-with-valid-serial-numbers/description/) · [LeetCode #3465](https://leetcode.com/problems/find-products-with-valid-serial-numbers/description/)。
