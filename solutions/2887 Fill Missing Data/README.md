# [2887. 填充缺失值 (Fill Missing Data)](https://leetcode.cn/problems/fill-missing-data/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/fill-missing-data/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fill-missing-data/description/) | 源码：[Python](./2887%20Fill%20Missing%20Data.py)

## 题目描述

<pre>
DataFrame <code>products</code>
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| name        | object |
| quantity    | int    |
| price       | int    |
+-------------+--------+
</pre>

<p>编写一个解决方案，在 <code>quantity</code> 列中将缺失的值填充为&nbsp;<code><strong>0</strong></code>。</p>

<p>返回结果如下示例所示。</p>

<p>&nbsp;</p>
<strong class="example">示例 1：</strong>

<pre>
<strong>输入：
</strong>+-----------------+----------+-------+
| name            | quantity | price |
+-----------------+----------+-------+
| Wristwatch      | 32       | 135   |
| WirelessEarbuds | None     | 821   |
| GolfClubs       | None     | 9319  |
| Printer         | 849      | 3051  |
+-----------------+----------+-------+
<strong>输出：
</strong>+-----------------+----------+-------+
| name            | quantity | price |
+-----------------+----------+-------+
| Wristwatch      | 32       | 135   |
| WirelessEarbuds | 0        | 821   |
| GolfClubs       | 0        | 9319  |
| Printer         | 849      | 3051  |
+-----------------+----------+-------+
<b>解释：</b>
Toaster 和 Headphones 的数量被填充为 0。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> `quantity` 的空值应填 $0$。`fillna(0)` 只作用于该列，其它列的缺失保持不动。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Null quantities should become $0$. `fillna(0)` on that column leaves missing values in other columns untouched.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入数据框 products"]) --> A["选取列 products['quantity']"]
    A --> B["调用 fillna(0) 填充缺失值"]
    B --> C["写回原列且不改动其他列"]
    C --> Z(["返回填充后的 products"])
```

## 代码实现 / Implementation

### Python

> 源码：[2887 Fill Missing Data.py](./2887%20Fill%20Missing%20Data.py)

```python
# @desc see:https://leetcode.com/problems/fill-missing-data/description/

import pandas as pd


def fillMissingValues(products: pd.DataFrame) -> pd.DataFrame:
    products['quantity'] = products['quantity'].fillna(0)
    return products
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2887](https://leetcode.cn/problems/fill-missing-data/description/) · [LeetCode #2887](https://leetcode.com/problems/fill-missing-data/description/)。
