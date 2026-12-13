# [3109. 查找排列的下标 (Find the Index of Permutation) 🔒](https://leetcode.cn/problems/find-the-index-of-permutation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`分治`、`有序集合`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-index-of-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-index-of-permutation/description/) | 源码：[JavaScript](./3109%20Find%20the%20Index%20of%20Permutation.js) · [Go](./3109%20Find%20the%20Index%20of%20Permutation.go) · [Rust](./3109%20Find%20the%20Index%20of%20Permutation.rs)

## 题目描述

<p>给定一个长度为&nbsp;<code>n</code>&nbsp;的数组&nbsp;<code>perm</code>，它是&nbsp;<code>[1, 2, ..., n]</code>&nbsp;的一个排列，将&nbsp;<code>[1, 2, ..., n]</code>&nbsp;所有的排列放在数组中，并以&nbsp;<span data-keyword="lexicographically-sorted-array">字典序</span>&nbsp;排序，返回这个数组中&nbsp;<code>perm</code>&nbsp;的下标。</p>

<p>由于答案可能非常大，返回值对&nbsp;<code>10<sup>9</sup>&nbsp;+ 7</code>&nbsp;<strong>取模</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>perm = [1,2]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>按以下顺序只有 2 种排列：</p>

<p><code>[1,2]</code>, <code>[2,1]</code><br />
<br />
并且&nbsp;<code>[1,2]</code>&nbsp;在下标 0。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>perm = [3,1,2]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>按以下顺序只有 6 种排列：</p>

<p><code>[1,2,3]</code>, <code>[1,3,2]</code>, <code>[2,1,3]</code>, <code>[2,3,1]</code>, <code>[3,1,2]</code>, <code>[3,2,1]</code><br />
<br />
并且&nbsp;<code>[3,1,2]</code>&nbsp;在下标 4。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == perm.length &lt;= 10<sup>5</sup></code></li>
	<li><code>perm</code>&nbsp;是&nbsp;<code>[1, 2, ..., n]</code>&nbsp;的一个排列。</li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 排列的字典序排名等于有多少个排列严格小于它。若对每个前缀枚举剩余数字再递归计数，时间随阶乘增长，即使 $n$ 中等也无法承受。
>
> 第 $i$ 位若选比 $\textit{perm}[i]$ 更小且尚未使用的数，后面 $n-i-1$ 位可任意排，贡献为「更小可用数个数」乘 $(n-i-1)!$。各位贡献相加即排名。
>
> 树状数组按值域维护已出现的数，则小于当前值的已用个数为一次前缀查询。从左到右累加 $(\textit{perm}[i]-1-\textit{query}(\textit{perm}[i]))\times(n-i-1)!$ 并标记当前值，即可在 $O(n \log n)$ 内得到答案。

根据题目要求，我们需要找出一共有多少个排列的字典序小于给定的排列。

我们考虑如何计算字典序小于给定排列的排列个数，一共有两种情况：

- 排列的第一个元素小于 $\textit{perm}[0]$，一共有 $(\textit{perm}[0] - 1) \times (n-1)!$ 种排列。
- 排列的第一个元素等于 $\textit{perm}[0]$，我们需要继续考虑第二个元素，以此类推。
- 累加所有情况即可。

我们可以用树状数组维护遍历过的元素中，比当前元素小的元素个数，那么对于给定排列的第 $i$ 个元素，剩余的比它小的元素个数为 $\textit{perm}[i] - 1 - \textit{tree}.\textit{query}(\textit{perm}[i])$，排列种类数为 $(\textit{perm}[i] - 1 - \textit{tree}.\textit{query}(\textit{perm}[i])) \times (n-i-1)!$，累加到答案中。然后我们更新树状数组，将当前元素加入树状数组。继续遍历下一个元素，直到遍历完所有元素。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为排列的长度。

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree

> **Thinking**
>
> The lexicographic index of a permutation is the number of permutations strictly smaller than it. Recursing over unused values at each prefix grows with factorials and cannot pass for moderate $n$.
>
> If position $i$ takes an unused value smaller than $\textit{perm}[i]$, the remaining $n-i-1$ positions may be arbitrary, contributing that count times $(n-i-1)!$. Summing over positions yields the rank.
>
> A Fenwick tree stores already seen values, so the number of used values below the current one is a prefix query. Accumulate $(\textit{perm}[i]-1-\textit{query}(\textit{perm}[i]))\times(n-i-1)!$ from left to right and mark $\textit{perm}[i]$, which is $O(n \log n)$.

According to the problem requirements, we need to find out how many permutations are lexicographically smaller than the given permutation.

We consider how to calculate the number of permutations that are lexicographically smaller than the given permutation. There are two situations:

- The first element of the permutation is less than $\textit{perm}[0]$, there are $(\textit{perm}[0] - 1) \times (n-1)!$ permutations.
- The first element of the permutation is equal to $\textit{perm}[0]$, we need to continue to consider the second element, and so on.
- The sum of all situations is the answer.

We can use a binary indexed tree to maintain the number of elements that are smaller than the current element in the traversed elements. For the $i$-th element of the given permutation, the number of remaining elements that are smaller than it is $\textit{perm}[i] - 1 - \textit{tree}.\textit{query}(\textit{perm}[i])$, and the number of permutation types is $(\textit{perm}[i] - 1 - \textit{tree}.\textit{query}(\textit{perm}[i])) \times (n-i-1)!$, which is added to the answer. Then we update the binary indexed tree and add the current element to the binary indexed tree. Continue to traverse the next element until all elements are traversed.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the permutation.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 perm"]) --> A["预处理阶乘数组并初始化树状数组 BIT"]
    A --> B["从左到右遍历元素 x = perm[i]"]
    B --> C["查询 BIT 得小于 x 的已出现个数 query(x)"]
    C --> D["可用更小数 cnt = x - 1 - query(x)"]
    D --> E["累加贡献 cnt * (n-1-i)! 并对模取余"]
    E --> F["将 x 插入 BIT: update(x, 1)"]
    F --> Z(["返回排列字典序下标"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3109 Find the Index of Permutation.js](./3109%20Find%20the%20Index%20of%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-index-of-permutation/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }
    update(x, delta) {
        for(; x <= this.n; x += x & -x){
            this.c[x] += delta;
        }
    }
    query(x) {
        let s = 0;
        for(; x > 0; x -= x & -x){
            s += this.c[x];
        }
        return s;
    }
}
function getPermutationIndex(perm) {
    const mod = 1e9 + 7;
    const n = perm.length;
    const tree = new BinaryIndexedTree(n + 1);
    let ans = 0;
    const f = Array(n).fill(1);
    for(let i = 1; i < n; ++i){
        f[i] = f[i - 1] * i % mod;
    }
    for(let i = 0; i < n; ++i){
        const cnt = perm[i] - 1 - tree.query(perm[i]);
        ans = (ans + cnt * f[n - i - 1]) % mod;
        tree.update(perm[i], 1);
    }
    return ans % mod;
}
```

### Go

> 源码：[3109 Find the Index of Permutation.go](./3109%20Find%20the%20Index%20of%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/find-the-index-of-permutation/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func NewBinaryIndexedTree(n int) *BinaryIndexedTree {
	return &BinaryIndexedTree{n: n, c: make([]int, n+1)}
}

func (bit *BinaryIndexedTree) update(x, delta int) {
	for ; x <= bit.n; x += x & -x {
		bit.c[x] += delta
	}
}

func (bit *BinaryIndexedTree) query(x int) int {
	s := 0
	for ; x > 0; x -= x & -x {
		s += bit.c[x]
	}
	return s
}

func getPermutationIndex(perm []int) (ans int) {
	const mod int = 1e9 + 7
	n := len(perm)
	tree := NewBinaryIndexedTree(n + 1)
	f := make([]int, n)
	f[0] = 1
	for i := 1; i < n; i++ {
		f[i] = f[i-1] * i % mod
	}
	for i, x := range perm {
		cnt := x - 1 - tree.query(x)
		ans += cnt * f[n-1-i] % mod
		tree.update(x, 1)
	}
	return ans % mod
}
```

### Rust

> 源码：[3109 Find the Index of Permutation.rs](./3109%20Find%20the%20Index%20of%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-index-of-permutation/description/

struct BinaryIndexedTree {
    n: usize,
    c: Vec<i32>,
}

impl BinaryIndexedTree {
    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![0; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, delta: i32) {
        while x <= self.n {
            self.c[x] += delta;
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i32 {
        let mut s = 0;
        while x > 0 {
            s += self.c[x];
            x -= x & x.wrapping_neg();
        }
        s
    }
}

impl Solution {
    pub fn get_permutation_index(perm: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = perm.len();
        let mut tree = BinaryIndexedTree::new(n + 1);
        let mut f = vec![1i64; n];
        for i in 1..n {
            f[i] = f[i - 1] * (i as i64) % MOD;
        }
        let mut ans = 0i64;
        for (i, &x) in perm.iter().enumerate() {
            let cnt = (x - 1 - tree.query(x as usize)) as i64;
            ans = (ans + cnt * f[n - 1 - i]) % MOD;
            tree.update(x as usize, 1);
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3109](https://leetcode.cn/problems/find-the-index-of-permutation/description/) · [LeetCode #3109](https://leetcode.com/problems/find-the-index-of-permutation/description/)。
