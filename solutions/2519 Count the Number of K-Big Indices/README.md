# [2519. 统计 K-Big 索引的数量 (Count the Number of K-Big Indices) 🔒](https://leetcode.cn/problems/count-the-number-of-k-big-indices/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`分治`、`有序集合`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-k-big-indices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-k-big-indices/description/) | 源码：[JavaScript](./2519%20Count%20the%20Number%20of%20K-Big%20Indices.js) · [Go](./2519%20Count%20the%20Number%20of%20K-Big%20Indices.go) · [Rust](./2519%20Count%20the%20Number%20of%20K-Big%20Indices.rs)

## 题目描述

<p>给定一个 <strong>下标从0开始</strong> 的整数数组 <code>nums</code> 和一个正整数 <code>k</code> 。</p>

<p>如果满足以下条件，我们称下标 <code>i</code> 为 <strong>k-big</strong> ：</p>

<ul>
	<li>存在至少 <code>k</code> 个不同的索引 <code>idx1</code> ，满足 <code>idx1 &lt; i</code> 且 <code>nums[idx1] &lt; nums[i]</code> 。</li>
	<li>存在至少 <code>k</code> 个不同的索引 <code>idx2</code> ，满足 <code>idx2 &gt; i</code> 且 <code>nums[idx2] &lt; nums[i]</code> 。</li>
</ul>

<p>返回 k-big 索引的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>

<pre>
<b>输入：</b>nums = [2,3,6,5,2,3], k = 2
<b>输出：</b>2
<b>解释：</b>在nums中只有两个 2-big 的索引:
- i = 2 --&gt; 有两个有效的 idx1: 0 和 1。有三个有效的 idx2: 2、3 和 4。
- i = 3 --&gt; 有两个有效的 idx1: 0 和 1。有两个有效的 idx2: 3 和 4。</pre>

<p><strong class="example">示例 2 ：</strong></p>

<pre>
<b>输入：</b>nums = [1,1,1], k = 3
<b>输出：</b>0
<b>解释：</b>在 nums 中没有 3-big 的索引
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 下标 $i$ 是 $k$-big 当且仅当左侧有至少 $k$ 个严格更小的数、右侧亦然。对每个 $i$ 扫描左右在 $n\le 10^5$ 时为平方级。
>
> 值域可离散到 $n$，用树状数组维护“某个值出现了多少次”。先把全部元素插入右侧树，从左到右扫描时先从右侧删去当前值，查询两侧小于 $v$ 的个数，再把 $v$ 插入左侧树。每个下标 $O(\log n)$。

我们维护两个树状数组，一个记录当前位置左边小于当前位置的数的个数，另一个记录当前位置右边小于当前位置的数的个数。

遍历数组，对于当前位置，如果左边小于当前位置的数的个数大于等于 $k$，且右边小于当前位置的数的个数大于等于 $k$，则当前位置是 $k-\textit{big}$，答案加一。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree

> **Thinking**
>
> Index $i$ is $k$-big iff at least $k$ strictly smaller values lie to its left and the same holds on the right. Scanning both sides for every $i$ is quadratic at $n\le 10^5$.
>
> Values can be treated as up to $n$. Two Fenwick trees store frequencies. Insert every value into the right tree first; when scanning left to right, remove the current value from the right, query how many stored values are $<v$ on each side, then insert $v$ on the left. Each index costs $O(\log n)$.

We maintain two binary indexed trees, one records the number of elements smaller than the current position on the left, and the other records the number of elements smaller than the current position on the right.

We traverse the array, and for the current position, if the number of elements smaller than the current position on the left is greater than or equal to $k$, and the number of elements smaller than the current position on the right is greater than or equal to $k$, then the current position is a `k-big`, and we increment the answer by one.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与参数 k"]) --> A["初始化左右两棵树状数组并将全元素插入右侧树"]
    A --> B["从左向右遍历每个元素 v = nums[i]"]
    B --> C["先从右侧树状数组中删去 v（计数减 1）"]
    C --> D["分别查询左右树中严格小于 v 的元素个数"]
    D --> E{"左右查询结果均 ≥ k?"}
    E -->|"是"| F["答案计数 ans 加 1"]
    E -->|"否"| G["将 v 插入左侧树状数组（计数加 1）"]
    F --> G
    G -->|"继续遍历"| B
    B -->|"遍历结束"| Z(["返回 K-Big 索引总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2519 Count the Number of K-Big Indices.js](./2519%20Count%20the%20Number%20of%20K-Big%20Indices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-k-big-indices/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = new Array(n + 1).fill(0);
    }
    update(x, delta) {
        while(x <= this.n){
            this.c[x] += delta;
            x += x & -x;
        }
    }
    query(x) {
        let s = 0;
        while(x > 0){
            s += this.c[x];
            x -= x & -x;
        }
        return s;
    }
}
function kBigIndices(nums, k) {
    const n = Math.max(...nums);
    const tree1 = new BinaryIndexedTree(n);
    const tree2 = new BinaryIndexedTree(n);
    for (const v of nums){
        tree2.update(v, 1);
    }
    let ans = 0;
    for (const v of nums){
        tree2.update(v, -1);
        if (tree1.query(v - 1) >= k && tree2.query(v - 1) >= k) {
            ans++;
        }
        tree1.update(v, 1);
    }
    return ans;
}
```

### Go

> 源码：[2519 Count the Number of K-Big Indices.go](./2519%20Count%20the%20Number%20of%20K-Big%20Indices.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-k-big-indices/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func newBinaryIndexedTree(n int) *BinaryIndexedTree {
	c := make([]int, n+1)
	return &BinaryIndexedTree{n, c}
}

func (this *BinaryIndexedTree) update(x, delta int) {
	for x <= this.n {
		this.c[x] += delta
		x += x & -x
	}
}

func (this *BinaryIndexedTree) query(x int) int {
	s := 0
	for x > 0 {
		s += this.c[x]
		x -= x & -x
	}
	return s
}

func kBigIndices(nums []int, k int) (ans int) {
	n := len(nums)
	tree1 := newBinaryIndexedTree(n)
	tree2 := newBinaryIndexedTree(n)
	for _, v := range nums {
		tree2.update(v, 1)
	}
	for _, v := range nums {
		tree2.update(v, -1)
		if tree1.query(v-1) >= k && tree2.query(v-1) >= k {
			ans++
		}
		tree1.update(v, 1)
	}
	return
}
```

### Rust

> 源码：[2519 Count the Number of K-Big Indices.rs](./2519%20Count%20the%20Number%20of%20K-Big%20Indices.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-k-big-indices/description/

impl Solution {
    pub fn k_big_indices(nums: Vec<i32>, k: i32) -> i32 {
        struct Bit {
            n: usize,
            c: Vec<i32>,
        }
        impl Bit {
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

        let n = nums.len();
        let mut tree1 = Bit::new(n);
        let mut tree2 = Bit::new(n);
        for &v in &nums {
            tree2.update(v as usize, 1);
        }
        let mut ans = 0;
        for &v in &nums {
            let v = v as usize;
            tree2.update(v, -1);
            if tree1.query(v - 1) >= k && tree2.query(v - 1) >= k {
                ans += 1;
            }
            tree1.update(v, 1);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2519](https://leetcode.cn/problems/count-the-number-of-k-big-indices/description/) · [LeetCode #2519](https://leetcode.com/problems/count-the-number-of-k-big-indices/description/)。
