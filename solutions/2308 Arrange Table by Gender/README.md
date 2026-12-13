# [2308. 按性别排列表格 (Arrange Table by Gender) 🔒](https://leetcode.cn/problems/arrange-table-by-gender/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/arrange-table-by-gender/description/) · [LeetCode 英文题面](https://leetcode.com/problems/arrange-table-by-gender/description/) | 源码：[SQL](./2308%20Arrange%20Table%20by%20Gender.sql)

## 题目描述

<p>表: <code>Genders</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| user_id     | int     |
| gender      | varchar |
+-------------+---------+
user_id 是该表的主键(具有唯一值的列)。
gender 的值是 'female', 'male','other' 之一。
该表中的每一行都包含用户的 ID 及其性别。
表格中 'female', 'male','other' 数量相等。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案以重新排列 <code>Genders</code> 表，使行按顺序在&nbsp;<code>'female'</code>,&nbsp;<code>'other'</code>&nbsp;和&nbsp;<code>'male'</code>&nbsp;之间交替。同时每种性别按照&nbsp;user_id 升序进行排序。<br />
按 <strong>上述顺序</strong> 返回结果表。<br />
返回结果格式如以下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Genders 表:
+---------+--------+
| user_id | gender |
+---------+--------+
| 4       | male   |
| 7       | female |
| 2       | other  |
| 5       | male   |
| 3       | female |
| 8       | male   |
| 6       | other  |
| 1       | other  |
| 9       | female |
+---------+--------+
<strong>输出:</strong> 
+---------+--------+
| user_id | gender |
+---------+--------+
| 3       | female |
| 1       | other  |
| 4       | male   |
| 7       | female |
| 2       | other  |
| 5       | male   |
| 9       | female |
| 6       | other  |
| 8       | male   |
+---------+--------+
<strong>解释:</strong> 
女性：ID 3、7、9。
其他性别：ID 1、2、6。
男性：ID 4、5、8。
我们在 'female', 'other','male' 之间交替排列表。
注意，每种性别都是按 user_id 升序排序的。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要按性别轮流输出，且同一性别内部按 $\textit{user\_id}$ 升序。直接按性别排序会把三类人分成三段，无法交错。
>
> 在每种性别内用窗口函数按 $\textit{user\_id}$ 编号，再把 female、other、male 映成 $0,1,2$。先按组内名次、再按该映射排序，同一名次下三人恰好按题目要求的性别顺序出现。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Rows must alternate by gender, and each gender must stay ordered by $\textit{user\_id}$. Sorting by gender alone yields three contiguous blocks.
>
> Rank $\textit{user\_id}$ inside each gender, and map female / other / male to $0,1,2$. Order by that rank, then by the mapping, so the three genders at the same rank appear in the required sequence.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Genders 表"]) --> A["按 gender 分组按 user_id 升序编组内名次 rk1"]
    A --> B["CASE WHEN 将 female/other/male 映成 rk2"]
    B --> C["主查询先按 rk1 再按 rk2 升序排序"]
    C --> Z(["输出交错排列的 user_id 与 gender"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2308 Arrange Table by Gender.sql](./2308%20Arrange%20Table%20by%20Gender.sql)

```sql
-- @desc see:https://leetcode.com/problems/arrange-table-by-gender/description/

# Write your MySQL query statement below
WITH
    t AS (
        SELECT
            *,
            RANK() OVER (
                PARTITION BY gender
                ORDER BY user_id
            ) AS rk1,
            CASE
                WHEN gender = 'female' THEN 0
                WHEN gender = 'other' THEN 1
                ELSE 2
            END AS rk2
        FROM Genders
    )
SELECT user_id, gender
FROM t
ORDER BY rk1, rk2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2308](https://leetcode.cn/problems/arrange-table-by-gender/description/) · [LeetCode #2308](https://leetcode.com/problems/arrange-table-by-gender/description/)。
