# [178. 分数排名 (Rank Scores)](https://leetcode.cn/problems/rank-scores/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/rank-scores/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rank-scores/description/) | 源码：[SQL](./178%20Rank%20Scores.sql)

## 题目描述

<p>表:&nbsp;<code>Scores</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| score       | decimal |
+-------------+---------+
id 是该表的主键（有不同值的列）。
该表的每一行都包含了一场比赛的分数。Score 是一个有两位小数点的浮点值。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案来查询分数的排名。排名按以下规则计算:</p>

<ul>
	<li>分数应按从高到低排列。</li>
	<li>如果两个分数相等，那么两个分数的排名应该相同。</li>
	<li>在排名相同的分数后，排名数应该是下一个连续的整数。换句话说，排名之间不应该有空缺的数字。</li>
</ul>

<p>按&nbsp;<code>score</code>&nbsp;降序返回结果表。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Scores 表:
+----+-------+
| id | score |
+----+-------+
| 1  | 3.50  |
| 2  | 3.65  |
| 3  | 4.00  |
| 4  | 3.85  |
| 5  | 4.00  |
| 6  | 3.65  |
+----+-------+
<strong>输出:</strong> 
+-------+------+
| score | rank |
+-------+------+
| 4.00  | 1    |
| 4.00  | 1    |
| 3.85  | 2    |
| 3.65  | 3    |
| 3.65  | 3    |
| 3.50  | 4    |
+-------+------+</pre>

## 解题思路（中文）

### 方法一：使用窗口函数 `DENSE_RANK()`

> **思考**
>
> 分数降序排名，相同分数同名、名次连续（不跳号）。 $\textit{RANK}$ 会在并列后留下空洞， $\textit{ROW\_NUMBER}$ 会拆开并列。 $\textit{DENSE\_RANK}$ 正好给出连续且允许并列的名次，再按分数降序输出。

使用 `DENSE_RANK()` 函数，语法如下：

```sql
DENSE_RANK() OVER (
    PARTITION BY <expression>[{,<expression>...}]
    ORDER BY <expression> [ASC|DESC], [{,<expression>...}]
)
```

在这个语法中：

- 首先，`PARTITION BY` 子句将 `FROM` 子句生成的结果集划分为分区。`DENSE_RANK()`函数应用于每个分区。
- 其次，`ORDER BY` 子句指定 `DENSE_RANK()` 函数操作的每个分区中的行顺序。

与 `RANK()` 函数不同，`DENSE_RANK()` 函数始终返回连续的排名值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Rank scores descending: ties share a rank and the next rank is consecutive. $\textit{RANK}$ leaves gaps after ties; $\textit{ROW\_NUMBER}$ splits them. $\textit{DENSE\_RANK}$ is the ranking we want; then order by score descending.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Scores 分数表"]) --> A["定义窗口按 score DESC 降序排序"]
    A --> B["应用窗口函数 DENSE_RANK()"]
    B --> C["相同分数并列同名且后续名次连续不跳号"]
    C --> D["按降序投影输出 score 与 rank"]
    D --> Z(["返回完整排名表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[178 Rank Scores.sql](./178%20Rank%20Scores.sql)

```sql
-- @desc see:https://leetcode.com/problems/rank-scores/description/

# Write your MySQL query statement below
SELECT
    score,
    DENSE_RANK() OVER (ORDER BY score DESC) AS 'rank'
FROM Scores;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #178](https://leetcode.cn/problems/rank-scores/description/) · [LeetCode #178](https://leetcode.com/problems/rank-scores/description/)。
