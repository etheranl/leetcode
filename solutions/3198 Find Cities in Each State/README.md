# [3198. 查找每个州的城市 (Find Cities in Each State) 🔒](https://leetcode.cn/problems/find-cities-in-each-state/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-cities-in-each-state/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-cities-in-each-state/description/) | 源码：[SQL](./3198%20Find%20Cities%20in%20Each%20State.sql)

## 题目描述

<p>表：<code>cities</code></p>

<pre>
+-------------+---------+
| Column Name | Type    | 
+-------------+---------+
| state       | varchar |
| city        | varchar |
+-------------+---------+
(state, city) 是这张表的主键（有不同值的列的组合）。
这张表的每一行包含州名和其中的城市名。
</pre>

<p>编写一个解决方案来 <strong>查找每个州的所有城市</strong>，并将它们组合成 <strong>一个逗号分隔</strong> 的字符串。</p>

<p>返回结果表以&nbsp;<code>state</code> <strong>升序&nbsp;</strong>排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>cities 表：</p>

<pre class="example-io">
+-------------+---------------+
| state       | city          |
+-------------+---------------+
| California  | Los Angeles   |
| California  | San Francisco |
| California  | San Diego     |
| Texas       | Houston       |
| Texas       | Austin        |
| Texas       | Dallas        |
| New York    | New York City |
| New York    | Buffalo       |
| New York    | Rochester     |
+-------------+---------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+-------------+---------------------------------------+
| state       | cities                                |
+-------------+---------------------------------------+
| California  | Los Angeles, San Diego, San Francisco |
| New York    | Buffalo, New York City, Rochester     |
| Texas       | Austin, Dallas, Houston               |
+-------------+---------------------------------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>California：</strong>所有城市 ("Los Angeles", "San Diego", "San Francisco") 以逗号分隔的字符串列出。</li>
	<li><strong>New York：</strong>所有城市 ("Buffalo", "New York City", "Rochester") 以逗号分隔的字符串列出。</li>
	<li><strong>Texas：</strong>所有城市 ("Austin", "Dallas", "Houston") 以逗号分隔的字符串列出。</li>
</ul>

<p><b>注意：</b>输出表以州名升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：分组聚合

> **思考**
>
> 按州列出城市名，字典序并以逗号空格连接。分组后在组内排序再拼接是标准聚合。
>
> SQL 用 `GROUP_CONCAT(... ORDER BY city)`；pandas 则 `groupby` 后对城市列 `sorted` 再 `join`。
>
> 输出列命名为 $\textit{state}$ 与 $\textit{cities}$。每个州一行。

我们可以先按照 $\textit{state}$ 字段进行分组，然后对每个分组内的 `city` 字段进行排序，最后使用 `GROUP_CONCAT` 函数将排序后的城市名连接成一个逗号分隔的字符串。

## Solution Explanation (English)

### Solution 1: Grouping and Aggregation

> **Thinking**
>
> Cities of each state must be listed in dictionary order, joined by comma-space. That is a grouped aggregate with an inner sort.
>
> SQL uses `GROUP_CONCAT(... ORDER BY city)`; pandas `groupby`s and `join`s a `sorted` city series.
>
> Name the columns $\textit{state}$ and $\textit{cities}$, one row per state.

We can first group by the $\textit{state}$ field, then sort the `city` field within each group, and finally use the `GROUP_CONCAT` function to concatenate the sorted city names into a comma-separated string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 cities 表"]) --> A["按 state 字段进行分组"]
    A --> B["组内对 city 按字母序排序"]
    B --> C["用 GROUP_CONCAT 以逗号空格拼接城市名"]
    C --> D["按 state 升序排序"]
    D --> Z(["输出 state 与 cities"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3198 Find Cities in Each State.sql](./3198%20Find%20Cities%20in%20Each%20State.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-cities-in-each-state/description/

# Write your MySQL query statement below
SELECT
    state,
    GROUP_CONCAT(city ORDER BY city SEPARATOR ', ') cities
FROM cities
GROUP BY 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3198](https://leetcode.cn/problems/find-cities-in-each-state/description/) · [LeetCode #3198](https://leetcode.com/problems/find-cities-in-each-state/description/)。
