# [1993. 树上的操作 (Operations on Tree)](https://leetcode.cn/problems/operations-on-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`设计`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/operations-on-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/operations-on-tree/description/) | 源码：[JavaScript](./1993%20Operations%20on%20Tree.js) · [Go](./1993%20Operations%20on%20Tree.go) · [Rust](./1993%20Operations%20on%20Tree.rs)

## 题目描述

<p>给你一棵&nbsp;<code>n</code>&nbsp;个节点的树，编号从&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;，以父节点数组&nbsp;<code>parent</code>&nbsp;的形式给出，其中&nbsp;<code>parent[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;个节点的父节点。树的根节点为 <code>0</code>&nbsp;号节点，所以&nbsp;<code>parent[0] = -1</code>&nbsp;，因为它没有父节点。你想要设计一个数据结构实现树里面对节点的加锁，解锁和升级操作。</p>

<p>数据结构需要支持如下函数：</p>

<ul>
	<li><strong>Lock：</strong>指定用户给指定节点 <strong>上锁</strong>&nbsp;，上锁后其他用户将无法给同一节点上锁。只有当节点处于未上锁的状态下，才能进行上锁操作。</li>
	<li><strong>Unlock：</strong>指定用户给指定节点 <strong>解锁</strong>&nbsp;，只有当指定节点当前正被指定用户锁住时，才能执行该解锁操作。</li>
	<li><b>Upgrade：</b>指定用户给指定节点&nbsp;<strong>上锁</strong>&nbsp;，并且将该节点的所有子孙节点&nbsp;<strong>解锁</strong>&nbsp;。只有如下 3 个条件 <strong>全部</strong> 满足时才能执行升级操作：
	<ul>
		<li>指定节点当前状态为未上锁。</li>
		<li>指定节点至少有一个上锁状态的子孙节点（可以是 <strong>任意</strong>&nbsp;用户上锁的）。</li>
		<li>指定节点没有任何上锁的祖先节点。</li>
	</ul>
	</li>
</ul>

<p>请你实现&nbsp;<code>LockingTree</code>&nbsp;类：</p>

<ul>
	<li><code>LockingTree(int[] parent)</code>&nbsp;用父节点数组初始化数据结构。</li>
	<li><code>lock(int num, int user)</code> 如果&nbsp;id 为&nbsp;<code>user</code>&nbsp;的用户可以给节点&nbsp;<code>num</code>&nbsp;上锁，那么返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。如果可以执行此操作，节点&nbsp;<code>num</code>&nbsp;会被 id 为 <code>user</code>&nbsp;的用户 <strong>上锁</strong>&nbsp;。</li>
	<li><code>unlock(int num, int user)</code>&nbsp;如果 id 为 <code>user</code>&nbsp;的用户可以给节点 <code>num</code>&nbsp;解锁，那么返回&nbsp;<code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。如果可以执行此操作，节点 <code>num</code>&nbsp;变为 <strong>未上锁</strong>&nbsp;状态。</li>
	<li><code>upgrade(int num, int user)</code>&nbsp;如果 id 为 <code>user</code>&nbsp;的用户可以给节点 <code>num</code>&nbsp;升级，那么返回&nbsp;<code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。如果可以执行此操作，节点 <code>num</code>&nbsp;会被&nbsp;<strong>升级 </strong>。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/untitled.png" style="width: 375px; height: 246px;"></p>

<pre><strong>输入：</strong>
["LockingTree", "lock", "unlock", "unlock", "lock", "upgrade", "lock"]
[[[-1, 0, 0, 1, 1, 2, 2]], [2, 2], [2, 3], [2, 2], [4, 5], [0, 1], [0, 1]]
<strong>输出：</strong>
[null, true, false, true, true, true, false]

<strong>解释：</strong>
LockingTree lockingTree = new LockingTree([-1, 0, 0, 1, 1, 2, 2]);
lockingTree.lock(2, 2);    // 返回 true ，因为节点 2 未上锁。
                           // 节点 2 被用户 2 上锁。
lockingTree.unlock(2, 3);  // 返回 false ，因为用户 3 无法解锁被用户 2 上锁的节点。
lockingTree.unlock(2, 2);  // 返回 true ，因为节点 2 之前被用户 2 上锁。
                           // 节点 2 现在变为未上锁状态。
lockingTree.lock(4, 5);    // 返回 true ，因为节点 4 未上锁。
                           // 节点 4 被用户 5 上锁。
lockingTree.upgrade(0, 1); // 返回 true ，因为节点 0 未上锁且至少有一个被上锁的子孙节点（节点 4）。
                           // 节点 0 被用户 1 上锁，节点 4 变为未上锁。
lockingTree.lock(0, 1);    // 返回 false ，因为节点 0 已经被上锁了。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == parent.length</code></li>
	<li><code>2 &lt;= n &lt;= 2000</code></li>
	<li>对于&nbsp;<code>i != 0</code>&nbsp;，满足&nbsp;<code>0 &lt;= parent[i] &lt;= n - 1</code></li>
	<li><code>parent[0] == -1</code></li>
	<li><code>0 &lt;= num &lt;= n - 1</code></li>
	<li><code>1 &lt;= user &lt;= 10<sup>4</sup></code></li>
	<li><code>parent</code>&nbsp;表示一棵合法的树。</li>
	<li><code>lock</code>&nbsp;，<code>unlock</code>&nbsp;和&nbsp;<code>upgrade</code>&nbsp;的调用&nbsp;<strong>总共&nbsp;</strong>不超过&nbsp;<code>2000</code>&nbsp;次。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 加锁、解锁是单点更新；升级要求自身与祖先均未锁、且子孙中至少一把锁，成功后解开全部子孙并锁住自身。 $n\le 2000$，沿父链与 DFS 子孙均可接受。
>
> 数组记下锁的用户，邻接表存孩子。升级先爬父指针拒绝已锁祖先，再 DFS 解锁子孙并记录是否找到锁。

我们定义以下几个变量：

- $\textit{locked}$：记录每个节点的锁定状态，其中 $\textit{locked}[i]$ 表示节点 $i$ 的锁定状态，如果节点 $i$ 未被上锁，则 $\textit{locked}[i] = -1$，否则 $\textit{locked}[i]$ 为锁定节点 $i$ 的用户编号。
- $\textit{parent}$：记录每个节点的父节点。
- $\textit{children}$：记录每个节点的子节点。

调用 $\textit{lock}$ 函数时，如果节点 $\textit{num}$ 未被上锁，则将节点 $\textit{num}$ 上锁，返回 `true`，否则返回 `false`。

调用 $\textit{unlock}$ 函数时，如果节点 $\textit{num}$ 被上锁且上锁的用户编号为 $\textit{user}$，则将节点 $\textit{num}$ 解锁，返回 `true`，否则返回 `false`。

调用 $\textit{upgrade}$ 函数时，我们首先判断节点 $\textit{num}$ 及其祖先节点是否被上锁，如果是，则返回 $\textit{false}$。否则，我们判断节点 $\textit{num}$ 的子孙节点是否有被上锁的，如果没有，则返回 `false`。否则，我们将节点 $\textit{num}$ 及其子孙节点解锁，然后将节点 $\textit{num}$ 上锁，返回 `true`。

时间复杂度方面，初始化和 $\textit{upgrade}$ 函数的时间复杂度均为 $O(n)$，而 $\textit{lock}$ 和 $\textit{unlock}$ 函数的时间复杂度均为 $O(1)$。空间复杂度 $O(n)$。其中 $n$ 是节点的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Lock and unlock are point updates. Upgrade needs the node and its ancestors unlocked and at least one locked descendant, then unlocks the subtree and locks the node. $n\le 2000$ allows walking the parent chain and DFS.
>
> An array stores the locking user and adjacency lists store children. Upgrade climbs parents first, then DFS-unlocks descendants.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入父节点数组 parent 构建孩子表与 locked 数组"]) --> A["接收操作指令：lock / unlock / upgrade"]
    A --> B{"操作类型判断?"}
    B -->|"lock / unlock"| C(["按用户校验 locked[num] 并单点上锁或解锁"])
    B -->|"upgrade"| D{"自身与沿 parent 向上所有祖先均未上锁?"}
    D -->|"否"| E(["升级失败，返回 false"])
    D -->|"是"| F["DFS 遍历所有子孙节点，统计并解锁已上锁子孙"]
    F --> G{"至少存在一个已上锁的子孙?"}
    G -->|"是"| H(["锁定自身 locked[num] = user，返回 true"])
    G -->|"否"| E
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1993 Operations on Tree.js](./1993%20Operations%20on%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/operations-on-tree/description/
 */

/**
 * @param {number[]} parent
 */
class LockingTree {
    locked;
    parent;
    children;
    constructor(parent){
        const n = parent.length;
        this.locked = Array(n).fill(-1);
        this.parent = parent;
        this.children = Array(n).fill(0).map(()=>[]);
        for(let i = 1; i < n; i++){
            this.children[parent[i]].push(i);
        }
    }
    lock(num, user) {
        if (this.locked[num] === -1) {
            this.locked[num] = user;
            return true;
        }
        return false;
    }
    unlock(num, user) {
        if (this.locked[num] === user) {
            this.locked[num] = -1;
            return true;
        }
        return false;
    }
    upgrade(num, user) {
        let x = num;
        for(; x !== -1; x = this.parent[x]){
            if (this.locked[x] !== -1) {
                return false;
            }
        }
        let find = false;
        const dfs = (x)=>{
            for (const y of this.children[x]){
                if (this.locked[y] !== -1) {
                    this.locked[y] = -1;
                    find = true;
                }
                dfs(y);
            }
        };
        dfs(num);
        if (!find) {
            return false;
        }
        this.locked[num] = user;
        return true;
    }
}
```

### Go

> 源码：[1993 Operations on Tree.go](./1993%20Operations%20on%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/operations-on-tree/description/

type LockingTree struct {
	locked   []int
	parent   []int
	children [][]int
}

func Constructor(parent []int) LockingTree {
	n := len(parent)
	locked := make([]int, n)
	for i := range locked {
		locked[i] = -1
	}
	children := make([][]int, n)
	for i := 1; i < n; i++ {
		children[parent[i]] = append(children[parent[i]], i)
	}
	return LockingTree{locked, parent, children}
}

func (this *LockingTree) Lock(num int, user int) bool {
	if this.locked[num] == -1 {
		this.locked[num] = user
		return true
	}
	return false
}

func (this *LockingTree) Unlock(num int, user int) bool {
	if this.locked[num] == user {
		this.locked[num] = -1
		return true
	}
	return false
}

func (this *LockingTree) Upgrade(num int, user int) bool {
	x := num
	for ; x != -1; x = this.parent[x] {
		if this.locked[x] != -1 {
			return false
		}
	}
	find := false
	var dfs func(int)
	dfs = func(x int) {
		for _, y := range this.children[x] {
			if this.locked[y] != -1 {
				find = true
				this.locked[y] = -1
			}
			dfs(y)
		}
	}
	dfs(num)
	if !find {
		return false
	}
	this.locked[num] = user
	return true
}

/**
 * Your LockingTree object will be instantiated and called as such:
 * obj := Constructor(parent);
 * param_1 := obj.Lock(num,user);
 * param_2 := obj.Unlock(num,user);
 * param_3 := obj.Upgrade(num,user);
 */
```

### Rust

> 源码：[1993 Operations on Tree.rs](./1993%20Operations%20on%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/operations-on-tree/description/

use std::collections::HashSet;

struct Node {
    parent: u16,
    locking_user: u16,
    locked_descendants: HashSet<u16>,
}

pub struct LockingTree {
    nodes: Box<[Node]>,
    unlock_queue: Vec<u16>,
}

impl LockingTree {
    fn new(parent: Vec<i32>) -> Self {
        Self {
            nodes: parent
                .into_iter()
                .map(|parent| Node {
                    parent: parent as _,
                    locking_user: u16::MAX,
                    locked_descendants: HashSet::new(),
                })
                .collect(),
            unlock_queue: Vec::new(),
        }
    }

    fn for_all_ancestors(nodes: &mut [Node], mut index: u16, mut f: impl FnMut(&mut HashSet<u16>)) {
        while let Some(node) = nodes.get_mut(usize::from(index)) {
            index = node.parent;
            f(&mut node.locked_descendants);
        }
    }

    fn insert_item(num: u16) -> impl FnMut(&mut HashSet<u16>) {
        move |set| {
            set.insert(num);
        }
    }

    fn lock_helper(
        nodes: &mut [Node],
        num: u16,
        expected: u16,
        replace: u16,
        f: impl FnMut(&mut HashSet<u16>),
    ) -> bool {
        let node = &mut nodes[usize::from(num)];
        let can_operate = node.locking_user == expected;

        if can_operate {
            node.locking_user = replace;

            let parent_index = node.parent;

            Self::for_all_ancestors(nodes, parent_index, f);
        }

        can_operate
    }

    fn remove_item(num: u16) -> impl FnMut(&mut HashSet<u16>) {
        move |set| {
            set.remove(&num);
        }
    }

    fn lock(&mut self, num: i32, user: i32) -> bool {
        let num = num as u16;

        Self::lock_helper(&mut self.nodes, num, u16::MAX, user as _, Self::insert_item(num))
    }

    fn unlock(&mut self, num: i32, user: i32) -> bool {
        let num = num as u16;

        Self::lock_helper(&mut self.nodes, num, user as _, u16::MAX, Self::remove_item(num))
    }

    fn upgrade(&mut self, num: i32, user: i32) -> bool {
        let Self { nodes, unlock_queue } = self;
        let num = usize::from(num as u16);
        let nodes = nodes.as_mut();
        let node = &nodes[num];

        // Check update condition.
        {
            if node.locking_user != u16::MAX || node.locked_descendants.is_empty() {
                return false;
            }

            let mut node = node;

            loop {
                let parent_index = node.parent;

                if let Some(parent_node) = nodes.get(usize::from(parent_index)) {
                    if parent_node.locking_user != u16::MAX {
                        return false;
                    }

                    node = parent_node;
                } else {
                    break;
                }
            }
        }

        // Unlock descendants.

        unlock_queue.extend(&node.locked_descendants);

        while let Some(descendant) = unlock_queue.pop() {
            let node = &mut nodes[usize::from(descendant)];

            node.locking_user = u16::MAX;

            let parent_index = node.parent;

            Self::for_all_ancestors(nodes, parent_index, Self::remove_item(descendant));
        }

        // Lock self.

        let node = &mut nodes[num];

        node.locking_user = user as _;

        let parent_index = node.parent;

        Self::for_all_ancestors(nodes, parent_index, Self::insert_item(num as _));

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1993](https://leetcode.cn/problems/operations-on-tree/description/) · [LeetCode #1993](https://leetcode.com/problems/operations-on-tree/description/)。
