# [2888. 重塑数据：连结 (Reshape Data: Concatenate)](https://leetcode.cn/problems/reshape-data-concatenate/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/reshape-data-concatenate/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reshape-data-concatenate/description/) | 源码：[Python](./2888%20Reshape%20Data%20Concatenate.py)

## 题目描述

<pre>
DataFrame <code>df1</code>
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| student_id  | int    |
| name        | object |
| age         | int    |
+-------------+--------+

DataFrame <code>df2</code>
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| student_id  | int    |
| name        | object |
| age         | int    |
+-------------+--------+

</pre>

<p>编写一个解决方案，将两个&nbsp;DataFrames <b>垂直 </b>连接成一个&nbsp;DataFrame。</p>

<p>结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：
df1</strong>
+------------+---------+-----+
| student_id | name    | age |
+------------+---------+-----+
| 1          | Mason   | 8   |
| 2          | Ava     | 6   |
| 3          | Taylor  | 15  |
| 4          | Georgia | 17  |
+------------+---------+-----+
<strong>df2
</strong>+------------+------+-----+
| student_id | name | age |
+------------+------+-----+
| 5          | Leo  | 7   |
| 6          | Alex | 7   |
+------------+------+-----+
<b>输出：</b>
+------------+---------+-----+
| student_id | name    | age |
+------------+---------+-----+
| 1          | Mason   | 8   |
| 2          | Ava     | 6   |
| 3          | Taylor  | 15  |
| 4          | Georgia | 17  |
| 5          | Leo     | 7   |
| 6          | Alex    | 7   |
+------------+---------+-----+
<strong>解释：
</strong>两个 DataFrame 被垂直堆叠，它们的行被合并。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两表列结构相同，需纵向拼接。`concat` 并 `ignore_index=True` 重新编号，避免沿用各自原来的行号。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The two frames share columns and should be stacked. `concat` with `ignore_index=True` rebuilds the index instead of keeping the original row labels.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入结构相同的 df1 与 df2"]) --> A["传入列表 [df1, df2]"]
    A --> B["调用 pd.concat 纵向拼接两表"]
    B --> C["设置 ignore_index=True 重编索引"]
    C --> Z(["返回合并后的 DataFrame"])
```

## 代码实现 / Implementation

### Python

> 源码：[2888 Reshape Data Concatenate.py](./2888%20Reshape%20Data%20Concatenate.py)

```python
# @desc see:https://leetcode.com/problems/reshape-data-concatenate/description/

import pandas as pd


def concatenateTables(df1: pd.DataFrame, df2: pd.DataFrame) -> pd.DataFrame:
    return pd.concat([df1, df2], ignore_index=True)
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2888](https://leetcode.cn/problems/reshape-data-concatenate/description/) · [LeetCode #2888](https://leetcode.com/problems/reshape-data-concatenate/description/)。
