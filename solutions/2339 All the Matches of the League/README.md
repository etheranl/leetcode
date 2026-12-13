# [2339. 联赛的所有比赛 (All the Matches of the League) 🔒](https://leetcode.cn/problems/all-the-matches-of-the-league/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/all-the-matches-of-the-league/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-the-matches-of-the-league/description/) | 源码：[SQL](./2339%20All%20the%20Matches%20of%20the%20League.sql)

## 题目描述

<p>表: <code>Teams</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| team_name   | varchar |
+-------------+---------+
team_name 是该表中具有唯一值的列。
此表的每一行都显示了团队的名称。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，获取联赛中所有比赛。每两支球队进行两场比赛，其中一支球队是主队&nbsp;<code>home_team</code>&nbsp;，另一支是客场队&nbsp;<code>away_team</code>。<br />
按 <strong>任意顺序</strong> 返回结果表。<br />
返回结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Teams 表:
+-------------+
| team_name   |
+-------------+
| Leetcode FC |
| Ahly SC     |
| Real Madrid |
+-------------+
<strong>输出:</strong> 
+-------------+-------------+
| home_team   | away_team   |
+-------------+-------------+
| Real Madrid | Leetcode FC |
| Real Madrid | Ahly SC     |
| Leetcode FC | Real Madrid |
| Leetcode FC | Ahly SC     |
| Ahly SC     | Real Madrid |
| Ahly SC     | Leetcode FC |
+-------------+-------------+
<strong>解释:</strong> 该联赛的所有比赛都列在表格中。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 联赛需要所有主客场不同的对阵。球队表自联结，排除同名即可列出全部有序对。
>
> $\textit{t1}$ 与 $\textit{t2}$ 笛卡尔积后加 $\textit{t1}.\textit{team\_name} \ne \textit{t2}.\textit{team\_name}$，分别作为主队与客队。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The league needs every ordered pair of distinct teams. A self-join of $\textit{Teams}$ excluding equal names lists them.
>
> Take the Cartesian product of $\textit{t1}$ and $\textit{t2}$ with $\textit{t1}.\textit{team\_name} \ne \textit{t2}.\textit{team\_name}$ as home and away.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Teams 表"]) --> A["将 Teams 表自连接为 t1 与 t2"]
    A --> B["过滤条件 t1.team_name ≠ t2.team_name"]
    B --> C["分别取 t1 为 home_team, t2 为 away_team"]
    C --> Z(["输出全部主客场对阵列表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2339 All the Matches of the League.sql](./2339%20All%20the%20Matches%20of%20the%20League.sql)

```sql
-- @desc see:https://leetcode.com/problems/all-the-matches-of-the-league/description/

# Write your MySQL query statement below
SELECT t1.team_name AS home_team, t2.team_name AS away_team
FROM Teams AS t1
JOIN Teams AS t2
WHERE t1.team_name != t2.team_name;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2339](https://leetcode.cn/problems/all-the-matches-of-the-league/description/) · [LeetCode #2339](https://leetcode.com/problems/all-the-matches-of-the-league/description/)。
