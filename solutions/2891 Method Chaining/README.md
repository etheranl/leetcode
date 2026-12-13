# [2891. 方法链 (Method Chaining)](https://leetcode.cn/problems/method-chaining/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/method-chaining/description/) · [LeetCode 英文题面](https://leetcode.com/problems/method-chaining/description/) | 源码：[Python](./2891%20Method%20Chaining.py)

## 题目描述

<pre>
DataFrame <code>animals</code>
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| name        | object |
| species     | object |
| age         | int    |
| weight      | int    |
+-------------+--------+
</pre>

<p>编写一个解决方案来列出体重 <strong>严格超过&nbsp;</strong>&nbsp;<code>100</code>&nbsp; 千克的动物的名称。</p>

<p>按体重 <strong>降序</strong> 返回动物。</p>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b>
DataFrame animals:
+----------+---------+-----+--------+
| name     | species | age | weight |
+----------+---------+-----+--------+
| Tatiana  | Snake   | 98  | 464    |
| Khaled   | Giraffe | 50  | 41     |
| Alex     | Leopard | 6   | 328    |
| Jonathan | Monkey  | 45  | 463    |
| Stefan   | Bear    | 100 | 50     |
| Tommy    | Panda   | 26  | 349    |
+----------+---------+-----+--------+
<b>输出：</b>
+----------+
| name     |
+----------+
| Tatiana  |
| Jonathan |
| Tommy    |
| Alex     |
+----------+
<b>解释：</b>
所有体重超过 100 的动物都应包含在结果表中。
Tatiana 的体重为 464，Jonathan 的体重为 463，Tommy 的体重为 349，Alex 的体重为 328。
结果应按体重降序排序。</pre>

<p>&nbsp;</p>

<p>在 Pandas 中，<strong>方法链</strong> 允许我们在 DataFrame 上执行操作，而无需将每个操作拆分成单独的行或创建多个临时变量。</p>

<p>你能用 <strong>一行</strong> 代码的方法链完成这个任务吗？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 先筛出体重超过 $100$ 的动物，再按体重降序，最后只保留姓名列。链式索引一次完成筛选、排序与投影。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Keep animals heavier than $100$, sort by weight descending, and project the name column. Method chaining performs the filter, sort, and projection in one expression.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入数据框 animals"]) --> A["过滤 weight 大于 100 的行"]
    A --> B["按 weight 降序排列 sort_values"]
    B --> C["只保留 ['name'] 列"]
    C --> Z(["返回重型动物姓名表"])
```

## 代码实现 / Implementation

### Python

> 源码：[2891 Method Chaining.py](./2891%20Method%20Chaining.py)

```python
# @desc see:https://leetcode.com/problems/method-chaining/description/

import pandas as pd


def findHeavyAnimals(animals: pd.DataFrame) -> pd.DataFrame:
    return animals[animals['weight'] > 100].sort_values('weight', ascending=False)[
        ['name']
    ]
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2891](https://leetcode.cn/problems/method-chaining/description/) · [LeetCode #2891](https://leetcode.com/problems/method-chaining/description/)。
