# [2388. 将表中的空值更改为前一个值 (Change Null Values in a Table to the Previous Value) 🔒](https://leetcode.cn/problems/change-null-values-in-a-table-to-the-previous-value/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/change-null-values-in-a-table-to-the-previous-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/change-null-values-in-a-table-to-the-previous-value/description/) | 源码：[SQL](./2388%20Change%20Null%20Values%20in%20a%20Table%20to%20the%20Previous%20Value.sql)

## 题目描述

<p>表: <code>CoffeeShop</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| drink       | varchar |
+-------------+---------+
id 是该表的主键（具有唯一值的列）。
该表中的每一行都显示了订单 id 和所点饮料的名称。一些饮料行为 null。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案将 drink 的 <code>null</code>&nbsp;值替换为前面最近一行不为 <code>null</code>&nbsp;的 drink。保证表第一行的 drink 不为 <code>null</code>。</p>

<p>返回&nbsp;<strong>与输入顺序相同的&nbsp;</strong>结果表。</p>

<p>查询结果格式示例如下。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
CoffeeShop 表:
+----+-------------------+
| id | drink             |
+----+-------------------+
| 9  | Rum and Coke      |
| 6  | null              |
| 7  | null              |
| 3  | St Germain Spritz |
| 1  | Orange Margarita  |
| 2  | null              |
+----+-------------------+
<strong>输出:</strong> 
+----+-------------------+
| id | drink             |
+----+-------------------+
| 9  | Rum and Coke      |
| 6  | Rum and Coke      |
| 7  | Rum and Coke      |
| 3  | St Germain Spritz |
| 1  | Orange Margarita  |
| 2  | Orange Margarita  |
+----+-------------------+
<strong>解释:</strong> 
对于 ID 6，之前不为空的值来自 ID 9。我们将 null 替换为 "Rum and Coke"。
对于 ID 7，之前不为空的值来自 ID 9。我们将 null 替换为 "Rum and Coke"。
对于 ID 2，之前不为空的值来自 ID 1。我们将 null 替换为 "Orange Margarita"。
请注意，输出中的行与输入中的行相同。
</pre>

## 解题思路（中文）

### 方法一：临时变量

> **思考**
>
> 空饮品要填成上一个非空值，且行序即给定顺序。会话变量可在扫描时记住最近的非空。
>
> 非空时把 $@\textit{cur}$ 更新为当前饮品，空则沿用 $@\textit{cur}$，投影为新列。

我们可以使用一个临时变量 $\textit{cur}$ 来记录上一个不为 $\textit{null}$ 的值，如果当前值为 $\textit{null}$，则将 $\textit{cur}$ 的值赋给当前值，否则我们更新 $\textit{cur}$ 的值为当前值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A null drink should become the last non-null, in table order. A session variable remembers that value while scanning.
>
> On a non-null, assign $@\textit{cur}$; on a null, keep $@\textit{cur}$. Project that as the new column.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 CoffeeShop 表"]) --> A["按表内顺序逐行扫描 id 与 drink"]
    A --> B{"当前行 drink IS NOT NULL?"}
    B -->|"是"| C["更新会话变量 @cur := drink"]
    B -->|"否"| D["沿用上一非空值 @cur"]
    C --> E["将 @cur 投影为当前行 drink 列"]
    D --> E
    E --> Z(["返回 id 与填充后的 drink"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2388 Change Null Values in a Table to the Previous Value.sql](./2388%20Change%20Null%20Values%20in%20a%20Table%20to%20the%20Previous%20Value.sql)

```sql
-- @desc see:https://leetcode.com/problems/change-null-values-in-a-table-to-the-previous-value/description/

# Write your MySQL query statement below
SELECT
    id,
    CASE
        WHEN drink IS NOT NULL THEN @cur := drink
        ELSE @cur
    END AS drink
FROM CoffeeShop;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2388](https://leetcode.cn/problems/change-null-values-in-a-table-to-the-previous-value/description/) · [LeetCode #2388](https://leetcode.com/problems/change-null-values-in-a-table-to-the-previous-value/description/)。
