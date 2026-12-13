# [3626. 查找库存不平衡的店铺 (Find Stores with Inventory Imbalance)](https://leetcode.cn/problems/find-stores-with-inventory-imbalance/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-stores-with-inventory-imbalance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-stores-with-inventory-imbalance/description/) | 源码：[SQL](./3626%20Find%20Stores%20with%20Inventory%20Imbalance.sql)

## 题目描述

<p>表：<code>stores</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| store_id    | int     |
| store_name  | varchar |
| location    | varchar |
+-------------+---------+
store_id 是这张表的唯一主键。
每一行包含有关商店及其位置的信息。
</pre>

<p>表：<code>inventory</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| inventory_id| int     |
| store_id    | int     |
| product_name| varchar |
| quantity    | int     |
| price       | decimal |
+-------------+---------+
inventory_id 是这张表的唯一主键。
每一行代表特定商店中某一特定产品的库存情况。
</pre>

<p>编写一个解决方案来查找库存不平衡的商店 - 即最贵商品的库存比最便宜商品少的商店。</p>

<ul>
	<li>对于每个商店，识别 <strong>最贵的商品</strong>（最高价格）及其数量，如果有多个最贵的商品则选取数量最多的一个。</li>
	<li>对于每个商店，识别 <strong>最便宜的商品</strong>（最低价格）及其数量，如果有多个最便宜的物品则选取数量最多的一个。</li>
	<li>如果最贵商品的数量 <strong>少于</strong> 最便宜商品的数量，则商店存在库存不平衡。</li>
	<li>按（最便宜商品的数量/最贵商品的数量）计算 <strong>不平衡比</strong>。</li>
	<li>不平衡比&nbsp;<strong>舍入到 2 位</strong>&nbsp;小数</li>
	<li>结果只包含&nbsp;<strong>至少有</strong><strong> </strong><code>3</code>&nbsp;<strong>个不同商品</strong> 的店铺</li>
</ul>

<p>返回结果表以不平衡比率降序排列，然后按商店名称升序排列。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>stores 表：</p>

<pre class="example-io">
+----------+----------------+-------------+
| store_id | store_name     | location    |
+----------+----------------+-------------+
| 1        | Downtown Tech  | New York    |
| 2        | Suburb Mall    | Chicago     |
| 3        | City Center    | Los Angeles |
| 4        | Corner Shop    | Miami       |
| 5        | Plaza Store    | Seattle     |
+----------+----------------+-------------+
</pre>

<p>inventory 表：</p>

<pre class="example-io">
+--------------+----------+--------------+----------+--------+
| inventory_id | store_id | product_name | quantity | price  |
+--------------+----------+--------------+----------+--------+
| 1            | 1        | Laptop       | 5        | 999.99 |
| 2            | 1        | Mouse        | 50       | 19.99  |
| 3            | 1        | Keyboard     | 25       | 79.99  |
| 4            | 1        | Monitor      | 15       | 299.99 |
| 5            | 2        | Phone        | 3        | 699.99 |
| 6            | 2        | Charger      | 100      | 25.99  |
| 7            | 2        | Case         | 75       | 15.99  |
| 8            | 2        | Headphones   | 20       | 149.99 |
| 9            | 3        | Tablet       | 2        | 499.99 |
| 10           | 3        | Stylus       | 80       | 29.99  |
| 11           | 3        | Cover        | 60       | 39.99  |
| 12           | 4        | Watch        | 10       | 299.99 |
| 13           | 4        | Band         | 25       | 49.99  |
| 14           | 5        | Camera       | 8        | 599.99 |
| 15           | 5        | Lens         | 12       | 199.99 |
+--------------+----------+--------------+----------+--------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+----------+----------------+-------------+------------------+--------------------+------------------+
| store_id | store_name     | location    | most_exp_product | cheapest_product   | imbalance_ratio  |
+----------+----------------+-------------+------------------+--------------------+------------------+
| 3        | City Center    | Los Angeles | Tablet           | Stylus             | 40.00            |
| 2        | Suburb Mall    | Chicago     | Phone            | Case               | 25.00            |
| 1        | Downtown Tech  | New York    | Laptop           | Mouse              | 10.00            |
+----------+----------------+-------------+------------------+--------------------+------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>Downtown Tech (store_id = 1)：</strong>
    <ul>
    	<li>最贵的商品：笔记本（$999.99）数量为 5</li>
    	<li>最便宜的商品：鼠标（$19.99）数量为 50</li>
    	<li>库存不平衡：5 &lt; 50（贵的商品的库存更少）</li>
    	<li>不平衡比：50 / 5 = 10.00</li>
    	<li>有 4&nbsp;件商品（≥ 3），所以满足要求</li>
    </ul>
    </li>
    <li><strong>Suburb Mall (store_id = 2)：</strong>
    <ul>
    	<li>最贵的商品：手机（$699.99）数量为 3</li>
    	<li>最便宜的商品：保护壳（$15.99）数量为75</li>
    	<li>库存不平衡：3 &lt; 75（贵的商品的库存更少）</li>
    	<li>不平衡比：75 / 3 = 25.00</li>
    	<li>有 4&nbsp;件商品（≥ 3），所以满足要求</li>
    </ul>
    </li>
    <li><strong>City Center (store_id = 3)：</strong>
    <ul>
    	<li>最贵的商品：平板电脑（$499.99）数量为 2</li>
    	<li>最便宜的商品：触控笔（$29.99）数量为 80</li>
    	<li>不平衡比：2 &lt; 80（贵的商品的库存更少）</li>
    	<li>不平衡比：80 / 2 = 40.00</li>
    	<li>有 3 件商品（≥ 3），所以满足要求</li>
    </ul>
    </li>
    <li><strong>未包含的商店：</strong>
    <ul>
    	<li>Corner Shop（store_id = 4）：只有两件商品（手表，手环）- 不满足最少 3 件商品的要求</li>
    	<li>Plaza Store（store_id = 5）：只有两件商品（相机，镜头）- 不满足最少 3 件商品的要求</li>
    </ul>
    </li>
</ul>

<p>结果表按不平衡比降序排序，然后以商店名升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：窗口函数 + 连接

> **思考**
>
> 不平衡定义为：商品种类不少于 $3$，且最贵商品的库存严格少于最便宜商品。逐店手工比较价格会在并列时丢失「数量较大者优先」的规则。
>
> 先筛出种类足够的商店。对库存按 $(\textit{store\_id},\textit{price},\textit{quantity})$ 排序后取每店第一条，分别得到最贵与最便宜商品；并列时数量降序保证选取唯一。
>
> 连接两张结果，保留最贵库存小于最便宜库存的商店，比率四舍五入到两位，再与商店表连接并按比率、店名排序。

我们可以使用窗口函数来计算每个商店的最贵和最便宜商品，并且使用连接来筛选出库存不平衡的商店。具体步骤如下：

1. **计算每个商店的最贵商品**：使用 `RANK()` 窗口函数按价格降序排列，并在数量相同的情况下按数量降序排列，选取排名第一的商品。
2. **计算每个商店的最便宜商品**：使用 `RANK()` 窗口函数按价格升序排列，并在数量相同的情况下按数量降序排列，选取排名第一的商品。
3. **筛选至少有 3 个不同商品的商店**：使用 `COUNT()` 窗口函数来统计每个商店的商品数量，并筛选出数量大于等于 3 的商店。
4. **连接最贵和最便宜商品**：将最贵商品和最便宜商品的结果进行连接，确保最贵商品的数量小于最便宜商品的数量。
5. **计算不平衡比**：计算最便宜商品数量与最贵商品数量的比率，并将其舍入到两位小数。
6. **连接商店信息**：将结果与商店信息表进行连接，以获取商店名称和位置。
7. **排序结果**：按不平衡比降序排列，然后按商店名称升序排列。

## Solution Explanation (English)

### Solution 1: Window Functions + Joins

> **Thinking**
>
> Imbalance means a store has at least three products and the most expensive item's stock is strictly below the cheapest item's. A manual per-store scan easily mishandles ties on price.
>
> Keep stores with enough distinct products. Sort inventory by $(\textit{store\_id},\textit{price},\textit{quantity})$ and take the first row per store in each direction; quantity descending breaks price ties uniquely.
>
> Join the two frames, keep rows whose expensive quantity is smaller, round the ratio to two decimals, join store metadata, and sort by ratio then name.

We can use window functions to calculate the most expensive and cheapest products for each store, and use joins to filter out stores with inventory imbalance. The specific steps are as follows:

1. **Calculate the most expensive product for each store**: Use the `RANK()` window function to sort by price in descending order, and in case of the same price, sort by quantity in descending order, selecting the product ranked first.
2. **Calculate the cheapest product for each store**: Use the `RANK()` window function to sort by price in ascending order, and in case of the same price, sort by quantity in descending order, selecting the product ranked first.
3. **Filter stores with at least 3 different products**: Use the `COUNT()` window function to count the number of products for each store, and filter out stores with a count greater than or equal to 3.
4. **Join most expensive and cheapest products**: Join the results of the most expensive and cheapest products, ensuring that the quantity of the most expensive product is less than the quantity of the cheapest product.
5. **Calculate imbalance ratio**: Calculate the ratio of the cheapest product quantity to the most expensive product quantity, and round it to two decimal places.
6. **Join store information**: Join the results with the store information table to get store names and locations.
7. **Sort results**: Sort by imbalance ratio in descending order, then by store name in ascending order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 inventory 与 stores 表"]) --> A["窗口函数按店铺分别对价格降序/升序排名并统计品数"]
    A --> B["过滤商品种类数 ≥ 3 的店铺"]
    B --> C["连接出最贵商品 P1 与最便宜商品 P2"]
    C --> D["筛选 P1.quantity 小于 P2.quantity 并计算库存比率"]
    D --> E["连接 stores 获取店名"]
    E --> Z(["按比率降序、店名升序返回"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3626 Find Stores with Inventory Imbalance.sql](./3626%20Find%20Stores%20with%20Inventory%20Imbalance.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-stores-with-inventory-imbalance/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            store_id,
            product_name,
            quantity,
            RANK() OVER (
                PARTITION BY store_id
                ORDER BY price DESC, quantity DESC
            ) rk1,
            RANK() OVER (
                PARTITION BY store_id
                ORDER BY price, quantity DESC
            ) rk2,
            COUNT(1) OVER (PARTITION BY store_id) cnt
        FROM inventory
    ),
    P1 AS (
        SELECT *
        FROM T
        WHERE rk1 = 1 AND cnt >= 3
    ),
    P2 AS (
        SELECT *
        FROM T
        WHERE rk2 = 1
    )
SELECT
    s.store_id store_id,
    store_name,
    location,
    p1.product_name most_exp_product,
    p2.product_name cheapest_product,
    ROUND(p2.quantity / p1.quantity, 2) imbalance_ratio
FROM P1 p1
JOIN P2 p2 ON p1.store_id = p2.store_id AND p1.quantity < p2.quantity
JOIN stores s ON p1.store_id = s.store_id
ORDER BY imbalance_ratio DESC, store_name;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3626](https://leetcode.cn/problems/find-stores-with-inventory-imbalance/description/) · [LeetCode #3626](https://leetcode.com/problems/find-stores-with-inventory-imbalance/description/)。
