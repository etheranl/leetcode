# [2883. 删去丢失的数据 (Drop Missing Data)](https://leetcode.cn/problems/drop-missing-data/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/drop-missing-data/description/) · [LeetCode 英文题面](https://leetcode.com/problems/drop-missing-data/description/) | 源码：[Python](./2883%20Drop%20Missing%20Data.py)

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

<p>在 <code>name</code> 列里有一些具有缺失值的行。</p>

<p>编写一个解决方案，删除具有缺失值的行。</p>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<strong>输入：
</strong>+------------+---------+-----+
| student_id | name    | age |
+------------+---------+-----+
| 32         | Piper   | 5   |
| 217        | None    | 19  |
| 779        | Georgia | 20  |
| 849        | Willow  | 14  |
+------------+---------+-----+
<strong>输出：
</strong>+------------+---------+-----+
| student_id | name    | age |
+------------+---------+-----+
| 32         | Piper   | 5   |
| 779        | Georgia | 20  | 
| 849        | Willow  | 14  | 
+------------+---------+-----+
<b>解释：
</b>学号为 217 的学生所在行在 name 列中有空值，因此这一行将被删除。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 缺失指 `name` 为空。用 `notnull()` 过滤该列即可删去这些行，不必对整表 `dropna`。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Missing data means a null `name`. Filtering with `notnull()` on that column drops those rows without a full-frame `dropna`.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入数据框 students"]) --> A["定位 name 列检查非空值"]
    A --> B["调用 notnull() 生成布尔掩码"]
    B --> C["按掩码过滤掉缺失姓名行"]
    C --> Z(["返回有效数据行"])
```

## 代码实现 / Implementation

### Python

> 源码：[2883 Drop Missing Data.py](./2883%20Drop%20Missing%20Data.py)

```python
# @desc see:https://leetcode.com/problems/drop-missing-data/description/

import pandas as pd


def dropMissingData(students: pd.DataFrame) -> pd.DataFrame:
    return students[students['name'].notnull()]
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2883](https://leetcode.cn/problems/drop-missing-data/description/) · [LeetCode #2883](https://leetcode.com/problems/drop-missing-data/description/)。
