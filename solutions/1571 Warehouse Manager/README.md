# [1571. 仓库经理 (Warehouse Manager) 🔒](https://leetcode.cn/problems/warehouse-manager/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/warehouse-manager/description/) · [LeetCode 英文题面](https://leetcode.com/problems/warehouse-manager/description/) | 源码：[SQL](./1571%20Warehouse%20Manager.sql)

## 题目描述

<p>表:&nbsp;<code>Warehouse</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| name         | varchar |
| product_id   | int     |
| units        | int     |
+--------------+---------+
(name, product_id) 是该表主键(具有唯一值的列的组合).
该表的行包含了每个仓库的所有商品信息.
</pre>

<p>&nbsp;</p>

<p>表: <code>Products</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| product_id    | int     |
| product_name  | varchar |
| Width         | int     |
| Length        | int     |
| Height        | int     |
+---------------+---------+
product_id 是该表主键(具有唯一值的列).
该表的行包含了每件商品以英尺为单位的尺寸(宽度, 长度和高度)信息.
</pre>

<p>&nbsp;</p>

<p>编写解决方案报告每个仓库的存货量是多少立方英尺。</p>

<p>返回结果没有顺序要求。</p>

<p>返回结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<code><strong>输入：</strong>
Warehouse 表</code>:
+------------+--------------+-------------+
| name       | product_id   | units       |
+------------+--------------+-------------+
| LCHouse1   | 1            | 1           |
| LCHouse1   | 2            | 10          |
| LCHouse1   | 3            | 5           |
| LCHouse2   | 1            | 2           |
| LCHouse2   | 2            | 2           |
| LCHouse3   | 4            | 1           |
+------------+--------------+-------------+
Products 表:
+------------+--------------+------------+----------+-----------+
| product_id | product_name | Width      | Length   | Height    |
+------------+--------------+------------+----------+-----------+
| 1          | LC-TV        | 5          | 50       | 40        |
| 2          | LC-KeyChain  | 5          | 5        | 5         |
| 3          | LC-Phone     | 2          | 10       | 10        |
| 4          | LC-T-Shirt   | 4          | 10       | 20        |
+------------+--------------+------------+----------+-----------+
<strong>输出：</strong>
+----------------+------------+
| warehouse_name<code> </code>| volume<code>   </code>  | 
+----------------+------------+
| LCHouse1       | 12250      | 
| LCHouse2       | 20250      |
| LCHouse3       | 800        |
+----------------+------------+
<strong>解释：</strong>
Id为1的商品(LC-TV)的存货量为 5x50x40 = 10000
Id为2的商品(LC-KeyChain)的存货量为 5x5x5 = 125 
Id为3的商品(LC-Phone)的存货量为 2x10x10 = 200
Id为4的商品(LC-T-Shirt)的存货量为 4x10x20 = 800
仓库LCHouse1: 1个单位的LC-TV + 10个单位的LC-KeyChain + 5个单位的LC-Phone.
&nbsp;         总存货量为: 1*10000 + 10*125  + 5*200 = 12250 立方英尺
仓库LCHouse2: 2个单位的LC-TV + 2个单位的LC-KeyChain.
&nbsp;         总存货量为: 2*10000 + 2*125 = 20250 立方英尺
仓库LCHouse3: 1个单位的LC-T-Shirt.
          总存货量为: 1*800 = 800 立方英尺.</pre>

## 解题思路（中文）

### 方法一：等值连接 + 分组求和

> **思考**
>
> 求每个仓库存货的总体积。体积是商品长宽高与件数的乘积，件数在仓库表、尺寸在商品表，必须先对齐。
>
> 按 $\textit{product\_id}$ 连接后，以仓库名为组，对 $\textit{width}\times \textit{length}\times \textit{height}\times \textit{units}$ 求和，即得各仓库体积。

我们可以使用等值连接将 `Warehouse` 表和 `Products` 表按照 $\textit{product\_id}$ 进行连接，并按照仓库名称进行分组，然后使用 `SUM` 函数计算每个仓库的存货量。

## Solution Explanation (English)

### Solution 1: Inner Join + Group By + Sum Function

> **Thinking**
>
> Compute each warehouse's total volume. Volume is the product of a product's dimensions and the stored unit count; those columns live in two tables.
>
> Join on $\textit{product\_id}$, group by warehouse name, and sum $\textit{width}\times \textit{length}\times \textit{height}\times \textit{units}$.

We can use an inner join to join the `Warehouse` table and the `Products` table on the condition of $\textit{product\_id}$, and then group by warehouse name to calculate the inventory of each warehouse using the `SUM` function.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["读取 Warehouse 与 Products"]) --> A["按 product_id 等值连接两表"]
    A --> B["按仓库名 name 分组"]
    B --> C["汇总每组 SUM(width × length × height × units)"]
    C --> Z(["输出各仓库名称与总体积"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1571 Warehouse Manager.sql](./1571%20Warehouse%20Manager.sql)

```sql
-- @desc see:https://leetcode.com/problems/warehouse-manager/description/

# Write your MySQL query statement below
SELECT
    name AS warehouse_name,
    SUM(width * length * height * units) AS volume
FROM Warehouse
JOIN Products USING (product_id)
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1571](https://leetcode.cn/problems/warehouse-manager/description/) · [LeetCode #1571](https://leetcode.com/problems/warehouse-manager/description/)。
