# [315. 计算右侧小于当前元素的个数 (Count of Smaller Numbers After Self)](https://leetcode.cn/problems/count-of-smaller-numbers-after-self/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`分治`、`有序集合`、`树堆`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-of-smaller-numbers-after-self/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-of-smaller-numbers-after-self/description/) | 源码：[JavaScript](./315%20Count%20of%20Smaller%20Numbers%20After%20Self.js) · [Go](./315%20Count%20of%20Smaller%20Numbers%20After%20Self.go) · [Rust](./315%20Count%20of%20Smaller%20Numbers%20After%20Self.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code><em> </em>，按要求返回一个新数组&nbsp;<code>counts</code><em> </em>。数组 <code>counts</code> 有该性质： <code>counts[i]</code> 的值是&nbsp; <code>nums[i]</code> 右侧小于&nbsp;<code>nums[i]</code> 的元素的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,2,6,1]
<strong>输出：</strong><code>[2,1,1,0] 
<strong>解释：</strong></code>
5 的右侧有 <strong>2 </strong>个更小的元素 (2 和 1)
2 的右侧仅有 <strong>1 </strong>个更小的元素 (1)
6 的右侧有 <strong>1 </strong>个更小的元素 (1)
1 的右侧有 <strong>0 </strong>个更小的元素
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1]
<strong>输出：</strong>[0]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1,-1]
<strong>输出：</strong>[0,0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 对每个位置统计右侧更小元素个数。若对每个 $i$ 再扫一遍右侧，为 $O(n^2)$。该计数等价于动态维护已出现值的前缀频次。
>
> 自右向左遍历：离散化后把当前值插入树状数组，再查询秩小于它的个数。先插入再查 $x-1$ 仍只统计严格更小者。最后将答案翻转回原序。

树状数组，也称作“二叉索引树”（Binary Indexed Tree）或 Fenwick 树。 它可以高效地实现如下两个操作：

1. **单点更新** `update(x, delta)`： 把序列 x 位置的数加上一个值 delta；
1. **前缀和查询** `query(x)`：查询序列 `[1,...x]` 区间的区间和，即位置 x 的前缀和。

这两个操作的时间复杂度均为 $O(\log n)$。

树状数组最基本的功能就是求比某点 x 小的点的个数（这里的比较是抽象的概念，可以是数的大小、坐标的大小、质量的大小等等）。

比如给定数组 `a[5] = {2, 5, 3, 4, 1}`，求 `b[i] = 位置 i 左边小于等于 a[i] 的数的个数`。对于此例，`b[5] = {0, 1, 1, 2, 0}`。

解决方案是直接遍历数组，每个位置先求出 `query(a[i])`，然后再修改树状数组 `update(a[i], 1)` 即可。当数的范围比较大时，需要进行离散化，即先进行去重并排序，然后对每个数字进行编号。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count how many later elements are smaller. A nested scan is $O(n^2)$. The count is a prefix frequency over values already seen to the right.
>
> Walk right to left: discretize, insert the current rank into a Fenwick tree, then query ranks strictly below it. Insert-then-query $x-1$ still ignores equals. Reverse the answers to restore order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化值域偏移后的树状数组 tree"]
    A --> B["从右向左遍历 i = n-1..0, 映射位置 pos"]
    B --> C["查询 tree 中小于 pos 的前缀和即为右侧更小计数"]
    C --> D["将当前 pos 频次加 1 更新入 tree"]
    D --> B
    B -->|"遍历结束"| Z(["返回结果数组 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[315 Count of Smaller Numbers After Self.js](./315%20Count%20of%20Smaller%20Numbers%20After%20Self.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-of-smaller-numbers-after-self/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var countSmaller = function (nums) {
  const OFFSET = 10001, tree = new Array(2 * OFFSET + 2).fill(0), result = new Array(nums.length);
  for (let i = nums.length - 1; i >= 0; i--) {
    const pos = nums[i] + OFFSET;
    let count = 0;
    for (let j = pos - 1; j > 0; j -= j & -j) count += tree[j];
    result[i] = count;
    for (let j = pos; j < tree.length; j += j & -j) tree[j]++;
  }
  return result;
};
```

### Go

> 源码：[315 Count of Smaller Numbers After Self.go](./315%20Count%20of%20Smaller%20Numbers%20After%20Self.go)

```go
// @desc see:https://leetcode.com/problems/count-of-smaller-numbers-after-self/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func newBinaryIndexedTree(n int) *BinaryIndexedTree {
	c := make([]int, n+1)
	return &BinaryIndexedTree{n, c}
}

func (this *BinaryIndexedTree) lowbit(x int) int {
	return x & -x
}

func (this *BinaryIndexedTree) update(x, delta int) {
	for x <= this.n {
		this.c[x] += delta
		x += this.lowbit(x)
	}
}

func (this *BinaryIndexedTree) query(x int) int {
	s := 0
	for x > 0 {
		s += this.c[x]
		x -= this.lowbit(x)
	}
	return s
}

func countSmaller(nums []int) []int {
	s := make(map[int]bool)
	for _, v := range nums {
		s[v] = true
	}
	var alls []int
	for v := range s {
		alls = append(alls, v)
	}
	sort.Ints(alls)
	m := make(map[int]int)
	for i, v := range alls {
		m[v] = i + 1
	}
	ans := make([]int, len(nums))
	tree := newBinaryIndexedTree(len(alls))
	for i := len(nums) - 1; i >= 0; i-- {
		x := m[nums[i]]
		tree.update(x, 1)
		ans[i] = tree.query(x - 1)
	}
	return ans
}
```

### Rust

> 源码：[315 Count of Smaller Numbers After Self.rs](./315%20Count%20of%20Smaller%20Numbers%20After%20Self.rs)

```rust
// @desc see:https://leetcode.com/problems/count-of-smaller-numbers-after-self/description/

use std::collections::HashMap;

impl Solution {
    fn prefix_sum(tree: &[i32], mut length: usize) -> i32 {
        let mut result = 0;

        while let Some(value) = tree.get(length.wrapping_sub(1)) {
            result += value;
            length &= length - 1;
        }

        result
    }

    fn update(tree: &mut [i32], mut index: usize) {
        while let Some(value) = tree.get_mut(index) {
            *value += 1;
            index |= index + 1;
        }
    }

    pub fn count_smaller(nums: Vec<i32>) -> Vec<i32> {
        let mut sorted_nums = nums.clone();

        sorted_nums.sort_unstable();

        let ranks = sorted_nums.into_iter().zip(0..).collect::<HashMap<_, _>>();
        let mut tree = vec![0; nums.len()];
        let mut result = vec![0; nums.len()];

        for (target, num) in result.iter_mut().zip(nums).rev() {
            let rank = ranks[&num];

            *target = Self::prefix_sum(&tree, rank);
            Self::update(&mut tree, rank);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #315](https://leetcode.cn/problems/count-of-smaller-numbers-after-self/description/) · [LeetCode #315](https://leetcode.com/problems/count-of-smaller-numbers-after-self/description/)。
