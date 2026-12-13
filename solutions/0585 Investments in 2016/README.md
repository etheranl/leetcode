# [585. 2016年的投资 (Investments in 2016)](https://leetcode.cn/problems/investments-in-2016/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/investments-in-2016/description/) · [LeetCode 英文题面](https://leetcode.com/problems/investments-in-2016/description/) | 源码：[SQL](./585%20Investments%20in%202016.sql)

## 题目描述

<p><code>Insurance</code> 表：</p>

<div class="original__bRMd">
<div>
<pre>
+-------------+-------+
| Column Name | Type  |
+-------------+-------+
| pid         | int   |
| tiv_2015    | float |
| tiv_2016    | float |
| lat         | float |
| lon         | float |
+-------------+-------+
pid 是这张表的主键(具有唯一值的列)。
表中的每一行都包含一条保险信息，其中：
pid 是投保人的投保编号。
tiv_2015 是该投保人在 2015 年的总投保金额，tiv_2016 是该投保人在 2016 年的总投保金额。
lat 是投保人所在城市的纬度。题目数据确保 lat 不为空。
lon 是投保人所在城市的经度。题目数据确保 lon 不为空。</pre>

<p>&nbsp;</p>

<p>编写解决方案报告 2016 年 (<code>tiv_2016</code>) 所有满足下述条件的投保人的投保金额之和：</p>

<ul>
	<li>他在 2015 年的投保额&nbsp;(<code>tiv_2015</code>) 至少跟一个其他投保人在 2015 年的投保额相同。</li>
	<li>他所在的城市必须与其他投保人都不同（也就是说&nbsp;(<code>lat, lon</code>) 不能跟其他任何一个投保人完全相同）。</li>
</ul>

<p><code>tiv_2016</code> 四舍五入的 <strong>两位小数</strong> 。</p>

<p>查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Insurance 表：
+-----+----------+----------+-----+-----+
| pid | tiv_2015 | tiv_2016 | lat | lon |
+-----+----------+----------+-----+-----+
| 1   | 10       | 5        | 10  | 10  |
| 2   | 20       | 20       | 20  | 20  |
| 3   | 10       | 30       | 20  | 20  |
| 4   | 10       | 40       | 40  | 40  |
+-----+----------+----------+-----+-----+
<strong>输出：</strong>
+----------+
| tiv_2016 |
+----------+
| 45.00    |
+----------+
<strong>解释：
</strong>表中的第一条记录和最后一条记录都满足两个条件。
tiv_2015 值为 10 与第三条和第四条记录相同，且其位置是唯一的。

第二条记录不符合任何一个条件。其 tiv_2015 与其他投保人不同，并且位置与第三条记录相同，这也导致了第三条记录不符合题目要求。
因此，结果是第一条记录和最后一条记录的 tiv_2016 之和，即 45 。</pre>
</div>
</div>

## 解题思路（中文）

### 方法一

> **思考**
>
> 2016 年投保额要满足：2015 年投保额有人相同，且经纬度独一无二。对每行再扫全表是平方级。
>
> 窗口按 `tiv_2015` 计数、按 `(lat, lon)` 计数。留下 $\textit{cnt1}>1$ 且 $\textit{cnt2}=1$ 的行，对其 `tiv_2016` 求和并四舍五入。一次窗口扫描代替相关子查询。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A 2016 policy counts if its 2015 amount is shared and its location is unique. A nested scan per row is quadratic.
>
> Window-count by `tiv_2015` and by `(lat, lon)`. Keep $\textit{cnt1}>1$ and $\textit{cnt2}=1$, sum `tiv_2016`, and round. One window pass replaces correlated subqueries.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Insurance 表"]) --> A["窗口按 tiv_2015 分区计数得 cnt1"]
    A --> B["窗口按 (lat, lon) 分区计数得 cnt2"]
    B --> C["过滤 cnt1 大于 1 且 cnt2 等于 1 的行"]
    C --> Z(["计算 ROUND(SUM(tiv_2016), 2) 输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[585 Investments in 2016.sql](./585%20Investments%20in%202016.sql)

```sql
-- @desc see:https://leetcode.com/problems/investments-in-2016/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            tiv_2016,
            COUNT(1) OVER (PARTITION BY tiv_2015) AS cnt1,
            COUNT(1) OVER (PARTITION BY lat, lon) AS cnt2
        FROM Insurance
    )
SELECT ROUND(SUM(tiv_2016), 2) AS tiv_2016
FROM T
WHERE cnt1 > 1 AND cnt2 = 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #585](https://leetcode.cn/problems/investments-in-2016/description/) · [LeetCode #585](https://leetcode.com/problems/investments-in-2016/description/)。
