# [2882. 删去重复的行 (Drop Duplicate Rows)](https://leetcode.cn/problems/drop-duplicate-rows/description/)

> **难度**：简单 (`Easy`) | **分类**：`pandas` | **标签**：`Pandas`
>
> [力扣中文题面](https://leetcode.cn/problems/drop-duplicate-rows/description/) · [LeetCode 英文题面](https://leetcode.com/problems/drop-duplicate-rows/description/) | 源码：[Python](./2882%20Drop%20Duplicate%20Rows.py)

## 题目描述

<pre>
DataFrame customers
+-------------+--------+
| Column Name | Type   |
+-------------+--------+
| customer_id | int    |
| name        | object |
| email       | object |
+-------------+--------+
</pre>

<p>在 DataFrame 中基于&nbsp;<code>email</code>&nbsp;列存在一些重复行。</p>

<p>编写一个解决方案，删除这些重复行，仅保留第一次出现的行。</p>

<p>返回结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<b>输入：</b>
+-------------+---------+---------------------+
| customer_id | name    | email               |
+-------------+---------+---------------------+
| 1           | Ella    | emily@example.com   |
| 2           | David   | michael@example.com |
| 3           | Zachary | sarah@example.com   |
| 4           | Alice   | john@example.com    |
| 5           | Finn    | john@example.com    |
| 6           | Violet  | alice@example.com   |
+-------------+---------+---------------------+
<b>输出：</b>
+-------------+---------+---------------------+
| customer_id | name    | email               |
+-------------+---------+---------------------+
| 1           | Ella    | emily@example.com   |
| 2           | David   | michael@example.com |
| 3           | Zachary | sarah@example.com   |
| 4           | Alice   | john@example.com    |
| 6           | Violet  | alice@example.com   |
+-------------+---------+---------------------+
<b>解释：</b>
Alice (customer_id = 4) 和 Finn (customer_id = 5) 都使用 john@example.com，因此只保留该邮箱地址的第一次出现。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 重复以 `email` 为准。`drop_duplicates(subset=['email'])` 保留首次出现的行，符合题意。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Duplicates are defined by `email`. `drop_duplicates(subset=['email'])` keeps the first occurrence of each address.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入数据框 customers"]) --> A["指定去重基准列 subset=['email']"]
    A --> B["调用 drop_duplicates 检测重复"]
    B --> C["保留首次出现的客户记录"]
    C --> Z(["返回去重后的数据框"])
```

## 代码实现 / Implementation

### Python

> 源码：[2882 Drop Duplicate Rows.py](./2882%20Drop%20Duplicate%20Rows.py)

```python
# @desc see:https://leetcode.com/problems/drop-duplicate-rows/description/

import pandas as pd


def dropDuplicateEmails(customers: pd.DataFrame) -> pd.DataFrame:
    return customers.drop_duplicates(subset=['email'])
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2882](https://leetcode.cn/problems/drop-duplicate-rows/description/) · [LeetCode #2882](https://leetcode.com/problems/drop-duplicate-rows/description/)。
