# [2877. 从表中创建 DataFrame (Create a DataFrame from List)](https://leetcode.cn/problems/create-a-dataframe-from-list/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/create-a-dataframe-from-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/create-a-dataframe-from-list/description/) | 源码：[Python](./2877%20Create%20a%20DataFrame%20from%20List.py)

## 题目描述

<p>编写一个解决方案，基于名为&nbsp;&nbsp;<code>student_data</code>&nbsp;的二维列表&nbsp;<b>创建 </b>一个 DataFrame 。这个二维列表包含一些学生的 ID 和年龄信息。</p>

<p>DataFrame 应该有两列，&nbsp;<code>student_id</code>&nbsp;和&nbsp;<code>age</code>，并且与原始二维列表的顺序相同。</p>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：
</strong>student_data:<strong>
</strong><code>[
  [1, 15],
  [2, 11],
  [3, 11],
  [4, 20]
]</code>
<b>输出：</b>
+------------+-----+
| student_id | age |
+------------+-----+
| 1          | 15  |
| 2          | 11  |
| 3          | 11  |
| 4          | 20  |
+------------+-----+
<b>解释：</b>
基于 student_data 创建了一个 DataFrame，包含 student_id 和 age 两列。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 二维列表已按行给出学生编号与年龄，直接交给 `DataFrame` 并指定列名即可，无需逐行手工插入。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The nested list already holds one student per row. Passing it to `DataFrame` with the two column names builds the table without row-wise insertion.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入二维列表 student_data"]) --> A["解析每行学生编号与年龄"]
    A --> B["指定列名 student_id 与 age"]
    B --> C["调用 pd.DataFrame 构造数据框"]
    C --> Z(["返回新建的 DataFrame"])
```

## 代码实现 / Implementation

### Python

> 源码：[2877 Create a DataFrame from List.py](./2877%20Create%20a%20DataFrame%20from%20List.py)

```python
# @desc see:https://leetcode.com/problems/create-a-dataframe-from-list/description/

import pandas as pd


def createDataframe(student_data: list[list[int]]) -> pd.DataFrame:
    return pd.DataFrame(student_data, columns=['student_id', 'age'])
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2877](https://leetcode.cn/problems/create-a-dataframe-from-list/description/) · [LeetCode #2877](https://leetcode.com/problems/create-a-dataframe-from-list/description/)。
