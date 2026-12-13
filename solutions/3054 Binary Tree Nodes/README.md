# [3054. 二叉树节点 (Binary Tree Nodes) 🔒](https://leetcode.cn/problems/binary-tree-nodes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-tree-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-tree-nodes/description/) | 源码：[SQL](./3054%20Binary%20Tree%20Nodes.sql)

## 题目描述

<p>表：<font face="monospace"><code>Tree</code></font></p>

<pre>
+-------------+------+ 
| Column Name | Type | 
+-------------+------+ 
| N           | int  | 
| P           | int  |
+-------------+------+
N 是这张表中具有不同值的列。
每一行中包含 N 和 P，其中 N 表示二叉树中节点的值，P 是 N 的父亲。
</pre>

<p>编写一个解决方案来找到二进制树节点的类型。对于每个节点输出：</p>

<ul>
	<li><strong>Root</strong>：如果节点是根节点。</li>
	<li><strong>Leaf</strong>：如果节点是叶子节点。</li>
	<li><strong>Inner</strong>: 如果节点既不是根节点，也不是叶子节点。</li>
</ul>

<p>返回结果表，根据节点值 <strong>升序排序</strong>。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Tree 表：
+---+------+
| N | P    | 
+---+------+
| 1 | 2    |
| 3 | 2    | 
| 6 | 8    | 
| 9 | 8    | 
| 2 | 5    | 
| 8 | 5    | 
| 5 | null | 
+---+------+
<strong>输出：</strong>
+---+-------+
| N | Type  | 
+---+-------+
| 1 | Leaf  | 
| 2 | Inner |
| 3 | Leaf  |
| 5 | Root  |
| 6 | Leaf  |
| 8 | Inner |
| 9 | Leaf  |    
+---+-------+
<strong>解释：</strong>
- 节点 5 是根节点，因为它没有父节点。
- 节点 1，3，6 和 8 是叶节点，因为它们没有任何子节点。
- 节点 2，4，7 是内部节点，因为它们充当结构中某些节点的父节点。
</pre>

## 解题思路（中文）

### 方法一：左连接

> **思考**
>
> 结点角色由是否有父、是否有子决定。父指针在本表的 $P$ 列，子女需看是否有其它行以该结点为父。
>
> 自左连接 $t_1.N=t_2.P$： $t_1.P$ 为空则为根， $t_2$ 匹配为空则为叶，否则为内部结点。
>
> 连接可能产生多行，对结点去重后按编号排序。

如果一个节点的父节点为空，则它是根节点；如果一个节点不是任何节点的父节点，则它是叶子节点；否则它是内部节点。

因此，我们使用左连接来连接两次 `Tree` 表，连接条件是 `t1.N = t2.P`。那么如果 `t1.P` 为空，则 `t1.N` 是根节点；如果 `t2.P` 为空，则 `t1.N` 是叶子节点；否则 `t1.N` 是内部节点。

## Solution Explanation (English)

### Solution 1: Left Join

> **Thinking**
>
> A node’s role depends on having a parent and having a child. The parent is column $P$; children are other rows that point at this node.
>
> A left self-join on $t_1.N=t_2.P$ distinguishes a null $t_1.P$ (root) from a null $t_2$ (leaf) from an inner node.
>
> The join can duplicate nodes, so we take distinct $N$ and sort.

If a node's parent is null, then it is a root node; if a node is not the parent of any node, then it is a leaf node; otherwise, it is an internal node.

Therefore, we use left join to join the `Tree` table twice, with the join condition being `t1.N = t2.P`. If `t1.P` is null, then `t1.N` is a root node; if `t2.P` is null, then `t1.N` is a leaf node; otherwise, `t1.N` is an internal node.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Tree 表"]) --> A["自左连接 Tree t1 LEFT JOIN t2 ON t1.N = t2.P"]
    A --> B{"t1.P IS NULL?"}
    B -->|"是"| C["判定为 Root"]
    B -->|"否"| D{"t2.P IS NULL?"}
    D -->|"是"| E["无子节点, 判定为 Leaf"]
    D -->|"否"| F["有父也有子, 判定为 Inner"]
    C --> G["对节点 t1.N 去重 DISTINCT"]
    E --> G
    F --> G
    G --> Z(["按节点编号 N 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3054 Binary Tree Nodes.sql](./3054%20Binary%20Tree%20Nodes.sql)

```sql
-- @desc see:https://leetcode.com/problems/binary-tree-nodes/description/

# Write your MySQL query statement below
SELECT DISTINCT
    t1.N AS N,
    IF(t1.P IS NULL, 'Root', IF(t2.P IS NULL, 'Leaf', 'Inner')) AS Type
FROM Tree AS t1
LEFT JOIN Tree AS t2 ON t1.N = t2.p
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3054](https://leetcode.cn/problems/binary-tree-nodes/description/) · [LeetCode #3054](https://leetcode.com/problems/binary-tree-nodes/description/)。
