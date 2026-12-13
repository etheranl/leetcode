# [3013. 将数组分成最小总代价的子数组 II (Divide an Array Into Subarrays With Minimum Cost II)](https://leetcode.cn/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/description/) | 源码：[JavaScript](./3013%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20II.js) · [Go](./3013%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20II.go) · [Rust](./3013%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20II.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和两个 <strong>正</strong>&nbsp;整数&nbsp;<code>k</code> 和&nbsp;<code>dist</code>&nbsp;。</p>

<p>一个数组的 <strong>代价</strong>&nbsp;是数组中的 <strong>第一个</strong>&nbsp;元素。比方说，<code>[1,2,3]</code>&nbsp;的代价为&nbsp;<code>1</code>&nbsp;，<code>[3,4,1]</code>&nbsp;的代价为&nbsp;<code>3</code>&nbsp;。</p>

<p>你需要将 <code>nums</code>&nbsp;分割成 <code>k</code>&nbsp;个 <strong>连续且互不相交</strong>&nbsp;的<span data-keyword="subarray">子数组</span>，满足 <strong>第二</strong>&nbsp;个子数组与第 <code>k</code>&nbsp;个子数组中第一个元素的下标距离 <strong>不超过</strong>&nbsp;<code>dist</code>&nbsp;。换句话说，如果你将&nbsp;<code>nums</code>&nbsp;分割成子数组&nbsp;<code>nums[0..(i<sub>1</sub> - 1)], nums[i<sub>1</sub>..(i<sub>2</sub> - 1)], ..., nums[i<sub>k-1</sub>..(n - 1)]</code>&nbsp;，那么它需要满足&nbsp;<code>i<sub>k-1</sub> - i<sub>1</sub> &lt;= dist</code>&nbsp;。</p>

<p>请你返回这些子数组的 <strong>最小</strong>&nbsp;总代价。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,3,2,6,4,2], k = 3, dist = 3
<b>输出：</b>5
<b>解释：</b>将数组分割成 3 个子数组的最优方案是：[1,3] ，[2,6,4] 和 [2] 。这是一个合法分割，因为 i<sub>k-1</sub> - i<sub>1</sub> 等于 5 - 2 = 3 ，等于 dist 。总代价为 nums[0] + nums[2] + nums[5] ，也就是 1 + 2 + 2 = 5 。
5 是分割成 3 个子数组的最小总代价。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,1,2,2,2,1], k = 4, dist = 3
<b>输出：</b>15
<b>解释：</b>将数组分割成 4 个子数组的最优方案是：[10] ，[1] ，[2] 和 [2,2,1] 。这是一个合法分割，因为 i<sub>k-1</sub> - i<sub>1</sub> 等于 3 - 1 = 2 ，小于 dist 。总代价为 nums[0] + nums[1] + nums[2] + nums[3] ，也就是 10 + 1 + 2 + 2 = 15 。
分割 [10] ，[1] ，[2,2,2] 和 [1] 不是一个合法分割，因为 i<sub>k-1</sub> 和 i<sub>1</sub> 的差为 5 - 1 = 4 ，大于 dist 。
15 是分割成 4 个子数组的最小总代价。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [10,8,18,9], k = 3, dist = 1
<b>输出：</b>36
<b>解释：</b>将数组分割成 3 个子数组的最优方案是：[10] ，[8] 和 [18,9] 。这是一个合法分割，因为 i<sub>k-1</sub> - i<sub>1</sub> 等于 2 - 1 = 1 ，等于 dist 。总代价为 nums[0] + nums[1] + nums[2] ，也就是 10 + 8 + 18 = 36 。
分割 [10] ，[8,18] 和 [9] 不是一个合法分割，因为 i<sub>k-1</sub> 和 i<sub>1</sub> 的差为 3 - 1 = 2 ，大于 dist 。
36 是分割成 3 个子数组的最小总代价。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>3 &lt;= k &lt;= n</code></li>
	<li><code>k - 2 &lt;= dist &lt;= n - 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：有序集合

> **思考**
>
> 与 I 不同， $k$ 与窗口跨度 $\textit{dist}$ 可变且 $n \le 10^5$。第一段仍固定带走 $\textit{nums}[0]$，其余 $k-1$ 个段首必须落在长度为 $\textit{dist}+1$ 的窗口内。
>
> 每个窗口要求其中最小的 $k-1$ 个数之和。朴素对每个窗口排序过慢。
>
> 用两个有序集合分别保存窗口内最小的 $k-1$ 个数与其余数，并维护前者的和。窗口滑动时按大小决定插入左或右集合，再平衡两边的基数。

题目需要我们将数组 $\textit{nums}$ 分割成 $k$ 个连续且不相交的子数组，并且第二个子数组的第一个元素与第 $k$ 个子数组的第一个元素的下标距离不超过 $\textit{dist}$，这等价于让我们从 $\textit{nums}$ 下标为 $1$ 的元素开始，找到一个窗口大小为 $\textit{dist}+1$ 的子数组，求其中前 $k-1$ 的最小元素之和。我们将 $k$ 减 $1$，这样我们只需要求出 $k$ 个最小元素之和，再加上 $\textit{nums}[0]$ 即可。

我们可以使用两个有序集合 $l$ 和 $r$ 分别维护大小为 $\textit{dist} + 1$ 的窗口元素，其中 $l$ 维护最小的 $k$ 个元素，而 $r$ 维护窗口的剩余元素。我们维护一个变量 $s$ 表示 $\textit{nums}[0]$ 与 $l$ 中元素之和。初始时，我们将前 $\textit{dist}+2$ 个元素之和累加到 $s$ 中，并将下标为 $[1, \textit{dist} + 1]$ 的所有元素加入到 $l$ 中。如果 $l$ 的大小大于 $k$，我们循环将 $l$ 中的最大元素移动到 $r$ 中，直到 $l$ 的大小等于 $k$，过程中更新 $s$ 的值。

那么此时初始答案 $\textit{ans} = s$。

接下来我们从 $\textit{dist}+2$ 开始遍历 $\textit{nums}$，对于每一个元素 $\textit{nums}[i]$，我们需要将 $\textit{nums}[i-\textit{dist}-1]$ 从 $l$ 或 $r$ 中移除，然后将 $\textit{nums}[i]$ 加入到 $l$ 或 $r$ 中。如果 $\textit{nums}[i]$ 小于 $l$ 中的最大元素，我们将 $\textit{nums}[i]$ 加入到 $l$ 中，否则加入到 $r$ 中。如果此时 $l$ 的大小小于 $k$，我们将 $r$ 中的最小元素移动到 $l$ 中，直到 $l$ 的大小等于 $k$。如果此时 $l$ 的大小大于 $k$，我们将 $l$ 中的最大元素移动到 $r$ 中，直到 $l$ 的大小等于 $k$。过程中更新 $s$ 的值，并更新 $\textit{ans} = \min(\textit{ans}, s)$。

最终答案即为 $\textit{ans}$。

时间复杂度 $O(n \log \textit{dist})$，空间复杂度 $O(\textit{dist})$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Ordered Set

> **Thinking**
>
> Unlike part I, $k$ and $\textit{dist}$ vary and $n \le 10^5$. The first subarray still costs $\textit{nums}[0]$; the other $k-1$ starts must lie in a window of length $\textit{dist}+1$.
>
> Each window needs the sum of its $k-1$ smallest values. Sorting every window is too slow.
>
> Two sorted lists keep the $k-1$ smallest window values and the rest, together with the sum of the former. A slide inserts into the left or right list by magnitude and rebalances the sizes.

The problem requires us to divide the array $\textit{nums}$ into $k$ consecutive and non-overlapping subarrays, and the distance between the first element of the second subarray and the first element of the $k$-th subarray should not exceed $\textit{dist}$. This is equivalent to finding a subarray of size $\textit{dist}+1$ starting from the element at index $1$ in $\textit{nums}$, and calculating the sum of the smallest $k-1$ elements in it. We subtract $1$ from $k$, so we only need to find the sum of the smallest $k$ elements and add $\textit{nums}[0]$ to it.

We can use two ordered sets $l$ and $r$ to maintain the elements of the window of size $\textit{dist} + 1$. The set $l$ maintains the smallest $k$ elements, while the set $r$ maintains the remaining elements of the window. We maintain a variable $s$ to represent the sum of $\textit{nums}[0]$ and the elements in $l$. Initially, we add the sum of the first $\textit{dist}+2$ elements to $s$ and add all elements with indices $[1, \textit{dist} + 1]$ to $l$. If the size of $l$ is greater than $k$, we repeatedly move the largest element from $l$ to $r$ until the size of $l$ equals $k$, updating the value of $s$ in the process.

At this point, the initial answer is $\textit{ans} = s$.

Next, we traverse $\textit{nums}$ starting from $\textit{dist}+2$. For each element $\textit{nums}[i]$, we need to remove $\textit{nums}[i-\textit{dist}-1]$ from either $l$ or $r$, and then add $\textit{nums}[i]$ to either $l$ or $r$. If $\textit{nums}[i]$ is less than the largest element in $l$, we add $\textit{nums}[i]$ to $l$; otherwise, we add it to $r$. If the size of $l$ is less than $k$, we move the smallest element from $r$ to $l$ until the size of $l$ equals $k$. If the size of $l$ is greater than $k$, we move the largest element from $l$ to $r$ until the size of $l$ equals $k$. During this process, we update the value of $s$ and update $\textit{ans} = \min(\textit{ans}, s)$.

The final answer is $\textit{ans}$.

The time complexity is $O(n \log \textit{dist})$, and the space complexity is $O(\textit{dist})$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, k, dist"]) --> A["k 减 1, 建左集 l 与右集 r"]
    A --> B["前 dist + 1 项入 l, 保持 l 大小为 k 并累加 s"]
    B --> C["窗口右滑: 删 nums[i-dist-1], 插入 nums[i]"]
    C --> D["调整 l 与 r 边界使 l 恰好含最小的 k 项"]
    D --> E["用当前和 s 更新最小答案 ans"]
    E --> F{"窗口滑到末尾?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3013 Divide an Array Into Subarrays With Minimum Cost II.js](./3013%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} dist
 * @return {number}
 */
function minimumCost(nums, k, dist) {
    --k;
    const l = new TreapMultiSet((a, b)=>a - b);
    const r = new TreapMultiSet((a, b)=>a - b);
    let s = nums[0];
    for(let i = 1; i < dist + 2; ++i){
        s += nums[i];
        l.add(nums[i]);
    }
    const l2r = ()=>{
        const x = l.pop();
        s -= x;
        r.add(x);
    };
    const r2l = ()=>{
        const x = r.shift();
        l.add(x);
        s += x;
    };
    while(l.size > k){
        l2r();
    }
    let ans = s;
    for(let i = dist + 2; i < nums.length; ++i){
        const x = nums[i - dist - 1];
        if (l.has(x)) {
            l.delete(x);
            s -= x;
        } else {
            r.delete(x);
        }
        const y = nums[i];
        if (y < l.last()) {
            l.add(y);
            s += y;
        } else {
            r.add(y);
        }
        while(l.size < k){
            r2l();
        }
        while(l.size > k){
            l2r();
        }
        ans = Math.min(ans, s);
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

> 源码：[3013 Divide an Array Into Subarrays With Minimum Cost II.go](./3013%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20II.go)

```go
// @desc see:https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/description/

func minimumCost(nums []int, k int, dist int) int64 {
	k--
	l := redblacktree.New[int, int]()
	r := redblacktree.New[int, int]()
	merge := func(st *redblacktree.Tree[int, int], x, v int) {
		c, _ := st.Get(x)
		if c+v == 0 {
			st.Remove(x)
		} else {
			st.Put(x, c+v)
		}
	}

	s := nums[0]
	for _, x := range nums[1 : dist+2] {
		s += x
		merge(l, x, 1)
	}
	size := dist + 1

	l2r := func() {
		x := l.Right().Key
		merge(l, x, -1)
		s -= x
		size--
		merge(r, x, 1)
	}
	r2l := func() {
		x := r.Left().Key
		merge(r, x, -1)
		merge(l, x, 1)
		s += x
		size++
	}

	for size > k {
		l2r()
	}

	ans := s
	for i := dist + 2; i < len(nums); i++ {
		x := nums[i-dist-1]
		if _, ok := l.Get(x); ok {
			merge(l, x, -1)
			s -= x
			size--
		} else {
			merge(r, x, -1)
		}
		y := nums[i]
		if y < l.Right().Key {
			merge(l, y, 1)
			s += y
			size++
		} else {
			merge(r, y, 1)
		}
		for size < k {
			r2l()
		}
		for size > k {
			l2r()
		}
		ans = min(ans, s)

	}
	return int64(ans)
}
```

### Rust

> 源码：[3013 Divide an Array Into Subarrays With Minimum Cost II.rs](./3013%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn minimum_cost(nums: Vec<i32>, k: i32, dist: i32) -> i64 {
        let n = nums.len();
        let k = (k - 1) as usize;
        let dist = dist as usize;

        let mut l: BTreeMap<i32, i32> = BTreeMap::new();
        let mut r: BTreeMap<i32, i32> = BTreeMap::new();

        let mut s: i64 = nums[0] as i64;
        let mut size: usize = 0;

        for i in 1..=dist + 1 {
            s += nums[i] as i64;
            *l.entry(nums[i]).or_insert(0) += 1;
        }
        size = dist + 1;

        while size > k {
            l2r(&mut l, &mut r, &mut s, &mut size);
        }

        let mut ans = s;

        for i in dist + 2..n {
            let x = nums[i - dist - 1];
            if let Some(v) = l.get_mut(&x) {
                *v -= 1;
                if *v == 0 {
                    l.remove(&x);
                }
                s -= x as i64;
                size -= 1;
            } else {
                let v = r.get_mut(&x).unwrap();
                *v -= 1;
                if *v == 0 {
                    r.remove(&x);
                }
            }

            let y = nums[i];
            let l_max = *l.iter().next_back().unwrap().0;
            if y < l_max {
                *l.entry(y).or_insert(0) += 1;
                size += 1;
                s += y as i64;
            } else {
                *r.entry(y).or_insert(0) += 1;
            }

            while size < k {
                r2l(&mut l, &mut r, &mut s, &mut size);
            }
            while size > k {
                l2r(&mut l, &mut r, &mut s, &mut size);
            }

            ans = ans.min(s);
        }

        ans
    }
}

fn l2r(l: &mut BTreeMap<i32, i32>, r: &mut BTreeMap<i32, i32>, s: &mut i64, size: &mut usize) {
    let x = *l.iter().next_back().unwrap().0;
    *s -= x as i64;

    if let Some(v) = l.get_mut(&x) {
        *v -= 1;
        if *v == 0 {
            l.remove(&x);
        }
    }

    *size -= 1;
    *r.entry(x).or_insert(0) += 1;
}

fn r2l(l: &mut BTreeMap<i32, i32>, r: &mut BTreeMap<i32, i32>, s: &mut i64, size: &mut usize) {
    let x = *r.iter().next().unwrap().0;

    if let Some(v) = r.get_mut(&x) {
        *v -= 1;
        if *v == 0 {
            r.remove(&x);
        }
    }

    *l.entry(x).or_insert(0) += 1;
    *s += x as i64;
    *size += 1;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3013](https://leetcode.cn/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/description/) · [LeetCode #3013](https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/description/)。
