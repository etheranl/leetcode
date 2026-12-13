# [3521. 查找推荐产品对 (Find Product Recommendation Pairs)](https://leetcode.cn/problems/find-product-recommendation-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-product-recommendation-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-product-recommendation-pairs/description/) | 源码：[SQL](./3521%20Find%20Product%20Recommendation%20Pairs.sql)

## 题目描述

<p>表：<code>ProductPurchases</code></p>

<pre>
+-------------+------+
| Column Name | Type | 
+-------------+------+
| user_id     | int  |
| product_id  | int  |
| quantity    | int  |
+-------------+------+
(user_id, product_id) 是这张表的唯一主键。
每一行代表用户以特定数量购买的产品。
</pre>

<p>表：<code>ProductInfo</code></p>

<pre>
+-------------+---------+
| Column Name | Type    | 
+-------------+---------+
| product_id  | int     |
| category    | varchar |
| price       | decimal |
+-------------+---------+
product_id 是这张表的唯一主键。
每一行表示一个产品的类别和价格。
</pre>

<p>亚马逊希望根据 <strong>共同购买模式</strong> 实现 “<strong>购买此商品的用户还购买了...</strong>” 功能。编写一个解决方案以实现：</p>

<ol>
	<li>识别 <strong>被同一客户一起频繁购买的</strong> <strong>不同</strong> 产品对（其中&nbsp;<code>product1_id</code> &lt; <code>product2_id</code>）</li>
	<li>对于 <strong>每个产品对</strong>，确定有多少客户购买了这两种产品</li>
</ol>

<p>如果 <strong>至少有</strong> <code>3</code> <strong>位不同的</strong> 客户同时购买了这两种产品，则认为该&nbsp;<strong>产品对&nbsp;</strong>适合推荐。</p>

<p>返回结果表以<em>&nbsp;</em><strong>customer_count</strong>&nbsp; <strong>降序&nbsp;</strong>排序，并且为了避免排序持平，以&nbsp;<code>product1_id</code><em> </em><strong>升序&nbsp;</strong>排序，并以<em>&nbsp;</em><code>product2_id</code><em> </em><strong>升序 </strong>排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>ProductPurchases 表：</p>

<pre class="example-io">
+---------+------------+----------+
| user_id | product_id | quantity |
+---------+------------+----------+
| 1       | 101        | 2        |
| 1       | 102        | 1        |
| 1       | 103        | 3        |
| 2       | 101        | 1        |
| 2       | 102        | 5        |
| 2       | 104        | 1        |
| 3       | 101        | 2        |
| 3       | 103        | 1        |
| 3       | 105        | 4        |
| 4       | 101        | 1        |
| 4       | 102        | 1        |
| 4       | 103        | 2        |
| 4       | 104        | 3        |
| 5       | 102        | 2        |
| 5       | 104        | 1        |
+---------+------------+----------+
</pre>

<p>ProductInfo 表：</p>

<pre class="example-io">
+------------+-------------+-------+
| product_id | category    | price |
+------------+-------------+-------+
| 101        | Electronics | 100   |
| 102        | Books       | 20    |
| 103        | Clothing    | 35    |
| 104        | Kitchen     | 50    |
| 105        | Sports      | 75    |
+------------+-------------+-------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-------------+-------------+-------------------+-------------------+----------------+
| product1_id | product2_id | product1_category | product2_category | customer_count |
+-------------+-------------+-------------------+-------------------+----------------+
| 101         | 102         | Electronics       | Books             | 3              |
| 101         | 103         | Electronics       | Clothing          | 3              |
| 102         | 104         | Books             | Kitchen           | 3              |
+-------------+-------------+-------------------+-------------------+----------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>产品对 (101, 102)：</strong>
    <ul>
    	<li>被用户 1，2 和 4 购买（3 个消费者）</li>
    	<li>产品 101 属于电子商品类别</li>
    	<li>产品 102 属于图书类别</li>
    </ul>
    </li>
    <li><strong>产品对 (101, 103)：</strong>
    <ul>
    	<li>被用户 1，3 和 4 购买（3 个消费者）</li>
    	<li>产品 101 属于电子商品类别</li>
    	<li>产品 103 属于服装类别</li>
    </ul>
    </li>
    <li><strong>产品对 (102, 104)：</strong>
    <ul>
    	<li>被用户 2，4 和 5 购买（3 个消费者）</li>
    	<li>产品 102 属于图书类别</li>
    	<li>产品 104 属于厨房用品类别</li>
    </ul>
    </li>
</ul>

<p>结果以 customer_count 降序排序。对于有相同&nbsp;customer_count 的产品对，将它们以&nbsp;product1_id 升序排序，然后以 product2_id 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需统计同时购买两件不同商品的用户数，并筛出至少三位用户的商品对。将用户—商品去重后自连接，得到同一用户下的有序商品对。
>
> 再按商品对聚合用户数，连接类别表并按题目要求排序。等值连接加分组即可，无需逐用户三重循环。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need product pairs bought together by at least three users. Deduplicate user–product rows and self-join on $\textit{user\_id}$ to form ordered pairs.
>
> Aggregate distinct users per pair, join category information, and sort as required. An equi-join plus grouping replaces a triple nested loop.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 ProductPurchases 与 ProductInfo"]) --> A["按 product_id 内连接获取用户商品与类别"]
    A --> B["同一 user_id 自连接且 p1 小于 p2 配对"]
    B --> C["按商品对与对应类别分组聚合"]
    C --> D["用 HAVING 筛出用户数 ≥ 3 的记录"]
    D --> E["按客户数降序及商品 ID 升序排序"]
    E --> Z(["输出推荐产品对结果集"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3521 Find Product Recommendation Pairs.sql](./3521%20Find%20Product%20Recommendation%20Pairs.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-product-recommendation-pairs/description/

# Time:  O(n^2 * logn)
# Space: O(n^2)

WITH purchase_info_cte AS (
    SELECT p.user_id, p.product_id, i.category
    FROM ProductPurchases p INNER JOIN ProductInfo i ON p.product_id = i.product_id
)

SELECT a.product_id AS product1_id,
       b.product_id AS product2_id,
       a.category AS product1_category,
       b.category AS product2_category,
       COUNT(*) AS customer_count
FROM purchase_info_cte a
INNER JOIN purchase_info_cte b ON a.user_id = b.user_id AND a.product_id < b.product_id
GROUP BY 1, 2
HAVING COUNT(*) >= 3
ORDER BY 5 DESC, 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3521](https://leetcode.cn/problems/find-product-recommendation-pairs/description/) · [LeetCode #3521](https://leetcode.com/problems/find-product-recommendation-pairs/description/)。
