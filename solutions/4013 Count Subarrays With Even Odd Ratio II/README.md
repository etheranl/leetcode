# [4013. 按奇偶比统计子数组 II (Count Subarrays With Even Odd Ratio II)](https://leetcode.cn/problems/count-subarrays-with-even-odd-ratio-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`分治`、`前缀和`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-even-odd-ratio-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/description/) | 源码：[JavaScript](./4013%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20II.js) · [Go](./4013%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20II.go) · [Rust](./4013%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，以及两个整数 <code>a</code> 和 <code>b</code>。</p>

<p>对于一个<strong>&nbsp;子数组&nbsp;</strong>，定义：</p>

<ul>
	<li><code>x</code> 表示其中偶数元素的数量。</li>
	<li><code>y</code> 表示其中奇数元素的数量。</li>
</ul>

<p>子数组中偶数与奇数的比例定义为 <code>x / y</code>，其中该比例按照精确的有理数值进行比较。</p>

<p>如果一个子数组满足以下条件，则称其为<strong>&nbsp;有效子数组&nbsp;</strong>：</p>

<ul>
	<li><code>y &gt; 0</code>，并且</li>
	<li><code>x / y &lt;= a / b</code>。</li>
</ul>

<p>返回 <code>nums</code> 中有效子数组的数量。</p>

<p><strong>子数组</strong>&nbsp;是数组中一个连续的&nbsp;<strong>非空</strong>&nbsp;元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,1,2], a = 3, b = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>以下子数组是有效的：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">元素</th>
			<th style="border: 1px solid black;">偶数数量</th>
			<th style="border: 1px solid black;">奇数数量</th>
			<th style="border: 1px solid black;">比例</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[0..0]</code></td>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>0 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[0..1]</code></td>
			<td style="border: 1px solid black;"><code>[1, 2]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>1 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[0..2]</code></td>
			<td style="border: 1px solid black;"><code>[1, 2, 1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>1 / 2</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[0..3]</code></td>
			<td style="border: 1px solid black;"><code>[1, 2, 1, 2]</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>2 / 2</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[1..2]</code></td>
			<td style="border: 1px solid black;"><code>[2, 1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>1 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[2..2]</code></td>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>0 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[2..3]</code></td>
			<td style="border: 1px solid black;"><code>[1, 2]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>1 / 1</code></td>
		</tr>
	</tbody>
</table>

<p>因此，有效子数组的数量为 7。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,1], a = 2, b = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>以下子数组是有效的：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">元素</th>
			<th style="border: 1px solid black;">偶数数量</th>
			<th style="border: 1px solid black;">奇数数量</th>
			<th style="border: 1px solid black;">比例</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[0..2]</code></td>
			<td style="border: 1px solid black;"><code>[2,2,1]</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>2 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[1..2]</code></td>
			<td style="border: 1px solid black;"><code>[2,1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>1 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[2..2]</code></td>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>0 / 1</code></td>
		</tr>
	</tbody>
</table>

<p>因此，有效子数组的数量为 3。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,2], a = 1, b = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>每个子数组中的奇数数量都为 0，因此没有子数组满足条件。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= a, b &lt;= 10<sup>9</sup>​​​​​​​</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 树状数组

> **思考**
>
> 上一问的双重枚举在 $n=10^5$ 时不可用。原条件 $y>0$ 且 $\frac{x}{y}\le\frac{a}{b}$ 在 $b>0$ 时可改写为 $a y-b x\ge 0$；全为偶数的子数组会使该式为负，因而两种限制可以合并。
>
> 把奇数记为 $+a$、偶数记为 $-b$ 后，问题变成统计元素和 $\ge 0$ 的非空子数组，即有多少对前缀和满足 $s[L]\le s[R]$。
>
> 按 $R$ 扫描时，对离散化后的前缀和用树状数组维护左侧出现次数，查询不超过 $s[R]$ 的个数再插入当前值。

对于一个子数组，设其中偶数元素的个数为 $x$，奇数元素的个数为 $y$。题目要求 $y > 0$ 且 $\frac{x}{y} \le \frac{a}{b}$。由于 $b > 0$, $y > 0$，该不等式等价于 $a \cdot y - b \cdot x \ge 0$。

而当 $y = 0$ 时，由于子数组非空，必然有 $x > 0$，此时 $a \cdot y - b \cdot x = -b \cdot x < 0$，上述不等式不成立。因此，题目中的两个条件可以合并为 $a \cdot y - b \cdot x \ge 0$。

我们把 $\textit{nums}$ 中的奇数视作 $a$，偶数视作 $-b$，得到数组 $\textit{arr}$，那么原问题等价于：统计 $\textit{arr}$ 中有多少个元素和 $\ge 0$ 的非空连续子数组。

设 $\textit{arr}$ 的前缀和数组为 $s$，则子数组 $[L, R - 1]$ 的元素和等于 $s[R] - s[L]$，问题进一步转化为：有多少个下标对 $(L, R)$ 满足 $0 \le L < R \le n$ 且 $s[R] - s[L] \ge 0$，即 $s[L] \le s[R]$？

我们枚举 $R$，需要快速统计 $R$ 左边满足 $s[L] \le s[R]$ 的 $L$ 的个数。这可以用树状数组来维护：先对 $s$ 中的所有值进行离散化（排序去重），然后从左到右遍历 $s$。对于每个值 $v = s[R]$，我们在树状数组中查询已经插入且不大于 $v$ 的元素个数，将其累加到答案中，然后把 $v$ 插入树状数组。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Binary Indexed Tree

> **Thinking**
>
> The quadratic enumeration of the previous problem does not survive $n=10^5$. The condition $y>0$ and $\frac{x}{y}\le\frac{a}{b}$ rewrites as $ay-bx\ge 0$ when $b>0$; an all-even subarray makes the same expression negative, so both constraints merge.
>
> Mapping odds to $+a$ and evens to $-b$, we count nonempty subarrays whose sum is at least $0$, i.e. prefix pairs with $s[L]\le s[R]$.
>
> Scanning $R$, a Fenwick tree on the compressed prefix values stores how many earlier $s[L]$ have appeared, we query those $\le s[R]$, then insert the current value.

For a subarray, let $x$ be the number of even elements and $y$ be the number of odd elements. The problem requires $y > 0$ and $\frac{x}{y} \le \frac{a}{b}$. Since $b > 0$ and $y > 0$, the inequality is equivalent to $a \cdot y - b \cdot x \ge 0$.

When $y = 0$, since the subarray is non-empty, we must have $x > 0$. In this case, $a \cdot y - b \cdot x = -b \cdot x < 0$, so the inequality does not hold. Therefore, the two conditions in the problem can be merged into a single one: $a \cdot y - b \cdot x \ge 0$.

We treat the odd numbers in $\textit{nums}$ as $a$ and the even numbers as $-b$, resulting in an array $\textit{arr}$. The original problem is then equivalent to counting the number of non-empty contiguous subarrays of $\textit{arr}$ whose element sum is at least $0$.

Let $s$ be the prefix sum array of $\textit{arr}$. The element sum of the subarray $[L, R - 1]$ equals $s[R] - s[L]$, so the problem is further transformed into: how many index pairs $(L, R)$ satisfy $0 \le L < R \le n$ and $s[R] - s[L] \ge 0$, i.e., $s[L] \le s[R]$?

We enumerate $R$ and need to quickly count the number of indices $L$ to the left of $R$ that satisfy $s[L] \le s[R]$. This can be maintained with a Binary Indexed Tree: we first discretize all values in $s$ (sort and deduplicate), then traverse $s$ from left to right. For each value $v = s[R]$, we query the number of inserted elements not greater than $v$ from the Binary Indexed Tree and add it to the answer, then insert $v$ into the tree.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与比值 a, b"]) --> A["奇数映射 +a, 偶数映射 -b 转为前缀和 s"]
    A --> B["将所有前缀和离散化排序并初始化树状数组"]
    B --> C["先插入 s[0] 对应位置计数"]
    C --> D["从左到右扫描右端点前缀和 s[R]"]
    D --> E["树状数组查询 ≤ s[R] 的左端数量累加至 ans"]
    E --> F["将 s[R] 插入树状数组并继续扫描"]
    F --> Z(["返回满足条件的非空子数组数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4013 Count Subarrays With Even Odd Ratio II.js](./4013%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/description/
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
        let sum = 0;
        while(x > 0){
            sum += this.c[x];
            x -= x & -x;
        }
        return sum;
    }
}
/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function countRatioSubarrays(nums, a, b) {
    const n = nums.length;
    const s = new Array(n + 1).fill(0);
    for(let i = 0; i < n; i++){
        s[i + 1] = s[i] + (nums[i] % 2 === 1 ? a : -b);
    }
    const st = [
        ...s
    ].sort((x, y)=>x - y);
    const uniq = [];
    for (const x of st){
        if (uniq.length === 0 || uniq[uniq.length - 1] !== x) {
            uniq.push(x);
        }
    }
    const bit = new BinaryIndexedTree(uniq.length + 1);
    let ans = 0;
    for (const v of s){
        const x = _sortedIndex(uniq, v) + 1;
        ans += bit.query(x);
        bit.update(x, 1);
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
```

### Go

> 源码：[4013 Count Subarrays With Even Odd Ratio II.go](./4013%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/description/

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

func (bit *BinaryIndexedTree) update(x int, delta int) {
	for x <= bit.n {
		bit.c[x] += delta
		x += x & -x
	}
}

func (bit *BinaryIndexedTree) query(x int) int {
	sum := 0
	for x > 0 {
		sum += bit.c[x]
		x -= x & -x
	}
	return sum
}

func countRatioSubarrays(nums []int, a int, b int) int64 {
	n := len(nums)

	s := make([]int64, n+1)

	for i, x := range nums {
		if x%2 == 1 {
			s[i+1] = s[i] + int64(a)
		} else {
			s[i+1] = s[i] - int64(b)
		}
	}

	st := append([]int64{}, s...)
	sort.Slice(st, func(i, j int) bool {
		return st[i] < st[j]
	})

	uniq := make([]int64, 0, len(st))
	for _, x := range st {
		if len(uniq) == 0 || uniq[len(uniq)-1] != x {
			uniq = append(uniq, x)
		}
	}

	bit := NewBinaryIndexedTree(len(uniq) + 1)

	var ans int64

	for _, v := range s {
		x := sort.Search(len(uniq), func(i int) bool {
			return uniq[i] >= v
		}) + 1

		ans += int64(bit.query(x))
		bit.update(x, 1)
	}

	return ans
}
```

### Rust

> 源码：[4013 Count Subarrays With Even Odd Ratio II.rs](./4013%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/description/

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

impl Solution {
    pub fn count_ratio_subarrays(nums: Vec<i32>, a: i32, b: i32) -> i64 {
        let n = nums.len();

        let mut s = vec![0i64; n + 1];

        for i in 0..n {
            s[i + 1] = s[i]
                + if nums[i] % 2 == 1 {
                    a as i64
                } else {
                    -(b as i64)
                };
        }

        let mut st = s.clone();
        st.sort_unstable();
        st.dedup();

        let mut bit = BinaryIndexedTree::new(st.len() + 1);

        let mut ans = 0i64;

        for v in s {
            let x = match st.binary_search(&v) {
                Ok(i) => i,
                Err(i) => i,
            } + 1;

            ans += bit.query(x) as i64;
            bit.update(x, 1);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4013](https://leetcode.cn/problems/count-subarrays-with-even-odd-ratio-ii/description/) · [LeetCode #4013](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/description/)。
