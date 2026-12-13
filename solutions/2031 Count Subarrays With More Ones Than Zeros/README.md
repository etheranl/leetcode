# [2031. 1 比 0 多的子数组个数 (Count Subarrays With More Ones Than Zeros) 🔒](https://leetcode.cn/problems/count-subarrays-with-more-ones-than-zeros/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`哈希表`、`二分查找`、`分治`、`有序集合`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-more-ones-than-zeros/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-more-ones-than-zeros/description/) | 源码：[JavaScript](./2031%20Count%20Subarrays%20With%20More%20Ones%20Than%20Zeros.js) · [Go](./2031%20Count%20Subarrays%20With%20More%20Ones%20Than%20Zeros.go) · [Rust](./2031%20Count%20Subarrays%20With%20More%20Ones%20Than%20Zeros.rs)

## 题目描述

<p>给你一个只包含 <code>0</code> 和 <code>1</code> 的数组 <code>nums</code>，请返回 <code>1</code> 的数量 <strong>大于 </strong><code>0</code> 的数量的子数组的个数。由于答案可能很大，请返回答案对&nbsp;<code>10<sup>9</sup>&nbsp;+ 7</code>&nbsp;<strong>取余</strong>&nbsp;的结果。</p>

<p>一个 <strong>子数组</strong> 指的是原数组中连续的一个子序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre><strong>输入:</strong> nums = [0,1,1,0,1]
<strong>输出:</strong> 9
<strong>解释:</strong>
长度为 1 的、1 的数量大于 0 的数量的子数组有: [1], [1], [1]
长度为 2 的、1 的数量大于 0 的数量的子数组有: [1,1]
长度为 3 的、1 的数量大于 0 的数量的子数组有: [0,1,1], [1,1,0], [1,0,1]
长度为 4 的、1 的数量大于 0 的数量的子数组有: [1,1,0,1]
长度为 5 的、1 的数量大于 0 的数量的子数组有: [0,1,1,0,1]
</pre>

<p><strong>示例 2:</strong></p>

<pre><strong>输入:</strong> nums = [0]
<strong>输出:</strong> 0
<strong>解释:</strong>
没有子数组的 1 的数量大于 0 的数量。
</pre>

<p><strong>示例 3:</strong></p>

<pre><strong>输入:</strong> nums = [1]
<strong>输出:</strong> 1
<strong>解释:</strong>
长度为 1 的、1 的数量大于 0 的数量的子数组有: [1]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 树状数组

> **思考**
>
> 将 $0$ 视为 $-1$ 后，子数组 $1$ 多于 $0$ 当且仅当前缀和严格上升。枚举右端时，需统计历史前缀中小于当前 $s$ 的个数。 $n$ 较大时，有序插入须对数结构。
>
> 前缀和取值在 $[-n,n]$，平移 $n+1$ 后可用树状数组做前缀计数。初始放入 $0$ 一次，每步先查询再更新，并对 $10^9+7$ 取模。

题目需要我们统计所有子数组中 $1$ 的数量大于 $0$ 的数量的子数组的个数，如果我们将数组中的元素 $0$ 看作 $-1$，那么题目就变成了统计所有子数组中元素和大于 $0$ 的子数组的个数。

求子数组的元素和，可以使用前缀和来实现。为了统计所有子数组中元素和大于 $0$ 的子数组的个数，我们可以用树状数组维护每个前缀和出现的次数。初始时前缀和为 $0$ 的次数为 $1$。

接下来，我们遍历数组 $\textit{nums}$，用变量 $s$ 记录当前的前缀和，用变量 $\textit{ans}$ 记录答案。对于每个位置 $i$，更新前缀和 $s$，然后我们在树状数组中查询 $[0, s)$ 范围内的前缀和出现的次数，将其加到 $\textit{ans}$ 中，然后在树状数组中更新 $s$ 出现的次数。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Binary Indexed Tree

> **Thinking**
>
> Treating $0$ as $-1$, a subarray has more ones iff the prefix sum strictly increases. For each right end we count earlier prefixes smaller than the current $s$. That needs a logarithmic structure.
>
> Prefix sums lie in $[-n,n]$; shifting by $n+1$ lets a Fenwick tree store frequencies. Insert $0$ first, query then update, modulo $10^9+7$.

The problem requires us to count the number of subarrays where the count of $1$ is greater than the count of $0$. If we treat $0$ in the array as $-1$, then the problem becomes counting the number of subarrays where the sum of elements is greater than $0$.

To calculate the sum of elements in a subarray, we can use the prefix sum. To count the number of subarrays where the sum of elements is greater than $0$, we can use a binary indexed tree to maintain the occurrence count of each prefix sum. Initially, the occurrence count of the prefix sum $0$ is $1$.

Next, we traverse the array $\textit{nums}$, use variable $s$ to record the current prefix sum, and use variable $\textit{ans}$ to record the answer. For each position $i$, we update the prefix sum $s$, then query the occurrence count of the prefix sum in the range $[0, s)$ in the binary indexed tree, add it to $\textit{ans}$, and then update the occurrence count of $s$ in the binary indexed tree.

Finally, return $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["将 0 视为 -1, 初始化树状数组 bit"]
    A --> B["前缀和偏移 n + 1 处插入初始计数 1"]
    B --> C["遍历元素更新前缀和并平移为 pos"]
    C --> D["查询 bit.query(pos - 1) 累加至 ans 并取模"]
    D --> E["执行 bit.update(pos, 1) 更新计数"]
    E --> C
    C -->|"遍历结束"| F(["返回子数组总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2031 Count Subarrays With More Ones Than Zeros.js](./2031%20Count%20Subarrays%20With%20More%20Ones%20Than%20Zeros.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-more-ones-than-zeros/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }
    update(x, v) {
        for(; x <= this.n; x += x & -x){
            this.c[x] += v;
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
function subarraysWithMoreZerosThanOnes(nums) {
    const n = nums.length;
    const base = n + 1;
    const tree = new BinaryIndexedTree(n + base);
    tree.update(base, 1);
    const mod = 1e9 + 7;
    let ans = 0;
    let s = 0;
    for (const x of nums){
        s += x || -1;
        ans += tree.query(s - 1 + base);
        ans %= mod;
        tree.update(s + base, 1);
    }
    return ans;
}
```

### Go

> 源码：[2031 Count Subarrays With More Ones Than Zeros.go](./2031%20Count%20Subarrays%20With%20More%20Ones%20Than%20Zeros.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-with-more-ones-than-zeros/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func newBinaryIndexedTree(n int) *BinaryIndexedTree {
	return &BinaryIndexedTree{n: n, c: make([]int, n+1)}
}

func (bit *BinaryIndexedTree) update(x, v int) {
	for ; x <= bit.n; x += x & -x {
		bit.c[x] += v
	}
}

func (bit *BinaryIndexedTree) query(x int) (s int) {
	for ; x > 0; x -= x & -x {
		s += bit.c[x]
	}
	return
}

func subarraysWithMoreZerosThanOnes(nums []int) (ans int) {
	n := len(nums)
	base := n + 1
	tree := newBinaryIndexedTree(n + base)
	tree.update(base, 1)
	const mod = int(1e9) + 7
	s := 0
	for _, x := range nums {
		if x == 0 {
			s--
		} else {
			s++
		}
		ans += tree.query(s - 1 + base)
		ans %= mod
		tree.update(s+base, 1)
	}
	return
}
```

### Rust

> 源码：[2031 Count Subarrays With More Ones Than Zeros.rs](./2031%20Count%20Subarrays%20With%20More%20Ones%20Than%20Zeros.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-with-more-ones-than-zeros/description/

struct BinaryIndexedTree {
    n: usize,
    c: Vec<i64>,
}

impl BinaryIndexedTree {
    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![0; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, v: i64) {
        while x <= self.n {
            self.c[x] += v;
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i64 {
        let mut s = 0;
        while x > 0 {
            s += self.c[x];
            x -= x & x.wrapping_neg();
        }
        s
    }
}

impl Solution {
    pub fn subarrays_with_more_zeros_than_ones(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = nums.len();
        let base = (n + 1) as isize;
        let mut tree = BinaryIndexedTree::new(n + n + 1);
        tree.update(base as usize, 1);
        let mut ans = 0i64;
        let mut s = 0isize;
        for x in nums {
            if x == 0 {
                s -= 1;
            } else {
                s += 1;
            }
            ans = (ans + tree.query((s - 1 + base) as usize)) % MOD;
            tree.update((s + base) as usize, 1);
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2031](https://leetcode.cn/problems/count-subarrays-with-more-ones-than-zeros/description/) · [LeetCode #2031](https://leetcode.com/problems/count-subarrays-with-more-ones-than-zeros/description/)。
