# [1438. 绝对差不超过限制的最长连续子数组 (Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit)](https://leetcode.cn/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`有序集合`、`滑动窗口`、`单调队列`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/description/) | 源码：[JavaScript](./1438%20Longest%20Continuous%20Subarray%20With%20Absolute%20Diff%20Less%20Than%20or%20Equal%20to%20Limit.js) · [Go](./1438%20Longest%20Continuous%20Subarray%20With%20Absolute%20Diff%20Less%20Than%20or%20Equal%20to%20Limit.go) · [Rust](./1438%20Longest%20Continuous%20Subarray%20With%20Absolute%20Diff%20Less%20Than%20or%20Equal%20to%20Limit.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>limit</code>。</p>

<p>请你返回&nbsp;<strong>最长非空子数组&nbsp;</strong>的长度，要求该&nbsp;<strong>子数组&nbsp;</strong>中&nbsp;<strong>任意两个元素&nbsp;</strong>之间的差的&nbsp;<strong>绝对值&nbsp;</strong>都&nbsp;<strong>小于或等于</strong> <code>limit</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [8,2,4,7], limit = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>检查所有子数组，计算每个子数组中任意两个元素之间的最大绝对差：<br />
<code>[8]</code> 的最大绝对差为 <code>|8-8| = 0 &lt;= 4</code>。<br />
<code>[8,2]</code> 的最大绝对差为 <code>|8-2| = 6 &gt; 4</code>。<br />
<code>[8,2,4]</code> 的最大绝对差为 <code>|8-2| = 6 &gt; 4</code>。<br />
<code>[8,2,4,7]</code> 的最大绝对差为 <code>|8-2| = 6 &gt; 4</code>。<br />
<code>[2]</code> 的最大绝对差为 <code>|2-2| = 0 &lt;= 4</code>。<br />
<code>[2,4]</code> 的最大绝对差为 <code>|4-2| = 2 &lt;= 4</code>。<br />
<code>[2,4,7]</code> 的最大绝对差为 <code>|7-2| = 5 &gt; 4</code>。注意，元素对 <code>(2, 7)</code> 并不相邻，但仍然需要进行比较。<br />
<code>[4]</code> 的最大绝对差为 <code>|4-4| = 0 &lt;= 4</code>。<br />
<code>[4,7]</code> 的最大绝对差为 <code>|7-4| = 3 &lt;= 4</code>。<br />
<code>[7]</code> 的最大绝对差为 <code>|7-7| = 0 &lt;= 4</code>。<br />
因此，最长子数组的长度为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [10,1,2,4,7,2], limit = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>[2,4,7,2]</code> 满足条件，因为其中任意两个元素之间的绝对差都不超过 <code>5</code>，最大绝对差为 <code>|7-2| = 5</code>。</p>

<p>该子数组无法向左扩展，因为 <code>[1,2,4,7,2]</code> 包含元素对 <code>(1, 7)</code>，其绝对差为 <code>|7-1| = 6 &gt; 5</code>。因此，最长子数组的长度为 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,2,2,2,4,4,2,2], limit = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>由于 <code>limit = 0</code>，子数组中任意两个元素都必须相等，因此只有由相同元素连续组成的子数组才满足条件。</p>

<p>满足条件的最长子数组为 <code>[2,2,2]</code>，长度为 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= limit &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：有序集合 + 滑动窗口

> **思考**
>
> 子数组的最大最小之差随窗口变长而不减。 $n\le 10^5$，枚举所有区间是 $O(n^2)$。固定右端点，左端只需右移到窗口极值差不超过 $\textit{limit}$。
>
> 有序集合同时给出当前窗口的最小、最大值，超限则删除左端元素。最长合法窗口即答案。

我们可以枚举每个位置作为子数组的右端点，找到其对应的最靠左的左端点，满足区间内中最大值与最小值的差值不超过 $\textit{limit}$。过程中，我们用有序集合维护窗口内的最大值和最小值。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Ordered Set + Sliding Window

> **Thinking**
>
> The max–min gap of a subarray does not decrease as the window grows. $n\le 10^5$ rules out all intervals. For each right end, move the left end until $\max-\min\le \textit{limit}$.
>
> An ordered multiset exposes the current extrema; remove the leftmost value when the window is illegal. The longest valid window is the answer.

We can enumerate each position as the right endpoint of the subarray, and find the leftmost left endpoint corresponding to it, such that the difference between the maximum and minimum values in the interval does not exceed $\textit{limit}$. During the process, we use an ordered set to maintain the maximum and minimum values within the window.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与差值上限 limit"]) --> A["初始化左指针 j = 0，有序集合 ts 维护窗口元素"]
    A --> B["右指针 i 扫描并将 nums[i] 插入 ts"]
    B --> C{"窗口最大值 ts.last() - 最小值 ts.first() 大于 limit?"}
    C -->|"是"| D["从 ts 删除 nums[j] 并右移左指针 j"]
    D --> C
    C -->|"否"| E["更新最长窗口 ans = max(ans, i - j + 1)"]
    E --> F{"右指针是否扫描完数组?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1438 Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit.js](./1438%20Longest%20Continuous%20Subarray%20With%20Absolute%20Diff%20Less%20Than%20or%20Equal%20to%20Limit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/description/
 */

/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number}
 */
function longestSubarray(nums, limit) {
    const ts = new TreapMultiSet();
    let ans = 0;
    let j = 0;
    for(let i = 0; i < nums.length; ++i){
        ts.add(nums[i]);
        while(ts.last() - ts.first() > limit){
            ts.delete(nums[j++]);
        }
        ans = Math.max(ans, i - j + 1);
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

> 源码：[1438 Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit.go](./1438%20Longest%20Continuous%20Subarray%20With%20Absolute%20Diff%20Less%20Than%20or%20Equal%20to%20Limit.go)

```go
// @desc see:https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/description/

func longestSubarray(nums []int, limit int) (ans int) {
	merge := func(st *redblacktree.Tree[int, int], x, v int) {
		c, _ := st.Get(x)
		if c+v == 0 {
			st.Remove(x)
		} else {
			st.Put(x, c+v)
		}
	}
	st := redblacktree.New[int, int]()
	j := 0
	for i, x := range nums {
		merge(st, x, 1)
		for ; st.Right().Key-st.Left().Key > limit; j++ {
			merge(st, nums[j], -1)
		}
		ans = max(ans, i-j+1)
	}
	return
}
```

### Rust

> 源码：[1438 Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit.rs](./1438%20Longest%20Continuous%20Subarray%20With%20Absolute%20Diff%20Less%20Than%20or%20Equal%20to%20Limit.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/description/

use std::collections::VecDeque;

impl Solution {
    pub fn longest_subarray(nums: Vec<i32>, limit: i32) -> i32 {
        let mut min_stack = VecDeque::new();
        let mut max_stack = VecDeque::new();
        let mut left_iter = nums.iter().copied();
        let mut result = 0;

        for &num in &nums {
            while min_stack.back().is_some_and(|&item| item > num) {
                min_stack.pop_back();
            }

            min_stack.push_back(num);

            while max_stack.back().is_some_and(|&item| item < num) {
                max_stack.pop_back();
            }

            max_stack.push_back(num);

            let max = max_stack[0];
            let min = min_stack[0];

            if max - min > limit {
                let old = left_iter.next().unwrap();

                if old == min {
                    min_stack.pop_front();
                }

                if old == max {
                    max_stack.pop_front();
                }
            } else {
                result += 1;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1438](https://leetcode.cn/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/description/) · [LeetCode #1438](https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/description/)。
