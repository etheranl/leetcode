# [2253. 动态取消表的旋转 (Dynamic Unpivoting of a Table) 🔒](https://leetcode.cn/problems/dynamic-unpivoting-of-a-table/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/dynamic-unpivoting-of-a-table/description/) · [LeetCode 英文题面](https://leetcode.com/problems/dynamic-unpivoting-of-a-table/description/) | 源码：[SQL](./2253%20Dynamic%20Unpivoting%20of%20a%20Table.sql)

## 题目描述

<p>表: <code>Products</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| product_id  | int     |
| store_name<sub>1</sub> | int     |
| store_name<sub>2</sub> | int     |
|      :      | int     |
|      :      | int     |
|      :      | int     |
| store_name<sub>n</sub> | int     |
+-------------+---------+
product_id 是该表的主键。
该表中的每一行都表示该商品在 n 个不同商店中的价格。
如果商店中没有该商品，则该商店列中的价格将为 null。
不同测试用例的商店名称可能会不同。至少有1家店，最多30家店。
</pre>

<p>&nbsp;</p>

<p><strong>重要提示:</strong> 这个问题针对的是那些对 SQL 有丰富经验的人。如果你是初学者，我们建议你现在跳过它。</p>

<p>实现 <code>UnpivotProducts</code> 过程来重新组织 <code>Products</code> 表，使每一行都有一个产品的 id、销售该商品的商店名称以及该商品在该商店中的价格。如果某个商品在某个商店中不可用，则不要在结果表中包含该 <code>product_id</code> 和 <code>store</code> 组合的行。结果应该有三列:<code>product_id</code>、<code>store</code> 和 <code>price</code>。</p>

<p>过程应该在重新组织表之后返回它。</p>

<p data-group="1-1">以 <strong>任意顺序&nbsp;</strong>返回结果表。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Products 表:
+------------+----------+--------+------+------+
| product_id | LC_Store | Nozama | Shop | Souq |
+------------+----------+--------+------+------+
| 1          | 100      | null   | 110  | null |
| 2          | null     | 200    | null | 190  |
| 3          | null     | null   | 1000 | 1900 |
+------------+----------+--------+------+------+
<strong>输出:</strong> 
+------------+----------+-------+
| product_id | store    | price |
+------------+----------+-------+
| 1          | LC_Store | 100   |
| 1          | Shop     | 110   |
| 2          | Nozama   | 200   |
| 2          | Souq     | 190   |
| 3          | Shop     | 1000  |
| 3          | Souq     | 1900  |
+------------+----------+-------+
<strong>解释:</strong> 
商品 1 在 LC_Store 和 Shop 销售，价格分别为 100 和 110。
商品 2 在 Nozama 和 Souq 销售，价格分别为 200 和 190。
商品 3 在 Shop 和 Souq 出售，价格分别为 1000 和 1900。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 与上一题相反：商店是列，需要拆成 $(\textit{product\_id}, \textit{store}, \textit{price})$ 行，且价格为空的列丢掉。列名同样事先未知，只能从 $\textit{information\_schema}.\textit{columns}$ 读取。
>
> 对每个非 $\textit{product\_id}$ 列生成一段 `SELECT product_id, '列名' store, 列名 price FROM Products WHERE 列名 IS NOT NULL`，再用 $\textit{UNION}$ 拼起来动态执行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The inverse of the previous problem: store names are columns and must become $(\textit{product\_id}, \textit{store}, \textit{price})$ rows, dropping null prices. Column names are unknown, so they come from $\textit{information\_schema}.\textit{columns}$.
>
> Each non-$\textit{product\_id}$ column becomes a $\textit{SELECT}$ that names the store and filters non-null prices; $\textit{UNION}$ concatenates them into one prepared statement.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入宽表 Products"]) --> A["查 information_schema 获非主键列名"]
    A --> B["为每列生成过滤 NULL 的 SELECT 片段"]
    B --> C["GROUP_CONCAT 用 UNION 拼接各片段"]
    C --> D["PREPARE 并 EXECUTE 动态逆透视 SQL"]
    D --> Z(["输出 (product_id, store, price) 行"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2253 Dynamic Unpivoting of a Table.sql](./2253%20Dynamic%20Unpivoting%20of%20a%20Table.sql)

```sql
-- @desc see:https://leetcode.com/problems/dynamic-unpivoting-of-a-table/description/

CREATE PROCEDURE UnpivotProducts()
BEGIN
    # Write your MySQL query statement below.
    SET group_concat_max_len = 5000;
    WITH
        t AS (
            SELECT column_name
            FROM information_schema.columns
            WHERE
                table_schema = DATABASE()
                AND table_name = 'Products'
                AND column_name != 'product_id'
        )
    SELECT
        GROUP_CONCAT(
            'SELECT product_id, \'',
            column_name,
            '\' store, ',
            column_name,
            ' price FROM Products WHERE ',
            column_name,
            ' IS NOT NULL' SEPARATOR ' UNION '
        ) INTO @sql from t;
    PREPARE stmt FROM @sql;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
END;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2253](https://leetcode.cn/problems/dynamic-unpivoting-of-a-table/description/) · [LeetCode #2253](https://leetcode.com/problems/dynamic-unpivoting-of-a-table/description/)。
