# [1179. 重新格式化部门表 (Reformat Department Table)](https://leetcode.cn/problems/reformat-department-table/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/reformat-department-table/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reformat-department-table/description/) | 源码：[SQL](./1179%20Reformat%20Department%20Table.sql)

## 题目描述

<p>表&nbsp;<code>Department</code>：</p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| revenue       | int     |
| month         | varchar |
+---------------+---------+
在 SQL 中，(id, month) 是表的联合主键。
这个表格有关于每个部门每月收入的信息。
月份（month）可以取下列值 ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]。
</pre>

<p>&nbsp;</p>

<p>重新格式化表格，使得&nbsp;<strong>每个月&nbsp;</strong>都有一个部门 id 列和一个收入列。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如以下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>
Department table:
+------+---------+-------+
| id   | revenue | month |
+------+---------+-------+
| 1    | 8000    | Jan   |
| 2    | 9000    | Jan   |
| 3    | 10000   | Feb   |
| 1    | 7000    | Feb   |
| 1    | 6000    | Mar   |
+------+---------+-------+
<b>输出：</b>
+------+-------------+-------------+-------------+-----+-------------+
| id   | Jan_Revenue | Feb_Revenue | Mar_Revenue | ... | Dec_Revenue |
+------+-------------+-------------+-------------+-----+-------------+
| 1    | 8000        | 7000        | 6000        | ... | null        |
| 2    | 9000        | null        | null        | ... | null        |
| 3    | null        | 10000       | null        | ... | null        |
+------+-------------+-------------+-------------+-----+-------------+
<b>解释：</b>四月到十二月的收入为空。 
请注意，结果表共有 13 列（1 列用于部门 ID，其余 12 列用于各个月份）。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 行式的「部门—月份—收入」要展成每个部门一行、十二月各一列。按 `id` 分组，对每个月用 `CASE` 取出对应 `revenue` 再 `SUM`：每月至多一行，`SUM` 即该月收入，无记录则为空。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Month-per-row revenue must become one row per department with twelve columns. `GROUP BY id` and `SUM(CASE month WHEN ...)` picks that month's revenue; at most one row per month makes `SUM` the value, or `NULL` if missing.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Department 部门月度表"]) --> A["按部门 id 分组 GROUP BY id"]
    A --> B["对 12 个月分别用 CASE WHEN 提取对应收入"]
    B --> C["用 SUM 聚合展开为 12 个独立月份列"]
    C --> Z(["输出重格式化后的部门表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1179 Reformat Department Table.sql](./1179%20Reformat%20Department%20Table.sql)

```sql
-- @desc see:https://leetcode.com/problems/reformat-department-table/description/

# Write your MySQL query statement below
SELECT
    id,
    SUM(
        CASE month
            WHEN 'Jan' THEN revenue
        END
    ) AS Jan_Revenue,
    SUM(
        CASE month
            WHEN 'Feb' THEN revenue
        END
    ) AS Feb_Revenue,
    SUM(
        CASE month
            WHEN 'Mar' THEN revenue
        END
    ) AS Mar_Revenue,
    SUM(
        CASE month
            WHEN 'Apr' THEN revenue
        END
    ) AS Apr_Revenue,
    SUM(
        CASE month
            WHEN 'May' THEN revenue
        END
    ) AS May_Revenue,
    SUM(
        CASE month
            WHEN 'Jun' THEN revenue
        END
    ) AS Jun_Revenue,
    SUM(
        CASE month
            WHEN 'Jul' THEN revenue
        END
    ) AS Jul_Revenue,
    SUM(
        CASE month
            WHEN 'Aug' THEN revenue
        END
    ) AS Aug_Revenue,
    SUM(
        CASE month
            WHEN 'Sep' THEN revenue
        END
    ) AS Sep_Revenue,
    SUM(
        CASE month
            WHEN 'Oct' THEN revenue
        END
    ) AS Oct_Revenue,
    SUM(
        CASE month
            WHEN 'Nov' THEN revenue
        END
    ) AS Nov_Revenue,
    SUM(
        CASE month
            WHEN 'Dec' THEN revenue
        END
    ) AS Dec_Revenue
FROM Department
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1179](https://leetcode.cn/problems/reformat-department-table/description/) · [LeetCode #1179](https://leetcode.com/problems/reformat-department-table/description/)。
