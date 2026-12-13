# [3187. 数组中的峰值 (Peaks in Array)](https://leetcode.cn/problems/peaks-in-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/peaks-in-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/peaks-in-array/description/) | 源码：[JavaScript](./3187%20Peaks%20in%20Array.js) · [Go](./3187%20Peaks%20in%20Array.go) · [Rust](./3187%20Peaks%20in%20Array.rs)

## 题目描述

<p>数组 <code>arr</code>&nbsp;中&nbsp;<strong>大于</strong>&nbsp;前面和后面相邻元素的元素被称为 <strong>峰值</strong>&nbsp;元素。</p>

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个二维整数数组&nbsp;<code>queries</code>&nbsp;。</p>

<p>你需要处理以下两种类型的操作：</p>

<ul>
	<li><code>queries[i] = [1, l<sub>i</sub>, r<sub>i</sub>]</code>&nbsp;，求出子数组&nbsp;<code>nums[l<sub>i</sub>..r<sub>i</sub>]</code>&nbsp;中&nbsp;<strong>峰值</strong>&nbsp;元素的数目。<!-- notionvc: 73b20b7c-e1ab-4dac-86d0-13761094a9ae --></li>
	<li><code>queries[i] = [2, index<sub>i</sub>, val<sub>i</sub>]</code>&nbsp;，将&nbsp;<code>nums[index<sub>i</sub>]</code>&nbsp;变为&nbsp;<code><font face="monospace">val<sub>i</sub></font></code><font face="monospace">&nbsp;。</font></li>
</ul>

<p>请你返回一个数组&nbsp;<code>answer</code>&nbsp;，它依次包含每一个第一种操作的答案。<!-- notionvc: a9ccef22-4061-4b5a-b4cc-a2b2a0e12f30 --></p>

<p><strong>注意：</strong></p>

<ul>
	<li>子数组中 <strong>第一个</strong>&nbsp;和 <strong>最后一个</strong>&nbsp;元素都 <strong>不是</strong>&nbsp;峰值元素。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,1,4,2,5], queries = [[2,3,4],[1,0,4]]</span></p>

<p><span class="example-io"><b>输出：</b>[0]</span></p>

<p><strong>解释：</strong></p>

<p>第一个操作：我们将&nbsp;<code>nums[3]</code>&nbsp;变为&nbsp;4 ，<code>nums</code>&nbsp;变为&nbsp;<code>[3,1,4,4,5]</code>&nbsp;。</p>

<p>第二个操作：<code>[3,1,4,4,5]</code>&nbsp;中峰值元素的数目为 0 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,1,4,2,1,5], queries = [[2,2,4],[1,0,2],[1,0,4]]</span></p>

<p><span class="example-io"><b>输出：</b>[0,1]</span></p>

<p><strong>解释：</strong></p>

<p>第一个操作：<code>nums[2]</code>&nbsp;变为 4 ，它已经是 4 了，所以保持不变。</p>

<p>第二个操作：<code>[4,1,4]</code>&nbsp;中峰值元素的数目为 0 。</p>

<p>第三个操作：第二个 4 是&nbsp;<code>[4,1,4,2,1]</code>&nbsp;中的峰值元素。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i][0] == 1</code>&nbsp;或者&nbsp;<code>queries[i][0] == 2</code></li>
	<li>对于所有的 <code>i</code>&nbsp;，都有：
	<ul>
		<li><code>queries[i][0] == 1</code>&nbsp;：<code>0 &lt;= queries[i][1] &lt;= queries[i][2] &lt;= nums.length - 1</code></li>
		<li><code>queries[i][0] == 2</code> ：<code>0 &lt;= queries[i][1] &lt;= nums.length - 1</code>, <code>1 &lt;= queries[i][2] &lt;= 10<sup>5</sup></code></li>
	</ul>
	</li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 峰值是两侧都严格更小的内部元素。询问一段内峰值个数，并支持单点改值。每次重建峰值数组是 $O(nq)$。
>
> 把峰值看成 $0/1$，区间计数可用树状数组。单点修改只影响 $\textit{idx}-1,\textit{idx},\textit{idx}+1$ 三处是否仍为峰。
>
> 先写入初始峰值；查询时对 $(l+1,r-1)$ 求前缀差；更新时先减掉三处旧峰，改值后再加回。

根据题目描述，对于 $0 < i < n - 1$，如果满足 $\textit{nums}[i - 1] < \textit{nums}[i]$ 且 $\textit{nums}[i] > \textit{nums}[i + 1]$，我们可以将 $\textit{nums}[i]$ 视为 $1$，否则视为 $0$。这样，对于操作 $1$，即查询子数组 $\textit{nums}[l..r]$ 中的峰值元素个数，相当于查询区间 $[l + 1, r - 1]$ 中 $1$ 的个数。我们可以使用树状数组来维护区间 $[1, n - 1]$ 中 $1$ 的个数。

而对于操作 $1$，即把 $\textit{nums}[\textit{idx}]$ 更新为 $\textit{val}$，只会影响到 $\textit{idx} - 1$, $\textit{idx}$, $\textit{idx} + 1$ 这三个位置的值，因此我们只需要更新这三个位置即可。具体地，我们可以先把这三个位置的峰值元素去掉，然后更新 $\textit{nums}[\textit{idx}]$ 的值，最后再把这三个位置的峰值元素加回来。

时间复杂度 $O((n + q) \log n)$，空间复杂度 $O(n)$。其中 $n$ 和 $q$ 分别是数组 $\textit{nums}$ 的长度和查询数组 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree

> **Thinking**
>
> A peak is an interior index strictly above both neighbors. Range peak counts plus point updates make rebuilding $O(nq)$.
>
> Peaks are $0/1$ indicators, so a Fenwick tree range-sums them. An assignment at $\textit{idx}$ only changes peaks at $\textit{idx}-1,\textit{idx},\textit{idx}+1$.
>
> Insert the initial peaks. A query sums $(l+1,r-1)$. An update subtracts the three old flags, writes the new value, and adds the new flags.

According to the problem description, for $0 < i < n - 1$, if it satisfies $\textit{nums}[i - 1] < \textit{nums}[i]$ and $\textit{nums}[i] > \textit{nums}[i + 1]$, we can consider $\textit{nums}[i]$ as $1$, otherwise as $0$. Thus, for operation $1$, i.e., querying the number of peak elements in the subarray $\textit{nums}[l..r]$, it is equivalent to querying the number of $1$s in the interval $[l + 1, r - 1]$. We can use a binary indexed tree to maintain the number of $1$s in the interval $[1, n - 1]$.

For operation $1$, i.e., updating $\textit{nums}[\textit{idx}]$ to $\textit{val}$, it will only affect the values at positions $\textit{idx} - 1$, $\textit{idx}$, and $\textit{idx} + 1$, so we only need to update these three positions. Specifically, we can first remove the peak elements at these three positions, then update the value of $\textit{nums}[\textit{idx}]$, and finally add back the peak elements at these three positions.

The time complexity is $O((n + q) \log n)$, and the space complexity is $O(n)$, where $n$ and $q$ are the lengths of the array $\textit{nums}$ and the query array $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与操作 queries"]) --> A["建树状数组统计初始内部峰值 (0/1)"]
    A --> B{"遍历操作: 类型为查询?"}
    B -->|"是"| C["计算 [l+1, r-1] 区间树状数组前缀和"]
    B -->|"否"| D["先在树状数组扣除 idx-1..idx+1 旧峰"]
    D --> E["更新 nums[idx] 后重新判定并加回三处新峰"]
    C --> B
    E --> B
    B --> Z(["返回所有查询结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3187 Peaks in Array.js](./3187%20Peaks%20in%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/peaks-in-array/description/
 */

class BinaryIndexedTree {
    constructor(n) {
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }

    update(x, delta) {
        for (; x <= this.n; x += x & -x) {
            this.c[x] += delta;
        }
    }

    query(x) {
        let s = 0;
        for (; x > 0; x -= x & -x) {
            s += this.c[x];
        }
        return s;
    }
}

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var countOfPeaks = function (nums, queries) {
    const n = nums.length;
    const tree = new BinaryIndexedTree(n - 1);

    const update = (i, val) => {
        if (i <= 0 || i >= n - 1) {
            return;
        }
        if (nums[i - 1] < nums[i] && nums[i] > nums[i + 1]) {
            tree.update(i, val);
        }
    };

    for (let i = 1; i < n - 1; ++i) {
        update(i, 1);
    }

    const ans = [];
    for (const q of queries) {
        if (q[0] === 1) {
            const l = q[1] + 1;
            const r = q[2] - 1;
            ans.push(l > r ? 0 : tree.query(r) - tree.query(l - 1));
        } else {
            const idx = q[1];
            const val = q[2];
            for (let i = idx - 1; i <= idx + 1; ++i) {
                update(i, -1);
            }
            nums[idx] = val;
            for (let i = idx - 1; i <= idx + 1; ++i) {
                update(i, 1);
            }
        }
    }

    return ans;
};
```

### Go

> 源码：[3187 Peaks in Array.go](./3187%20Peaks%20in%20Array.go)

```go
// @desc see:https://leetcode.com/problems/peaks-in-array/description/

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

func countOfPeaks(nums []int, queries [][]int) (ans []int) {
	n := len(nums)
	tree := NewBinaryIndexedTree(n - 1)
	update := func(i, val int) {
		if i <= 0 || i >= n-1 {
			return
		}
		if nums[i-1] < nums[i] && nums[i] > nums[i+1] {
			tree.update(i, val)
		}
	}
	for i := 1; i < n-1; i++ {
		update(i, 1)
	}
	for _, q := range queries {
		if q[0] == 1 {
			l, r := q[1]+1, q[2]-1
			t := 0
			if l <= r {
				t = tree.query(r) - tree.query(l-1)
			}
			ans = append(ans, t)
		} else {
			idx, val := q[1], q[2]
			for i := idx - 1; i <= idx+1; i++ {
				update(i, -1)
			}
			nums[idx] = val
			for i := idx - 1; i <= idx+1; i++ {
				update(i, 1)
			}
		}
	}
	return
}
```

### Rust

> 源码：[3187 Peaks in Array.rs](./3187%20Peaks%20in%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/peaks-in-array/description/

impl Solution {
    pub fn count_of_peaks(mut nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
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
                    x += x & (!x + 1);
                }
            }

            fn query(&self, mut x: usize) -> i32 {
                let mut s = 0;
                while x > 0 {
                    s += self.c[x];
                    x &= x - 1;
                }
                s
            }
        }

        let n = nums.len();
        let mut tree = BinaryIndexedTree::new(n - 1);

        let mut update = |i: usize, val: i32, nums: &Vec<i32>, tree: &mut BinaryIndexedTree| {
            if i == 0 || i >= n - 1 {
                return;
            }
            if nums[i - 1] < nums[i] && nums[i] > nums[i + 1] {
                tree.update(i, val);
            }
        };

        for i in 1..n - 1 {
            update(i, 1, &nums, &mut tree);
        }

        let mut ans = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let l = (q[1] + 1).max(1) as usize;
                let r = (q[2] - 1).max(0) as usize;
                if l > r {
                    ans.push(0);
                } else {
                    ans.push(tree.query(r) - tree.query(l - 1));
                }
            } else {
                let idx = q[1] as usize;
                let val = q[2];
                let left = if idx > 0 { idx - 1 } else { 0 };
                let right = usize::min(idx + 1, n - 1);
                for i in left..=right {
                    update(i, -1, &nums, &mut tree);
                }
                nums[idx] = val;
                for i in left..=right {
                    update(i, 1, &nums, &mut tree);
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3187](https://leetcode.cn/problems/peaks-in-array/description/) · [LeetCode #3187](https://leetcode.com/problems/peaks-in-array/description/)。
