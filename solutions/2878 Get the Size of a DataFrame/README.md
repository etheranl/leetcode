# [2878. 获取 DataFrame 的大小 (Get the Size of a DataFrame)](https://leetcode.cn/problems/get-the-size-of-a-dataframe/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/get-the-size-of-a-dataframe/description/) · [LeetCode 英文题面](https://leetcode.com/problems/get-the-size-of-a-dataframe/description/) | 源码：[Python](./2878%20Get%20the%20Size%20of%20a%20DataFrame.py)

## 题目描述

<pre>
DataFrame <code>players:</code>
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| player_id   | int    |
| name        | object |
| age         | int    |
| position    | object |
| ...         | ...    |
+-------------+--------+
</pre>

<p>编写一个解决方案，计算并显示&nbsp;<code>players</code>&nbsp;的&nbsp;<strong>行数和列数</strong>。</p>

<p>将结果返回为一个数组：</p>

<p><code>[number of rows, number of columns]</code></p>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<strong>输入：
</strong>+-----------+----------+-----+-------------+--------------------+
| player_id | name     | age | position    | team               |
+-----------+----------+-----+-------------+--------------------+
| 846       | Mason    | 21  | Forward     | RealMadrid         |
| 749       | Riley    | 30  | Winger      | Barcelona          |
| 155       | Bob      | 28  | Striker     | ManchesterUnited   |
| 583       | Isabella | 32  | Goalkeeper  | Liverpool          |
| 388       | Zachary  | 24  | Midfielder  | BayernMunich       |
| 883       | Ava      | 23  | Defender    | Chelsea            |
| 355       | Violet   | 18  | Striker     | Juventus           |
| 247       | Thomas   | 27  | Striker     | ParisSaint-Germain |
| 761       | Jack     | 33  | Midfielder  | ManchesterCity     |
| 642       | Charlie  | 36  | Center-back | Arsenal            |
+-----------+----------+-----+-------------+--------------------+<strong>
输出：
</strong>[10, 5]
<b>解释：</b>
这个 DataFrame 包含 10 行和 5 列。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要返回行数与列数组成的列表。`shape` 恰为这两个量，转为列表即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The required pair is the number of rows and columns. `shape` already stores both; converting it to a list is enough.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入数据框 players"]) --> A["读取属性 players.shape"]
    A --> B["提取元组的行数与列数"]
    B --> C["使用 list() 转为列表"]
    C --> Z(["返回 [行数, 列数]"])
```

## 代码实现 / Implementation

### Python

> 源码：[2878 Get the Size of a DataFrame.py](./2878%20Get%20the%20Size%20of%20a%20DataFrame.py)

```python
# @desc see:https://leetcode.com/problems/get-the-size-of-a-dataframe/description/

import pandas as pd


def getDataframeSize(players: pd.DataFrame) -> list[int]:
    return list(players.shape)
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2878](https://leetcode.cn/problems/get-the-size-of-a-dataframe/description/) · [LeetCode #2878](https://leetcode.com/problems/get-the-size-of-a-dataframe/description/)。
