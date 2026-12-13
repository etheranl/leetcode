# [595. 大的国家 (Big Countries)](https://leetcode.cn/problems/big-countries/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/big-countries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/big-countries/description/) | 源码：[SQL](./595%20Big%20Countries.sql)

## 题目描述

<p><code>World</code> 表：</p>

<div class="top-view__1vxA">
<div class="original__bRMd">
<div>
<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| name        | varchar |
| continent   | varchar |
| area        | int     |
| population  | int     |
| gdp         | bigint  |
+-------------+---------+
<code>name</code> 是该表的主键（具有唯一值的列）。
这张表的每一行提供：国家名称、所属大陆、面积、人口和 GDP 值。
</pre>

<p>&nbsp;</p>

<p>如果一个国家满足下述两个条件之一，则认为该国是 <strong>大国</strong> ：</p>

<ul>
	<li>面积至少为 300 万平方公里（即，<code>3000000 km<sup>2</sup></code>），或者</li>
	<li>人口至少为 2500 万（即 <code>25000000</code>）</li>
</ul>

<p>编写解决方案找出&nbsp;<strong>大国</strong> 的国家名称、人口和面积。</p>

<p>按 <strong>任意顺序</strong> 返回结果表。</p>

<p>返回结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<pre>
<strong>输入：</strong>
World 表：
+-------------+-----------+---------+------------+--------------+
| name        | continent | area    | population | gdp          |
+-------------+-----------+---------+------------+--------------+
| Afghanistan | Asia      | 652230  | 25500100   | 20343000000  |
| Albania     | Europe    | 28748   | 2831741    | 12960000000  |
| Algeria     | Africa    | 2381741 | 37100000   | 188681000000 |
| Andorra     | Europe    | 468     | 78115      | 3712000000   |
| Angola      | Africa    | 1246700 | 20609294   | 100990000000 |
+-------------+-----------+---------+------------+--------------+
<strong>输出：</strong>
+-------------+------------+---------+
| name        | population | area    |
+-------------+------------+---------+
| Afghanistan | 25500100   | 652230  |
| Algeria     | 37100000   | 2381741 |
+-------------+------------+---------+
</pre>
</div>
</div>
</div>

## 解题思路（中文）

### 方法一：使用 WHERE + OR

> **思考**
>
> 大国定义为面积或人口达到阈值。一行过滤即可。
>
> `WHERE area >= 3000000 OR population >= 25000000` 选出符合任一条件的国家。两谓词用或连接，避免漏掉只满足一侧的行。

我们可以使用 `WHERE` + `OR` 查询出所有符合条件的国家。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A big country meets an area or a population threshold. One filter is enough.
>
> `WHERE area >= 3000000 OR population >= 25000000` keeps a row that satisfies either predicate. Disjunction avoids dropping one-sided matches.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["World 表"]) --> A["扫描国家 area 与 population"]
    A --> B{"area ≥ 3000000 或 population ≥ 25000000?"}
    B -->|"是"| C["保留该国家记录"]
    C --> Z(["输出大国 name, population, area"])
```

## 代码实现 / Implementation

### SQL

> 源码：[595 Big Countries.sql](./595%20Big%20Countries.sql)

```sql
-- @desc see:https://leetcode.com/problems/big-countries/description/

# Write your MySQL query statement below
SELECT name, population, area
FROM World
WHERE area >= 3000000 OR population >= 25000000;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #595](https://leetcode.cn/problems/big-countries/description/) · [LeetCode #595](https://leetcode.com/problems/big-countries/description/)。
