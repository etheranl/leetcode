# [1445. 苹果和桔子 (Apples & Oranges) 🔒](https://leetcode.cn/problems/apples-oranges/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/apples-oranges/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apples-oranges/description/) | 源码：[SQL](./1445%20Apples%20%26%20Oranges.sql)

## 题目描述

<p>表: <code>Sales</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| sale_date     | date    |
| fruit         | enum    | 
| sold_num      | int     | 
+---------------+---------+
(sale_date, fruit) 是该表主键(具有唯一值的列的组合)。
该表包含了每一天中"苹果" 和 "桔子"的销售情况。
</pre>

<p>&nbsp;</p>

<p>编写解决方案报告每一天&nbsp;<strong>苹果</strong>&nbsp;和&nbsp;<strong>桔子</strong>&nbsp;销售的数目的差异.</p>

<p>返回的结果表,&nbsp;按照格式为&nbsp;('YYYY-MM-DD') 的 <code>sale_date</code> 排序.</p>

<p>返回结果表如下例所示:</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<code><strong>输入：</strong>
Sales</code> 表:
+------------+------------+-------------+
| sale_date  | fruit      | sold_num    |
+------------+------------+-------------+
| 2020-05-01 | apples     | 10          |
| 2020-05-01 | oranges    | 8           |
| 2020-05-02 | apples     | 15          |
| 2020-05-02 | oranges    | 15          |
| 2020-05-03 | apples     | 20          |
| 2020-05-03 | oranges    | 0           |
| 2020-05-04 | apples     | 15          |
| 2020-05-04 | oranges    | 16          |
+------------+------------+-------------+
<strong>输出：</strong>
+------------+--------------+
| sale_date  | diff         |
+------------+--------------+
| 2020-05-01 | 2            |
| 2020-05-02 | 0            |
| 2020-05-03 | 20           |
| 2020-05-04 | -1           |
+------------+--------------+
<strong>解释：</strong>
在 2020-05-01, 卖了 10 个苹果 和 8 个桔子 (差异为 10 - 8 = 2).
在 2020-05-02, 卖了 15 个苹果 和 15 个桔子 (差异为 15 - 15 = 0).
在 2020-05-03, 卖了 20 个苹果 和 0 个桔子 (差异为 20 - 0 = 20).
在 2020-05-04, 卖了 15 个苹果 和 16 个桔子 (差异为 15 - 16 = -1).
</pre>

## 解题思路（中文）

### 方法一：分组求和

> **思考**
>
> 同一天有苹果与橙子两条销量。按 `sale_date` 分组，苹果计入正、橙子计入负，`SUM` 即当日差值，再按日期排序。

我们可以将数据按照日期分组，然后用 `sum` 函数求出每天苹果和桔子 🔒 的销售差异。如果是苹果，我们就用正数表示，如果是桔子，我们就用负数表示。最后我们按照日期排序即可。

## Solution Explanation (English)

### Solution 1: Group By + Sum

> **Thinking**
>
> Each day has apple and orange rows. Group by `sale_date`, add apple sales and subtract orange sales, then order by date.

We can group the data by date, and then use the `sum` function to calculate the difference in sales between apples and oranges for each day. If it is an apple, we represent it with a positive number, and if it is an orange, we represent it with a negative number. Finally, we sort the data by date.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入水果销量表 Sales"]) --> A["按 sale_date 进行 GROUP BY 分组"]
    A --> B["用 IF(fruit = 'apples', sold_num, -sold_num) 转化销量符号"]
    B --> C["对转化后的数值执行 SUM 求当日差值 diff"]
    C --> D["按 sale_date 升序排列结果"]
    D --> Z(["输出每日苹果与桔子的销量差"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1445 Apples & Oranges.sql](./1445%20Apples%20%26%20Oranges.sql)

```sql
-- @desc see:https://leetcode.com/problems/apples-oranges/description/

# Write your MySQL query statement below
SELECT
    sale_date,
    SUM(IF(fruit = 'apples', sold_num, -sold_num)) AS diff
FROM Sales
GROUP BY 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1445](https://leetcode.cn/problems/apples-oranges/description/) · [LeetCode #1445](https://leetcode.com/problems/apples-oranges/description/)。
