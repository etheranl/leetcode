# [2889. 数据重塑：透视 (Reshape Data: Pivot)](https://leetcode.cn/problems/reshape-data-pivot/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/reshape-data-pivot/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reshape-data-pivot/description/) | 源码：[Python](./2889%20Reshape%20Data%20Pivot.py)

## 题目描述

<pre>
DataFrame <code>weather</code>
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| city        | object |
| month       | object |
| temperature | int    |
+-------------+--------+
</pre>

<p>编写一个解决方案，以便将数据&nbsp;<strong>旋转</strong>，使得每一行代表特定月份的温度，而每个城市都是一个单独的列。</p>

<p>输出结果格式如下示例所示。</p>

<p>&nbsp;</p>
<b>示例 1:</b>

<pre>
<b>输入：</b>
+--------------+----------+-------------+
| city         | month    | temperature |
+--------------+----------+-------------+
| Jacksonville | January  | 13          |
| Jacksonville | February | 23          |
| Jacksonville | March    | 38          |
| Jacksonville | April    | 5           |
| Jacksonville | May      | 34          |
| ElPaso       | January  | 20          |
| ElPaso       | February | 6           |
| ElPaso       | March    | 26          |
| ElPaso       | April    | 2           |
| ElPaso       | May      | 43          |
+--------------+----------+-------------+
<code><b>输出：</b>
+----------+--------+--------------+
| month    | ElPaso | Jacksonville |
+----------+--------+--------------+
| April    | 2      | 5            |
| February | 6      | 23           |
| January  | 20     | 13           |
| March    | 26     | 38           |
| May      | 43     | 34           |
+----------+--------+--------------+</code>
<strong>解释：
</strong>表格被旋转，每一列代表一个城市，每一行代表特定的月份。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要把月份作行、城市作列、气温作值。`pivot` 按这三维重塑，每个（月份，城市）对应唯一温度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Months should become the index, cities the columns, and temperatures the values. `pivot` reshapes those three fields, each (month, city) holding a unique temperature.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入长表 weather"]) --> A["指定 index='month' 作行索引"]
    A --> B["指定 columns='city' 作列名"]
    B --> C["调用 pivot 填充 values='temperature'"]
    C --> Z(["返回透视后的宽表"])
```

## 代码实现 / Implementation

### Python

> 源码：[2889 Reshape Data Pivot.py](./2889%20Reshape%20Data%20Pivot.py)

```python
# @desc see:https://leetcode.com/problems/reshape-data-pivot/description/

import pandas as pd


def pivotTable(weather: pd.DataFrame) -> pd.DataFrame:
    return weather.pivot(index='month', columns='city', values='temperature')
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2889](https://leetcode.cn/problems/reshape-data-pivot/description/) · [LeetCode #2889](https://leetcode.com/problems/reshape-data-pivot/description/)。
