# [3415. 查找具有三个连续数字的产品 (Find Products with Three Consecutive Digits ) 🔒](https://leetcode.cn/problems/find-products-with-three-consecutive-digits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-products-with-three-consecutive-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-products-with-three-consecutive-digits/description/) | 源码：[SQL](./3415%20Find%20Products%20with%20Three%20Consecutive%20Digits.sql)

## 题目描述

<p>表：<code>Products</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| product_id  | int     |
| name        | varchar |
+-------------+---------+
product_id 是这张表的唯一主键。
这张表的每一行包含产品的 ID 和名字。
</pre>

<p>编写一个解决方案来找到所有名字中包含 <strong>三位连续数字</strong>&nbsp;且无连续三位以上数字的所有 <strong>产品</strong>。</p>

<p>返回结果表以&nbsp;<code>product_id</code> <strong>升序&nbsp;</strong>排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>products 表：</p>

<pre class="example-io">
+-------------+--------------------+
| product_id  | name               |
+-------------+--------------------+
| 1           | ABC123XYZ          |
| 2           | A12B34C            |
| 3           | Product56789       |
| 4           | NoDigitsHere       |
| 5           | 789Product         |
| 6           | Item003Description |
| 7           | Product12X34       |
+-------------+--------------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-------------+--------------------+
| product_id  | name               |
+-------------+--------------------+
| 1           | ABC123XYZ          |
| 5           | 789Product         |
| 6           | Item003Description |
+-------------+--------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>产品 1：ABC123XYZ 包含数字 123。</li>
	<li>产品 5：789Product&nbsp;包含数字 789。</li>
	<li>产品 6：Item003Description 包含数字 003，恰好是三个数字。</li>
</ul>

<p><strong>注意：</strong></p>

<ul>
	<li>结果以&nbsp;<code>product_id</code>&nbsp;升序排序。</li>
	<li>只有名称中恰好具有三个连续数字的产品才会包含在结果中。</li>
</ul>
</div>

## 解题思路（中文）

### 方法一：正则匹配

> **思考**
>
> 需要找出名称中含有连续三位数字的产品。若用循环逐字符数长度，边界（数字夹在字母或串端）容易写漏。
>
> 正则一次扫描即可同时处理「恰好三段数字被非数字或边界隔开」的情形。模式 `(^|[^0-9])[0-9]{3}([^0-9]|$)` 避免把更长数字串中的局部三段误判为独立片段的同时，仍能命中孤立的三位。
>
> 过滤后按 $\textit{product\_id}$ 排序返回，与题面输出顺序一致。

我们可以使用正则表达式来匹配包含三个连续数字的产品名称。

## Solution Explanation (English)

### Solution 1: Regex Matching

> **Thinking**
>
> We need products whose names contain three consecutive digits. A hand-rolled scan easily misses boundaries between digits and letters or string ends.
>
> A single regular expression covers those cases. The pattern `(^|[^0-9])[0-9]{3}([^0-9]|$)` matches an isolated run of three digits without treating a longer digit block as several overlapping hits in an uncontrolled way.
>
> We filter the frame with that pattern and sort by $\textit{product\_id}$ to match the required order.

We can use regular expressions to match product names that contain three consecutive digits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Products 产品表"]) --> A["对 name 字段应用正则匹配过滤"]
    A --> B["模式要求三位连续数字且两侧不为数字"]
    B --> C["筛选满足条件的 product_id 与 name"]
    C --> Z(["按 product_id 升序输出查询结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3415 Find Products with Three Consecutive Digits.sql](./3415%20Find%20Products%20with%20Three%20Consecutive%20Digits.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-products-with-three-consecutive-digits/description/

# Write your MySQL query statement below
SELECT product_id, name
FROM Products
WHERE name REGEXP '(^|[^0-9])[0-9]{3}([^0-9]|$)'
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3415](https://leetcode.cn/problems/find-products-with-three-consecutive-digits/description/) · [LeetCode #3415](https://leetcode.com/problems/find-products-with-three-consecutive-digits/description/)。
