# [3739. 统计主要元素子数组数目 II (Count Subarrays With Majority Element II)](https://leetcode.cn/problems/count-subarrays-with-majority-element-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`哈希表`、`分治`、`前缀和`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-majority-element-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-majority-element-ii/description/) | 源码：[JavaScript](./3739%20Count%20Subarrays%20With%20Majority%20Element%20II.js) · [Go](./3739%20Count%20Subarrays%20With%20Majority%20Element%20II.go) · [Rust](./3739%20Count%20Subarrays%20With%20Majority%20Element%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>target</code>。</p>

<p>返回数组 <code>nums</code> 中满足 <code>target</code> 是&nbsp;<strong>主要元素&nbsp;</strong>的&nbsp;<strong>子数组&nbsp;</strong>的数目。</p>

<p>一个子数组的&nbsp;<strong>主要元素&nbsp;</strong>是指该元素在该子数组中出现的次数&nbsp;<strong>严格大于&nbsp;</strong>其长度的&nbsp;<strong>一半&nbsp;</strong>。</p>

<p><strong>子数组&nbsp;</strong>是数组中的一段连续且&nbsp;<b>非空&nbsp;</b>的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,2,3], target = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<p>以 <code>target = 2</code> 为主要元素的子数组有:</p>

<ul>
	<li><code>nums[1..1] = [2]</code></li>
	<li><code>nums[2..2] = [2]</code></li>
	<li><code>nums[1..2] = [2,2]</code></li>
	<li><code>nums[0..2] = [1,2,2]</code></li>
	<li><code>nums[1..3] = [2,2,3]</code></li>
</ul>

<p>因此共有 5 个这样的子数组。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,1,1,1], target = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">10</span></p>

<p><strong>解释: </strong></p>

<p>所有 10 个子数组都以 1 为主要元素。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3], target = 4</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p><code>target = 4</code> 完全没有出现在 <code>nums</code> 中。因此，不可能有任何以 4 为主要元素的子数组。故答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>​​​​​​​9</sup></code></li>
	<li><code>1 &lt;= target &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 上一题的平方枚举在更长数组上不够。把 $\textit{target}$ 看成 $+1$、其余看成 $-1$，主要元素等价于子段和大于 $0$。枚举右端点时，需要统计更小的前缀和个数，树状数组在平移后的值域 $[-n,n]$ 上完成。

根据题目描述，我们可以将数组中等于 $\textit{target}$ 的元素视为 $1$，不等于 $\textit{target}$ 的元素视为 $-1$。这样 $\textit{target}$ 是子数组的主要元素等价于该子数组中 $1$ 的数量严格大于 $-1$ 的数量，即子数组的和严格大于 $0$。

我们可以枚举以每个位置结尾的子数组，记当前位置前缀和为 $s$，则以该位置结尾的子数组中和大于 $0$ 的子数组数目等价于前缀和小于 $s$ 的前缀和的数量。我们可以使用树状数组来维护前缀和的出现次数，从而高效地计算出答案。前缀和的数据范围为 $[-n, n]$，我们可以将前缀和整体右移 $n+1$ 个单位，使其变为 $[1, 2n+1]$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree

> **Thinking**
>
> The quadratic count of the previous problem does not scale. Mapping $\textit{target}$ to $+1$ and everything else to $-1$, a majority becomes a subarray sum strictly greater than $0$. For each right end we need the number of smaller prefix sums, which a Fenwick tree maintains on the shifted range $[-n,n]$.

According to the problem description, we can treat elements equal to $\textit{target}$ in the array as $1$, and elements not equal to $\textit{target}$ as $-1$. This way, $\textit{target}$ being the majority element of a subarray is equivalent to the number of $1$s in the subarray being strictly greater than the number of $-1$s, i.e., the sum of the subarray is strictly greater than $0$.

We can enumerate subarrays ending at each position. Let the prefix sum at the current position be $s$. Then the number of subarrays ending at this position with a sum greater than $0$ is equivalent to the count of prefix sums that are less than $s$. We can use a Binary Indexed Tree to maintain the occurrence count of prefix sums, allowing us to efficiently calculate the answer. The range of prefix sums is $[-n, n]$. We can shift all prefix sums right by $n+1$ units to transform the range to $[1, 2n+1]$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 target"]) --> A["target 记 +1 其余记 -1，树状数组偏移 +n+1"]
    A --> B["初始前缀和 s=0 计入树状数组"]
    B --> C{"遍历元素 x?"}
    C -->|"是"| D["更新前缀和 s += (x==target ? 1 : -1)"]
    D --> E["查询树状数组中严格小于 s 的前缀个数累加到 ans"]
    E --> F["将偏移后的当前前缀和插入树状数组"]
    F --> C
    C -->|"否"| Z(["返回符合条件的子数组数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3739 Count Subarrays With Majority Element II.js](./3739%20Count%20Subarrays%20With%20Majority%20Element%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-majority-element-ii/description/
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
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function countMajoritySubarrays(nums, target) {
    const n = nums.length;
    const tree = new BinaryIndexedTree(2 * n + 1);
    let s = n + 1;
    tree.update(s, 1);
    let ans = 0;
    for (const x of nums){
        s += x === target ? 1 : -1;
        ans += tree.query(s - 1);
        tree.update(s, 1);
    }
    return ans;
}
```

### Go

> 源码：[3739 Count Subarrays With Majority Element II.go](./3739%20Count%20Subarrays%20With%20Majority%20Element%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-with-majority-element-ii/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func NewBinaryIndexedTree(n int) *BinaryIndexedTree {
	return &BinaryIndexedTree{
		n: n,
		c: make([]int, n+1),
	}
}

func (t *BinaryIndexedTree) update(x, delta int) {
	for x <= t.n {
		t.c[x] += delta
		x += x & -x
	}
}

func (t *BinaryIndexedTree) query(x int) int {
	s := 0
	for x > 0 {
		s += t.c[x]
		x -= x & -x
	}
	return s
}

func countMajoritySubarrays(nums []int, target int) int64 {
	n := len(nums)
	tree := NewBinaryIndexedTree(2*n + 1)
	s := n + 1
	tree.update(s, 1)
	var ans int64
	for _, x := range nums {
		if x == target {
			s++
		} else {
			s--
		}
		ans += int64(tree.query(s - 1))
		tree.update(s, 1)
	}
	return ans
}
```

### Rust

> 源码：[3739 Count Subarrays With Majority Element II.rs](./3739%20Count%20Subarrays%20With%20Majority%20Element%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-with-majority-element-ii/description/

impl Solution {
    pub fn count_majority_subarrays(nums: Vec<i32>, target: i32) -> i64 {
        struct Fenwick {
            n: usize,
            c: Vec<i64>,
        }
        impl Fenwick {
            fn new(n: usize) -> Self {
                Self {
                    n,
                    c: vec![0; n + 1],
                }
            }
            fn update(&mut self, mut x: usize, delta: i64) {
                while x <= self.n {
                    self.c[x] += delta;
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

        let n = nums.len();
        let mut tree = Fenwick::new(2 * n + 1);
        let mut s = n + 1;
        tree.update(s, 1);
        let mut ans = 0i64;
        for x in nums {
            if x == target {
                s += 1;
            } else {
                s -= 1;
            }
            ans += tree.query(s - 1);
            tree.update(s, 1);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3739](https://leetcode.cn/problems/count-subarrays-with-majority-element-ii/description/) · [LeetCode #3739](https://leetcode.com/problems/count-subarrays-with-majority-element-ii/description/)。
