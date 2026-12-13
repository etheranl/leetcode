# [3052. 最大化商品 (Maximize Items) 🔒](https://leetcode.cn/problems/maximize-items/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-items/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-items/description/) | 源码：[SQL](./3052%20Maximize%20Items.sql)

## 题目描述

<p>表：<font face="monospace"><code>Inventory</code></font></p>

<pre>
+----------------+---------+ 
| Column Name    | Type    | 
+----------------+---------+ 
| item_id        | int     | 
| item_type      | varchar |
| item_category  | varchar |
| square_footage | decimal |
+----------------+---------+
item_id 是这张表中有不同值的列。
每一行包含 item id，item type，item category 和 sqaure footage。
</pre>

<p>Leetcode 仓库想要最大化它能够在&nbsp;<code>500,000</code> 平方英尺的仓库中储存的商品数。他想要尽可能多地存储 <strong>主要</strong> 商品，然后用 <strong>剩下</strong> 的空间存储最大数量的 <strong>非主要</strong> 商品。</p>

<p>编写一个解决方案来找到能够在&nbsp;<code>500,000</code>&nbsp;平方英尺的仓库中存储&nbsp;<b>主要</b>&nbsp;和&nbsp;<strong>非主要</strong>&nbsp;商品的数量。输出商品类型&nbsp;<code>prime_eligible</code>&nbsp;和&nbsp;<code>not_prime</code>，以及能储存商品的最大数量。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>商品 <strong>数</strong> 必须是一个整数。</li>
	<li>如果&nbsp;<strong>not_prime</strong>&nbsp;分类的数量是&nbsp;<code>0</code>，你应当对这部分分类 <strong>输出</strong>&nbsp;<code>0</code>&nbsp;。</li>
</ul>

<p>返回结果表，以商品数 <strong>降序</strong>&nbsp;排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong> 
Inventory 表：
+---------+----------------+---------------+----------------+
| item_id | item_type      | item_category | square_footage | 
+---------+----------------+---------------+----------------+
| 1374    | prime_eligible | Watches       | 68.00          | 
| 4245    | not_prime      | Art           | 26.40          | 
| 5743    | prime_eligible | Software      | 325.00         | 
| 8543    | not_prime      | Clothing      | 64.50          |  
| 2556    | not_prime      | Shoes         | 15.00          |
| 2452    | prime_eligible | Scientific    | 85.00          |
| 3255    | not_prime      | Furniture     | 22.60          | 
| 1672    | prime_eligible | Beauty        | 8.50           |  
| 4256    | prime_eligible | Furniture     | 55.50          |
| 6325    | prime_eligible | Food          | 13.20          | 
+---------+----------------+---------------+----------------+
<strong>输出：</strong> 
+----------------+-------------+
| item_type      | item_count  | 
+----------------+-------------+
| prime_eligible | 5400        | 
| not_prime      | 8           | 
+----------------+-------------+
<strong>解释：</strong> 
- prime-eligible 分类包括总计 6 件商品，总面积为 555.20 (68 + 325 + 85 + 8.50 + 55.50 + 13.20) 平方英尺。可以存放这 6 种物品的 900 件组合，总计 5400 件，占地 499,680 平方英尺。
- 对于 not_prime 分类，共有 4 件商品，总面积为 128.50 平方英尺。在减去 prime-eligible 商品使用的空间之后 (500,000 - 499,680 = 320)，还有放 2 件 non-prime 商品的空间，在320平方英尺的面积内，共容纳 8 个 non-prime 商品。
输出表以商品数量降序排序。</pre>

## 解题思路（中文）

### 方法一：连接查询 + 合并

> **思考**
>
> 仓库容量 $500000$，优先装满所有 prime 套装，剩余再装非 prime。套装定义为该类型全部物品各一份。
>
> prime 套装面积为该类面积之和 $s$，可装 $\lfloor 500000/s \rfloor$ 套；余数再按非 prime 总面积整除。该类没有物品时，`SUM` 得到 `NULL`，按 $0$ 处理，整座仓库都留给非 prime。
>
> 先求出 $s$，再分别对两类计数并乘上可装套数，用 $\texttt{UNION ALL}$ 拼成两行，并按件数降序输出。

我们先计算出所有 prime_eligible 类型的物品的总面积，记录在 `T` 表的 `s` 字段中。该类没有物品时，`SUM` 的结果是 `NULL`，`IFNULL` 将其记为 $0$。此时不存放 prime 套装，剩余面积就是全部 $500000$。

接下来，我们分别计算 prime_eligible 和 not_prime 类型的物品的数量。当 $s > 0$ 时，prime_eligible 可存放的份数是 $\lfloor \frac{500000}{s} \rfloor$，not_prime 可存放的份数是 $\lfloor \frac{500000 \mod s}{\sum \textit{s1}} \rfloor$；当 $s = 0$ 时，prime 份数为 $0$，not_prime 份数为 $\lfloor \frac{500000}{\sum \textit{s1}} \rfloor$。其中 $\sum \textit{s1}$ 是所有 not_prime 类型的物品的总面积。再分别乘上两类物品的数量，得到两行件数，并按件数降序输出。

## Solution Explanation (English)

### Solution 1: Join Query + Union All

> **Thinking**
>
> The warehouse holds $500000$ and must be filled with complete prime sets first, then leftover space with non-prime sets. A set is one copy of every item of that type.
>
> A prime set has area $s$, the sum of prime items, so we store $\lfloor 500000/s \rfloor$ sets; the remainder is filled by the non-prime total area. An empty prime category makes that sum `NULL`, which we treat as $0$ so the whole warehouse is left for non-prime sets.
>
> Compute $s$, multiply each type’s item count by the number of sets, and return the two rows with $\texttt{UNION ALL}$, ordered by item count descending.

First, we calculate the total area of all items of type `prime_eligible` and record it in the `s` field of table `T`. If that category is empty, `SUM` is `NULL`, so `IFNULL` stores $0$. No prime set is stocked, and the remainder is the full $500000$.

Next, we calculate the number of items of type `prime_eligible` and `not_prime` respectively. For items of type `prime_eligible`, the number of portions we can store is $\lfloor \frac{500000}{s} \rfloor$ when $s > 0$, and $0$ otherwise. For items of type `not_prime`, the number of portions we can store is $\lfloor \frac{500000 \mod s}{\sum \textit{s1}} \rfloor$ when $s > 0$, and $\lfloor \frac{500000}{\sum \textit{s1}} \rfloor$ when $s = 0$. Where $\sum \textit{s1}$ is the total area of all items of type `not_prime`. Multiplying by the number of items of each type gives the two counts. The result is ordered by item count descending.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Inventory 表"]) --> A["CTE 统计 prime_eligible 总面积 s 与件数 cnt"]
    A --> B["计算 prime 可装套数 floor(500000 / s) * cnt"]
    B --> C["用剩余空间 (s=0 时取 500000) 计算 not_prime 可装件数"]
    C --> D["UNION ALL 合并 prime 与 not_prime 两行结果"]
    D --> Z(["按 item_count 降序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3052 Maximize Items.sql](./3052%20Maximize%20Items.sql)

```sql
-- @desc see:https://leetcode.com/problems/maximize-items/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            IFNULL(SUM(square_footage), 0) AS s,
            COUNT(1) AS cnt
        FROM Inventory
        WHERE item_type = 'prime_eligible'
    )
SELECT
    'prime_eligible' AS item_type,
    IF(s = 0, 0, cnt * FLOOR(500000 / s)) AS item_count
FROM T
UNION ALL
SELECT
    'not_prime',
    IFNULL(COUNT(1) * FLOOR(IF(s = 0, 500000, 500000 % s) / SUM(square_footage)), 0)
FROM Inventory
JOIN T
WHERE item_type = 'not_prime'
ORDER BY item_count DESC, item_type DESC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3052](https://leetcode.cn/problems/maximize-items/description/) · [LeetCode #3052](https://leetcode.com/problems/maximize-items/description/)。
