# [2377. 整理奥运表 (Sort the Olympic Table) 🔒](https://leetcode.cn/problems/sort-the-olympic-table/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-the-olympic-table/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-the-olympic-table/description/) | 源码：[SQL](./2377%20Sort%20the%20Olympic%20Table.sql)

## 题目描述

<p>表: <code>Olympic</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| country       | varchar |
| gold_medals   | int     |
| silver_medals | int     |
| bronze_medals | int     |
+---------------+---------+
在 SQL 中，country 是该表的主键。
该表中的每一行都显示了一个国家的名称以及它在奥运会上获得的金、银、铜牌的数量。
</pre>

<p>&nbsp;</p>

<p>奥运名次表的排序规则如下:</p>

<ul>
	<li>金牌越多的国家排名第一。</li>
	<li>如果金牌数持平，银牌多的国家排名第一。</li>
	<li>如果银牌数量持平，铜牌数量最多的国家排名第一。</li>
	<li>如果铜牌中出现并列，那么并列的国家将按照字典的升序进行排序。</li>
</ul>

<p>写一个解决方案对奥运表进行排序</p>

<p>返回结果格式示例如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Olympic 表:
+-------------+-------------+---------------+---------------+
| country     | gold_medals | silver_medals | bronze_medals |
+-------------+-------------+---------------+---------------+
| China       | 10          | 10            | 20            |
| South Sudan | 0           | 0             | 1             |
| USA         | 10          | 10            | 20            |
| Israel      | 2           | 2             | 3             |
| Egypt       | 2           | 2             | 2             |
+-------------+-------------+---------------+---------------+
<strong>输出:</strong> 
+-------------+-------------+---------------+---------------+
| country     | gold_medals | silver_medals | bronze_medals |
+-------------+-------------+---------------+---------------+
| China       | 10          | 10            | 20            |
| USA         | 10          | 10            | 20            |
| Israel      | 2           | 2             | 3             |
| Egypt       | 2           | 2             | 2             |
| South Sudan | 0           | 0             | 1             |
+-------------+-------------+---------------+---------------+
<strong>解释:</strong> 
（当奖牌数相同时）中国与美国的排名先后依据两国名称的字母顺序决定。由于“China”在字母顺序上排在“USA”之前，因此中国位列在前。
以色列排在埃及之前，因为它的铜牌更多。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 奖牌榜按金、银、铜降序，国家名升序。无需额外计算，排序键与列顺序一致。
>
> $\textit{ORDER BY}$ 第 $2,3,4$ 列降序、第 $1$ 列升序即可输出整表。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The table is ordered by gold, silver, bronze descending, then country ascending. No extra aggregates are required.
>
> $\textit{ORDER BY}$ columns $2,3,4$ descending and column $1$ ascending prints the whole table.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Olympic 表"]) --> A["设定排序键: 金牌数降序 (第 2 列 DESC)"]
    A --> B["次级排序: 银牌降序, 铜牌降序 (第 3, 4 列 DESC)"]
    B --> C["最后按国家名升序 (第 1 列 ASC) 打破平局"]
    C --> Z(["输出排序后的奥运奖牌榜"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2377 Sort the Olympic Table.sql](./2377%20Sort%20the%20Olympic%20Table.sql)

```sql
-- @desc see:https://leetcode.com/problems/sort-the-olympic-table/description/

# Write your MySQL query statement below
SELECT *
FROM Olympic
ORDER BY 2 DESC, 3 DESC, 4 DESC, 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2377](https://leetcode.cn/problems/sort-the-olympic-table/description/) · [LeetCode #2377](https://leetcode.com/problems/sort-the-olympic-table/description/)。
