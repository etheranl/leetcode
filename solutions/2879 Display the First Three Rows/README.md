# [2879. 显示前三行 (Display the First Three Rows)](https://leetcode.cn/problems/display-the-first-three-rows/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/display-the-first-three-rows/description/) · [LeetCode 英文题面](https://leetcode.com/problems/display-the-first-three-rows/description/) | 源码：[Python](./2879%20Display%20the%20First%20Three%20Rows.py)

## 题目描述

<pre>
DataFrame: <code>employees</code>
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| employee_id | int    |
| name        | object |
| department  | object |
| salary      | int    |
+-------------+--------+
</pre>

<p>编写一个解决方案，显示这个 DataFrame 的<strong> 前&nbsp;&nbsp;<code>3</code>&nbsp;</strong>行。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<strong>输入：
</strong>DataFrame employees
+-------------+-----------+-----------------------+--------+
| employee_id | name      | department            | salary |
+-------------+-----------+-----------------------+--------+
| 3           | Bob       | Operations            | 48675  |
| 90          | Alice     | Sales                 | 11096  |
| 9           | Tatiana   | Engineering           | 33805  |
| 60          | Annabelle | InformationTechnology | 37678  |
| 49          | Jonathan  | HumanResources        | 23793  |
| 43          | Khaled    | Administration        | 40454  |
+-------------+-----------+-----------------------+--------+
<b>输出：</b>
+-------------+---------+-------------+--------+
| employee_id | name    | department  | salary |
+-------------+---------+-------------+--------+
| 3           | Bob     | Operations  | 48675  |
| 90          | Alice   | Sales       | 11096  |
| 9           | Tatiana | Engineering | 33805  |
+-------------+---------+-------------+--------+
<b>解释：</b>
只有前 3 行被显示。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 只需前三行，`head(3)` 按存储顺序截取，不必再按条件筛选。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Only the first three rows are needed. `head(3)` takes them in stored order without extra filters.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入数据框 employees"]) --> A["保持原表存储行序"]
    A --> B["调用 employees.head(3)"]
    B --> C["切片取出前 3 条记录"]
    C --> Z(["返回前三行 DataFrame"])
```

## 代码实现 / Implementation

### Python

> 源码：[2879 Display the First Three Rows.py](./2879%20Display%20the%20First%20Three%20Rows.py)

```python
# @desc see:https://leetcode.com/problems/display-the-first-three-rows/description/

import pandas as pd


def selectFirstRows(employees: pd.DataFrame) -> pd.DataFrame:
    return employees.head(3)
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2879](https://leetcode.cn/problems/display-the-first-three-rows/description/) · [LeetCode #2879](https://leetcode.com/problems/display-the-first-three-rows/description/)。
