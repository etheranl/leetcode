# [3907. 统计具有相反奇偶性的较小元素 (Count Smaller Elements With Opposite Parity) 🔒](https://leetcode.cn/problems/count-smaller-elements-with-opposite-parity/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/count-smaller-elements-with-opposite-parity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-smaller-elements-with-opposite-parity/description/) | 源码：[JavaScript](./3907%20Count%20Smaller%20Elements%20With%20Opposite%20Parity.js) · [Go](./3907%20Count%20Smaller%20Elements%20With%20Opposite%20Parity.go) · [Rust](./3907%20Count%20Smaller%20Elements%20With%20Opposite%20Parity.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组&nbsp;<code>nums</code>。</p>

<p>下标 <code>i</code> 的得分定义为满足以下条件的索引 <code>j</code> 的数量：</p>

<ul>
	<li><code>i &lt; j &lt; n</code></li>
	<li><code>nums[j] &lt; nums[i]</code></li>
	<li><code>nums[i]</code> 和&nbsp;<code>nums[j]</code>&nbsp;有不同的奇偶性（一个是偶数，另一个是奇数）。</li>
</ul>

<p>返回一个长度为 <code>n</code> 的整数数组&nbsp;<code>answer</code>，其中&nbsp;<code>answer[i]</code>&nbsp;是下标&nbsp;<code>i</code>&nbsp;的得分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [5,2,4,1,3]</span></p>

<p><span class="example-io"><b>输出：</b>[2,1,2,0,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于&nbsp;<code>i = 0</code>，元素&nbsp;<code>nums[1] = 2</code> 和&nbsp;<code>nums[2] = 4</code>&nbsp;更小且奇偶性不同。</li>
	<li>对于 <code>i = 1</code>，元素 <code>nums[3] = 1</code>&nbsp;更小且奇偶性不同。</li>
	<li>对于 <code>i = 2</code>，元素 <code>nums[3] = 1</code> 和&nbsp;<code>nums[4] = 3</code> 更小且奇偶性不同。</li>
	<li>剩余下标无有效元素。</li>
</ul>

<p>因此，<code>answer = [2, 1, 2, 0, 0]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,4,1]</span></p>

<p><span class="example-io"><b>输出：</b>[1,1,0]</span></p>

<p><strong>解释：</strong></p>

<p>对于&nbsp;<code>i = 0</code> 和&nbsp;<code>i = 1</code>，元素&nbsp;<code>nums[2] = 1</code>&nbsp;更小且奇偶性不同。因此，<code>answer = [1, 1, 0]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [7]</span></p>

<p><span class="example-io"><b>输出：</b>[0]</span></p>

<p><strong>解释：</strong></p>

<p>没有元素在下标 0 右侧，因此其得分为 0。因此，<code>answer = [0]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：有序列表或树状数组

> **思考**
>
> 对每个位置向右扫描更小且奇偶相反的元素，时间为 $O(n^2)$，在 $n\le 10^5$ 下无法接受。所需信息只依赖「尚未处理、奇偶相反、且数值更小」的个数。
>
> 从右向左扫描时，右侧元素恰好是尚未处理的集合。用两个有序列表分别存放偶数与奇数，对当前值在相反奇偶的列表中做 $\textit{bisect\_left}$，再把自身插入对应列表。
>
> 这样每次查询与插入均为对数时间，整体 $O(n \log n)$。

我们可以使用两个有序列表（或树状数组）分别维护偶数和奇数的元素。对于每个元素，我们查询另一个列表中比它小的元素的数量，并将当前元素添加到对应的列表中。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Ordered List or Binary Indexed Tree

> **Thinking**
>
> Scanning rightward for a smaller opposite-parity value at every index is $O(n^2)$ and fails for $n\le 10^5$. The needed count is exactly how many yet-unseen opposite-parity values are smaller.
>
> Walking right-to-left makes the right side the unseen set. Two sorted lists store evens and odds; $\textit{bisect\_left}$ on the opposite list answers the query, then the current value is inserted into its own list.
>
> Each query and insert is logarithmic, so the total is $O(n \log n)$.

We can use two ordered lists (or Binary Indexed Trees) to separately maintain even and odd elements. For each element, we query the number of smaller elements in the other list, and then add the current element to its corresponding list.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["对数值离散化，分别建立偶数与奇数两棵树状数组 BIT"]
    A --> B["从右向左遍历每个元素 x = nums[i]"]
    B --> C["在相反奇偶 BIT 中查询小于 x 的元素个数记入 ans[i]"]
    C --> D["将 x 自身插入对应奇偶 BIT 中"]
    D --> B
    B -->|"逆序扫描完毕"| Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3907 Count Smaller Elements With Opposite Parity.js](./3907%20Count%20Smaller%20Elements%20With%20Opposite%20Parity.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-smaller-elements-with-opposite-parity/description/
 */

class BIT {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = new Int32Array(n + 1);
    }
    update(x, delta) {
        for(; x <= this.n; x += x & -x)this.c[x] += delta;
    }
    query(x) {
        let s = 0;
        for(; x > 0; x -= x & -x)s += this.c[x];
        return s;
    }
}
function countSmallerOppositeParity(nums) {
    const n = nums.length;
    const sorted = _sortedUniq(_sortBy(nums));
    const m = sorted.length;
    const bits = [
        new BIT(m),
        new BIT(m)
    ];
    const ans = new Array(n);
    for(let i = n - 1; i >= 0; i--){
        const rank = _sortedIndex(sorted, nums[i]) + 1;
        ans[i] = bits[nums[i] & 1 ^ 1].query(rank - 1);
        bits[nums[i] & 1].update(rank, 1);
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
function _sortBy(a, fn) { return a.slice().sort((x, y) => { const vx = fn ? fn(x) : x, vy = fn ? fn(y) : y; return vx < vy ? -1 : vx > vy ? 1 : 0; }); }
function _sortedUniq(a) { return a.filter((v, i) => i === 0 || v !== a[i - 1]); }
```

### Go

> 源码：[3907 Count Smaller Elements With Opposite Parity.go](./3907%20Count%20Smaller%20Elements%20With%20Opposite%20Parity.go)

```go
// @desc see:https://leetcode.com/problems/count-smaller-elements-with-opposite-parity/description/

type BIT struct {
	n int
	c []int
}

func newBIT(n int) *BIT {
	return &BIT{n: n, c: make([]int, n+1)}
}

func (b *BIT) update(x, delta int) {
	for ; x <= b.n; x += x & -x {
		b.c[x] += delta
	}
}

func (b *BIT) query(x int) int {
	s := 0
	for ; x > 0; x -= x & -x {
		s += b.c[x]
	}
	return s
}

func countSmallerOppositeParity(nums []int) []int {
	n := len(nums)
	sorted := make([]int, n)
	copy(sorted, nums)
	sort.Ints(sorted)

	m := 0
	if n > 0 {
		m = 1
		for i := 1; i < n; i++ {
			if sorted[i] != sorted[i-1] {
				sorted[m] = sorted[i]
				m++
			}
		}
		sorted = sorted[:m]
	}

	bits := []*BIT{newBIT(m), newBIT(m)}
	ans := make([]int, n)

	for i := n - 1; i >= 0; i-- {
		x := sort.SearchInts(sorted, nums[i]) + 1
		ans[i] = bits[nums[i]&1^1].query(x - 1)
		bits[nums[i]&1].update(x, 1)
	}
	return ans
}
```

### Rust

> 源码：[3907 Count Smaller Elements With Opposite Parity.rs](./3907%20Count%20Smaller%20Elements%20With%20Opposite%20Parity.rs)

```rust
// @desc see:https://leetcode.com/problems/count-smaller-elements-with-opposite-parity/description/

impl Solution {
    pub fn count_smaller_opposite_parity(nums: Vec<i32>) -> Vec<i32> {
        fn update(bit: &mut [i32], mut x: usize, delta: i32) {
            while x < bit.len() {
                bit[x] += delta;
                x += x & x.wrapping_neg();
            }
        }

        fn query(bit: &[i32], mut x: usize) -> i32 {
            let mut s = 0;
            while x > 0 {
                s += bit[x];
                x -= x & x.wrapping_neg();
            }
            s
        }

        let n = nums.len();
        let mut sorted = nums.clone();
        sorted.sort_unstable();
        sorted.dedup();

        let m = sorted.len();
        let mut bits = [vec![0; m + 1], vec![0; m + 1]];
        let mut ans = vec![0; n];

        for i in (0..n).rev() {
            let x = sorted.binary_search(&nums[i]).unwrap() + 1;
            let parity = (nums[i] & 1) as usize;
            ans[i] = query(&bits[parity ^ 1], x - 1);
            update(&mut bits[parity], x, 1);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3907](https://leetcode.cn/problems/count-smaller-elements-with-opposite-parity/description/) · [LeetCode #3907](https://leetcode.com/problems/count-smaller-elements-with-opposite-parity/description/)。
