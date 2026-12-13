# [2890. 重塑数据：融合 (Reshape Data: Melt)](https://leetcode.cn/problems/reshape-data-melt/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/reshape-data-melt/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reshape-data-melt/description/) | 源码：[Python](./2890%20Reshape%20Data%20Melt.py)

## 题目描述

<pre>
DataFrame <code>report</code>
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| product     | object |
| quarter_1   | int    |
| quarter_2   | int    |
| quarter_3   | int    |
| quarter_4   | int    |
+-------------+--------+
</pre>

<p>编写一个解决方案，将数据 <strong>重塑</strong> 成每一行表示特定季度产品销售数据的形式。</p>

<p>结果格式如下例所示：</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：
</strong>+-------------+-----------+-----------+-----------+-----------+
| product     | quarter_1 | quarter_2 | quarter_3 | quarter_4 |
+-------------+-----------+-----------+-----------+-----------+
| Umbrella    | 417       | 224       | 379       | 611       |
| SleepingBag | 800       | 936       | 93        | 875       |
+-------------+-----------+-----------+-----------+-----------+
<strong>输出：</strong>
+-------------+-----------+-------+
| product     | quarter   | sales |
+-------------+-----------+-------+
| Umbrella    | quarter_1 | 417   |
| SleepingBag | quarter_1 | 800   |
| Umbrella    | quarter_2 | 224   |
| SleepingBag | quarter_2 | 936   |
| Umbrella    | quarter_3 | 379   |
| SleepingBag | quarter_3 | 93    |
| Umbrella    | quarter_4 | 611   |
| SleepingBag | quarter_4 | 875   |
+-------------+-----------+-------+
<strong>解释：</strong>
DataFrame 已从宽格式重塑为长格式。每一行表示一个季度内产品的销售情况。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 宽表的各季度列应收成「季度、销量」两列。`melt` 以 `product` 为标识变量，其余列转入长表。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Quarter columns should collapse into a quarter name and a sales value. `melt` keeps `product` as the identifier and unpivots the rest.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入宽表 report"]) --> A["固定标识列 id_vars=['product']"]
    A --> B["其余季度列转成 var_name='quarter'"]
    B --> C["调用 pd.melt 将值存入 value_name='sales'"]
    C --> Z(["返回融合后的长表"])
```

## 代码实现 / Implementation

### Python

> 源码：[2890 Reshape Data Melt.py](./2890%20Reshape%20Data%20Melt.py)

```python
# @desc see:https://leetcode.com/problems/reshape-data-melt/description/

import pandas as pd


def meltTable(report: pd.DataFrame) -> pd.DataFrame:
    return pd.melt(report, id_vars=['product'], var_name='quarter', value_name='sales')
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2890](https://leetcode.cn/problems/reshape-data-melt/description/) · [LeetCode #2890](https://leetcode.com/problems/reshape-data-melt/description/)。
