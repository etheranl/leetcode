# [3102. 最小化曼哈顿距离 (Minimize Manhattan Distances)](https://leetcode.cn/problems/minimize-manhattan-distances/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`有序集合`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-manhattan-distances/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-manhattan-distances/description/) | 源码：[JavaScript](./3102%20Minimize%20Manhattan%20Distances.js) · [Go](./3102%20Minimize%20Manhattan%20Distances.go) · [Rust](./3102%20Minimize%20Manhattan%20Distances.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的数组 <code>points</code> ，它表示二维平面上一些点的整数坐标，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 。</p>

<p>两点之间的距离定义为它们的<span data-keyword="manhattan-distance">曼哈顿距离</span>。</p>

<p>请你恰好移除一个点，返回移除后任意两点之间的 <strong>最大 </strong>距离可能的 <strong>最小 </strong>值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>points = [[3,10],[5,15],[10,2],[4,4]]
<strong>输出：</strong>12
<strong>解释：</strong>移除每个点后的最大距离如下所示：
- 移除第 0 个点后，最大距离在点 (5, 15) 和 (10, 2) 之间，为 |5 - 10| + |15 - 2| = 18 。
- 移除第 1 个点后，最大距离在点 (3, 10) 和 (10, 2) 之间，为 |3 - 10| + |10 - 2| = 15 。
- 移除第 2 个点后，最大距离在点 (5, 15) 和 (4, 4) 之间，为 |5 - 4| + |15 - 4| = 12 。
- 移除第 3 个点后，最大距离在点 (5, 15) 和 (10, 2) 之间的，为 |5 - 10| + |15 - 2| = 18 。
在恰好移除一个点后，任意两点之间的最大距离可能的最小值是 12 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>points = [[1,1],[1,1],[1,1]]
<strong>输出：</strong>0
<strong>解释：</strong>移除任一点后，任意两点之间的最大距离都是 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= points.length &lt;= 10<sup>5</sup></code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>1 &lt;= points[i][0], points[i][1] &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：有序集合

> **思考**
>
> 删除一个点后，剩余点对的最大曼哈顿距离需要重新计算。若对每个被删点再两两扫描，时间为 $O(n^3)$，在 $n$ 达到数千时不可接受。
>
> 曼哈顿距离 $|x_1-x_2|+|y_1-y_2|$ 可改写成 $x+y$ 与 $x-y$ 两组坐标差的最大值。全集的最大距离因此只取决于这两套坐标的两端极值。
>
> 将全部 $x+y$ 与 $x-y$ 放入有序集合后，枚举每个点并暂时移除它，用两端极值更新答案再放回。每次删除与插入为对数时间，从而在 $O(n \log n)$ 内得到最优删除。

对于两个点 $(x_1, y_1)$ 和 $(x_2, y_2)$，它们的曼哈顿距离为 $|x_1 - x_2| + |y_1 - y_2|$。我们可以将其转化为 $\max(x_1 - x_2, x_2 - x_1) + \max(y_1 - y_2, y_2 - y_1)$，即：

$$
|x_1 - x_2| + |y_1 - y_2| = \max \begin{cases}
x_1 - x_2 + y_1 - y_2 \\
x_2 - x_1 + y_2 - y_1 \\
x_1 - x_2 + y_2 - y_1 \\
x_2 - x_1 + y_1 - y_2
\end{cases}
$$

整理可得：

$$
|x_1 - x_2| + |y_1 - y_2| = \max \begin{cases}
(x_1 + y_1) - (x_2 + y_2) \\
(x_2 + y_2) - (x_1 + y_1) \\
(x_1 - y_1) - (x_2 - y_2) \\
(x_2 - y_2) - (x_1 - y_1)
\end{cases}
$$

其中，前两项可以表示为 $\max(\max(x_1 + y_1, x_2 + y_2) - \min(x_1 + y_1, x_2 + y_2))$，后两项可以表示为 $\max(\max(x_1 - y_1, x_2 - y_2) - \min(x_1 - y_1, x_2 - y_2))$。

因此，我们可以将所有点按照 $x + y$ 和 $x - y$ 的值分别存入两个有序集合中，然后枚举每个点，移除该点后，更新有序集合中的值，计算最大值和最小值的差值，取最小值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为点的个数。

## Solution Explanation (English)

### Solution 1: Ordered Set

> **Thinking**
>
> After removing one point the maximum Manhattan distance among the rest must be recomputed. Scanning all pairs for every removal is $O(n^3)$ and fails when $n$ is a few thousand.
>
> $|x_1-x_2|+|y_1-y_2|$ equals the larger of the spreads of $x+y$ and $x-y$. The global maximum therefore depends only on the extreme values of these two transformed coordinates.
>
> Store every $x+y$ and $x-y$ in ordered sets, temporarily drop each point, read the new extrema, and insert it back. Each update is logarithmic, so the best removal is found in $O(n \log n)$.

For two points $(x_1, y_1)$ and $(x_2, y_2)$, their Manhattan distance is $|x_1 - x_2| + |y_1 - y_2|$. We can transform it into $\max(x_1 - x_2, x_2 - x_1) + \max(y_1 - y_2, y_2 - y_1)$, which is:

$$
|x_1 - x_2| + |y_1 - y_2| = \max \begin{cases}
x_1 - x_2 + y_1 - y_2 \\
x_2 - x_1 + y_2 - y_1 \\
x_1 - x_2 + y_2 - y_1 \\
x_2 - x_1 + y_1 - y_2
\end{cases}
$$

This can be simplified to:

$$
|x_1 - x_2| + |y_1 - y_2| = \max \begin{cases}
(x_1 + y_1) - (x_2 + y_2) \\
(x_2 + y_2) - (x_1 + y_1) \\
(x_1 - y_1) - (x_2 - y_2) \\
(x_2 - y_2) - (x_1 - y_1)
\end{cases}
$$

Here, the first two cases can be represented as $\max(\max(x_1 + y_1, x_2 + y_2) - \min(x_1 + y_1, x_2 + y_2))$, and the last two cases can be represented as $\max(\max(x_1 - y_1, x_2 - y_2) - \min(x_1 - y_1, x_2 - y_2))$.

Therefore, we can store all points according to the values of $x + y$ and $x - y$ in two ordered sets, respectively. Then, for each point, we remove it, update the values in the ordered sets, calculate the difference between the maximum and minimum values, and take the minimum value.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of points.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维点集 points"]) --> A["构建两个有序多重集合存 x+y 与 x-y"]
    A --> B["枚举待删除点 (x, y)"]
    B --> C["从两集合中临时删除该点的 x+y 与 x-y"]
    C --> D["取两集合最大极差更新最小答案 ans"]
    D --> E["将该点重新插回两个有序集合"]
    E --> Z(["返回最小化后的最大曼哈顿距离"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3102 Minimize Manhattan Distances.js](./3102%20Minimize%20Manhattan%20Distances.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-manhattan-distances/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function minimumDistance(points) {
    const st1 = new TreapMultiSet();
    const st2 = new TreapMultiSet();
    for (const [x, y] of points){
        st1.add(x + y);
        st2.add(x - y);
    }
    let ans = Infinity;
    for (const [x, y] of points){
        st1.delete(x + y);
        st2.delete(x - y);
        ans = Math.min(ans, Math.max(st1.last() - st1.first(), st2.last() - st2.first()));
        st1.add(x + y);
        st2.add(x - y);
    }
    return ans;
}
class TreapNode {
    value;
    count;
    size;
    priority;
    left;
    right;
    constructor(value){
        this.value = value;
        this.count = 1;
        this.size = 1;
        this.priority = Math.random();
        this.left = null;
        this.right = null;
    }
    static getSize(node) {
        return node?.size ?? 0;
    }
    static getFac(node) {
        return node?.priority ?? 0;
    }
    pushUp() {
        let tmp = this.count;
        tmp += TreapNode.getSize(this.left);
        tmp += TreapNode.getSize(this.right);
        this.size = tmp;
    }
    rotateRight() {
        let node = this;
        const left = node.left;
        node.left = left?.right ?? null;
        left && (left.right = node);
        left && (node = left);
        node.right?.pushUp();
        node.pushUp();
        return node;
    }
    rotateLeft() {
        let node = this;
        const right = node.right;
        node.right = right?.left ?? null;
        right && (right.left = node);
        right && (node = right);
        node.left?.pushUp();
        node.pushUp();
        return node;
    }
}
class TreapMultiSet {
    root;
    compareFn;
    leftBound;
    rightBound;
    constructor(compareFn = (a, b)=>a - b, leftBound = -Infinity, rightBound = Infinity){
        this.root = new TreapNode(rightBound);
        this.root.priority = Infinity;
        this.root.left = new TreapNode(leftBound);
        this.root.left.priority = -Infinity;
        this.root.pushUp();
        this.leftBound = leftBound;
        this.rightBound = rightBound;
        this.compareFn = compareFn;
    }
    get size() {
        return this.root.size - 2;
    }
    get height() {
        const getHeight = (node)=>{
            if (node == null) return 0;
            return 1 + Math.max(getHeight(node.left), getHeight(node.right));
        };
        return getHeight(this.root);
    }
    has(value) {
        const compare = this.compareFn;
        const dfs = (node, value)=>{
            if (node == null) return false;
            if (compare(node.value, value) === 0) return true;
            if (compare(node.value, value) < 0) return dfs(node.right, value);
            return dfs(node.left, value);
        };
        return dfs(this.root, value);
    }
    add(...values) {
        const compare = this.compareFn;
        const dfs = (node, value, parent, direction)=>{
            if (node == null) return;
            if (compare(node.value, value) === 0) {
                node.count++;
                node.pushUp();
            } else if (compare(node.value, value) > 0) {
                if (node.left) {
                    dfs(node.left, value, node, 'left');
                } else {
                    node.left = new TreapNode(value);
                    node.pushUp();
                }
                if (TreapNode.getFac(node.left) > node.priority) {
                    parent[direction] = node.rotateRight();
                }
            } else if (compare(node.value, value) < 0) {
                if (node.right) {
                    dfs(node.right, value, node, 'right');
                } else {
                    node.right = new TreapNode(value);
                    node.pushUp();
                }
                if (TreapNode.getFac(node.right) > node.priority) {
                    parent[direction] = node.rotateLeft();
                }
            }
            parent.pushUp();
        };
        values.forEach((value)=>dfs(this.root.left, value, this.root, 'left'));
        return this;
    }
    delete(value) {
        const compare = this.compareFn;
        const dfs = (node, value, parent, direction)=>{
            if (node == null) return;
            if (compare(node.value, value) === 0) {
                if (node.count > 1) {
                    node.count--;
                    node?.pushUp();
                } else if (node.left == null && node.right == null) {
                    parent[direction] = null;
                } else {
                    if (node.right == null || TreapNode.getFac(node.left) > TreapNode.getFac(node.right)) {
                        parent[direction] = node.rotateRight();
                        dfs(parent[direction]?.right ?? null, value, parent[direction], 'right');
                    } else {
                        parent[direction] = node.rotateLeft();
                        dfs(parent[direction]?.left ?? null, value, parent[direction], 'left');
                    }
                }
            } else if (compare(node.value, value) > 0) {
                dfs(node.left, value, node, 'left');
            } else if (compare(node.value, value) < 0) {
                dfs(node.right, value, node, 'right');
            }
            parent?.pushUp();
        };
        dfs(this.root.left, value, this.root, 'left');
    }
    bisectLeft(value) {
        const compare = this.compareFn;
        const dfs = (node, value)=>{
            if (node == null) return 0;
            if (compare(node.value, value) === 0) {
                return TreapNode.getSize(node.left);
            } else if (compare(node.value, value) > 0) {
                return dfs(node.left, value);
            } else if (compare(node.value, value) < 0) {
                return dfs(node.right, value) + TreapNode.getSize(node.left) + node.count;
            }
            return 0;
        };
        return dfs(this.root, value) - 1;
    }
    bisectRight(value) {
        const compare = this.compareFn;
        const dfs = (node, value)=>{
            if (node == null) return 0;
            if (compare(node.value, value) === 0) {
                return TreapNode.getSize(node.left) + node.count;
            } else if (compare(node.value, value) > 0) {
                return dfs(node.left, value);
            } else if (compare(node.value, value) < 0) {
                return dfs(node.right, value) + TreapNode.getSize(node.left) + node.count;
            }
            return 0;
        };
        return dfs(this.root, value) - 1;
    }
    indexOf(value) {
        const compare = this.compareFn;
        let isExist = false;
        const dfs = (node, value)=>{
            if (node == null) return 0;
            if (compare(node.value, value) === 0) {
                isExist = true;
                return TreapNode.getSize(node.left);
            } else if (compare(node.value, value) > 0) {
                return dfs(node.left, value);
            } else if (compare(node.value, value) < 0) {
                return dfs(node.right, value) + TreapNode.getSize(node.left) + node.count;
            }
            return 0;
        };
        const res = dfs(this.root, value) - 1;
        return isExist ? res : -1;
    }
    lastIndexOf(value) {
        const compare = this.compareFn;
        let isExist = false;
        const dfs = (node, value)=>{
            if (node == null) return 0;
            if (compare(node.value, value) === 0) {
                isExist = true;
                return TreapNode.getSize(node.left) + node.count - 1;
            } else if (compare(node.value, value) > 0) {
                return dfs(node.left, value);
            } else if (compare(node.value, value) < 0) {
                return dfs(node.right, value) + TreapNode.getSize(node.left) + node.count;
            }
            return 0;
        };
        const res = dfs(this.root, value) - 1;
        return isExist ? res : -1;
    }
    at(index) {
        if (index < 0) index += this.size;
        if (index < 0 || index >= this.size) return undefined;
        const dfs = (node, rank)=>{
            if (node == null) return undefined;
            if (TreapNode.getSize(node.left) >= rank) {
                return dfs(node.left, rank);
            } else if (TreapNode.getSize(node.left) + node.count >= rank) {
                return node.value;
            } else {
                return dfs(node.right, rank - TreapNode.getSize(node.left) - node.count);
            }
        };
        const res = dfs(this.root, index + 2);
        return [
            this.leftBound,
            this.rightBound
        ].includes(res) ? undefined : res;
    }
    lower(value) {
        const compare = this.compareFn;
        const dfs = (node, value)=>{
            if (node == null) return undefined;
            if (compare(node.value, value) >= 0) return dfs(node.left, value);
            const tmp = dfs(node.right, value);
            if (tmp == null || compare(node.value, tmp) > 0) {
                return node.value;
            } else {
                return tmp;
            }
        };
        const res = dfs(this.root, value);
        return res === this.leftBound ? undefined : res;
    }
    higher(value) {
        const compare = this.compareFn;
        const dfs = (node, value)=>{
            if (node == null) return undefined;
            if (compare(node.value, value) <= 0) return dfs(node.right, value);
            const tmp = dfs(node.left, value);
            if (tmp == null || compare(node.value, tmp) < 0) {
                return node.value;
            } else {
                return tmp;
            }
        };
        const res = dfs(this.root, value);
        return res === this.rightBound ? undefined : res;
    }
    floor(value) {
        const compare = this.compareFn;
        const dfs = (node, value)=>{
            if (node == null) return undefined;
            if (compare(node.value, value) === 0) return node.value;
            if (compare(node.value, value) >= 0) return dfs(node.left, value);
            const tmp = dfs(node.right, value);
            if (tmp == null || compare(node.value, tmp) > 0) {
                return node.value;
            } else {
                return tmp;
            }
        };
        const res = dfs(this.root, value);
        return res === this.leftBound ? undefined : res;
    }
    ceil(value) {
        const compare = this.compareFn;
        const dfs = (node, value)=>{
            if (node == null) return undefined;
            if (compare(node.value, value) === 0) return node.value;
            if (compare(node.value, value) <= 0) return dfs(node.right, value);
            const tmp = dfs(node.left, value);
            if (tmp == null || compare(node.value, tmp) < 0) {
                return node.value;
            } else {
                return tmp;
            }
        };
        const res = dfs(this.root, value);
        return res === this.rightBound ? undefined : res;
    }
    first() {
        const iter = this.inOrder();
        iter.next();
        const res = iter.next().value;
        return res === this.rightBound ? undefined : res;
    }
    last() {
        const iter = this.reverseInOrder();
        iter.next();
        const res = iter.next().value;
        return res === this.leftBound ? undefined : res;
    }
    shift() {
        const first = this.first();
        if (first === undefined) return undefined;
        this.delete(first);
        return first;
    }
    pop(index) {
        if (index == null) {
            const last = this.last();
            if (last === undefined) return undefined;
            this.delete(last);
            return last;
        }
        const toDelete = this.at(index);
        if (toDelete == null) return;
        this.delete(toDelete);
        return toDelete;
    }
    count(value) {
        const compare = this.compareFn;
        const dfs = (node, value)=>{
            if (node == null) return 0;
            if (compare(node.value, value) === 0) return node.count;
            if (compare(node.value, value) < 0) return dfs(node.right, value);
            return dfs(node.left, value);
        };
        return dfs(this.root, value);
    }
    *[Symbol.iterator]() {
        yield* this.values();
    }
    *keys() {
        yield* this.values();
    }
    *values() {
        const iter = this.inOrder();
        iter.next();
        const steps = this.size;
        for(let _ = 0; _ < steps; _++){
            yield iter.next().value;
        }
    }
    *rvalues() {
        const iter = this.reverseInOrder();
        iter.next();
        const steps = this.size;
        for(let _ = 0; _ < steps; _++){
            yield iter.next().value;
        }
    }
    *entries() {
        const iter = this.inOrder();
        iter.next();
        const steps = this.size;
        for(let i = 0; i < steps; i++){
            yield [
                i,
                iter.next().value
            ];
        }
    }
    *inOrder(root = this.root) {
        if (root == null) return;
        yield* this.inOrder(root.left);
        const count = root.count;
        for(let _ = 0; _ < count; _++){
            yield root.value;
        }
        yield* this.inOrder(root.right);
    }
    *reverseInOrder(root = this.root) {
        if (root == null) return;
        yield* this.reverseInOrder(root.right);
        const count = root.count;
        for(let _ = 0; _ < count; _++){
            yield root.value;
        }
        yield* this.reverseInOrder(root.left);
    }
}
```

### Go

> 源码：[3102 Minimize Manhattan Distances.go](./3102%20Minimize%20Manhattan%20Distances.go)

```go
// @desc see:https://leetcode.com/problems/minimize-manhattan-distances/description/

func minimumDistance(points [][]int) int {
	st1 := redblacktree.New[int, int]()
	st2 := redblacktree.New[int, int]()
	merge := func(st *redblacktree.Tree[int, int], x, v int) {
		c, _ := st.Get(x)
		if c+v == 0 {
			st.Remove(x)
		} else {
			st.Put(x, c+v)
		}
	}
	for _, p := range points {
		x, y := p[0], p[1]
		merge(st1, x+y, 1)
		merge(st2, x-y, 1)
	}
	ans := math.MaxInt
	for _, p := range points {
		x, y := p[0], p[1]
		merge(st1, x+y, -1)
		merge(st2, x-y, -1)
		ans = min(ans, max(st1.Right().Key-st1.Left().Key, st2.Right().Key-st2.Left().Key))
		merge(st1, x+y, 1)
		merge(st2, x-y, 1)
	}
	return ans
}
```

### Rust

> 源码：[3102 Minimize Manhattan Distances.rs](./3102%20Minimize%20Manhattan%20Distances.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-manhattan-distances/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn minimum_distance(points: Vec<Vec<i32>>) -> i32 {
        let mut st1: BTreeMap<i64, i32> = BTreeMap::new();
        let mut st2: BTreeMap<i64, i32> = BTreeMap::new();

        let update = |st: &mut BTreeMap<i64, i32>, x: i64, delta: i32| {
            let c = st.get(&x).copied().unwrap_or(0) + delta;
            if c == 0 {
                st.remove(&x);
            } else {
                st.insert(x, c);
            }
        };

        for p in &points {
            let (x, y) = (p[0] as i64, p[1] as i64);
            update(&mut st1, x + y, 1);
            update(&mut st2, x - y, 1);
        }

        let mut ans = i64::MAX;
        for p in &points {
            let (x, y) = (p[0] as i64, p[1] as i64);
            update(&mut st1, x + y, -1);
            update(&mut st2, x - y, -1);

            let d1 = st1.last_key_value().unwrap().0 - st1.first_key_value().unwrap().0;
            let d2 = st2.last_key_value().unwrap().0 - st2.first_key_value().unwrap().0;
            ans = ans.min(d1.max(d2));

            update(&mut st1, x + y, 1);
            update(&mut st2, x - y, 1);
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3102](https://leetcode.cn/problems/minimize-manhattan-distances/description/) · [LeetCode #3102](https://leetcode.com/problems/minimize-manhattan-distances/description/)。
