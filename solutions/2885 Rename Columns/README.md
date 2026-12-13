# [2885. 重命名列 (Rename Columns)](https://leetcode.cn/problems/rename-columns/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/rename-columns/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rename-columns/description/) | 源码：[Python](./2885%20Rename%20Columns.py)

## 题目描述

<pre>
DataFrame <code>students</code>
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| id          | int    |
| first       | object |
| last        | object |
| age         | int    |
+-------------+--------+
</pre>

<p>编写一个解决方案，按以下方式重命名列：</p>

<ul>
	<li><code>id</code>&nbsp;重命名为&nbsp;<code>student_id</code></li>
	<li><code>first</code>&nbsp;重命名为&nbsp;<code>first_name</code></li>
	<li><code>last</code>&nbsp;重命名为&nbsp;<code>last_name</code></li>
	<li><code>age</code>&nbsp;重命名为&nbsp;<code>age_in_years</code></li>
</ul>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：
</strong>+----+---------+----------+-----+
| id | first   | last     | age |
+----+---------+----------+-----+
| 1  | Mason   | King     | 6   |
| 2  | Ava     | Wright   | 7   |
| 3  | Taylor  | Hall     | 16  |
| 4  | Georgia | Thompson | 18  |
| 5  | Thomas  | Moore    | 10  |
+----+---------+----------+-----+
<b>输出：</b>
+------------+------------+-----------+--------------+
| student_id | first_name | last_name | age_in_years |
+------------+------------+-----------+--------------+
| 1          | Mason      | King      | 6            |
| 2          | Ava        | Wright    | 7            |
| 3          | Taylor     | Hall      | 16           |
| 4          | Georgia    | Thompson  | 18           |
| 5          | Thomas     | Moore     | 10           |
+------------+------------+-----------+--------------+
<b>解释：</b>
列名已相应更换。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 列名映射是固定的四对。`rename(columns=...)` 一次替换，避免按位置改名导致错列。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Four column names must be remapped. A single `rename(columns=...)` applies the mapping without relying on positional order.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入数据框 students"]) --> A["构造旧名到新名的四组映射字典"]
    A --> B["传入 rename(columns=...)"]
    B --> C["设置 inplace=True 就地替换列名"]
    C --> Z(["返回重命名后的 students"])
```

## 代码实现 / Implementation

### Python

> 源码：[2885 Rename Columns.py](./2885%20Rename%20Columns.py)

```python
# @desc see:https://leetcode.com/problems/rename-columns/description/

import pandas as pd


def renameColumns(students: pd.DataFrame) -> pd.DataFrame:
    students.rename(
        columns={
            'id': 'student_id',
            'first': 'first_name',
            'last': 'last_name',
            'age': 'age_in_years',
        },
        inplace=True,
    )
    return students
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2885](https://leetcode.cn/problems/rename-columns/description/) · [LeetCode #2885](https://leetcode.com/problems/rename-columns/description/)。
