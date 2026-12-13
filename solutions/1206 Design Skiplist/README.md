# [1206. 设计跳表 (Design Skiplist)](https://leetcode.cn/problems/design-skiplist/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/design-skiplist/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-skiplist/description/) · [源码文件](./1206%20Design%20Skiplist.js)

## 题目描述

<p>不使用任何库函数，设计一个 <strong>跳表</strong> 。</p>

<p><strong>跳表</strong> 是在 <code>O(log(n))</code> 时间内完成增加、删除、搜索操作的数据结构。跳表相比于树堆与红黑树，其功能与性能相当，并且跳表的代码长度相较下更短，其设计思想与链表相似。</p>

<p>例如，一个跳表包含 <code>[30, 40, 50, 60, 70, 90]</code> ，然后增加 <code>80</code>、<code>45</code> 到跳表中，以下图的方式操作：</p>

<p><img alt="" src="./images/1702370216-mKQcTt-1506_skiplist.gif" style="width: 500px; height: 173px;" /></p>

<p>跳表中有很多层，每一层是一个短的链表。在第一层的作用下，增加、删除和搜索操作的时间复杂度不超过 <code>O(n)</code>。跳表的每一个操作的平均时间复杂度是 <code>O(log(n))</code>，空间复杂度是 <code>O(n)</code>。</p>

<p>了解更多 :&nbsp;<a href="https://oi-wiki.org/ds/skiplist/" target="_blank">https://oi-wiki.org/ds/skiplist/</a></p>

<p>在本题中，你的设计应该要包含这些函数：</p>

<ul>
	<li><code>bool search(int target)</code> : 返回target是否存在于跳表中。</li>
	<li><code>void add(int num)</code>:&nbsp;插入一个元素到跳表。</li>
	<li><code>bool erase(int num)</code>: 在跳表中删除一个值，如果&nbsp;<code>num</code>&nbsp;不存在，直接返回false. 如果存在多个&nbsp;<code>num</code>&nbsp;，删除其中任意一个即可。</li>
</ul>

<p>注意，跳表中可能存在多个相同的值，你的代码需要处理这种情况。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<b>输入</b>
["Skiplist", "add", "add", "add", "search", "add", "search", "erase", "erase", "search"]
[[], [1], [2], [3], [0], [4], [1], [0], [1], [1]]
<strong>输出</strong>
[null, null, null, null, false, null, true, false, true, false]

<strong>解释</strong>
Skiplist skiplist = new Skiplist();
skiplist.add(1);
skiplist.add(2);
skiplist.add(3);
skiplist.search(0);   // 返回 false
skiplist.add(4);
skiplist.search(1);   // 返回 true
skiplist.erase(0);    // 返回 false，0 不在跳表中
skiplist.erase(1);    // 返回 true
skiplist.search(1);   // 返回 false，1 已被擦除
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>0 &lt;= num, target &lt;= 2 * 10<sup>4</sup></code></li>
	<li>调用<code>search</code>, <code>add</code>, &nbsp;<code>erase</code>操作次数不大于&nbsp;<code>5 * 10<sup>4</sup></code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：数据结构

> **思考**
>
> 每次操作可达 $5\times 10^4$，有序数组插入删除为线性，平衡树虽可达 $O(\log n)$ 但实现偏重。跳表用多层前向指针模拟平衡树的分层索引：底层存全部键，上层稀疏抽样。
>
> 查找、插入、删除都从最高层向下降到不超过目标的最近节点，再进入下一层，期望跳跃次数为对数。新节点层数以概率 $p$ 向上生长，使高层保持稀疏。
>
> 实现上用带头节点的多层链表， $\textit{find\_closest}$ 在一层内滑到最接近目标的位置； $\textit{random\_level}$ 决定新节点高度。期望每步 $O(\log n)$，空间与节点数及层高成正比。

跳表的核心思想是使用多个“层级”来存储数据，每一层都相当于一个索引。数据从底层的链表开始逐渐上升到更高层级的链表，最终形成一个多层链表结构。每一层的节点只包含部分数据，这样就可以通过跳跃来减少查找的时间。

在这个问题中，我们使用一个 $\textit{Node}$ 类来表示跳表的节点，每个节点包含一个 $\textit{val}$ 域和一个 $\textit{next}$ 数组，数组的长度为 $\textit{level}$，表示当前节点在每一层的下一个节点。我们使用一个 $\textit{Skiplist}$ 类来实现跳表的操作。

跳表包含一个头节点 $\textit{head}$ 和当前的最大层数 $\textit{level}$。头节点的值设为 $-1$，用于标识链表的起始位置。我们使用一个动态数组 $\textit{next}$ 来存储指向后继节点的指针。

对于 $\textit{search}$ 操作，我们从跳表的最高层开始，逐层向下遍历，直到找到目标节点或者确定目标节点不存在。每层都通过 $\textit{find\_closest}$ 方法跳跃到最接近目标的节点。

对于 $\textit{add}$ 操作，我们首先随机决定新节点的层数。然后，从最高层开始，逐层找到每层中最接近新值的节点，并在相应位置插入新节点。如果插入的层数大于当前跳表的最大层数，我们需要更新跳表的层数。

对于 $\textit{erase}$ 操作，类似于查找操作，遍历跳表的每一层，找到需要删除的节点并删除它。删除节点时需要更新每一层的 $\textit{next}$ 指针。如果跳表的最高层没有节点，则需要减少跳表的层数。

另外，我们定义了一个 $\textit{random\_level}$ 方法来随机决定新节点的层数。该方法会生成一个 $[1, \textit{max\_level}]$ 之间的随机数，直到生成的随机数大于等于 $p$ 为止。还有一个 $\textit{find\_closest}$ 方法用于查找每一层中最接近目标值的节点。

上述操作的时间复杂度为 $O(\log n)$，其中 $n$ 为跳表的节点数。空间复杂度为 $O(n)$。

## Solution Explanation (English)

### Solution 1: Data Structure

> **Thinking**
>
> Up to $5\times 10^4$ operations make linear insert/erase on a sorted array too slow. A balanced tree is $O(\log n)$ but heavy to implement. A skip list mimics layered indexes: the bottom list holds every key, higher lists sample sparsely.
>
> Search, insert, and erase walk from the top level down to the closest node not exceeding the target, then drop a level. Expected jumps are logarithmic. A new node's height grows with probability $p$ so upper levels stay sparse.
>
> We use a multi-level list with a dummy head. $\textit{find\_closest}$ slides within a level; $\textit{random\_level}$ draws the new height. Each operation is $O(\log n)$ expected, with space proportional to nodes and height.

The core idea of a skip list is to use multiple "levels" to store data, with each level acting as an index. Data starts from the bottom level linked list and gradually rises to higher levels, eventually forming a multi-level linked list structure. Each level's nodes only contain part of the data, allowing for jumps to reduce search time.

In this problem, we use a $\textit{Node}$ class to represent the nodes of the skip list. Each node contains a $\textit{val}$ field and a $\textit{next}$ array. The length of the array is $\textit{level}$, indicating the next node at each level. We use a $\textit{Skiplist}$ class to implement the skip list operations.

The skip list contains a head node $\textit{head}$ and the current maximum level $\textit{level}$. The head node's value is set to $-1$ to mark the starting position of the list. We use a dynamic array $\textit{next}$ to store pointers to successor nodes.

For the $\textit{search}$ operation, we start from the highest level of the skip list and traverse downwards until we find the target node or determine that the target node does not exist. At each level, we use the $\textit{find\_closest}$ method to jump to the node closest to the target.

For the $\textit{add}$ operation, we first randomly decide the level of the new node. Then, starting from the highest level, we find the node closest to the new value at each level and insert the new node at the appropriate position. If the level of the inserted node is greater than the current maximum level of the skip list, we need to update the level of the skip list.

For the $\textit{erase}$ operation, similar to the search operation, we traverse each level of the skip list to find and delete the target node. When deleting a node, we need to update the $\textit{next}$ pointers at each level. If the highest level of the skip list has no nodes, we need to decrease the level of the skip list.

Additionally, we define a $\textit{random\_level}$ method to randomly decide the level of the new node. This method generates a random number between $[1, \textit{max\_level}]$ until the generated random number is greater than or equal to $p$. We also have a $\textit{find\_closest}$ method to find the node closest to the target value at each level.

The time complexity of the above operations is $O(\log n)$, where $n$ is the number of nodes in the skip list. The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["接收 search / add / erase 请求"]) --> A["从最高层头节点向右向下定位各层前驱"]
    A --> B{"操作类型为何?"}
    B -->|"search"| C["检查底层后继值是否等于 target"]
    B -->|"add"| D["随机生成层数并在各层前驱后插入节点"]
    B -->|"erase"| E["若目标存在则逐层摘除节点并更新层高"]
    C --> Z(["返回查询或修改结果"])
    D --> Z
    E --> Z
```

## 代码实现 / Implementation

> 源码：[1206 Design Skiplist.js](./1206%20Design%20Skiplist.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-skiplist/description/
 */

class Node {
    val;
    next;
    constructor(val, level){
        this.val = val;
        this.next = Array(level).fill(null);
    }
}
class Skiplist {
    static maxLevel = 32;
    static p = 0.25;
    head;
    level;
    constructor(){
        this.head = new Node(-1, Skiplist.maxLevel);
        this.level = 0;
    }
    search(target) {
        let curr = this.head;
        for(let i = this.level - 1; i >= 0; i--){
            curr = this.findClosest(curr, i, target);
            if (curr.next[i] && curr.next[i].val === target) {
                return true;
            }
        }
        return false;
    }
    add(num) {
        let curr = this.head;
        const level = this.randomLevel();
        const node = new Node(num, level);
        this.level = Math.max(this.level, level);
        for(let i = this.level - 1; i >= 0; i--){
            curr = this.findClosest(curr, i, num);
            if (i < level) {
                node.next[i] = curr.next[i];
                curr.next[i] = node;
            }
        }
    }
    erase(num) {
        let curr = this.head;
        let ok = false;
        for(let i = this.level - 1; i >= 0; i--){
            curr = this.findClosest(curr, i, num);
            if (curr.next[i] && curr.next[i].val === num) {
                curr.next[i] = curr.next[i].next[i];
                ok = true;
            }
        }
        while(this.level > 1 && this.head.next[this.level - 1] === null){
            this.level--;
        }
        return ok;
    }
    findClosest(curr, level, target) {
        while(curr.next[level] && curr.next[level].val < target){
            curr = curr.next[level];
        }
        return curr;
    }
    randomLevel() {
        let level = 1;
        while(level < Skiplist.maxLevel && Math.random() < Skiplist.p){
            level++;
        }
        return level;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1206](https://leetcode.cn/problems/design-skiplist/description/) · [LeetCode #1206](https://leetcode.com/problems/design-skiplist/description/)。
