# [1757. 可回收且低脂的产品 (Recyclable and Low Fat Products)](https://leetcode.cn/problems/recyclable-and-low-fat-products/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/recyclable-and-low-fat-products/description/) · [LeetCode 英文题面](https://leetcode.com/problems/recyclable-and-low-fat-products/description/) | 源码：[SQL](./1757%20Recyclable%20and%20Low%20Fat%20Products.sql)

## 题目描述

<p>表：<code>Products</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| product_id  | int     |
| low_fats    | enum    |
| recyclable  | enum    |
+-------------+---------+
<code>product_id</code> 是该表的主键（具有唯一值的列）。
low_fats 是枚举类型，取值为以下两种 ('Y', 'N')，其中 'Y' 表示该产品是低脂产品，'N' 表示不是低脂产品。
recyclable 是枚举类型，取值为以下两种 ('Y', 'N')，其中 'Y' 表示该产品可回收，而 'N' 表示不可回收。</pre>

<p>&nbsp;</p>

<p>编写解决方案找出既是低脂又是可回收的产品编号。</p>

<p>返回结果 <strong>无顺序要求</strong> 。</p>

<p>返回结果格式如下例所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Products 表：
+-------------+----------+------------+
| product_id  | low_fats | recyclable |
+-------------+----------+------------+
| 0           | Y        | N          |
| 1           | Y        | Y          |
| 2           | N        | Y          |
| 3           | Y        | Y          |
| 4           | N        | N          |
+-------------+----------+------------+
<strong>输出：</strong>
+-------------+
| product_id  |
+-------------+
| 1           |
| 3           |
+-------------+
<strong>解释：</strong>
只有产品 id 为 1 和 3 的产品，既是低脂又是可回收的产品。
</pre>

## 解题思路（中文）

### 方法一：条件筛选

> **思考**
>
> 筛选低脂且可回收的产品编号，两个字段均为标记 $Y$。
>
> 对 $\textit{low\_fats}$ 与 $\textit{recyclable}$ 同时为 $Y$ 的行投影 $\textit{product\_id}$。

我们直接筛选出 $\textit{low\_fats}$ 为 `Y` 且 $\textit{recyclable}$ 为 `Y` 的产品编号即可。

## Solution Explanation (English)

### Solution 1: Conditional Filtering

> **Thinking**
>
> We need product ids that are both low-fat and recyclable.
>
> Filter rows where both $\textit{low\_fats}$ and $\textit{recyclable}$ are $Y$, and project $\textit{product\_id}$.

We can directly filter the product IDs where $\textit{low\_fats}$ is `Y` and $\textit{recyclable}$ is `Y`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Products 表"]) --> A["扫描每行产品记录"]
    A --> B{"low_fats = 'Y' 且 recyclable = 'Y'?"}
    B -->|"是"| C["保留该行并投影 product_id"]
    B -->|"否"| D["过滤丢弃该行"]
    C --> Z(["输出满足条件的 product_id 集合"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1757 Recyclable and Low Fat Products.sql](./1757%20Recyclable%20and%20Low%20Fat%20Products.sql)

```sql
-- @desc see:https://leetcode.com/problems/recyclable-and-low-fat-products/description/

SELECT product_id
FROM Products
WHERE low_fats = 'Y' AND recyclable = 'Y';
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1757](https://leetcode.cn/problems/recyclable-and-low-fat-products/description/) · [LeetCode #1757](https://leetcode.com/problems/recyclable-and-low-fat-products/description/)。
