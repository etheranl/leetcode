# [1206. 设计跳表 (Design Skiplist)](https://leetcode.cn/problems/design-skiplist/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/design-skiplist/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-skiplist/description/) | 源码：[JavaScript](./1206%20Design%20Skiplist.js) · [Go](./1206%20Design%20Skiplist.go) · [Rust](./1206%20Design%20Skiplist.rs)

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

### JavaScript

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

### Go

> 源码：[1206 Design Skiplist.go](./1206%20Design%20Skiplist.go)

```go
// @desc see:https://leetcode.com/problems/design-skiplist/description/

func init() { rand.Seed(time.Now().UnixNano()) }

const (
	maxLevel = 16
	p        = 0.5
)

type node struct {
	val  int
	next []*node
}

func newNode(val, level int) *node {
	return &node{
		val:  val,
		next: make([]*node, level),
	}
}

type Skiplist struct {
	head  *node
	level int
}

func Constructor() Skiplist {
	return Skiplist{
		head:  newNode(-1, maxLevel),
		level: 1,
	}
}

func (this *Skiplist) Search(target int) bool {
	p := this.head
	for i := this.level - 1; i >= 0; i-- {
		p = findClosest(p, i, target)
		if p.next[i] != nil && p.next[i].val == target {
			return true
		}
	}
	return false
}

func (this *Skiplist) Add(num int) {
	level := randomLevel()
	if level > this.level {
		this.level = level
	}
	node := newNode(num, level)
	p := this.head
	for i := this.level - 1; i >= 0; i-- {
		p = findClosest(p, i, num)
		if i < level {
			node.next[i] = p.next[i]
			p.next[i] = node
		}
	}
}

func (this *Skiplist) Erase(num int) bool {
	ok := false
	p := this.head
	for i := this.level - 1; i >= 0; i-- {
		p = findClosest(p, i, num)
		if p.next[i] != nil && p.next[i].val == num {
			p.next[i] = p.next[i].next[i]
			ok = true
		}
	}
	for this.level > 1 && this.head.next[this.level-1] == nil {
		this.level--
	}
	return ok
}

func findClosest(p *node, level, target int) *node {
	for p.next[level] != nil && p.next[level].val < target {
		p = p.next[level]
	}
	return p
}

func randomLevel() int {
	level := 1
	for level < maxLevel && rand.Float64() < p {
		level++
	}
	return level
}

/**
 * Your Skiplist object will be instantiated and called as such:
 * obj := Constructor();
 * param_1 := obj.Search(target);
 * obj.Add(num);
 * param_3 := obj.Erase(num);
 */
```

### Rust

> 源码：[1206 Design Skiplist.rs](./1206%20Design%20Skiplist.rs)

```rust
// @desc see:https://leetcode.com/problems/design-skiplist/description/

use std::cmp::Ordering;
use std::collections::hash_map::DefaultHasher;
use std::hash::{Hash, Hasher};

struct Node {
    value: i32,
    right: usize,
    bottom: usize,
}

impl Node {
    fn new(value: i32, right: usize, bottom: usize) -> Self {
        Self { value, right, bottom }
    }
}

struct Allocator {
    memory: Vec<Node>,
    free_head: usize,
}

impl Allocator {
    fn new() -> Self {
        Self {
            memory: Vec::new(),
            free_head: usize::MAX,
        }
    }

    fn allocate(&mut self, node: Node) -> usize {
        let memory = &mut self.memory;
        let candidate = self.free_head;

        if let Some(slot) = memory.get_mut(candidate) {
            let new_free_head = slot.right;

            *slot = node;

            self.free_head = new_free_head;

            candidate
        } else {
            let result = memory.len();

            memory.push(node);

            result
        }
    }

    fn free(&mut self, address: usize) {
        let slot = &mut self.memory[address];

        slot.right = self.free_head;

        self.free_head = address;
    }
}

#[derive(Default)]
struct Rng {
    state: DefaultHasher,
}

impl Rng {
    fn seed(&mut self, value: &impl Hash) {
        value.hash(&mut self.state);
    }

    fn random_bool(&mut self) -> bool {
        u64::hash(&0x_3141_5926_5358_9793, &mut self.state);

        self.state.finish() & 1 != 0
    }
}

pub struct Skiplist {
    head_address: usize,
    allocator: Allocator,
    rng: Rng,
}

impl Skiplist {
    fn new() -> Self {
        Self {
            head_address: usize::MAX,
            allocator: Allocator::new(),
            rng: Rng::default(),
        }
    }

    fn search_helper(&self, value: i32) -> Option<usize> {
        let memory = self.allocator.memory.as_slice();
        let mut left_address = self.head_address;

        while let Some(mut left_node) = memory.get(left_address) {
            loop {
                let address = left_node.right;

                match memory.get(address).and_then(|node| match value.cmp(&node.value) {
                    Ordering::Less => None,
                    Ordering::Equal => Some(None),
                    Ordering::Greater => Some(Some(node)),
                }) {
                    None => {
                        left_address = left_node.bottom;

                        break;
                    }
                    Some(None) => return Some(left_address),
                    Some(Some(node)) => {
                        left_address = address;
                        left_node = node;
                    }
                }
            }
        }

        None
    }

    fn search(&self, target: i32) -> bool {
        self.search_helper(target).is_some()
    }

    fn add(&mut self, num: i32) {
        fn helper(allocator: &mut Allocator, rng: &mut Rng, mut left_address: usize, value: i32) -> Option<usize> {
            // Find the node to insert after.

            let mut left_node = &allocator.memory[left_address];

            while let Some(right_node) = allocator
                .memory
                .get(left_node.right)
                .filter(|right_node| value > right_node.value)
            {
                left_address = left_node.right;
                left_node = right_node;
            }

            let (left_right, left_bottom) = (left_node.right, left_node.bottom);

            if left_bottom == usize::MAX {
                // This is the bottom level.

                let node_address = allocator.allocate(Node::new(value, left_right, usize::MAX));

                allocator.memory[left_address].right = node_address;

                Some(node_address)
            } else {
                // Try to insert into bottom level.

                let bottom_address = helper(allocator, rng, left_bottom, value)?;

                // Try to insert into current level.

                rng.random_bool().then(|| {
                    let node_address = allocator.allocate(Node::new(value, left_right, bottom_address));

                    allocator.memory[left_address].right = node_address;

                    node_address
                })
            }
        }

        self.rng.seed(&(false, num));

        let Self {
            head_address,
            allocator,
            rng,
        } = self;

        let head_address = *head_address;

        let address = if head_address == usize::MAX {
            usize::MAX
        } else if let Some(address) = helper(allocator, rng, head_address, num).filter(|_| rng.random_bool()) {
            address
        } else {
            return;
        };

        let first_address = self.allocator.allocate(Node::new(num, usize::MAX, address));
        let head_address = self.allocator.allocate(Node::new(0, first_address, head_address));

        self.head_address = head_address;
    }

    fn erase(&mut self, num: i32) -> bool {
        self.rng.seed(&(true, num));

        if let Some(mut left_address) = self.search_helper(num) {
            let allocator = &mut self.allocator;
            let mut left_node = &allocator.memory[left_address];

            loop {
                // Remove `left_node` with address `left_address`.

                let left_bottom_address = left_node.bottom;
                let mut address = left_node.right;
                let node = &allocator.memory[address];
                let bottom_address = node.bottom;
                let right_address = node.right;

                allocator.memory[left_address].right = right_address;
                allocator.free(address);

                left_address = left_bottom_address;
                address = bottom_address;

                if let Some(mut new_left_node) = allocator.memory.get(left_address) {
                    while new_left_node.right != address {
                        left_address = new_left_node.right;
                        new_left_node = &allocator.memory[left_address];
                    }

                    left_node = new_left_node;
                } else {
                    break;
                }
            }

            let head_address = self.head_address;
            let head_node = &allocator.memory[head_address];

            if head_node.right == usize::MAX {
                self.head_address = head_node.bottom;
                allocator.free(head_address);
            }

            true
        } else {
            false
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1206](https://leetcode.cn/problems/design-skiplist/description/) · [LeetCode #1206](https://leetcode.com/problems/design-skiplist/description/)。
