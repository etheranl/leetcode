# [2349. 设计数字容器系统 (Design a Number Container System)](https://leetcode.cn/problems/design-a-number-container-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-a-number-container-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-a-number-container-system/description/) | 源码：[JavaScript](./2349%20Design%20a%20Number%20Container%20System.js) · [Go](./2349%20Design%20a%20Number%20Container%20System.go) · [Rust](./2349%20Design%20a%20Number%20Container%20System.rs)

## 题目描述

<p>设计一个数字容器系统，可以实现以下功能：</p>

<ul>
	<li>在系统中给定下标处&nbsp;<strong>插入</strong>&nbsp;或者 <strong>替换</strong>&nbsp;一个数字。</li>
	<li><strong>返回</strong>&nbsp;系统中给定数字的最小下标。</li>
</ul>

<p>请你实现一个&nbsp;<code>NumberContainers</code>&nbsp;类：</p>

<ul>
	<li><code>NumberContainers()</code>&nbsp;初始化数字容器系统。</li>
	<li><code>void change(int index, int number)</code> 在下标&nbsp;<code>index</code>&nbsp;处填入&nbsp;<code>number</code>&nbsp;。如果该下标&nbsp;<code>index</code>&nbsp;处已经有数字了，那么用 <code>number</code>&nbsp;替换该数字。</li>
	<li><code>int find(int number)</code>&nbsp;返回给定数字&nbsp;<code>number</code>&nbsp;在系统中的最小下标。如果系统中没有&nbsp;<code>number</code>&nbsp;，那么返回&nbsp;<code>-1</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["NumberContainers", "find", "change", "change", "change", "change", "find", "change", "find"]
[[], [10], [2, 10], [1, 10], [3, 10], [5, 10], [10], [1, 20], [10]]
<strong>输出：</strong>
[null, -1, null, null, null, null, 1, null, 2]

<strong>解释：</strong>
NumberContainers nc = new NumberContainers();
nc.find(10); // 没有数字 10 ，所以返回 -1 。
nc.change(2, 10); // 容器中下标为 2 处填入数字 10 。
nc.change(1, 10); // 容器中下标为 1 处填入数字 10 。
nc.change(3, 10); // 容器中下标为 3 处填入数字 10 。
nc.change(5, 10); // 容器中下标为 5 处填入数字 10 。
nc.find(10); // 数字 10 所在的下标为 1 ，2 ，3 和 5 。因为最小下标为 1 ，所以返回 1 。
nc.change(1, 20); // 容器中下标为 1 处填入数字 20 。注意，下标 1 处之前为 10 ，现在被替换为 20 。
nc.find(10); // 数字 10 所在下标为 2 ，3 和 5 。最小下标为 2 ，所以返回 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= index, number &lt;= 10<sup>9</sup></code></li>
	<li>调用&nbsp;<code>change</code> 和&nbsp;<code>find</code>&nbsp;的&nbsp;<strong>总次数</strong>&nbsp;不超过&nbsp;<code>10<sup>5</sup></code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 有序集合

> **思考**
>
> 需要改下标上的数，并查询某数出现的最小下标。操作达 $10^5$，线性扫描不可行。
>
> 哈希表 $d$ 记每个下标的当前值，有序集合 $g[\textit{number}]$ 记该值的全部下标。修改时先从旧集合删除再插入新集合； $\textit{find}$ 取有序集合首元。

我们用一个哈希表 $d$ 记录下标和数字的映射关系，用一个哈希表 $g$ 记录每个数字对应的下标集合，这里我们可以使用有序集合来存储下标，这样我们就可以方便地找到最小下标。

调用 $\textit{change}$ 方法时，我们先判断下标是否已经存在，如果存在，我们就将原来的数字从对应的下标集合中删除，然后将新的数字添加到对应的下标集合中。时间复杂度 $O(\log n)$。

调用 $\textit{find}$ 方法时，我们直接返回对应数字的下标集合的第一个元素即可。时间复杂度 $O(1)$。

空间复杂度 $O(n)$。其中 $n$ 为数字的个数。

## Solution Explanation (English)

### Solution 1: Hash Table + Ordered Set

> **Thinking**
>
> We change the number at an index and query the smallest index of a number. Up to $10^5$ operations rule out linear scans.
>
> Map $d$ stores the value at each index; a sorted set $g[\textit{number}]$ stores its indices. A change removes the old index and inserts the new one; $\textit{find}$ reads the first element of the set.

We use a hash table $d$ to record the mapping relationship between indices and numbers, and another hash table $g$ to record the set of indices corresponding to each number. Here, we can use an ordered set to store the indices, which allows us to conveniently find the smallest index.

When calling the $\textit{change}$ method, we first check if the index already exists. If it does, we remove the original number from its corresponding index set and then add the new number to the corresponding index set. The time complexity is $O(\log n)$.

When calling the $\textit{find}$ method, we simply return the first element of the index set corresponding to the number. The time complexity is $O(1)$.

The space complexity is $O(n)$, where $n$ is the number of numbers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化表 d(下标→数) 与 g(数→有序下标集)"]) --> A{"执行哪种操作?"}
    A -->|"change(index, num)"| B["若 index 已有旧值, 从 g[old] 移除 index"]
    B --> C["更新 d[index] = num, 将 index 插入 g[num]"]
    A -->|"find(num)"| D{"g[num] 非空?"}
    D -->|"是"| E(["返回 g[num] 中最小下标"])
    D -->|"否"| F(["返回 -1"])
    C --> Z(["等待下一次操作"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2349 Design a Number Container System.js](./2349%20Design%20a%20Number%20Container%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-a-number-container-system/description/
 */

class NumberContainers {
    d = new Map();
    g = new Map();
    constructor(){}
    change(index, number) {
        if (this.d.has(index)) {
            const oldNumber = this.d.get(index);
            this.g.get(oldNumber).delete(index);
            if (!this.g.get(oldNumber).size()) {
                this.g.delete(oldNumber);
            }
        }
        this.d.set(index, number);
        if (!this.g.has(number)) {
            this.g.set(number, new TreeSet());
        }
        this.g.get(number).add(index);
    }
    find(number) {
        return this.g.has(number) ? this.g.get(number).first() : -1;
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

> 源码：[2349 Design a Number Container System.go](./2349%20Design%20a%20Number%20Container%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-a-number-container-system/description/

type NumberContainers struct {
	d map[int]int
	g map[int]*redblacktree.Tree
}

func Constructor() NumberContainers {
	return NumberContainers{map[int]int{}, map[int]*redblacktree.Tree{}}
}

func (this *NumberContainers) Change(index int, number int) {
	if oldNumber, ok := this.d[index]; ok {
		this.g[oldNumber].Remove(index)
	}
	this.d[index] = number
	if _, ok := this.g[number]; !ok {
		this.g[number] = redblacktree.NewWithIntComparator()
	}
	this.g[number].Put(index, nil)
}

func (this *NumberContainers) Find(number int) int {
	if ids, ok := this.g[number]; ok && ids.Size() > 0 {
		return ids.Left().Key.(int)
	}
	return -1
}

/**
 * Your NumberContainers object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Change(index,number);
 * param_2 := obj.Find(number);
 */
```

### Rust

> 源码：[2349 Design a Number Container System.rs](./2349%20Design%20a%20Number%20Container%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-a-number-container-system/description/

use std::collections::{BTreeSet, HashMap};

struct NumberContainers {
    d: HashMap<i32, i32>,
    g: HashMap<i32, BTreeSet<i32>>,
}

/**
 * `&self` means the method takes an immutable reference.
 * If you need a mutable reference, change it to `&mut self` instead.
 */
impl NumberContainers {
    fn new() -> Self {
        Self {
            d: HashMap::new(),
            g: HashMap::new(),
        }
    }

    fn change(&mut self, index: i32, number: i32) {
        if let Some(&old_number) = self.d.get(&index) {
            if let Some(set) = self.g.get_mut(&old_number) {
                set.remove(&index);
            }
        }
        self.d.insert(index, number);
        self.g
            .entry(number)
            .or_insert_with(BTreeSet::new)
            .insert(index);
    }

    fn find(&self, number: i32) -> i32 {
        match self.g.get(&number) {
            Some(set) if !set.is_empty() => *set.iter().next().unwrap(),
            _ => -1,
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2349](https://leetcode.cn/problems/design-a-number-container-system/description/) · [LeetCode #2349](https://leetcode.com/problems/design-a-number-container-system/description/)。
