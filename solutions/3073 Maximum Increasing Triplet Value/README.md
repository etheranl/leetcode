# [3073. 最大递增三元组 (Maximum Increasing Triplet Value) 🔒](https://leetcode.cn/problems/maximum-increasing-triplet-value/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-increasing-triplet-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-increasing-triplet-value/description/) | 源码：[JavaScript](./3073%20Maximum%20Increasing%20Triplet%20Value.js) · [Go](./3073%20Maximum%20Increasing%20Triplet%20Value.go) · [Rust](./3073%20Maximum%20Increasing%20Triplet%20Value.rs)

## 题目描述

<p>给定一个数组&nbsp;<code>nums</code>，返回满足 <code>i &lt; j &lt; k</code> 且 <code>nums[i] &lt; nums[j] &lt; nums[k]</code>&nbsp;的三元组 <code>(i, j, k)</code> <em>&nbsp;</em>的 <strong>最大值</strong><i>。</i></p>

<p>三元组&nbsp;<code>(i, j, k)</code> &nbsp;的&nbsp;<strong>值&nbsp;</strong>为&nbsp;<code>nums[i] - nums[j] + nums[k]</code>。</p>

<div id="gtx-trans" style="position: absolute; left: 274px; top: 102px;">
<div class="gtx-trans-icon">&nbsp;</div>
</div>

<p>&nbsp;</p>

<p><strong class="example">示例 1: </strong></p>

<pre>
输入：nums = [5,6,9]
输出：8
解释：对于一个递增的三元组，我们只有一个选择，那就是选择所有三个元素。三元组的值为 5 - 6 + 9 = 8。
</pre>

<p><strong class="example">示例 2: </strong></p>

<pre>
输入：nums = [1,5,3,6]
输出：4
解释：只有两个递增三元组：
(0, 1, 3)：这个三元组的值为 nums[0] - nums[1] + nums[3] = 1 - 5 + 6 = 2。
(0, 2, 3)：这个三元组的值为 nums[0] - nums[2] + nums[3] = 1 - 3 + 6 = 4。
因此答案是 4。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li>输入数据保证至少一个三元组满足给定条件。</li>
</ul>

## 解题思路（中文）

### 方法一：后缀最大值 + 有序集合

> **思考**
>
> 求 $i<j<k$ 且 $\textit{nums}[i]<\textit{nums}[j]<\textit{nums}[k]$ 时 $\textit{nums}[i]-\textit{nums}[j]+\textit{nums}[k]$ 的最大。 $n \le 10^5$。
>
> 固定 $j$ 后， $k$ 应取右侧最大值（且须大于 $\textit{nums}[j]$）， $i$ 应取左侧小于 $\textit{nums}[j]$ 的最大值。
>
> 预计算后缀最大，左侧用有序集合动态插入，二分出小于 $\textit{nums}[j]$ 的最大元。

我们不妨考虑枚举 $\textit{nums}[j]$，那么我们需要在 $j$ 的左侧找到一个最大的 $\textit{nums}[i]$，使得 $\textit{nums}[i] < \textit{nums}[j]$，并且在 $j$ 的右侧找到一个最大的 $\textit{nums}[k]$，使得 $\textit{nums}[k] > \textit{nums}[j]$。

因此，我们可以预处理出数组 $\textit{right}$，其中 $\textit{right}[i]$ 表示 $\textit{nums}[i]$ 右侧的最大值。然后我们可以使用有序集合来维护 $\textit{nums}[j]$ 左侧的值，这样我们就可以在 $O(\log n)$ 的时间内找到最大的小于 $\textit{nums}[j]$ 的 $\textit{nums}[i]$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Suffix Maximum + Ordered Set

> **Thinking**
>
> Maximize $\textit{nums}[i]-\textit{nums}[j]+\textit{nums}[k]$ over $i<j<k$ with $\textit{nums}[i]<\textit{nums}[j]<\textit{nums}[k]$. $n \le 10^5$.
>
> For fixed $j$, $k$ should be the maximum on the right (and larger than $\textit{nums}[j]$), and $i$ the maximum on the left that is still $< \textit{nums}[j]$.
>
> A suffix-max array handles the right; a sorted list of the left side binary-searches the largest value below $\textit{nums}[j]$.

We can consider enumerating $\textit{nums}[j]$. Then, we need to find the largest $\textit{nums}[i]$ on the left of $j$ such that $\textit{nums}[i] < \textit{nums}[j]$, and find the largest $\textit{nums}[k]$ on the right of $j$ such that $\textit{nums}[k] > \textit{nums}[j]$.

Therefore, we can preprocess an array $\textit{right}$, where $\textit{right}[i]$ represents the maximum value to the right of $\textit{nums}[i]$. Then, we can use an ordered set to maintain the values on the left of $\textit{nums}[j]$, so that we can find the largest $\textit{nums}[i]$ less than $\textit{nums}[j]$ in $O(\log n)$ time.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["倒序预计算后缀最大值数组 right"]
    A --> B["初始化有序集合 ts 并加入 nums[0]"]
    B --> C["枚举中间下标 j = 1..n-2"]
    C --> D{"right[j+1] 大于 nums[j] 且 ts 有小于 nums[j] 的最大元 v?"}
    D -->|"是"| E["更新 ans = max(ans, v - nums[j] + right[j+1])"]
    D -->|"否"| F["将 nums[j] 插入 ts"]
    E --> F
    F --> G{"j 遍历完毕?"}
    G -->|"否"| C
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3073 Maximum Increasing Triplet Value.js](./3073%20Maximum%20Increasing%20Triplet%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-increasing-triplet-value/description/
 */

function maximumTripletValue(nums) {
    const n = nums.length;
    const right = Array(n).fill(nums[n - 1]);
    for(let i = n - 2; ~i; --i){
        right[i] = Math.max(nums[i], right[i + 1]);
    }
    const ts = new TreeSet();
    ts.add(nums[0]);
    let ans = 0;
    for(let j = 1; j < n - 1; ++j){
        if (right[j + 1] > nums[j]) {
            const val = ts.lower(nums[j]);
            if (val !== undefined) {
                ans = Math.max(ans, val - nums[j] + right[j + 1]);
            }
        }
        ts.add(nums[j]);
    }
    return ans;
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

> 源码：[3073 Maximum Increasing Triplet Value.go](./3073%20Maximum%20Increasing%20Triplet%20Value.go)

```go
// @desc see:https://leetcode.com/problems/maximum-increasing-triplet-value/description/

func maximumTripletValue(nums []int) (ans int) {
	n := len(nums)
	right := make([]int, n)
	right[n-1] = nums[n-1]
	for i := n - 2; i >= 0; i-- {
		right[i] = max(nums[i], right[i+1])
	}
	ts := treemap.NewWithIntComparator()
	ts.Put(nums[0], nil)
	for j := 1; j < n-1; j++ {
		if right[j+1] > nums[j] {
			val, _ := ts.Floor(nums[j] - 1)
			if val != nil {
				ans = max(ans, val.(int)-nums[j]+right[j+1])
			}
		}
		ts.Put(nums[j], nil)
	}
	return
}
```

### Rust

> 源码：[3073 Maximum Increasing Triplet Value.rs](./3073%20Maximum%20Increasing%20Triplet%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-increasing-triplet-value/description/

use std::collections::BTreeSet;

impl Solution {
    pub fn maximum_triplet_value(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut right = vec![0; n];
        right[n - 1] = nums[n - 1];
        for i in (0..n - 1).rev() {
            right[i] = nums[i].max(right[i + 1]);
        }
        let mut ts = BTreeSet::new();
        ts.insert(nums[0]);
        let mut ans = 0;
        for j in 1..n - 1 {
            if right[j + 1] > nums[j] {
                if let Some(&val) = ts.range(..nums[j]).next_back() {
                    ans = ans.max(val - nums[j] + right[j + 1]);
                }
            }
            ts.insert(nums[j]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3073](https://leetcode.cn/problems/maximum-increasing-triplet-value/description/) · [LeetCode #3073](https://leetcode.com/problems/maximum-increasing-triplet-value/description/)。
