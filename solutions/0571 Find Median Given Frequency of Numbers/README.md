# [571. 给定数字的频率查询中位数 (Find Median Given Frequency of Numbers) 🔒](https://leetcode.cn/problems/find-median-given-frequency-of-numbers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-median-given-frequency-of-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-median-given-frequency-of-numbers/description/) | 源码：[SQL](./571%20Find%20Median%20Given%20Frequency%20of%20Numbers.sql)

## 题目描述

<p><code>Numbers</code> 表：</p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| num         | int  |
| frequency   | int  |
+-------------+------+
num 是这张表的主键(具有唯一值的列)。
这张表的每一行表示某个数字在该数据库中的出现频率。</pre>

<p>&nbsp;</p>
<a href="https://baike.baidu.com/item/%E4%B8%AD%E4%BD%8D%E6%95%B0/3087401" target="_blank"><strong>中位数</strong></a> 是将数据样本中半数较高值和半数较低值分隔开的值。

<p>编写解决方案，解压 <code>Numbers</code> 表，报告数据库中所有数字的 <strong>中位数</strong> 。结果四舍五入至 <strong>一位小数</strong> 。</p>

<p>返回结果如下例所示。</p>

<p>&nbsp;</p>

<div class="top-view__1vxA">
<div class="original__bRMd">
<div>
<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong> 
Numbers 表：
+-----+-----------+
| num | frequency |
+-----+-----------+
| 0   | 7         |
| 1   | 1         |
| 2   | 3         |
| 3   | 1         |
+-----+-----------+
<strong>输出：</strong>
+--------+
| median |
+--------+
| 0.0    |
+--------+
<strong>解释：</strong>
如果解压这个 Numbers 表，可以得到 [0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2, 3] ，所以中位数是 (0 + 0) / 2 = 0 。
</pre>
</div>
</div>
</div>

## 解题思路（中文）

### 方法一：开窗函数

> **思考**
>
> 每个数带频率，中位数落在按值展开后的中间位置。把频率展开成一行不现实。
>
> 两边各做频率前缀： $\textit{rk1}$ 从左累加， $\textit{rk2}$ 从右累加， $s$ 为总个数。满足 $\textit{rk1} \ge s/2$ 且 $\textit{rk2} \ge s/2$ 的 $\textit{num}$ 恰好覆盖中位（偶数时为中间两个，再平均）。`ROUND(..., 1)` 保留一位小数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each value has a frequency; the median is the middle of the expanded sequence. Expanding the rows is unnecessary.
>
> Prefix frequencies from the left ($\textit{rk1}$) and the right ($\textit{rk2}$), with $s$ the total count. Rows with $\textit{rk1} \ge s/2$ and $\textit{rk2} \ge s/2$ are the middle value or the two middle values; average them. `ROUND(..., 1)` keeps one decimal.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Numbers 表"]) --> A["按 num 升序窗口累加 frequency 得 rk1"]
    A --> B["按 num 降序累加得 rk2, 全局窗口求和得 s"]
    B --> C["过滤 rk1 ≥ s/2 且 rk2 ≥ s/2"]
    C --> Z(["计算 ROUND(AVG(num), 1) 输出中位数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[571 Find Median Given Frequency of Numbers.sql](./571%20Find%20Median%20Given%20Frequency%20of%20Numbers.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-median-given-frequency-of-numbers/description/

# Write your MySQL query statement below
WITH
    t AS (
        SELECT
            *,
            SUM(frequency) OVER (ORDER BY num ASC) AS rk1,
            SUM(frequency) OVER (ORDER BY num DESC) AS rk2,
            SUM(frequency) OVER () AS s
        FROM Numbers
    )
SELECT ROUND(AVG(num), 1) AS median
FROM t
WHERE rk1 >= s / 2 AND rk2 >= s / 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #571](https://leetcode.cn/problems/find-median-given-frequency-of-numbers/description/) · [LeetCode #571](https://leetcode.com/problems/find-median-given-frequency-of-numbers/description/)。
