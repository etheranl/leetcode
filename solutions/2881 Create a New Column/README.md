# [2881. 创建新列 (Create a New Column)](https://leetcode.cn/problems/create-a-new-column/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/create-a-new-column/description/) · [LeetCode 英文题面](https://leetcode.com/problems/create-a-new-column/description/) | 源码：[Python](./2881%20Create%20a%20New%20Column.py)

## 题目描述

<pre>
DataFrame <code>employees</code>
+-------------+--------+
| Column Name | Type.  |
+-------------+--------+
| name        | object |
| salary      | int.   |
+-------------+--------+
</pre>

<p>一家公司计划为员工提供奖金。</p>

<p>编写一个解决方案，创建一个名为&nbsp;<code>bonus</code>&nbsp;的新列，其中包含&nbsp;<code>salary</code>&nbsp;值的&nbsp;<strong>两倍</strong>。</p>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b>
DataFrame employees
+---------+--------+
| name    | salary |
+---------+--------+
| Piper   | 4548   |
| Grace   | 28150  |
| Georgia | 1103   |
| Willow  | 6593   |
| Finn    | 74576  |
| Thomas  | 24433  |
+---------+--------+
<b>输出：</b>
+---------+--------+--------+
| name    | salary | bonus  |
+---------+--------+--------+
| Piper   | 4548   | 9096   |
| Grace   | 28150  | 56300  |
| Georgia | 1103   | 2206   |
| Willow  |  593   | 13186  |
| Finn    | 74576  | 149152 |
| Thomas  | 24433  | 48866  |
+---------+--------+--------+
<b>解释：</b>
通过将 salary 列中的值加倍创建了一个新的 bonus 列。</pre>

## 解题思路（中文）

### 方法一：直接计算

> **思考**
>
> 奖金是工资的两倍，向量化赋值 `salary * 2` 即可生成新列，无需逐行循环。

我们可以直接计算 `salary` 的两倍，然后将结果存入 `bonus` 列。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Direct Calculation

> **Thinking**
>
> The bonus is twice the salary. A vectorized assignment `salary * 2` creates the column without a Python loop.

We can directly calculate the double of `salary` and then store the result in the `bonus` column.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入数据框 employees"]) --> A["读取 salary 整列向量"]
    A --> B["向量化计算 salary * 2"]
    B --> C["写入新列 employees['bonus']"]
    C --> Z(["返回更新后的 employees"])
```

## 代码实现 / Implementation

### Python

> 源码：[2881 Create a New Column.py](./2881%20Create%20a%20New%20Column.py)

```python
# @desc see:https://leetcode.com/problems/create-a-new-column/description/

import pandas as pd


def createBonusColumn(employees: pd.DataFrame) -> pd.DataFrame:
    employees['bonus'] = employees['salary'] * 2
    return employees
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2881](https://leetcode.cn/problems/create-a-new-column/description/) · [LeetCode #2881](https://leetcode.com/problems/create-a-new-column/description/)。
