# [608. 树节点 (Tree Node)](https://leetcode.cn/problems/tree-node/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/tree-node/description/) · [LeetCode 英文题面](https://leetcode.com/problems/tree-node/description/) | 源码：[SQL](./608%20Tree%20Node.sql)

## 题目描述

<p>表：<code>Tree</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| id          | int  |
| p_id        | int  |
+-------------+------+
id 是该表中具有唯一值的列。
该表的每行包含树中节点的 id 及其父节点的 id 信息。
给定的结构总是一个有效的树。
</pre>

<p>&nbsp;</p>

<p>树中的每个节点可以是以下三种类型之一：</p>

<ul>
	<li><strong>"Leaf"</strong>：节点是叶子节点。</li>
	<li><strong>"Root"</strong>：节点是树的根节点。</li>
	<li><strong>"Inner"</strong>：节点既不是叶子节点也不是根节点。</li>
</ul>

<p>编写一个解决方案来报告树中每个节点的类型。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/tree1.jpg" style="width: 304px; height: 224px;" />
<pre>
<b>输入：</b>
Tree table:
+----+------+
| id | p_id |
+----+------+
| 1  | null |
| 2  | 1    |
| 3  | 1    |
| 4  | 2    |
| 5  | 2    |
+----+------+
<b>输出：</b>
+----+-------+
| id | type  |
+----+-------+
| 1  | Root  |
| 2  | Inner |
| 3  | Leaf  |
| 4  | Leaf  |
| 5  | Leaf  |
+----+-------+
<b>解释：</b>
节点 1 是根节点，因为它的父节点为空，并且它有子节点 2 和 3。
节点 2 是一个内部节点，因为它有父节点 1 和子节点 4 和 5。
节点 3、4 和 5 是叶子节点，因为它们有父节点而没有子节点。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/tree2.jpg" style="width: 64px; height: 65px;" />
<pre>
<b>输入：</b>
Tree table:
+----+------+
| id | p_id |
+----+------+
| 1  | null |
+----+------+
<b>输出：</b>
+----+-------+
| id | type  |
+----+-------+
| 1  | Root  |
+----+-------+
<b>解释：</b>如果树中只有一个节点，则只需要输出其根属性。
</pre>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与 <a href="https://leetcode.cn/problems/binary-tree-nodes/">3054. 二叉树节点</a> 一致。</p>

## 解题思路（中文）

### 方法一：条件判断 + 子查询

> **思考**
>
> 节点类型由是否有父、是否当过父决定，需对每行做存在性判断。
>
> `CASE` 先认 `p_id IS NULL` 为根，再用 `id IN (SELECT p_id)` 认内部点，其余为叶。一次扫描加子查询即可。

我们可以使用 `CASE WHEN` 条件判断语句来判断每个节点的类型，具体地：

- 如果一个节点的 `p_id` 为 `NULL`，则该节点为根节点；
- 否则，如果一个节点是另一个节点的父节点（这里我们使用子查询来判断），则该节点为内部节点；
- 否则，该节点为叶子节点。

## Solution Explanation (English)

### Solution 1: Conditional Statements + Subquery

> **Thinking**
>
> A node's type depends on whether it has a parent and whether it is someone else's parent.
>
> `CASE` labels `p_id IS NULL` as Root, `id IN (SELECT p_id)` as Inner, and the rest as Leaf.

We can use the `CASE WHEN` conditional statement to determine the type of each node as follows:

- If a node's `p_id` is `NULL`, then it is a root node.
- Otherwise, if a node is the parent node of another node (we use a subquery to determine this), then it is an internal node.
- Otherwise, it is a leaf node.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Tree 表"]) --> A["读取节点 id 与父节点 p_id"]
    A --> B{"CASE 分支判断节点类型"}
    B -->|"p_id IS NULL"| C(["标记为 Root"])
    B -->|"id IN (SELECT p_id)"| D(["标记为 Inner"])
    B -->|"其他情况"| E(["标记为 Leaf"])
```

## 代码实现 / Implementation

### SQL

> 源码：[608 Tree Node.sql](./608%20Tree%20Node.sql)

```sql
-- @desc see:https://leetcode.com/problems/tree-node/description/

# Write your MySQL query statement below
SELECT
    id,
    CASE
        WHEN p_id IS NULL THEN 'Root'
        WHEN id IN (SELECT p_id FROM Tree) THEN 'Inner'
        ELSE 'Leaf'
    END AS type
FROM Tree;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #608](https://leetcode.cn/problems/tree-node/description/) · [LeetCode #608](https://leetcode.com/problems/tree-node/description/)。
