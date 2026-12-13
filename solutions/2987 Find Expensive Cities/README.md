# [2987. 寻找房价最贵的城市 (Find Expensive Cities) 🔒](https://leetcode.cn/problems/find-expensive-cities/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-expensive-cities/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-expensive-cities/description/) | 源码：[SQL](./2987%20Find%20Expensive%20Cities.sql)

## 题目描述

<p>表：&nbsp;<code>Listings</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| listing_id  | int     |
| city        | varchar |
| price       | int     |
+-------------+---------+
listing_id 是这张表具有唯一值的列。
这张表包括 listing_id, city,和 price。
</pre>

<p>编写一个解决方案，查找 <strong>房价平均值</strong> 超过 <strong>全国</strong> 平均房价的 <strong>城市</strong>。</p>

<p>返回 <em>按&nbsp;</em><code>city</code><em> </em><em><strong>升序</strong> 排序的结果表。</em></p>

<p>结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b>
Listings table:
+------------+--------------+---------+
| listing_id | city         | price   | 
+------------+--------------+---------+
| 113        | LosAngeles   | 7560386 | 
| 136        | SanFrancisco | 2380268 |     
| 92         | Chicago      | 9833209 | 
| 60         | Chicago      | 5147582 | 
| 8          | Chicago      | 5274441 |  
| 79         | SanFrancisco | 8372065 | 
| 37         | Chicago      | 7939595 | 
| 53         | LosAngeles   | 4965123 | 
| 178        | SanFrancisco | 999207  | 
| 51         | NewYork      | 5951718 | 
| 121        | NewYork      | 2893760 | 
+------------+--------------+---------+
<b>输出</b>
+------------+
| city       | 
+------------+
| Chicago    | 
| LosAngeles |  
+------------+
<b>解释</b>
全国平均房价为 $6,122,059.45。在列出的城市中：
- Chicago 的平均价格为 $7,048,706.75
- Los Angeles 的平均价格为 $6,277,754.5
- San Francisco 的平均价格为 $3,900,513.33
- New York 的平均价格为 $4,422,739
只有 Chicago 和 Los Angeles 的平均房价超过了全国平均水平。因此，这两个城市包含在输出表中。输出表按城市名称升序排序。
</pre>

## 解题思路（中文）

### 方法一：分组聚合 + 子查询

> **思考**
>
> 城市均价高于全国均价。按 $\textit{city}$ 分组后 $\textit{HAVING AVG}(\textit{price})$ 与标量子查询 $\textit{AVG}(\textit{price})$ 比较，后者对全表只算一次。
>
> 结果按城市名排序。

我们将 `Listings` 表按照 $\textit{city}$ 分组，然后计算每个城市的平均房价，最后筛选出平均房价大于全国平均房价的城市即可。

## Solution Explanation (English)

### Solution 1: Grouping Aggregation + Subquery

> **Thinking**
>
> A city qualifies when its average price exceeds the national average. Group by $\textit{city}$ and compare $\textit{HAVING AVG}(\textit{price})$ with a scalar subquery $\textit{AVG}(\textit{price})$ computed once on the whole table.
>
> Sort by city name.

We group the `Listings` table by $\textit{city}$, then calculate the average house price for each city, and finally filter out the cities where the average house price is greater than the national average house price.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Listings 房源表"]) --> A["标量子查询计算全国平均房价 AVG(price)"]
    A --> B["主查询按 city 分组计算城市均价"]
    B --> C["HAVING 子句筛选城市均价 大于 全国均价"]
    C --> D["按 city 升序排序"]
    D --> Z(["输出房价最贵城市列表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2987 Find Expensive Cities.sql](./2987%20Find%20Expensive%20Cities.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-expensive-cities/description/

# Write your MySQL query statement below
SELECT city
FROM Listings
GROUP BY city
HAVING AVG(price) > (SELECT AVG(price) FROM Listings)
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2987](https://leetcode.cn/problems/find-expensive-cities/description/) · [LeetCode #2987](https://leetcode.com/problems/find-expensive-cities/description/)。
