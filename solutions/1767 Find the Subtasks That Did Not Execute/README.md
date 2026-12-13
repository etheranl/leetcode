# [1767. 寻找没有被执行的任务对 (Find the Subtasks That Did Not Execute) 🔒](https://leetcode.cn/problems/find-the-subtasks-that-did-not-execute/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-subtasks-that-did-not-execute/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-subtasks-that-did-not-execute/description/) | 源码：[SQL](./1767%20Find%20the%20Subtasks%20That%20Did%20Not%20Execute.sql)

## 题目描述

<p>表：<code>Tasks</code></p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| task_id        | int     |
| subtasks_count | int     |
+----------------+---------+
task_id 具有唯一值的列。
task_id 表示的为主任务的id,每一个task_id被分为了多个子任务(subtasks)，subtasks_count表示为子任务的个数（n），它的值表示了子任务的索引从1到n。
本表保证2 &lt;=subtasks_count&lt;= 20。
</pre>

<p>&nbsp;</p>

<p>表： <code>Executed</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| task_id       | int     |
| subtask_id    | int     |
+---------------+---------+
(task_id, subtask_id) 是该表中具有唯一值的列的组合。
每一行表示标记为task_id的主任务与标记为subtask_id的子任务被成功执行。
本表 <strong>保证 </strong>，对于每一个task_id，subtask_id &lt;= subtasks_count。
</pre>

<p>&nbsp;</p>

<p>编写解决方案报告没有被执行的（主任务，子任务）对，即没有被执行的（task_id, subtask_id）。</p>

<p>以 <strong>任何顺序</strong> 返回即可。</p>

<p>查询结果格式如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：
</strong>Tasks 表:
+---------+----------------+
| task_id | subtasks_count |
+---------+----------------+
| 1       | 3              |
| 2       | 2              |
| 3       | 4              |
+---------+----------------+
Executed 表:
+---------+------------+
| task_id | subtask_id |
+---------+------------+
| 1       | 2          |
| 3       | 1          |
| 3       | 2          |
| 3       | 3          |
| 3       | 4          |
+---------+------------+
<strong>输出：</strong>
+---------+------------+
| task_id | subtask_id |
+---------+------------+
| 1       | 1          |
| 1       | 3          |
| 2       | 1          |
| 2       | 2          |
+---------+------------+
<strong>解释：</strong>
Task 1 被分成了 3 subtasks (1, 2, 3)。只有 subtask 2 被成功执行, 所以我们返回 (1, 1) 和 (1, 3) 这两个主任务子任务对。
Task 2 被分成了 2 subtasks (1, 2)。没有一个subtask被成功执行, 因此我们返回(2, 1)和(2, 2)。
Task 3 被分成了 4 subtasks (1, 2, 3, 4)。所有的subtask都被成功执行，因此对于Task 3,我们不返回任何值。</pre>

## 解题思路（中文）

### 方法一：递归生成数据表 + 左连接

> **思考**
>
> 每个主任务声明了子任务个数，执行表只记录已跑过的子任务。需要列出缺失的 $(\textit{task\_id},\textit{subtask\_id})$。
>
> 递归 CTE 从 $\textit{subtasks\_count}$ 递减生成全部子任务编号，再左连 $\textit{Executed}$，保留右表为空的行。

我们可以通过递归生成一个数据表，该数据表包含了所有的（主任务，子任务）对，然后我们通过左连接找到没有被执行的（主任务，子任务）对。

## Solution Explanation (English)

### Solution 1: Recursive Table Generation + Left Join

> **Thinking**
>
> Each task states how many subtasks it has; the execution table lists only those that ran. We need the missing $(\textit{task\_id},\textit{subtask\_id})$ pairs.
>
> A recursive CTE counts down from $\textit{subtasks\_count}$ to $1$, then a left join to $\textit{Executed}$ keeps rows whose match is null.

We can generate a table recursively that contains all pairs of (parent task, child task), and then use a left join to find the pairs that have not been executed.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Tasks 与 Executed 表"]) --> A["递归 CTE 初始化: 选取 task_id 与 subtasks_count"]
    A --> B["递归递减 subtask_id 至 1，生成全部任务对 T"]
    B --> C["将 T 按 (task_id, subtask_id) 左连接 Executed"]
    C --> D["筛选 Executed.subtask_id IS NULL 的未执行行"]
    D --> Z(["输出缺失的 (task_id, subtask_id) 记录"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1767 Find the Subtasks That Did Not Execute.sql](./1767%20Find%20the%20Subtasks%20That%20Did%20Not%20Execute.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-the-subtasks-that-did-not-execute/description/

# Write your MySQL query statement below
WITH RECURSIVE
    T(task_id, subtask_id) AS (
        SELECT
            task_id,
            subtasks_count
        FROM Tasks
        UNION ALL
        SELECT
            task_id,
            subtask_id - 1
        FROM t
        WHERE subtask_id > 1
    )
SELECT T.*
FROM T
LEFT JOIN Executed USING (task_id, subtask_id)
WHERE Executed.subtask_id IS NULL;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1767](https://leetcode.cn/problems/find-the-subtasks-that-did-not-execute/description/) · [LeetCode #1767](https://leetcode.com/problems/find-the-subtasks-that-did-not-execute/description/)。
