# [3050. 披萨配料成本分析 (Pizza Toppings Cost Analysis) 🔒](https://leetcode.cn/problems/pizza-toppings-cost-analysis/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/pizza-toppings-cost-analysis/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pizza-toppings-cost-analysis/description/) | 源码：[SQL](./3050%20Pizza%20Toppings%20Cost%20Analysis.sql)

## 题目描述

<p>表：<code><font face="monospace">Toppings</font></code></p>

<pre>
+--------------+---------+ 
| Column Name  | Type    | 
+--------------+---------+ 
| topping_name | varchar | 
| cost         | decimal |
+--------------+---------+
topping_name 是这张表的主键。
这张表的每一行包含配料名和配料的花费。
</pre>

<p>编写一个解决方案根据给定的配料表来计算 <strong>所有可能的&nbsp;<code>3</code>&nbsp;种配料&nbsp;</strong>披萨组合的 <strong>总花费</strong>。总花费必须 <strong>舍入</strong> 到 <code>2</code> 位 <strong>整数</strong>。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>不要</strong>&nbsp;包含 <strong>重复</strong> 配料的披萨。例如，‘Pepperoni, Pepperoni, Onion Pizza’。</li>
	<li>配料 <strong>必须</strong> 以 <strong>字母顺序</strong> 排序。例如，'Chicken, Onions, Sausage'。'Onion, Sausage, Chicken' 不会被通过。</li>
</ul>

<p>返回结果表，以总花费 <strong>降序</strong> 排序，配料的组合 <strong>升序</strong> 排序。</p>

<p>返回格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong> 
Toppings 表：
+--------------+------+
| topping_name | cost |
+--------------+------+
| Pepperoni    | 0.50 |
| Sausage      | 0.70 |
| Chicken      | 0.55 |
| Extra Cheese | 0.40 |
+--------------+------+
<strong>输出：</strong> 
+--------------------------------+------------+
| pizza                          | total_cost | 
+--------------------------------+------------+
| Chicken,Pepperoni,Sausage      | 1.75       |  
| Chicken,Extra Cheese,Sausage   | 1.65       |
| Extra Cheese,Pepperoni,Sausage | 1.60       |
| Chicken,Extra Cheese,Pepperoni | 1.45       | 
+--------------------------------+------------+
<strong>解释：</strong> 
这三种配料只有四种不同的组合：
- Chicken, Pepperoni, Sausage：总花费是 $1.75 (Chicken $0.55，Pepperoni $0.50，Sausage $0.70)。
- Chicken, Extra Cheese, Sausage：总花费是 $1.65 (Chicken $0.55，Extra Cheese $0.40，Sausage $0.70)。
- Extra Cheese, Pepperoni, Sausage：总花费是 $1.60 (Extra Cheese $0.40，Pepperoni $0.50，Sausage $0.70)。
- Chicken, Extra Cheese, Pepperoni：总花费是 $1.45 (Chicken $0.55，Extra Cheese $0.40，Pepperoni $0.50)。
输出表根据总花费降序排序。</pre>

## 解题思路（中文）

### 方法一：窗口函数 + 条件连接

> **思考**
>
> 需要所有三配料组合及其总价，且配料名按字典序拼接。直接对表自连接三次会产生重复排列。
>
> 先按名称排序并赋秩，再用 $r_1<r_2<r_3$ 连接，即可得到每个组合恰好一次，名称也自然有序。
>
> 窗口函数生成秩后做两次不等值连接，按总价降序、名称升序输出。

我们先使用窗口函数，按照 `topping_name` 字段对表进行排序，并为每一行添加一个 `rk` 字段，表示当前行的排名。

然后我们使用条件连接，连接三次表 `T`，分别为 `t1`, `t2`, `t3`。连接条件是 `t1.rk < t2.rk` 和 `t2.rk < t3.rk`。然后我们计算三个配料的总价，按照总价降序排序，再按照配料名升序排序。

## Solution Explanation (English)

### Solution 1: Window Function + Conditional Join

> **Thinking**
>
> We need every three-topping combination and its cost, with names concatenated in lexicographic order. A plain triple self-join would emit permutations.
>
> Ranking names and joining on $r_1<r_2<r_3$ yields each combination once, already in name order.
>
> A window rank plus two inequality joins, then sort by cost descending and name ascending.

First, we use a window function to sort the table by the `topping_name` field and add a `rk` field to each row, representing the ranking of the current row.

Then we use conditional join to join the table `T` three times, named as `t1`, `t2`, `t3` respectively. The join conditions are `t1.rk < t2.rk` and `t2.rk < t3.rk`. After that, we calculate the total price of the three toppings, sort by total price in descending order, and then sort by topping name in ascending order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Toppings 表"]) --> A["窗口函数 RANK() OVER (ORDER BY topping_name) 生成秩 rk"]
    A --> B["基于临时表 T 自连接三次 (t1, t2, t3)"]
    B --> C["连接条件约束 t1.rk 小于 t2.rk 且 t2.rk 小于 t3.rk"]
    C --> D["拼接三配料名 CONCAT 与总成本 sum(cost)"]
    D --> Z(["按总成本降序、配料名升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3050 Pizza Toppings Cost Analysis.sql](./3050%20Pizza%20Toppings%20Cost%20Analysis.sql)

```sql
-- @desc see:https://leetcode.com/problems/pizza-toppings-cost-analysis/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT *, RANK() OVER (ORDER BY topping_name) AS rk
        FROM Toppings
    )
SELECT
    CONCAT(t1.topping_name, ',', t2.topping_name, ',', t3.topping_name) AS pizza,
    t1.cost + t2.cost + t3.cost AS total_cost
FROM T AS t1
JOIN T AS t2 ON t1.rk < t2.rk
JOIN T AS t3 ON t2.rk < t3.rk
ORDER BY 2 DESC, 1 ASC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3050](https://leetcode.cn/problems/pizza-toppings-cost-analysis/description/) · [LeetCode #3050](https://leetcode.com/problems/pizza-toppings-cost-analysis/description/)。
