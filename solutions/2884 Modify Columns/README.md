# [2884. 修改列 (Modify Columns)](https://leetcode.cn/problems/modify-columns/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/modify-columns/description/) · [LeetCode 英文题面](https://leetcode.com/problems/modify-columns/description/) | 源码：[Python](./2884%20Modify%20Columns.py)

## 题目描述

<pre>
DataFrame <code>employees</code>
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| name        | object |
| salary      | int    |
+-------------+--------+
</pre>

<p>一家公司决定增加员工的薪水。</p>

<p>编写一个解决方案，将每个员工的薪水乘以2来 <strong>修改</strong>&nbsp;<code>salary</code>&nbsp;列。</p>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<strong>输入：
</strong>DataFrame employees
+---------+--------+
| name    | salary |
+---------+--------+
| Jack    | 19666  |
| Piper   | 74754  |
| Mia     | 62509  |
| Ulysses | 54866  |
+---------+--------+
<strong>输出：
</strong>+---------+--------+
| name    | salary |
+---------+--------+
| Jack    | 39332  |
| Piper   | 149508 |
| Mia     | 125018 |
| Ulysses | 109732 |
+---------+--------+
<strong>解释：
</strong>每个人的薪水都被加倍。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 工资列须整体翻倍。对 `salary` 做就地乘法，其它列保持不变。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every salary should double. An in-place multiply on the `salary` column leaves the rest of the frame unchanged.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入数据框 employees"]) --> A["选取目标列 employees['salary']"]
    A --> B["就地执行 *= 2 翻倍更新"]
    B --> C["保持其余列数据不变"]
    C --> Z(["返回修改后的 employees"])
```

## 代码实现 / Implementation

### Python

> 源码：[2884 Modify Columns.py](./2884%20Modify%20Columns.py)

```python
# @desc see:https://leetcode.com/problems/modify-columns/description/

import pandas as pd


def modifySalaryColumn(employees: pd.DataFrame) -> pd.DataFrame:
    employees['salary'] *= 2
    return employees
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2884](https://leetcode.cn/problems/modify-columns/description/) · [LeetCode #2884](https://leetcode.com/problems/modify-columns/description/)。
