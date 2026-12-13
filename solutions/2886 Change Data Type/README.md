# [2886. 改变数据类型 (Change Data Type)](https://leetcode.cn/problems/change-data-type/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/change-data-type/description/) · [LeetCode 英文题面](https://leetcode.com/problems/change-data-type/description/) | 源码：[Python](./2886%20Change%20Data%20Type.py)

## 题目描述

<pre>
DataFrame <code>students</code>
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| student_id  | int    |
| name        | object |
| age         | int    |
| grade       | float  |
+-------------+--------+
</pre>

<p>编写一个解决方案来纠正以下错误：</p>

<p>&nbsp;<code>grade</code>&nbsp;列被存储为浮点数，将它转换为整数。</p>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：
</strong>DataFrame students:
+------------+------+-----+-------+
| student_id | name | age | grade |
+------------+------+-----+-------+
| 1          | Ava  | 6   | 73.0  |
| 2          | Kate | 15  | 87.0  |
+------------+------+-----+-------+
<strong>输出：
</strong>+------------+------+-----+-------+
| student_id | name | age | grade |
+------------+------+-----+-------+
| 1          | Ava  | 6   | 73    |
| 2          | Kate | 15  | 87    |
+------------+------+-----+-------+
<b>解释：</b>
grade 列的数据类型已转换为整数。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> `grade` 当前为浮点，题目要求整数。`astype(int)` 按列转换类型，不改变数值含义。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> `grade` is stored as floats and must become integers. `astype(int)` converts that column without changing the numeric values.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入数据框 students"]) --> A["选取浮点列 students['grade']"]
    A --> B["调用 astype(int) 转为整型"]
    B --> C["覆盖写回原 grade 列"]
    C --> Z(["返回类型转换后的 students"])
```

## 代码实现 / Implementation

### Python

> 源码：[2886 Change Data Type.py](./2886%20Change%20Data%20Type.py)

```python
# @desc see:https://leetcode.com/problems/change-data-type/description/

import pandas as pd


def changeDatatype(students: pd.DataFrame) -> pd.DataFrame:
    students['grade'] = students['grade'].astype(int)
    return students
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2886](https://leetcode.cn/problems/change-data-type/description/) · [LeetCode #2886](https://leetcode.com/problems/change-data-type/description/)。
