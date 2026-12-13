# [2179. 统计数组中好三元组数目 (Count Good Triplets in an Array)](https://leetcode.cn/problems/count-good-triplets-in-an-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`分治`、`有序集合`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-good-triplets-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-good-triplets-in-an-array/description/) | 源码：[JavaScript](./2179%20Count%20Good%20Triplets%20in%20an%20Array.js) · [Go](./2179%20Count%20Good%20Triplets%20in%20an%20Array.go) · [Rust](./2179%20Count%20Good%20Triplets%20in%20an%20Array.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始且长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>&nbsp;，两者都是&nbsp;<code>[0, 1, ..., n - 1]</code>&nbsp;的&nbsp;<strong>排列</strong>&nbsp;。</p>

<p><strong>好三元组&nbsp;</strong>指的是&nbsp;<code>3</code>&nbsp;个&nbsp;<strong>互不相同</strong>&nbsp;的值，且它们在数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;中出现顺序保持一致。换句话说，如果我们将&nbsp;<code>pos1<sub>v</sub></code> 记为值&nbsp;<code>v</code>&nbsp;在&nbsp;<code>nums1</code>&nbsp;中出现的位置，<code>pos2<sub>v</sub></code>&nbsp;为值&nbsp;<code>v</code>&nbsp;在&nbsp;<code>nums2</code>&nbsp;中的位置，那么一个好三元组定义为&nbsp;<code>0 &lt;= x, y, z &lt;= n - 1</code>&nbsp;，且&nbsp;<code>pos1<sub>x</sub> &lt; pos1<sub>y</sub> &lt; pos1<sub>z</sub></code> 和&nbsp;<code>pos2<sub>x</sub> &lt; pos2<sub>y</sub> &lt; pos2<sub>z</sub></code>&nbsp;都成立的&nbsp;<code>(x, y, z)</code>&nbsp;。</p>

<p>请你返回好三元组的 <strong>总数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums1 = [2,0,1,3], nums2 = [0,1,2,3]
<b>输出：</b>1
<b>解释：</b>
总共有 4 个三元组 (x,y,z) 满足 pos1<sub>x</sub> &lt; pos1<sub>y</sub> &lt; pos1<sub>z&nbsp;</sub>，分别是 (2,0,1) ，(2,0,3) ，(2,1,3) 和 (0,1,3) 。
这些三元组中，只有 (0,1,3) 满足 pos2<sub>x</sub> &lt; pos2<sub>y</sub> &lt; pos2<sub>z</sub>&nbsp;。所以只有 1 个好三元组。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums1 = [4,0,1,3,2], nums2 = [4,1,0,2,3]
<b>输出：</b>4
<b>解释：</b>总共有 4 个好三元组 (4,0,3) ，(4,0,2) ，(4,1,3) 和 (4,1,2) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= n - 1</code></li>
	<li><code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>&nbsp;是&nbsp;<code>[0, 1, ..., n - 1]</code> 的排列。</li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 好三元组在两个排列中相对顺序一致。枚举三元组为 $O(n^3)$， $n\le 10^5$ 不可行。固定中间值后，左侧应是「在 $\textit{nums1}$ 中已出现、且在 $\textit{nums2}$ 中位置更前」的个数，右侧对称。
>
> 按 $\textit{nums1}$ 顺序插入 $\textit{nums2}$ 中的位置，树状数组查询该位置前缀已插入数，以及后缀尚未插入数，乘积即该中间值的贡献。
>
> 位置从 $1$ 编号，每处理完一个值就 $\texttt{update}$。

对于本题，我们先用 pos 记录每个数在 nums2 中的位置，然后依次对 nums1 中的每个元素进行处理。

考虑**以当前数字作为三元组中间数字**的好三元组的数目。第一个数字需要是之前已经遍历过的，并且在 nums2 中的位置比当前数字更靠前的；第三个数字需要是当前还没有遍历过的，并且在 nums2 中的位置比当前数字更靠后的。

以 `nums1 = [4,0,1,3,2], nums2 = [4,1,0,2,3]`为例，考虑我们的遍历过程：

1. 首先处理 4，此时 nums2 中出现情况为 `[4,X,X,X,X]`，4 之前有值的个数是 0，4 之后没有值的个数有 4 个。因此以 4 为中间数字能形成 0 个好三元组。
1. 接下来是 0，此时 nums2 中出现情况为 `[4,X,0,X,X]`，0 之前有值的个数是 1，0 之后没有值的个数有 2 个。因此以 0 为中间数字能形成 2 个好三元组。
1. 接下来是 1，此时 nums2 中出现情况为 `[4,1,0,X,X]`，1 之前有值的个数是 1，0 之后没有值的个数有 2 个。因此以 1 为中间数字能形成 2 个好三元组。
1. ...
1. 最后是 2，此时 nums2 中出现情况为 `[4,1,0,2,3]`，2 之前有值的个数是 4，2 之后没有值的个数是 0。因此以 2 为中间数字能形成 0 个好三元组。

我们可以用**树状数组**来更新 nums2 中各个位置数字的出现情况，快速算出每个数字左侧 1 的个数，以及右侧 0 的个数。

树状数组，也称作“二叉索引树”（Binary Indexed Tree）或 Fenwick 树。 它可以高效地实现如下两个操作：

1. **单点更新** `update(x, delta)`： 把序列 x 位置的数加上一个值 delta；
1. **前缀和查询** `query(x)`：查询序列 `[1,...x]` 区间的区间和，即位置 x 的前缀和。

这两个操作的时间复杂度均为 $O(\log n)$。因此，整体的时间复杂度为 $O(n \log n)$，其中 $n$ 为数组 $\textit{nums1}$ 的长度。空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree (Fenwick Tree)

> **Thinking**
>
> A good triplet has the same relative order in both permutations. Enumerating triples is $O(n^3)$ and fails for $n\le 10^5$. With the middle value fixed, the left count is how many already seen in $\textit{nums1}$ sit earlier in $\textit{nums2}$; the right count is the symmetric unseen suffix.
>
> Walk $\textit{nums1}$, query a Fenwick tree at the $\textit{nums2}$ position for the prefix count and the unused suffix, and add the product.
>
> Positions are $1$-based; $\texttt{update}$ after each value.

For this problem, we first use `pos` to record the position of each number in $\textit{nums2}$, and then process each element in $\textit{nums1}$ sequentially.

Consider the number of good triplets **with the current number as the middle number**. The first number must have already been traversed and must appear earlier than the current number in $\textit{nums2}$. The third number must not yet have been traversed and must appear later than the current number in $\textit{nums2}$.

Take `nums1 = [4,0,1,3,2]` and `nums2 = [4,1,0,2,3]` as an example. Consider the traversal process:

1. First, process `4`. At this point, the state of $\textit{nums2}$ is `[4,X,X,X,X]`. The number of values before `4` is `0`, and the number of values after `4` is `4`. Therefore, `4` as the middle number forms `0` good triplets.
2. Next, process `0`. The state of $\textit{nums2}$ becomes `[4,X,0,X,X]`. The number of values before `0` is `1`, and the number of values after `0` is `2`. Therefore, `0` as the middle number forms `2` good triplets.
3. Next, process `1`. The state of $\textit{nums2}$ becomes `[4,1,0,X,X]`. The number of values before `1` is `1`, and the number of values after `1` is `2`. Therefore, `1` as the middle number forms `2` good triplets.
4. ...
5. Finally, process `2`. The state of $\textit{nums2}$ becomes `[4,1,0,2,3]`. The number of values before `2` is `4`, and the number of values after `2` is `0`. Therefore, `2` as the middle number forms `0` good triplets.

We can use a **Binary Indexed Tree (Fenwick Tree)** to update the occurrence of numbers at each position in $\textit{nums2}$, and quickly calculate the number of `1`s to the left of each number and the number of `0`s to the right of each number.

A Binary Indexed Tree, also known as a Fenwick Tree, efficiently supports the following operations:

1. **Point Update** `update(x, delta)`: Add a value `delta` to the number at position `x` in the sequence.
2. **Prefix Sum Query** `query(x)`: Query the sum of the sequence in the range `[1, ..., x]`, i.e., the prefix sum at position `x`.

Both operations have a time complexity of $O(\log n)$. Therefore, the overall time complexity is $O(n \log n)$, where $n$ is the length of the array $\textit{nums1}$. The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 nums1 与 nums2"]) --> A["建立 nums2 值到位置 pos 的映射并初始化树状数组 BIT"]
    A --> B["按顺序遍历 nums1 中第 i 个元素，取位置 p = pos[x]"]
    B --> C["BIT 查询前缀已出现数 left = query(p)"]
    C --> D["计算后缀未出现数 right = (n - p) - (i - left)"]
    D --> E["ans 累加 left × right，并更新 BIT update(p, 1)"]
    E --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2179 Count Good Triplets in an Array.js](./2179%20Count%20Good%20Triplets%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-good-triplets-in-an-array/description/
 */

class BinaryIndexedTree {
    c;
    n;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }
    static lowbit(x) {
        return x & -x;
    }
    update(x, delta) {
        while(x <= this.n){
            this.c[x] += delta;
            x += BinaryIndexedTree.lowbit(x);
        }
    }
    query(x) {
        let s = 0;
        while(x > 0){
            s += this.c[x];
            x -= BinaryIndexedTree.lowbit(x);
        }
        return s;
    }
}
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function goodTriplets(nums1, nums2) {
    const n = nums1.length;
    const pos = new Map();
    nums2.forEach((v, i)=>pos.set(v, i + 1));
    const tree = new BinaryIndexedTree(n);
    let ans = 0;
    for (const num of nums1){
        const p = pos.get(num);
        const left = tree.query(p);
        const total = tree.query(n);
        const right = n - p - (total - left);
        ans += left * right;
        tree.update(p, 1);
    }
    return ans;
}
```

### Go

> 源码：[2179 Count Good Triplets in an Array.go](./2179%20Count%20Good%20Triplets%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/count-good-triplets-in-an-array/description/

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

func goodTriplets(nums1 []int, nums2 []int) int64 {
	n := len(nums1)
	pos := make([]int, n)
	for i, v := range nums2 {
		pos[v] = i + 1
	}
	tree := newBinaryIndexedTree(n)
	var ans int64
	for _, num := range nums1 {
		p := pos[num]
		left := tree.query(p)
		right := n - p - (tree.query(n) - tree.query(p))
		ans += int64(left) * int64(right)
		tree.update(p, 1)
	}
	return ans
}
```

### Rust

> 源码：[2179 Count Good Triplets in an Array.rs](./2179%20Count%20Good%20Triplets%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/count-good-triplets-in-an-array/description/

impl Solution {
    fn fenwick_tree_sum_less_than(tree: &[u32], mut x: usize) -> u32 {
        let mut result = 0;

        loop {
            let x_minus_1 = x.wrapping_sub(1);

            if let Some(&count) = tree.get(x_minus_1) {
                result += count;

                x &= x_minus_1;
            } else {
                break;
            }
        }

        result
    }

    fn fenwick_tree_add(tree: &mut [u32], mut x: usize) {
        while let Some(count) = tree.get_mut(x) {
            *count += 1;

            x |= x + 1;
        }
    }

    pub fn good_triplets(nums1: Vec<i32>, nums2: Vec<i32>) -> i64 {
        let n = nums1.len();
        let mut indices = vec![0; n].into_boxed_slice();

        for (i, num) in (0_u32..).zip(nums1) {
            indices[num.cast_unsigned() as usize] = i;
        }

        let mut fenwick_tree = vec![0; n].into_boxed_slice();
        let mut result = 0;
        let mut right_count = n as u32;

        for num in nums2 {
            right_count -= 1;

            let index = indices[num.cast_unsigned() as usize];
            let left_less = Self::fenwick_tree_sum_less_than(&fenwick_tree, index as _);
            let right_greater = right_count - (index - left_less);

            result += u64::from(left_less) * u64::from(right_greater);
            Self::fenwick_tree_add(&mut fenwick_tree, index as _);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2179](https://leetcode.cn/problems/count-good-triplets-in-an-array/description/) · [LeetCode #2179](https://leetcode.com/problems/count-good-triplets-in-an-array/description/)。
