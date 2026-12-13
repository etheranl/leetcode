# [3061. 计算滞留雨水 (Calculate Trapping Rain Water) 🔒](https://leetcode.cn/problems/calculate-trapping-rain-water/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/calculate-trapping-rain-water/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculate-trapping-rain-water/description/) | 源码：[SQL](./3061%20Calculate%20Trapping%20Rain%20Water.sql)

## 题目描述

<p>表：<font face="monospace">Heights</font></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| id          | int  |
| height      | int  |
+-------------+------+
id 是这张表的主键（值互不相同的列），并且保证有序。
这张表的每一行都包含 id 和 height。
</pre>

<p>编写一个解决方案来计算景观中 <strong>沙洲之间</strong> 可以滞留的雨水量，认为每个沙洲的 <strong>宽度</strong> 为 <code>1</code> 个单位。</p>

<p>以 <strong>任何</strong> 顺序返回结果表。</p>

<p>结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong class="example">Example 1:</strong></p>

<pre>
<strong>输入:</strong> 
Heights table:
+-----+--------+
| id  | height |
+-----+--------+
| 1   | 0      |
| 2   | 1      |
| 3   | 0      |
| 4   | 2      |
| 5   | 1      |
| 6   | 0      |
| 7   | 1      |
| 8   | 3      |
| 9   | 2      |
| 10  | 1      |
| 11  | 2      |
| 12  | 1      |
+-----+--------+
<strong>输出:</strong> 
+---------------------+
| total_trapped_water | 
+---------------------+
| 6                   | 
+---------------------+
<strong>解释:</strong> 
<img src="./images/trapping_rain_water.png" style="width: 500px; height: 202px;" />

上面描绘的高度图(在黑色部分)以图形表示，x 轴表示 id，y 轴表示 heights [0,1,0,2,1,0,1,3,2,1,2,1]。在这个场景中，在蓝色部分滞留了 6 个单位的雨水。
</pre>

## 解题思路（中文）

### 方法一：窗口函数 + 求和

> **思考**
>
> 经典接雨水：每位水量为左右最高柱的较小者减去自身。行式数据可用窗口或累计最大代替双指针。
>
> 从左累计最大与从右累计最大分别给出 $l$、 $r$，逐行取 $\min(l,r)-h$ 再求和。
>
> 用 $\texttt{cummax}$ 与反向 $\texttt{cummax}$ 实现两侧最高。

我们使用窗口函数 `MAX(height) OVER (ORDER BY id)` 来计算每个位置及其左边的最大高度，使用 `MAX(height) OVER (ORDER BY id DESC)` 来计算每个位置及其右边的最大高度，分别记为 `l` 和 `r`。那么每个位置上的蓄水量就是 `min(l, r) - height`，最后求和即可。

## Solution Explanation (English)

### Solution 1: Window Function + Summation

> **Thinking**
>
> Classic trapping rain water: each cell holds $\min(L,R)-h$. Tabular data can use running maxima instead of two pointers.
>
> A left running max and a right running max give $l$ and $r$; we sum $\min(l,r)-h$.
>
> $\texttt{cummax}$ and a reversed $\texttt{cummax}$ implement the two sides.

We use the window function `MAX(height) OVER (ORDER BY id)` to calculate the maximum height for each position and its left side, and use `MAX(height) OVER (ORDER BY id DESC)` to calculate the maximum height for each position and its right side, denoted as `l` and `r` respectively. Then, the amount of water stored at each position is `min(l, r) - height`. Finally, we sum them up.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Heights 表"]) --> A["窗口函数按 id 升序求累计最高柱 l"]
    A --> B["窗口函数按 id 降序求右侧累计最高柱 r"]
    B --> C["逐行计算单格存水量 LEAST(l, r) - height"]
    C --> Z(["SUM 求和返回 total_trapped_water"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3061 Calculate Trapping Rain Water.sql](./3061%20Calculate%20Trapping%20Rain%20Water.sql)

```sql
-- @desc see:https://leetcode.com/problems/calculate-trapping-rain-water/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            *,
            MAX(height) OVER (ORDER BY id) AS l,
            MAX(height) OVER (ORDER BY id DESC) AS r
        FROM Heights
    )
SELECT SUM(LEAST(l, r) - height) AS total_trapped_water
FROM T;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3061](https://leetcode.cn/problems/calculate-trapping-rain-water/description/) · [LeetCode #3061](https://leetcode.com/problems/calculate-trapping-rain-water/description/)。
