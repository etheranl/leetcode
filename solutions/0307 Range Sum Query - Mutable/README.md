# [307. 区域和检索 - 数组可修改 (Range Sum Query - Mutable)](https://leetcode.cn/problems/range-sum-query-mutable/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`树状数组`、`线段树`、`数组`、`分治`
>
> [力扣中文题面](https://leetcode.cn/problems/range-sum-query-mutable/description/) · [LeetCode 英文题面](https://leetcode.com/problems/range-sum-query-mutable/description/) | 源码：[JavaScript](./307%20Range%20Sum%20Query%20-%20Mutable.js) · [Go](./307%20Range%20Sum%20Query%20-%20Mutable.go) · [Rust](./307%20Range%20Sum%20Query%20-%20Mutable.rs)

## 题目描述

<p>给你一个数组 <code>nums</code> ，请你完成两类查询。</p>

<ol>
	<li>其中一类查询要求 <strong>更新</strong> 数组&nbsp;<code>nums</code>&nbsp;下标对应的值</li>
	<li>另一类查询要求返回数组&nbsp;<code>nums</code>&nbsp;中索引&nbsp;<code>left</code>&nbsp;和索引&nbsp;<code>right</code>&nbsp;之间（&nbsp;<strong>包含&nbsp;</strong>）的nums元素的 <strong>和</strong>&nbsp;，其中&nbsp;<code>left &lt;= right</code></li>
</ol>

<p>实现 <code>NumArray</code> 类：</p>

<ul>
	<li><code>NumArray(int[] nums)</code> 用整数数组 <code>nums</code> 初始化对象</li>
	<li><code>void update(int index, int val)</code> 将 <code>nums[index]</code> 的值 <strong>更新</strong> 为 <code>val</code></li>
	<li><code>int sumRange(int left, int right)</code> 返回数组&nbsp;<code>nums</code>&nbsp;中索引&nbsp;<code>left</code>&nbsp;和索引&nbsp;<code>right</code>&nbsp;之间（&nbsp;<strong>包含&nbsp;</strong>）的nums元素的 <strong>和</strong>&nbsp;（即，<code>nums[left] + nums[left + 1], ..., nums[right]</code>）</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入</strong>：
["NumArray", "sumRange", "update", "sumRange"]
[[[1, 3, 5]], [0, 2], [1, 2], [0, 2]]
<strong>输出</strong>：
[null, 9, null, 8]

<strong>解释</strong>：
NumArray numArray = new NumArray([1, 3, 5]);
numArray.sumRange(0, 2); // 返回 1 + 3 + 5 = 9
numArray.update(1, 2);   // nums = [1,2,5]
numArray.sumRange(0, 2); // 返回 1 + 2 + 5 = 8
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 3 *&nbsp;10<sup>4</sup></code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>0 &lt;= index &lt; nums.length</code></li>
	<li><code>-100 &lt;= val &lt;= 100</code></li>
	<li><code>0 &lt;= left &lt;= right &lt; nums.length</code></li>
	<li>调用 <code>update</code> 和 <code>sumRange</code> 方法次数不大于&nbsp;<code>3 * 10<sup>4</sup></code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 相对 303 题，本题需在单点修改后仍能快速求区间和。若每次修改后重建前缀和，或每次询问线性扫描，均无法同时把两类操作压到对数级。
>
> 树状数组用低位差分维护前缀和： $\textit{update}$ 沿 $x+=x\&-x$ 向上加增量， $\textit{query}$ 沿 $x-=x\&-x$ 向下取前缀。区间和写成两个前缀之差；修改时先读出旧值再写入差值。构造按位插入即可。

树状数组，也称作“二叉索引树”（Binary Indexed Tree）或 Fenwick 树。 它可以高效地实现如下两个操作：

1. **单点更新** $\textit{update}(x, \textit{delta})$： 把序列 $x$ 位置的数加上一个值 $\textit{delta}$；
1. **前缀和查询** $\textit{query}(x)$：查询序列 $[1,...x]$ 区间的区间和，即位置 $x$ 的前缀和。

这两个操作的时间复杂度均为 $O(\log n)$。

树状数组最基本的功能就是求比某点 $x$ 小的点的个数（这里的比较是抽象的概念，可以是数的大小、坐标的大小、质量的大小等等）。

对于本题，我们在构造函数中，先创建一个树状数组，然后遍历数组中每个元素的下标 $i$（从 $1$ 开始）和对应的值 $v$，调用 $\textit{update}(i, v)$，即可完成树状数组的初始化。时间复杂度为 $O(n \log n)$。

对于 $\textit{sumRange}(\textit{left}, \textit{right})$，我们可以通过 $\textit{query}(\textit{right} + 1) - \textit{query}(\textit{left})$ 得到区间和。时间复杂度为 $O(\log n)$。

对于 $\textit{update}(\textit{index}, \textit{val})$，我们可以先通过 $\textit{sumRange}(\textit{index}, \textit{index})$ 得到原来的值 $\textit{prev}$，然后调用 $\textit{update}(\textit{index}, \textit{val} - \textit{prev})$，即可完成更新。时间复杂度为 $O(\log n)$。

空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Unlike problem 303, a point update must stay cheap together with range sums. Rebuilding a prefix array after every write, or scanning on each query, cannot keep both operations logarithmic.
>
> A Fenwick tree stores prefix sums via lowbit: $\textit{update}$ walks $x+=x\&-x$, $\textit{query}$ walks $x-=x\&-x$. A range is the difference of two prefixes; an update reads the old value and writes the delta. The constructor inserts each index once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 NumArray(nums)"]) --> A["建立树状数组 tree 逐位插入 nums[i]"]
    A --> B{"调用何种操作?"}
    B -->|"update"| C["算增量 delta = val - nums[i], 沿 i += i & -i 更新"]
    B -->|"sumRange"| D["沿 i -= i & -i 求前缀和 query(right+1) - query(left)"]
    C --> Z(["完成修改"])
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[307 Range Sum Query - Mutable.js](./307%20Range%20Sum%20Query%20-%20Mutable.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/range-sum-query-mutable/description/
 */

/**
 * @param {number[]} nums
 */
var NumArray = function (nums) {
  this.nums = nums.slice();
  this.tree = new Array(nums.length + 1).fill(0);
  for (let i = 0; i < nums.length; i++) this.add(i + 1, nums[i]);
};

NumArray.prototype.add = function (i, delta) {
  for (; i < this.tree.length; i += i & -i) this.tree[i] += delta;
};

NumArray.prototype.prefix = function (i) {
  let sum = 0;
  for (; i > 0; i -= i & -i) sum += this.tree[i];
  return sum;
};

/** 
 * @param {number} index 
 * @param {number} val
 * @return {void}
 */
NumArray.prototype.update = function (index, val) {
  this.add(index + 1, val - this.nums[index]);
  this.nums[index] = val;
};

/** 
 * @param {number} left 
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function (left, right) {
  return this.prefix(right + 1) - this.prefix(left);
};
```

### Go

> 源码：[307 Range Sum Query - Mutable.go](./307%20Range%20Sum%20Query%20-%20Mutable.go)

```go
// @desc see:https://leetcode.com/problems/range-sum-query-mutable/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func newBinaryIndexedTree(n int) *BinaryIndexedTree {
	c := make([]int, n+1)
	return &BinaryIndexedTree{n, c}
}

func (t *BinaryIndexedTree) update(x, delta int) {
	for ; x <= t.n; x += x & -x {
		t.c[x] += delta
	}
}

func (t *BinaryIndexedTree) query(x int) (s int) {
	for ; x > 0; x -= x & -x {
		s += t.c[x]
	}
	return s
}

type NumArray struct {
	tree *BinaryIndexedTree
}

func Constructor(nums []int) NumArray {
	tree := newBinaryIndexedTree(len(nums))
	for i, v := range nums {
		tree.update(i+1, v)
	}
	return NumArray{tree}
}

func (t *NumArray) Update(index int, val int) {
	prev := t.SumRange(index, index)
	t.tree.update(index+1, val-prev)
}

func (t *NumArray) SumRange(left int, right int) int {
	return t.tree.query(right+1) - t.tree.query(left)
}

/**
 * Your NumArray object will be instantiated and called as such:
 * obj := Constructor(nums);
 * obj.Update(index,val);
 * param_2 := obj.SumRange(left,right);
 */
```

### Rust

> 源码：[307 Range Sum Query - Mutable.rs](./307%20Range%20Sum%20Query%20-%20Mutable.rs)

```rust
// @desc see:https://leetcode.com/problems/range-sum-query-mutable/description/

pub struct NumArray {
    tree: Box<[i32]>,
}

impl NumArray {
    fn new(nums: Vec<i32>) -> Self {
        Self {
            tree: (0..nums.len()).map(|i| nums[i & (i + 1)..=i].iter().sum()).collect(),
        }
    }

    fn prefix_sum(tree: &[i32], mut length: usize) -> i32 {
        let mut result = 0;

        while let Some(value) = tree.get(length.wrapping_sub(1)) {
            result += value;
            length &= length - 1;
        }

        result
    }

    fn update(&mut self, index: i32, val: i32) {
        let tree = self.tree.as_mut();
        let mut index = index as usize;
        let old_val = Self::prefix_sum(tree, index + 1) - Self::prefix_sum(tree, index);
        let diff = val - old_val;

        tree[index] += diff;
        index |= index + 1;

        while let Some(value) = tree.get_mut(index) {
            *value += diff;
            index |= index + 1;
        }
    }

    fn sum_range(&self, i: i32, j: i32) -> i32 {
        let tree = self.tree.as_ref();

        Self::prefix_sum(tree, j as usize + 1) - Self::prefix_sum(tree, i as _)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #307](https://leetcode.cn/problems/range-sum-query-mutable/description/) · [LeetCode #307](https://leetcode.com/problems/range-sum-query-mutable/description/)。
