# [2880. 数据选取 (Select Data)](https://leetcode.cn/problems/select-data/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/select-data/description/) · [LeetCode 英文题面](https://leetcode.com/problems/select-data/description/) | 源码：[Python](./2880%20Select%20Data.py)

## 题目描述

<pre>
DataFrame students
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| student_id  | int    |
| name        | object |
| age         | int    |
+-------------+--------+

</pre>

<p>编写一个解决方案，选择&nbsp;<code>student_id = 101</code>&nbsp;的学生的 name 和 age 并输出。</p>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<b>输入：</b>
+------------+---------+-----+
| student_id | name    | age |
+------------+---------+-----+
| 101        | Ulysses | 13  |
| 53         | William | 10  |
| 128        | Henry   | 6   |
| 3          | Henry   | 11  |
+------------+---------+-----+
<b>输出：</b>
+---------+-----+
| name    | age | 
+---------+-----+
| Ulysses | 13  |
+---------+-----+
<strong>解释：
</strong>学生 Ulysses 的 student_id = 101，所以我们输出了他的 name 和 age。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要取出 `student_id` 为 $101$ 的姓名与年龄。先用布尔索引定位该行，再选取 `name` 与 `age` 两列。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need the name and age of student $101$. A boolean mask selects that row, then we keep only the `name` and `age` columns.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入数据框 students"]) --> A["定位 student_id == 101"]
    A --> B["按布尔索引筛选匹配行"]
    B --> C["投影选取 name 与 age 列"]
    C --> Z(["返回筛选结果"])
```

## 代码实现 / Implementation

### Python

> 源码：[2880 Select Data.py](./2880%20Select%20Data.py)

```python
# @desc see:https://leetcode.com/problems/select-data/description/

import pandas as pd


def selectData(students: pd.DataFrame) -> pd.DataFrame:
    return students[students['student_id'] == 101][['name', 'age']]
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2880](https://leetcode.cn/problems/select-data/description/) · [LeetCode #2880](https://leetcode.com/problems/select-data/description/)。
