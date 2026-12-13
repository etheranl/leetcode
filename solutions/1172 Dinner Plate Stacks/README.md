# [1172. 餐盘栈 (Dinner Plate Stacks)](https://leetcode.cn/problems/dinner-plate-stacks/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`设计`、`哈希表`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/dinner-plate-stacks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/dinner-plate-stacks/description/) | 源码：[JavaScript](./1172%20Dinner%20Plate%20Stacks.js) · [Go](./1172%20Dinner%20Plate%20Stacks.go) · [Rust](./1172%20Dinner%20Plate%20Stacks.rs)

## 题目描述

<p>我们把无限数量 &infin; 的栈排成一行，按从左到右的次序从 0 开始编号。每个栈的的最大容量&nbsp;<code>capacity</code> 都相同。</p>

<p>实现一个叫「餐盘」的类&nbsp;<code>DinnerPlates</code>：</p>

<ul>
	<li><code>DinnerPlates(int capacity)</code>&nbsp;- 给出栈的最大容量&nbsp;<code>capacity</code>。</li>
	<li><code>void push(int val)</code>&nbsp;- 将给出的正整数&nbsp;<code>val</code>&nbsp;推入&nbsp;<strong>从左往右第一个&nbsp;</strong>没有满的栈。</li>
	<li><code>int pop()</code>&nbsp;- 返回&nbsp;<strong>从右往左第一个&nbsp;</strong>非空栈顶部的值，并将其从栈中删除；如果所有的栈都是空的，请返回&nbsp;<code>-1</code>。</li>
	<li><code>int popAtStack(int index)</code>&nbsp;- 返回编号&nbsp;<code>index</code>&nbsp;的栈顶部的值，并将其从栈中删除；如果编号&nbsp;<code>index</code>&nbsp;的栈是空的，请返回 <code>-1</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre><strong>输入： </strong>
[&quot;DinnerPlates&quot;,&quot;push&quot;,&quot;push&quot;,&quot;push&quot;,&quot;push&quot;,&quot;push&quot;,&quot;popAtStack&quot;,&quot;push&quot;,&quot;push&quot;,&quot;popAtStack&quot;,&quot;popAtStack&quot;,&quot;pop&quot;,&quot;pop&quot;,&quot;pop&quot;,&quot;pop&quot;,&quot;pop&quot;]
[[2],[1],[2],[3],[4],[5],[0],[20],[21],[0],[2],[],[],[],[],[]]
<strong>输出：</strong>
[null,null,null,null,null,null,2,null,null,20,21,5,4,3,1,-1]

<strong>解释：</strong>
DinnerPlates D = DinnerPlates(2);  // 初始化，栈最大容量 capacity = 2
D.push(1);
D.push(2);
D.push(3);
D.push(4);
D.push(5);         // 栈的现状为：    2 &nbsp;4
&nbsp;                                   1 &nbsp;3 &nbsp;5
                                    ﹈ ﹈ ﹈
D.popAtStack(0);   // 返回 2。栈的现状为：     &nbsp;4
            &nbsp;                             1 &nbsp;3 &nbsp;5
                                          ﹈ ﹈ ﹈
D.push(20);        // 栈的现状为：  20  4
&nbsp;                                  1 &nbsp;3 &nbsp;5
                                   ﹈ ﹈ ﹈
D.push(21);        // 栈的现状为：  20  4 21
&nbsp;                                  1 &nbsp;3 &nbsp;5
                                   ﹈ ﹈ ﹈
D.popAtStack(0);   // 返回 20。栈的现状为：       4 21
             &nbsp;                              1 &nbsp;3 &nbsp;5
                                            ﹈ ﹈ ﹈
D.popAtStack(2);   // 返回 21。栈的现状为：       4
             &nbsp;                              1 &nbsp;3 &nbsp;5
                                            ﹈ ﹈ ﹈ 
D.pop()            // 返回 5。栈的现状为：        4
             &nbsp;                              1 &nbsp;3 
                                            ﹈ ﹈  
D.pop()            // 返回 4。栈的现状为：    1  3 
                                           ﹈ ﹈   
D.pop()            // 返回 3。栈的现状为：    1 
                                           ﹈   
D.pop()            // 返回 1。现在没有栈。
D.pop()            // 返回 -1。仍然没有栈。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= capacity&nbsp;&lt;= 20000</code></li>
	<li><code>1 &lt;= val&nbsp;&lt;= 20000</code></li>
	<li><code>0 &lt;= index&nbsp;&lt;= 100000</code></li>
	<li>最多会对&nbsp;<code>push</code>，<code>pop</code>，和&nbsp;<code>popAtStack</code>&nbsp;进行 <code>200000</code> 次调用。</li>
</ul>

## 解题思路（中文）

### 方法一：栈数组 + 有序集合

> **思考**
>
> `push` 必须落在最左侧未满栈，`pop` 落在最右侧非空栈，另可指定栈弹出。若每次从左扫描未满栈，操作次数大时偏慢。用栈数组存盘子，有序集合存未满下标，则最左未满为集合最小元；弹出后若成为未满则加回，最右空栈则收缩数组，保证 `pop` 对应最后一个非空栈。

我们定义以下数据结构或变量：

- `capacity`：每个栈的容量；
- `stacks`：栈数组，用于存储所有的栈，其中每个栈的最大容量都是 `capacity`；
- `not_full`：有序集合，用于存储所有未满的栈在栈数组中的下标。

对于 `push(val)` 操作：

- 我们首先判断 `not_full` 是否为空，如果为空，则说明没有未满的栈，需要新建一个栈，然后将 `val` 压入该栈中，此时判断容量 `capacity` 是否大于 $1$，如果大于 $1$，则将该栈的下标加入 `not_full` 中。
- 如果 `not_full` 不为空，则说明有未满的栈，我们取出 `not_full` 中最小的下标 `index`，将 `val` 压入 `stacks[index]` 中，此时如果 `stacks[index]` 的容量等于 `capacity`，则将 `index` 从 `not_full` 中删除。

对于 `popAtStack(index)` 操作：

- 我们首先判断 `index` 是否在 `stacks` 的下标范围内，如果不在，则直接返回 $-1$。如果 `stacks[index]` 为空，同样直接返回 $-1$。
- 如果 `stacks[index]` 不为空，则弹出 `stacks[index]` 的栈顶元素 `val`。如果 `index` 等于 `stacks` 的长度减 $1$，则说明 `stacks[index]` 是最后一个栈，如果为空，我们循环将最后一个栈的下标从 `not_full` 中移出，并且在栈数组 `stacks` 中移除最后一个栈，直到最后一个栈不为空、或者栈数组 `stacks` 为空为止。否则，如果 `stacks[index]` 不是最后一个栈，我们将 `index` 加入 `not_full` 中。
- 最后返回 `val`。

对于 `pop()` 操作：

- 我们直接调用 `popAtStack(stacks.length - 1)` 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为操作次数。

## Solution Explanation (English)

### Solution 1: Stack Array + Ordered Set

> **Thinking**
>
> `push` must hit the leftmost non-full stack and `pop` the rightmost non-empty one, plus `popAtStack`. Scanning from the left each time is slow under many operations. An array of stacks plus a sorted set of non-full indices makes the leftmost hole the set minimum; a pop that creates a hole reinserts the index, and trailing empty stacks are trimmed so `pop` sees the last live stack.

We define the following data structures or variables:

- `capacity`: The capacity of each stack;
- `stacks`: Stack array, used to store all stacks, each with a maximum capacity of `capacity`;
- `not_full`: Ordered set, used to store the indices of all non-full stacks in the stack array.

For the `push(val)` operation:

- We first check if `not_full` is empty. If it is, it means there are no non-full stacks, so we need to create a new stack and push `val` into it. At this point, we check if the capacity `capacity` is greater than $1$. If it is, we add the index of this stack to `not_full`.
- If `not_full` is not empty, it means there are non-full stacks. We take out the smallest index `index` from `not_full`, and push `val` into `stacks[index]`. At this point, if the capacity of `stacks[index]` equals `capacity`, we remove `index` from `not_full`.

For the `popAtStack(index)` operation:

- We first check if `index` is within the index range of `stacks`. If it is not, we directly return $-1$. If `stacks[index]` is empty, we also directly return $-1$.
- If `stacks[index]` is not empty, we pop the top element `val` from `stacks[index]`. If `index` equals the length of `stacks` minus $1$, it means `stacks[index]` is the last stack. If it is empty, we loop to remove the index of the last stack from `not_full`, and remove the last stack from the stack array `stacks`, until the last stack is not empty, or the stack array `stacks` is empty. Otherwise, if `stacks[index]` is not the last stack, we add `index` to `not_full`.
- Finally, return `val`.

For the `pop()` operation:

- We directly call `popAtStack(stacks.length - 1)`.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of operations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化栈数组 stacks 与未满有序集合 notFull"]) --> A{"调用操作类型?"}
    A -->|"push"| B["取 notFull 最小下标栈入栈, 满则移除或新建"]
    A -->|"pop"| C["从 stacks 末尾非空栈弹出并清理尾空栈"]
    A -->|"popAtStack"| D["检查指定下标栈非空后弹出栈顶"]
    C --> E["弹出后若栈未满则把下标加回 notFull"]
    D --> E
    B --> Z(["完成操作或返回弹出元素"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1172 Dinner Plate Stacks.js](./1172%20Dinner%20Plate%20Stacks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/dinner-plate-stacks/description/
 */

/**
 * @param {number} capacity
 */
class DinnerPlates {
    capacity;
    stacks;
    notFull;
    constructor(capacity){
        this.capacity = capacity;
        this.stacks = [];
        this.notFull = new TreeSet();
    }
    push(val) {
        if (this.notFull.size() === 0) {
            this.stacks.push([
                val
            ]);
            if (this.capacity > 1) {
                this.notFull.add(this.stacks.length - 1);
            }
        } else {
            const index = this.notFull.first();
            this.stacks[index].push(val);
            if (this.stacks[index].length === this.capacity) {
                this.notFull.delete(index);
            }
        }
    }
    pop() {
        return this.popAtStack(this.stacks.length - 1);
    }
    popAtStack(index) {
        if (index < 0 || index >= this.stacks.length || this.stacks[index].length === 0) {
            return -1;
        }
        const val = this.stacks[index].pop();
        if (index === this.stacks.length - 1 && this.stacks[index].length === 0) {
            while(this.stacks.length > 0 && this.stacks[this.stacks.length - 1].length === 0){
                this.notFull.delete(this.stacks.length - 1);
                this.stacks.pop();
            }
        } else {
            this.notFull.add(index);
        }
        return val;
    }
}
class RBTreeNode {
    data;
    count;
    left;
    right;
    parent;
    color;
    constructor(data){
        this.data = data;
        this.left = this.right = this.parent = null;
        this.color = 0;
        this.count = 1;
    }
    sibling() {
        if (!this.parent) return null;
        return this.isOnLeft() ? this.parent.right : this.parent.left;
    }
    isOnLeft() {
        return this === this.parent.left;
    }
    hasRedChild() {
        return Boolean(this.left && this.left.color === 0) || Boolean(this.right && this.right.color === 0);
    }
}
class RBTree {
    root;
    lt;
    constructor(compare = (l, r)=>l < r ? -1 : l > r ? 1 : 0){
        this.root = null;
        this.lt = (l, r)=>compare(l, r) < 0;
    }
    rotateLeft(pt) {
        const right = pt.right;
        pt.right = right.left;
        if (pt.right) pt.right.parent = pt;
        right.parent = pt.parent;
        if (!pt.parent) this.root = right;
        else if (pt === pt.parent.left) pt.parent.left = right;
        else pt.parent.right = right;
        right.left = pt;
        pt.parent = right;
    }
    rotateRight(pt) {
        const left = pt.left;
        pt.left = left.right;
        if (pt.left) pt.left.parent = pt;
        left.parent = pt.parent;
        if (!pt.parent) this.root = left;
        else if (pt === pt.parent.left) pt.parent.left = left;
        else pt.parent.right = left;
        left.right = pt;
        pt.parent = left;
    }
    swapColor(p1, p2) {
        const tmp = p1.color;
        p1.color = p2.color;
        p2.color = tmp;
    }
    swapData(p1, p2) {
        const tmp = p1.data;
        p1.data = p2.data;
        p2.data = tmp;
    }
    fixAfterInsert(pt) {
        let parent = null;
        let grandParent = null;
        while(pt !== this.root && pt.color !== 1 && pt.parent?.color === 0){
            parent = pt.parent;
            grandParent = pt.parent.parent;
            if (parent === grandParent?.left) {
                const uncle = grandParent.right;
                if (uncle && uncle.color === 0) {
                    grandParent.color = 0;
                    parent.color = 1;
                    uncle.color = 1;
                    pt = grandParent;
                } else {
                    if (pt === parent.right) {
                        this.rotateLeft(parent);
                        pt = parent;
                        parent = pt.parent;
                    }
                    this.rotateRight(grandParent);
                    this.swapColor(parent, grandParent);
                    pt = parent;
                }
            } else {
                const uncle = grandParent.left;
                if (uncle != null && uncle.color === 0) {
                    grandParent.color = 0;
                    parent.color = 1;
                    uncle.color = 1;
                    pt = grandParent;
                } else {
                    if (pt === parent.left) {
                        this.rotateRight(parent);
                        pt = parent;
                        parent = pt.parent;
                    }
                    this.rotateLeft(grandParent);
                    this.swapColor(parent, grandParent);
                    pt = parent;
                }
            }
        }
        this.root.color = 1;
    }
    delete(val) {
        const node = this.find(val);
        if (!node) return false;
        node.count--;
        if (!node.count) this.deleteNode(node);
        return true;
    }
    deleteAll(val) {
        const node = this.find(val);
        if (!node) return false;
        this.deleteNode(node);
        return true;
    }
    deleteNode(v) {
        const u = BSTreplace(v);
        const uvBlack = (u === null || u.color === 1) && v.color === 1;
        const parent = v.parent;
        if (!u) {
            if (v === this.root) this.root = null;
            else {
                if (uvBlack) {
                    this.fixDoubleBlack(v);
                } else {
                    if (v.sibling()) {
                        v.sibling().color = 0;
                    }
                }
                if (v.isOnLeft()) parent.left = null;
                else parent.right = null;
            }
            return;
        }
        if (!v.left || !v.right) {
            if (v === this.root) {
                v.data = u.data;
                v.left = v.right = null;
            } else {
                if (v.isOnLeft()) parent.left = u;
                else parent.right = u;
                u.parent = parent;
                if (uvBlack) this.fixDoubleBlack(u);
                else u.color = 1;
            }
            return;
        }
        this.swapData(u, v);
        this.deleteNode(u);
        function BSTreplace(x) {
            if (x.left && x.right) return successor(x.right);
            if (!x.left && !x.right) return null;
            return x.left ?? x.right;
        }
        function successor(x) {
            let temp = x;
            while(temp.left)temp = temp.left;
            return temp;
        }
    }
    fixDoubleBlack(x) {
        if (x === this.root) return;
        const sibling = x.sibling();
        const parent = x.parent;
        if (!sibling) {
            this.fixDoubleBlack(parent);
        } else {
            if (sibling.color === 0) {
                parent.color = 0;
                sibling.color = 1;
                if (sibling.isOnLeft()) this.rotateRight(parent);
                else this.rotateLeft(parent);
                this.fixDoubleBlack(x);
            } else {
                if (sibling.hasRedChild()) {
                    if (sibling.left && sibling.left.color === 0) {
                        if (sibling.isOnLeft()) {
                            sibling.left.color = sibling.color;
                            sibling.color = parent.color;
                            this.rotateRight(parent);
                        } else {
                            sibling.left.color = parent.color;
                            this.rotateRight(sibling);
                            this.rotateLeft(parent);
                        }
                    } else {
                        if (sibling.isOnLeft()) {
                            sibling.right.color = parent.color;
                            this.rotateLeft(sibling);
                            this.rotateRight(parent);
                        } else {
                            sibling.right.color = sibling.color;
                            sibling.color = parent.color;
                            this.rotateLeft(parent);
                        }
                    }
                    parent.color = 1;
                } else {
                    sibling.color = 0;
                    if (parent.color === 1) this.fixDoubleBlack(parent);
                    else parent.color = 1;
                }
            }
        }
    }
    insert(data) {
        let parent = this.root;
        while(parent){
            if (this.lt(data, parent.data)) {
                if (!parent.left) break;
                else parent = parent.left;
            } else if (this.lt(parent.data, data)) {
                if (!parent.right) break;
                else parent = parent.right;
            } else break;
        }
        const node = new RBTreeNode(data);
        if (!parent) this.root = node;
        else if (this.lt(node.data, parent.data)) parent.left = node;
        else if (this.lt(parent.data, node.data)) parent.right = node;
        else {
            parent.count++;
            return false;
        }
        node.parent = parent;
        this.fixAfterInsert(node);
        return true;
    }
    find(data) {
        let p = this.root;
        while(p){
            if (this.lt(data, p.data)) {
                p = p.left;
            } else if (this.lt(p.data, data)) {
                p = p.right;
            } else break;
        }
        return p ?? null;
    }
    *inOrder(root = this.root) {
        if (!root) return;
        for (const v of this.inOrder(root.left))yield v;
        yield root.data;
        for (const v of this.inOrder(root.right))yield v;
    }
    *reverseInOrder(root = this.root) {
        if (!root) return;
        for (const v of this.reverseInOrder(root.right))yield v;
        yield root.data;
        for (const v of this.reverseInOrder(root.left))yield v;
    }
}
class TreeSet {
    _size;
    tree;
    compare;
    constructor(collection = [], compare = (l, r)=>l < r ? -1 : l > r ? 1 : 0){
        if (typeof collection === 'function') {
            compare = collection;
            collection = [];
        }
        this._size = 0;
        this.compare = compare;
        this.tree = new RBTree(compare);
        for (const val of collection)this.add(val);
    }
    size() {
        return this._size;
    }
    has(val) {
        return !!this.tree.find(val);
    }
    add(val) {
        const successful = this.tree.insert(val);
        this._size += successful ? 1 : 0;
        return successful;
    }
    delete(val) {
        const deleted = this.tree.deleteAll(val);
        this._size -= deleted ? 1 : 0;
        return deleted;
    }
    ceil(val) {
        let p = this.tree.root;
        let higher = null;
        while(p){
            if (this.compare(p.data, val) >= 0) {
                higher = p;
                p = p.left;
            } else {
                p = p.right;
            }
        }
        return higher?.data;
    }
    floor(val) {
        let p = this.tree.root;
        let lower = null;
        while(p){
            if (this.compare(val, p.data) >= 0) {
                lower = p;
                p = p.right;
            } else {
                p = p.left;
            }
        }
        return lower?.data;
    }
    higher(val) {
        let p = this.tree.root;
        let higher = null;
        while(p){
            if (this.compare(val, p.data) < 0) {
                higher = p;
                p = p.left;
            } else {
                p = p.right;
            }
        }
        return higher?.data;
    }
    lower(val) {
        let p = this.tree.root;
        let lower = null;
        while(p){
            if (this.compare(p.data, val) < 0) {
                lower = p;
                p = p.right;
            } else {
                p = p.left;
            }
        }
        return lower?.data;
    }
    first() {
        return this.tree.inOrder().next().value;
    }
    last() {
        return this.tree.reverseInOrder().next().value;
    }
    shift() {
        const first = this.first();
        if (first === undefined) return undefined;
        this.delete(first);
        return first;
    }
    pop() {
        const last = this.last();
        if (last === undefined) return undefined;
        this.delete(last);
        return last;
    }
    *[Symbol.iterator]() {
        for (const val of this.values())yield val;
    }
    *keys() {
        for (const val of this.values())yield val;
    }
    *values() {
        for (const val of this.tree.inOrder())yield val;
        return undefined;
    }
    *rvalues() {
        for (const val of this.tree.reverseInOrder())yield val;
        return undefined;
    }
}
```

### Go

> 源码：[1172 Dinner Plate Stacks.go](./1172%20Dinner%20Plate%20Stacks.go)

```go
// @desc see:https://leetcode.com/problems/dinner-plate-stacks/description/

type DinnerPlates struct {
	capacity int
	stacks   [][]int
	notFull  *redblacktree.Tree
}

func Constructor(capacity int) DinnerPlates {
	return DinnerPlates{capacity: capacity, notFull: redblacktree.NewWithIntComparator()}
}

func (this *DinnerPlates) Push(val int) {
	if this.notFull.Size() == 0 {
		this.stacks = append(this.stacks, []int{val})
		if this.capacity > 1 {
			this.notFull.Put(len(this.stacks)-1, nil)
		}
	} else {
		index, _ := this.notFull.Left().Key.(int)
		this.stacks[index] = append(this.stacks[index], val)
		if len(this.stacks[index]) == this.capacity {
			this.notFull.Remove(index)
		}
	}
}

func (this *DinnerPlates) Pop() int {
	return this.PopAtStack(len(this.stacks) - 1)
}

func (this *DinnerPlates) PopAtStack(index int) int {
	if index < 0 || index >= len(this.stacks) || len(this.stacks[index]) == 0 {
		return -1
	}
	val := this.stacks[index][len(this.stacks[index])-1]
	this.stacks[index] = this.stacks[index][:len(this.stacks[index])-1]
	if index == len(this.stacks)-1 && len(this.stacks[index]) == 0 {
		for len(this.stacks) > 0 && len(this.stacks[len(this.stacks)-1]) == 0 {
			this.notFull.Remove(len(this.stacks) - 1)
			this.stacks = this.stacks[:len(this.stacks)-1]
		}
	} else {
		this.notFull.Put(index, nil)
	}
	return val
}

/**
 * Your DinnerPlates object will be instantiated and called as such:
 * obj := Constructor(capacity);
 * obj.Push(val);
 * param_2 := obj.Pop();
 * param_3 := obj.PopAtStack(index);
 */
```

### Rust

> 源码：[1172 Dinner Plate Stacks.rs](./1172%20Dinner%20Plate%20Stacks.rs)

```rust
// @desc see:https://leetcode.com/problems/dinner-plate-stacks/description/

use std::cmp::Reverse;
use std::convert;

#[derive(Default)]
struct Heap {
    heap: Vec<usize>,
    indices: Vec<usize>,
}

impl Heap {
    fn partial_sift_up_by_key<T>(&mut self, mut index: usize, key: &T, mut key_fn: impl FnMut(usize) -> T) -> usize
    where
        T: Ord,
    {
        loop {
            let parent_index = index.wrapping_sub(1) / 2;

            if let Some(&parent_node) = self.heap.get(parent_index) {
                if key > &key_fn(parent_node) {
                    self.heap[index] = parent_node;
                    self.indices[parent_node] = index;
                    index = parent_index;
                } else {
                    break;
                }
            } else {
                break;
            }
        }

        index
    }

    fn push_by_key<T>(&mut self, value: usize, mut key_fn: impl FnMut(usize) -> T)
    where
        T: Ord,
    {
        let mut index = self.heap.len();

        self.heap.push(0); // The value here does not matter.

        index = self.partial_sift_up_by_key(index, &key_fn(value), key_fn);

        self.heap[index] = value;

        let target = if let Some(target) = self.indices.get_mut(value) {
            target
        } else {
            self.indices.resize(value + 1, 0);
            self.indices.last_mut().unwrap()
        };

        *target = index;
    }

    fn sift_down_by_key<T>(&mut self, mut index: usize, value: usize, key: &T, mut key_fn: impl FnMut(usize) -> T)
    where
        T: Ord,
    {
        loop {
            let mut child_index = index * 2 + 1;

            if let Some(mut child_node) = self.heap.get(child_index).copied() {
                let mut child_key = key_fn(child_node);
                let right_index = child_index + 1;

                if let Some(&right_node) = self.heap.get(right_index) {
                    let right_key = key_fn(right_node);

                    if right_key > child_key {
                        child_index = right_index;
                        child_node = right_node;
                        child_key = right_key;
                    }
                }

                if child_key > *key {
                    self.heap[index] = child_node;
                    self.indices[child_node] = index;
                    index = child_index;
                } else {
                    break;
                }
            } else {
                break;
            }
        }

        self.heap[index] = value;
        self.indices[value] = index;
    }

    fn remove<T>(&mut self, value: usize, mut key_fn: impl FnMut(usize) -> T + Copy)
    where
        T: Ord,
    {
        let index = self.indices[value];
        let last = self.heap.pop().unwrap();

        if index != self.heap.len() {
            let key = key_fn(last);
            let index = self.partial_sift_up_by_key(index, &key, key_fn);

            self.sift_down_by_key(index, last, &key, key_fn);
        }
    }

    fn peek(&self) -> Option<usize> {
        self.heap.first().copied()
    }
}

pub struct DinnerPlates {
    stacks: Vec<Vec<i32>>,
    non_empty_heap: Heap,
    non_full_heap: Heap,
    capacity: usize,
}

impl DinnerPlates {
    fn new(capacity: i32) -> Self {
        Self {
            stacks: Vec::new(),
            non_empty_heap: Heap::default(),
            non_full_heap: Heap::default(),
            capacity: capacity as _,
        }
    }

    fn push(&mut self, val: i32) {
        if let Some(index) = self.non_full_heap.peek() {
            let slot = &mut self.stacks[index];

            slot.push(val);

            if slot.len() == 1 {
                self.non_empty_heap.push_by_key(index, convert::identity);
            }

            if slot.len() == self.capacity {
                self.non_full_heap.remove(index, Reverse);
            }
        } else {
            let index = self.stacks.len();
            let mut stack = Vec::with_capacity(self.capacity);

            stack.push(val);
            self.stacks.push(stack);

            self.non_empty_heap.push_by_key(index, convert::identity);

            if self.capacity != 1 {
                self.non_full_heap.push_by_key(index, Reverse);
            }
        }
    }

    fn pop_at(&mut self, index: usize) -> Option<i32> {
        let stack = self.stacks.get_mut(index)?;
        let result = stack.pop()?;

        if stack.is_empty() {
            self.non_empty_heap.remove(index, convert::identity);
        }

        if stack.len() + 1 == self.capacity {
            self.non_full_heap.push_by_key(index, Reverse);
        }

        Some(result)
    }

    fn pop(&mut self) -> i32 {
        self.non_empty_heap
            .peek()
            .map_or(-1, |index| self.pop_at(index).unwrap())
    }

    fn pop_at_stack(&mut self, index: i32) -> i32 {
        self.pop_at(index as _).unwrap_or(-1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1172](https://leetcode.cn/problems/dinner-plate-stacks/description/) · [LeetCode #1172](https://leetcode.com/problems/dinner-plate-stacks/description/)。
