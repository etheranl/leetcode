# [3328. 查找每个州的城市 II (Find Cities in Each State II) 🔒](https://leetcode.cn/problems/find-cities-in-each-state-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-cities-in-each-state-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-cities-in-each-state-ii/description/) | 源码：[SQL](./3328%20Find%20Cities%20in%20Each%20State%20II.sql)

## 题目描述

<p>表：<code>cities</code></p>

<pre>
+-------------+---------+
| Column Name | Type    | 
+-------------+---------+
| state       | varchar |
| city        | varchar |
+-------------+---------+
(state, city) 是这张表中值互不相同的列的组合。
这张表的每一行包含州名和其中的城市名。
</pre>

<p>编写一个解决方案来找到 <strong>每个州</strong>&nbsp;中的 <strong>所有城市</strong>&nbsp;并且根据下列条件分析它们：</p>

<ul>
	<li>用 <b>逗号分隔</b>&nbsp;字符串组合每一个州的所有城市。</li>
	<li>只显示有 <strong>至少</strong>&nbsp;<code>3</code>&nbsp;个城市的州。</li>
	<li>只显示&nbsp;<strong>至少有一个城市</strong>&nbsp;以与 <strong>州名相同字母开头</strong>&nbsp;的州。</li>
</ul>

<p>返回结果表以字母匹配城市的数量 <strong>降序</strong> 排序，然后按州名称 <strong>升序</strong> 排序的结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>cities 表：</p>

<pre class="example-io">
+--------------+---------------+
| state        | city          |
+--------------+---------------+
| New York     | New York City |
| New York     | Newark        |
| New York     | Buffalo       |
| New York     | Rochester     |
| California   | San Francisco |
| California   | Sacramento    |
| California   | San Diego     |
| California   | Los Angeles   |
| Texas        | Tyler         |
| Texas        | Temple        |
| Texas        | Taylor        |
| Texas        | Dallas        |
| Pennsylvania | Philadelphia  |
| Pennsylvania | Pittsburgh    |
| Pennsylvania | Pottstown     |
+--------------+---------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-------------+-------------------------------------------+-----------------------+
| state       | cities                                    | matching_letter_count |
+-------------+-------------------------------------------+-----------------------+
| Pennsylvania| Philadelphia, Pittsburgh, Pottstown       | 3                     |
| Texas       | Dallas, Taylor, Temple, Tyler             | 3                     |
| New York    | Buffalo, Newark, New York City, Rochester | 2                     |
+-------------+-------------------------------------------+-----------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>Pennsylvania</strong>:
    <ul>
    	<li>有 3 个城市（符合最低条件）</li>
    	<li>所有的 3 个城市都以 'P' 开头（与州相同）</li>
    	<li>matching_letter_count = 3</li>
    </ul>
    </li>
    <li><strong>Texas</strong>:
    <ul>
    	<li>有 4 个城市（符合最低条件）</li>
    	<li>3 个城市 (Taylor, Temple, Tyler) 以 'T' 开头（与州相同）</li>
    	<li>matching_letter_count = 3</li>
    </ul>
    </li>
    <li><strong>New York</strong>:
    <ul>
    	<li>有 4 个城市（符合最低条件）</li>
    	<li>2 个城市 (Newark, New York City) 以 'N' 开头（与州相同）</li>
    	<li>matching_letter_count = 2</li>
    </ul>
    </li>
    <li><strong>California</strong> 没有包含在输出表，因为：
    <ul>
    	<li>尽管它有 4 个城市（符合最低条件）</li>
    	<li>没有城市以 'C' 开头（不符合字母匹配条件）</li>
    </ul>
    </li>
</ul>

<p><strong>注意：</strong></p>

<ul>
	<li>结果以 matching_letter_count 降序排序。</li>
	<li>当 matching_letter_count 持平（Texas 和 New York 都为 2），按州名字母序排序。</li>
	<li>每一行的城市也以字母序排序。</li>
</ul>
</div>

## 解题思路（中文）

### 方法一：分组聚合 + 过滤

> **思考**
>
> 需要按州汇总城市名，并统计「城市名首字母与州名相同」的个数，再筛出城市数不少于 $3$ 且匹配数大于 $0$ 的州。
>
> 这些指标都是分组聚合量：排序拼接、布尔求和、计数。先算匹配标记再 $\textit{groupby}$ 即可一次得到。
>
> 过滤后按匹配数降序、州名升序排列，并去掉仅用于筛选的城市计数字段。

我们可以将 `cities` 表按照 `state` 字段进行分组聚合，然后对每个分组进行过滤，筛选出满足条件的分组。

## Solution Explanation (English)

### Solution 1: Group Aggregation + Filtering

> **Thinking**
>
> We must list cities per state, count how many city names share the state's initial, and keep states with at least three cities and a positive match count.
>
> Those figures are group aggregates: a sorted join, a boolean sum, and a count. A match flag plus $\textit{groupby}$ computes them in one pass.
>
> After the filter we sort by match count descending and state name ascending, and drop the helper city-count column.

We can group the `cities` table by the `state` field, then apply filtering on each group to retain only the groups that meet the specified conditions.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 cities 表"]) --> A["按 state 字段分组聚合"]
    A --> B["GROUP_CONCAT 按城市名升序拼接为逗号分隔列表"]
    B --> C["统计首字母与州名首字母相同的城市数 matching_letter_count"]
    C --> D["HAVING 过滤城市总数 ≥ 3 且匹配数 大于 0"]
    D --> Z(["按匹配数降序、state 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3328 Find Cities in Each State II.sql](./3328%20Find%20Cities%20in%20Each%20State%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-cities-in-each-state-ii/description/

# Write your MySQL query statement below
SELECT
    state,
    GROUP_CONCAT(city ORDER BY city SEPARATOR ', ') AS cities,
    COUNT(
        CASE
            WHEN LEFT(city, 1) = LEFT(state, 1) THEN 1
        END
    ) AS matching_letter_count
FROM cities
GROUP BY 1
HAVING COUNT(city) >= 3 AND matching_letter_count > 0
ORDER BY 3 DESC, 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3328](https://leetcode.cn/problems/find-cities-in-each-state-ii/description/) · [LeetCode #3328](https://leetcode.com/problems/find-cities-in-each-state-ii/description/)。
