# [1303. 求团队人数 (Find the Team Size) 🔒](https://leetcode.cn/problems/find-the-team-size/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-team-size/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-team-size/description/) | 源码：[SQL](./1303%20Find%20the%20Team%20Size.sql)

## 题目描述

<p>员工表：<code>Employee</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| employee_id   | int     |
| team_id       | int     |
+---------------+---------+
employee_id 字段是这张表的主键(具有唯一值的列)
表中的每一行都包含每个员工的 ID 和他们所属的团队。
</pre>

<p>&nbsp;</p>

<p>编写解决方案以求得每个员工所在团队的总人数。</p>

<p>返回结果表 <strong>无顺序要求&nbsp;</strong>。</p>

<p>返回结果格式示例如下：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Employee Table:
+-------------+------------+
| employee_id | team_id    |
+-------------+------------+
|     1       |     8      |
|     2       |     8      |
|     3       |     8      |
|     4       |     7      |
|     5       |     9      |
|     6       |     9      |
+-------------+------------+
<strong>输出：</strong>
+-------------+------------+
| employee_id | team_size  |
+-------------+------------+
|     1       |     3      |
|     2       |     3      |
|     3       |     3      |
|     4       |     1      |
|     5       |     2      |
|     6       |     2      |
+-------------+------------+
<strong>解释：</strong>
ID 为 1、2、3 的员工是 team_id 为 8 的团队的成员，
ID 为 4 的员工是 team_id 为 7 的团队的成员，
ID 为 5、6 的员工是 team_id 为 9 的团队的成员。
</pre>

## 解题思路（中文）

### 方法一：分组统计 + 等值连接

> **思考**
>
> 每位员工需要其所在团队的人数。直接按员工扫描再回头计数，需要对每个 $\textit{team\_id}$ 重复聚合。先按 $\textit{team\_id}$ 分组得到团队规模，再与原表按团队号等值连接，即可把规模写回每一行员工。

我们可以先统计出每个团队的人数，记录在 `T` 表中，然后我们将 `Employee` 表与 `T` 表按照 $\textit{team\_id}$ 进行等值连接，即可得到每个员工所在团队的总人数。

## Solution Explanation (English)

### Solution 1: Group By + Equi-Join

> **Thinking**
>
> Each employee needs the size of their team. Counting from the employee row would re-aggregate the same $\textit{team\_id}$ many times. Grouping by $\textit{team\_id}$ first yields team sizes; an equi-join on that key writes the size back onto every employee row.

We can first count the number of people in each team and record it in the `T` table. Then, we can use an equi-join to join the `Employee` table and the `T` table based on $\textit{team\_id}$, and obtain the total number of people in each team.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Employee 表"]) --> A["按 team_id 分组统计人数得临时表 T"]
    A --> B["Employee 与 T 按 team_id 等值连接"]
    B --> C["投影查询 employee_id 与 team_size"]
    C --> Z(["返回每个员工所在团队人数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1303 Find the Team Size.sql](./1303%20Find%20the%20Team%20Size.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-the-team-size/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT team_id, COUNT(1) AS team_size
        FROM Employee
        GROUP BY 1
    )
SELECT employee_id, team_size
FROM Employee
JOIN T USING (team_id);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1303](https://leetcode.cn/problems/find-the-team-size/description/) · [LeetCode #1303](https://leetcode.com/problems/find-the-team-size/description/)。
