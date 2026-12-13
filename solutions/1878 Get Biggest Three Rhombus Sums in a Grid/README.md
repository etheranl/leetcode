# [1878. 矩阵中最大的三个菱形和 (Get Biggest Three Rhombus Sums in a Grid)](https://leetcode.cn/problems/get-biggest-three-rhombus-sums-in-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`矩阵`、`前缀和`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/get-biggest-three-rhombus-sums-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/description/) | 源码：[JavaScript](./1878%20Get%20Biggest%20Three%20Rhombus%20Sums%20in%20a%20Grid.js) · [Go](./1878%20Get%20Biggest%20Three%20Rhombus%20Sums%20in%20a%20Grid.go) · [Rust](./1878%20Get%20Biggest%20Three%20Rhombus%20Sums%20in%20a%20Grid.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的整数矩阵 <code>grid</code> 。</p>

<p><strong>菱形和</strong> 指的是 <code>grid</code> 中一个正菱形 <strong>边界</strong> 上的元素之和。本题中的菱形必须为正方形旋转45度，且四个角都在一个格子当中。下图是四个可行的菱形，每个菱形和应该包含的格子都用了相应颜色标注在图中。</p>
<img alt="" src="./images/pc73-q4-desc-2.png" style="width: 385px; height: 385px;" />
<p> </p>

<p>注意，菱形可以是一个面积为 0 的区域，如上图中右下角的紫色菱形所示。</p>

<p>请你按照 <strong>降序</strong> 返回 <code>grid</code> 中三个最大的 <strong>互不相同的菱形和</strong> 。如果不同的和少于三个，则将它们全部返回。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/pc73-q4-ex1.png" style="width: 360px; height: 361px;" />
<pre>
<b>输入：</b>grid = [[3,4,5,1,3],[3,3,4,2,3],[20,30,200,40,10],[1,5,5,4,1],[4,3,2,2,5]]
<b>输出：</b>[228,216,211]
<b>解释：</b>最大的三个菱形和如上图所示。
- 蓝色：20 + 3 + 200 + 5 = 228
- 红色：200 + 2 + 10 + 4 = 216
- 绿色：5 + 200 + 4 + 2 = 211
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/pc73-q4-ex2.png" style="width: 217px; height: 217px;" />
<pre>
<b>输入：</b>grid = [[1,2,3],[4,5,6],[7,8,9]]
<b>输出：</b>[20,9,8]
<b>解释：</b>最大的三个菱形和如上图所示。
- 蓝色：4 + 2 + 6 + 8 = 20
- 红色：9 （右下角红色的面积为 0 的菱形）
- 绿色：8 （下方中央面积为 0 的菱形）
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>grid = [[7,7,7]]
<b>输出：</b>[7]
<b>解释：</b>所有三个可能的菱形和都相同，所以返回 [7] 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 <= m, n <= 100</code></li>
	<li><code>1 <= grid[i][j] <= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举菱形中心点 + 前缀和 + 有序集合

> **思考**
>
> 求网格中菱形（含边长为 $0$ 的单格）按和去重后最大的三个值。枚举每个菱形再暴力求和，边长循环会使常数过大。
>
> 预处理两条对角线前缀和，枚举中心与边长即可 $O(1)$ 求出四条边的和（顶点注意去重）。有序集合只保留最大的三个不同和。

我们可以预处理得到两个前缀和数组 $s_1$ 和 $s_2$，其中 $s_1[i][j]$ 表示以 $(i, j)$ 为末尾的左上对角线上的元素之和，而 $s_2[i][j]$ 表示以 $(i, j)$ 为末尾的右上对角线上的元素之和。

接下来，我们枚举每个位置 $(i, j)$，先将 $\textit{grid}[i][j]$ 加入有序集合 $ss$ 中，然后枚举菱形的边长 $k$，那么以 $(i, j)$ 为中心点、边长为 $k$ 的菱形的和为：

$$
\begin{aligned}
&\quad s_1[i + k][j] - s_1[i][j - k] + s_1[i][j + k] - s_1[i - k][j] \\
&+ s_2[i][j - k] - s_2[i - k][j] + s_2[i + k][j] - s_2[i][j + k] \\
&- \textit{grid}[i + k - 1][j - 1] + \textit{grid}[i - k - 1][j - 1]
\end{aligned}
$$

我们将这个值加入有序集合 $ss$ 中，同时保证有序集合 $ss$ 的大小不超过 $3$，最后将有序集合 $ss$ 中的元素逆序输出即可。

时间复杂度 $O(mn \min(m, n))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Enumerate Diamond Center + Prefix Sum + Ordered Set

> **Thinking**
>
> We need the three largest distinct sums of rhombuses in the grid, including single cells. Summing every rhombus by walking its border is slow.
>
> Prefix sums on both diagonals let us evaluate a rhombus from its center and side length in $O(1)$, correcting double-counted vertices. An ordered set keeps only the three largest distinct sums.

We can preprocess to get two prefix sum arrays $s_1$ and $s_2$, where $s_1[i][j]$ represents the sum of the elements on the upper left diagonal ending at $(i, j)$, and $s_2[i][j]$ represents the sum of the elements on the upper right diagonal ending at $(i, j)$.

Next, we enumerate each position $(i, j)$, first add $\textit{grid}[i][j]$ to the ordered set $ss$, and then enumerate the length $k$ of the diamond. The sum of the diamond with $(i, j)$ as the center and a side length of $k$ is:

$$
\begin{aligned}
&\quad s_1[i + k][j] - s_1[i][j - k] + s_1[i][j + k] - s_1[i - k][j] \\
&+ s_2[i][j - k] - s_2[i - k][j] + s_2[i + k][j] - s_2[i][j + k] \\
&- \textit{grid}[i + k - 1][j - 1] + \textit{grid}[i - k - 1][j - 1]
\end{aligned}
$$

We add this value to the ordered set $ss$, while ensuring that the size of the ordered set $ss$ does not exceed $3$. Finally, we output the elements in the ordered set $ss$ in reverse order.

The time complexity is $O(mn \min(m, n))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["预处理左上与右上两条对角线前缀和 s1, s2"]) --> A["枚举菱形中心 (i, j) 与合法半径 k"]
    A --> B{"半径 k = 0?"}
    B -->|"是"| C["和为单格值 grid[i][j]"]
    B -->|"否"| D["用 s1, s2 求四条斜边之和并减去重复顶点"]
    C --> E["插入去重集合并仅保留最大的 3 个和"]
    D --> E
    E --> A
    A -->|"枚举结束"| Z(["降序返回前至多 3 个不同菱形和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1878 Get Biggest Three Rhombus Sums in a Grid.js](./1878%20Get%20Biggest%20Three%20Rhombus%20Sums%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[]}
 */
function getBiggestThree(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const s1 = Array.from({
        length: m + 1
    }, ()=>Array(n + 2).fill(0));
    const s2 = Array.from({
        length: m + 1
    }, ()=>Array(n + 2).fill(0));
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            s1[i][j] = s1[i - 1][j - 1] + grid[i - 1][j - 1];
            s2[i][j] = s2[i - 1][j + 1] + grid[i - 1][j - 1];
        }
    }
    const ss = new TreeSet();
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            const l = Math.min(i - 1, m - i, j - 1, n - j);
            ss.add(grid[i - 1][j - 1]);
            for(let k = 1; k <= l; ++k){
                const a = s1[i + k][j] - s1[i][j - k];
                const b = s1[i][j + k] - s1[i - k][j];
                const c = s2[i][j - k] - s2[i - k][j];
                const d = s2[i + k][j] - s2[i][j + k];
                ss.add(a + b + c + d - grid[i + k - 1][j - 1] + grid[i - k - 1][j - 1]);
            }
            while(ss.size() > 3){
                ss.shift();
            }
        }
    }
    return [
        ...ss
    ].reverse();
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
class TreeMultiSet {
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
        this._size++;
        return successful;
    }
    delete(val) {
        const successful = this.tree.delete(val);
        if (!successful) return false;
        this._size--;
        return true;
    }
    count(val) {
        const node = this.tree.find(val);
        return node ? node.count : 0;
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
        yield* this.values();
    }
    *keys() {
        for (const val of this.values())yield val;
    }
    *values() {
        for (const val of this.tree.inOrder()){
            let count = this.count(val);
            while(count--)yield val;
        }
        return undefined;
    }
    *rvalues() {
        for (const val of this.tree.reverseInOrder()){
            let count = this.count(val);
            while(count--)yield val;
        }
        return undefined;
    }
}
```

### Go

> 源码：[1878 Get Biggest Three Rhombus Sums in a Grid.go](./1878%20Get%20Biggest%20Three%20Rhombus%20Sums%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/description/

func getBiggestThree(grid [][]int) []int {
	m, n := len(grid), len(grid[0])
	s1 := make([][]int, m+1)
	s2 := make([][]int, m+1)
	for i := range s1 {
		s1[i] = make([]int, n+2)
		s2[i] = make([]int, n+2)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			s1[i][j] = s1[i-1][j-1] + grid[i-1][j-1]
			s2[i][j] = s2[i-1][j+1] + grid[i-1][j-1]
		}
	}

	ss := treemap.NewWithIntComparator()
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			l := min(i-1, m-i, j-1, n-j)
			ss.Put(grid[i-1][j-1], nil)
			for k := 1; k <= l; k++ {
				a := s1[i+k][j] - s1[i][j-k]
				b := s1[i][j+k] - s1[i-k][j]
				c := s2[i][j-k] - s2[i-k][j]
				d := s2[i+k][j] - s2[i][j+k]
				ss.Put(a+b+c+d-grid[i+k-1][j-1]+grid[i-k-1][j-1], nil)
			}
			for ss.Size() > 3 {
				x, _ := ss.Min()
				ss.Remove(x.(int))
			}
		}
	}
	ans := make([]int, ss.Size())
	for i, k := range ss.Keys() {
		ans[len(ans)-i-1] = k.(int)
	}
	return ans
}
```

### Rust

> 源码：[1878 Get Biggest Three Rhombus Sums in a Grid.rs](./1878%20Get%20Biggest%20Three%20Rhombus%20Sums%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/description/

use std::collections::BTreeSet;

impl Solution {
    pub fn get_biggest_three(grid: Vec<Vec<i32>>) -> Vec<i32> {
        let m = grid.len();
        let n = grid[0].len();

        let mut s1 = vec![vec![0; n + 2]; m + 1];
        let mut s2 = vec![vec![0; n + 2]; m + 1];

        for i in 1..=m {
            for j in 1..=n {
                s1[i][j] = s1[i - 1][j - 1] + grid[i - 1][j - 1];
                s2[i][j] = s2[i - 1][j + 1] + grid[i - 1][j - 1];
            }
        }

        let mut ss = BTreeSet::new();

        for i in 1..=m {
            for j in 1..=n {
                let l = (i - 1).min(m - i).min(j - 1).min(n - j);

                ss.insert(grid[i - 1][j - 1]);

                for k in 1..=l {
                    let a = s1[i + k][j] - s1[i][j - k];
                    let b = s1[i][j + k] - s1[i - k][j];
                    let c = s2[i][j - k] - s2[i - k][j];
                    let d = s2[i + k][j] - s2[i][j + k];

                    let v = a + b + c + d - grid[i + k - 1][j - 1] + grid[i - k - 1][j - 1];

                    ss.insert(v);
                }

                while ss.len() > 3 {
                    let first = *ss.iter().next().unwrap();
                    ss.remove(&first);
                }
            }
        }

        let mut ans = Vec::with_capacity(ss.len());
        while let Some(&v) = ss.iter().next_back() {
            ans.push(v);
            ss.remove(&v);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1878](https://leetcode.cn/problems/get-biggest-three-rhombus-sums-in-a-grid/description/) · [LeetCode #1878](https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/description/)。
