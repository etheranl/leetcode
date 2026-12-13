# [2298. 周末任务计数 (Tasks Count in the Weekend) 🔒](https://leetcode.cn/problems/tasks-count-in-the-weekend/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/tasks-count-in-the-weekend/description/) · [LeetCode 英文题面](https://leetcode.com/problems/tasks-count-in-the-weekend/description/) | 源码：[SQL](./2298%20Tasks%20Count%20in%20the%20Weekend.sql)

## 题目描述

<p>表: <code>Tasks</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| task_id     | int  |
| assignee_id | int  |
| submit_date | date |
+-------------+------+
<code>task_id</code> 是该表的主键（具有唯一值的列）。
此表中的每一行都包含任务 ID、委托人 ID 和提交日期。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案来报告：</p>

<ul>
	<li>在周末 (周六，周日) 提交的任务的数量&nbsp;<code>weekend_cnt</code>，以及</li>
	<li>工作日内提交的任务数 <code>working_cnt</code>。</li>
</ul>

<p>按 <strong>任意顺序</strong> 返回结果表。<br />
返回结果格式如以下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Tasks 表:
+---------+-------------+-------------+
| task_id | assignee_id | submit_date |
+---------+-------------+-------------+
| 1       | 1           | 2022-06-13  |
| 2       | 6           | 2022-06-14  |
| 3       | 6           | 2022-06-15  |
| 4       | 3           | 2022-06-18  |
| 5       | 5           | 2022-06-19  |
| 6       | 7           | 2022-06-19  |
+---------+-------------+-------------+
<strong>输出:</strong> 
+-------------+-------------+
| weekend_cnt | working_cnt |
+-------------+-------------+
| 3           | 3           |
+-------------+-------------+
<strong>解释:</strong> 
Task 1 是在周一提交的。
Task 2 是在周二提交的。
Task 3 是在周三提交的。
Task 4 是在周六提交的。
Task 5 是在周日提交的。
Task 6 是在周日提交的。
3 个任务是在周末提交的。
3 个任务是在工作日提交的。
</pre>

## 解题思路（中文）

### 方法一：WEEKDAY() 函数

> **思考**
>
> 统计周末提交与工作日提交的任务数。日期函数 $\textit{WEEKDAY}$ 把星期一到星期日映射为 $0$ 到 $6$，因此周六、周日对应 $5$ 和 $6$。
>
> 对全表做条件求和： $\textit{WEEKDAY}(\textit{submit\_date}) \in (5,6)$ 计入周末，其余计入工作日。一次聚合即可。

`WEEKDAY()` 函数返回日期的工作日编号，从 0 开始，0 表示星期一，1 表示星期二，以此类推，6 表示星期日。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count weekend submissions versus weekday submissions. $\textit{WEEKDAY}$ maps Monday through Sunday to $0$ through $6$, so Saturday and Sunday are $5$ and $6$.
>
> A single aggregate sums the predicate $\textit{WEEKDAY}(\textit{submit\_date}) \in (5,6)$ as the weekend count and its negation as the weekday count.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Tasks 任务表"]) --> A["调用 WEEKDAY(submit_date) 映射周几为 0..6"]
    A --> B["条件求和 IN (5, 6) 计入 weekend_cnt"]
    B --> C["条件求和 NOT IN (5, 6) 计入 working_cnt"]
    C --> Z(["返回周末与工作日任务计数行"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2298 Tasks Count in the Weekend.sql](./2298%20Tasks%20Count%20in%20the%20Weekend.sql)

```sql
-- @desc see:https://leetcode.com/problems/tasks-count-in-the-weekend/description/

# Write your MySQL query statement below
SELECT
    SUM(WEEKDAY(submit_date) IN (5, 6)) AS weekend_cnt,
    SUM(WEEKDAY(submit_date) NOT IN (5, 6)) AS working_cnt
FROM Tasks;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2298](https://leetcode.cn/problems/tasks-count-in-the-weekend/description/) · [LeetCode #2298](https://leetcode.com/problems/tasks-count-in-the-weekend/description/)。
