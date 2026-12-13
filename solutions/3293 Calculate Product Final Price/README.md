# [3293. 计算产品最终价格 (Calculate Product Final Price) 🔒](https://leetcode.cn/problems/calculate-product-final-price/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/calculate-product-final-price/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculate-product-final-price/description/) | 源码：[SQL](./3293%20Calculate%20Product%20Final%20Price.sql)

## 题目描述

<p>表：<font face="monospace"><code>Products</code></font></p>

<pre>
+------------+---------+ 
| Column Name| Type    | 
+------------+---------+ 
| product_id | int     | 
| category   | varchar |
| price      | decimal |
+------------+---------+
product_id 是这张表的唯一主键。
每一行包含产品的 ID，分类以及价格。
</pre>

<p>表：<font face="monospace"><code>Discounts</code></font></p>

<pre>
+------------+---------+ 
| Column Name| Type    | 
+------------+---------+ 
| category   | varchar |
| discount   | int     |
+------------+---------+
category 是这张表的主键。
每一行包含有一个产品分类和该分类的折扣百分比（值的范围从 0 到 100）。
</pre>

<p>编写一个解决方案来找到每个产品使用 <strong>分类折扣</strong>&nbsp;后的 <strong>最终价格</strong>。如果一个产品分类 <strong>没有关联的折扣</strong>，它的价格保持 <strong>不变</strong>。</p>

<p>返回结果表以&nbsp;<code>product_id</code><em> </em><strong>升序&nbsp;</strong>排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p><code>Products</code> 表：</p>

<pre class="example-io">
+------------+-------------+-------+
| product_id | category    | price |
+------------+-------------+-------+
| 1          | Electronics | 1000  |
| 2          | Clothing    | 50    |
| 3          | Electronics | 1200  | 
| 4          | Home        | 500   |
+------------+-------------+-------+
  </pre>

<p><code>Discounts</code> 表：</p>

<pre class="example-io">
+------------+----------+
| category   | discount |
+------------+----------+
| Electronics| 10       |
| Clothing   | 20       |
+------------+----------+
  </pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+------------+------------+-------------+
| product_id | final_price| category    |
+------------+------------+-------------+
| 1          | 900        | Electronics |
| 2          | 40         | Clothing    |
| 3          | 1080       | Electronics |
| 4          | 500        | Home        |
+------------+------------+-------------+
  </pre>

<p><strong>解释：</strong></p>

<ul>
	<li>对于产品 1，它属于电器分类，有 10% 的折扣，所以最终价格为 1000 - (10% of 1000) = 900。</li>
	<li>对于产品 2，它属于衣物分类，有 20% 的折扣，所以最终价格为 50 - (20% of 50) = 40。</li>
	<li>对于产品 3，它属于电器分类，有 10% 的折扣，所以最终价格为&nbsp;1200 - (10% of 1200) = 1080。</li>
	<li>对于产品 4，它属于家具分类，没有可用的折扣，所以最终价格仍是 500。</li>
</ul>
结果表以 product_id 升序排序。</div>

## 解题思路（中文）

### 方法一：左连接

> **思考**
>
> 最终价是原价乘 $(100-\text{折扣})/100$，无折扣则视为 $0$。按类别对齐折扣，左连接可保留没有折扣的商品。
>
> `Products` 左连 `Discounts`，空折扣填 $0$ 后计算 `final_price`，按 `product_id` 排序输出。

我们可以将 `Products` 表和 `Discounts` 表按照 `category` 列进行左连接，然后计算最终价格。如果某个产品的类别没有关联的折扣，那么它的价格保持不变。

## Solution Explanation (English)

### Solution 1: Left Join

> **Thinking**
>
> The final price is the list price times $(100-\textit{discount})/100$, missing discounts treated as $0$. A left join on category keeps products without a discount.
>
> Left-join `Discounts` onto `Products`, fill null discounts with $0$, compute `final_price`, and sort by `product_id`.

We can perform a left join between the `Products` table and the `Discounts` table on the `category` column, then calculate the final price. If a product's category does not have an associated discount, its price remains unchanged.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Products 与 Discounts 表"]) --> A["按 category 执行 LEFT JOIN 保留无折扣商品"]
    A --> B["用 IFNULL(discount, 0) 填充缺失折扣为 0"]
    B --> C["计算 final_price = price * (100 - discount) / 100"]
    C --> Z(["按 product_id 升序输出 product_id, final_price, category"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3293 Calculate Product Final Price.sql](./3293%20Calculate%20Product%20Final%20Price.sql)

```sql
-- @desc see:https://leetcode.com/problems/calculate-product-final-price/description/

# Write your MySQL query statement below
SELECT
    product_id,
    price * (100 - IFNULL(discount, 0)) / 100 final_price,
    category
FROM Products
LEFT JOIN Discounts USING (category)
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3293](https://leetcode.cn/problems/calculate-product-final-price/description/) · [LeetCode #3293](https://leetcode.com/problems/calculate-product-final-price/description/)。
