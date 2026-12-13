# [1667. 修复表中的名字 (Fix Names in a Table)](https://leetcode.cn/problems/fix-names-in-a-table/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/fix-names-in-a-table/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fix-names-in-a-table/description/) | 源码：[SQL](./1667%20Fix%20Names%20in%20a%20Table.sql)

## 题目描述

<p>表： <code>Users</code></p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| user_id        | int     |
| name           | varchar |
+----------------+---------+
user_id 是该表的主键(具有唯一值的列)。
该表包含用户的 ID 和名字。名字仅由小写和大写字符组成。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，修复名字，使得只有第一个字符是大写的，其余都是小写的。</p>

<p>返回按 <code>user_id</code> 排序的结果表。</p>

<p>返回结果格式示例如下。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Users table:
+---------+-------+
| user_id | name  |
+---------+-------+
| 1       | aLice |
| 2       | bOB   |
+---------+-------+
<strong>输出：</strong>
+---------+-------+
| user_id | name  |
+---------+-------+
| 1       | Alice |
| 2       | Bob   |
+---------+-------+</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 姓名需首字母大写、其余小写。用 $\texttt{UPPER}(\texttt{LEFT}(\textit{name},1))$ 与 $\texttt{LOWER}(\texttt{SUBSTRING}(\textit{name},2))$ 拼接，再按 $\texttt{user\_id}$ 排序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Names must have a capital first letter and lowercase remainder. Concatenate $\texttt{UPPER}(\texttt{LEFT}(\textit{name},1))$ with $\texttt{LOWER}(\texttt{SUBSTRING}(\textit{name},2))$, then order by $\texttt{user\_id}$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Users 表"]) --> A["取 UPPER(LEFT(name, 1)) 得大写首字母"]
    A --> B["取 LOWER(SUBSTRING(name, 2)) 得小写其余部分"]
    B --> C["CONCAT 拼接两部分规范姓名"]
    C --> Z(["按 user_id 升序输出修复结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1667 Fix Names in a Table.sql](./1667%20Fix%20Names%20in%20a%20Table.sql)

```sql
-- @desc see:https://leetcode.com/problems/fix-names-in-a-table/description/

SELECT
    user_id,
    CONCAT(UPPER(LEFT(name, 1)), LOWER(SUBSTRING(name, 2))) AS name
FROM users
ORDER BY user_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1667](https://leetcode.cn/problems/fix-names-in-a-table/description/) · [LeetCode #1667](https://leetcode.com/problems/fix-names-in-a-table/description/)。
