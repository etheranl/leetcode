# [1990. 统计实验的数量 (Count the Number of Experiments) 🔒](https://leetcode.cn/problems/count-the-number-of-experiments/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-experiments/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-experiments/description/) | 源码：[SQL](./1990%20Count%20the%20Number%20of%20Experiments.sql)

## 题目描述

<p>表: <code>Experiments</code></p>

<pre>
+-----------------+------+
| Column Name     | Type |
+-----------------+------+
| experiment_id   | int  |
| platform        | enum |
| experiment_name | enum |
+-----------------+------+

experiment_id 是这个表的主键.
platform 是枚举类型的，取值是这三种 ('Android', 'IOS', 'Web') 之一.
experiment_name 也是枚举类型的，取值是这三种 ('Reading', 'Sports', 'Programming') 之一.
这个表包含有关随机实验人员进行的实验的 ID、用于做实验的平台以及实验名称的信息。
</pre>

<p>&nbsp;</p>

<p>写一个 SQL 查询语句，以报告在给定三个实验平台中每种实验完成的次数。请注意，每一对（实验平台、实验名称）都应包含在输出中，包括平台上实验次数是零的。</p>

<p>结果可以以任意顺序给出。</p>

<p>查询的结果如下所示：</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
Experiments table:
+---------------+----------+-----------------+
| experiment_id | platform | experiment_name |
+---------------+----------+-----------------+
| 4             | IOS      | Programming     |
| 13            | IOS      | Sports          |
| 14            | Android  | Reading         |
| 8             | Web      | Reading         |
| 12            | Web      | Reading         |
| 18            | Web      | Programming     |
+---------------+----------+-----------------+
<strong>输出：</strong>
+----------+-----------------+-----------------+
| platform | experiment_name | num_experiments |
+----------+-----------------+-----------------+
| Android  | Reading         | 1               |
| Android  | Sports          | 0               |
| Android  | Programming     | 0               |
| IOS      | Reading         | 0               |
| IOS      | Sports          | 1               |
| IOS      | Programming     | 1               |
| Web      | Reading         | 2               |
| Web      | Sports          | 0               |
| Web      | Programming     | 1               |
+----------+-----------------+-----------------+
<strong>解释：</strong>
在安卓平台上, 我们只做了一个"Reading" 实验.
在 "IOS" 平台上，我们做了一个"Sports" 实验和一个"Programming" 实验.
在 "Web" 平台上，我们做了两个"Reading" 实验和一个"Programming" 实验.
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要输出三个平台与三种实验的全部组合次数，缺测组合应为 $0$。先笛卡尔积出九行模板，再左连接实验表按组合计数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every platform–experiment pair must appear, including zeros. A cartesian product of the three platforms and three names left-joins the fact table and counts rows per pair.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Experiments 表"]) --> A["构造平台集合 P（Android, IOS, Web）"]
    S --> B["构造实验类型集合 Exp（Reading, Sports, Programming）"]
    A --> C["对 P 与 Exp 做笛卡尔积生成 9 种组合模板 T"]
    B --> C
    C --> D["以 T 左连接 Experiments，保留零次实验的组合"]
    D --> E["按 platform 与 experiment_name 分组计数 COUNT(experiment_id)"]
    E --> Z(["输出全组合及对应实验次数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1990 Count the Number of Experiments.sql](./1990%20Count%20the%20Number%20of%20Experiments.sql)

```sql
-- @desc see:https://leetcode.com/problems/count-the-number-of-experiments/description/

# Write your MySQL query statement below
WITH
    P AS (
        SELECT 'Android' AS platform
        UNION
        SELECT 'IOS'
        UNION
        SELECT 'Web'
    ),
    Exp AS (
        SELECT 'Reading' AS experiment_name
        UNION
        SELECT 'Sports'
        UNION
        SELECT 'Programming'
    ),
    T AS (
        SELECT *
        FROM
            P,
            Exp
    )
SELECT platform, experiment_name, COUNT(experiment_id) AS num_experiments
FROM T AS t
LEFT JOIN Experiments USING (platform, experiment_name)
GROUP BY 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1990](https://leetcode.cn/problems/count-the-number-of-experiments/description/) · [LeetCode #1990](https://leetcode.com/problems/count-the-number-of-experiments/description/)。
