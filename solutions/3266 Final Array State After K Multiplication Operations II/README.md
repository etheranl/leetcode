# [3266. K 次乘运算后的最终数组 II (Final Array State After K Multiplication Operations II)](https://leetcode.cn/problems/final-array-state-after-k-multiplication-operations-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/final-array-state-after-k-multiplication-operations-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-ii/description/) | 源码：[JavaScript](./3266%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20II.js) · [Go](./3266%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20II.go) · [Rust](./3266%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20II.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，一个整数&nbsp;<code>k</code>&nbsp;&nbsp;和一个整数&nbsp;<code>multiplier</code>&nbsp;。</p>

<p>你需要对 <code>nums</code>&nbsp;执行 <code>k</code>&nbsp;次操作，每次操作中：</p>

<ul>
	<li>找到 <code>nums</code>&nbsp;中的 <strong>最小</strong>&nbsp;值&nbsp;<code>x</code>&nbsp;，如果存在多个最小值，选择最 <strong>前面</strong>&nbsp;的一个。</li>
	<li>将 <code>x</code>&nbsp;替换为&nbsp;<code>x * multiplier</code>&nbsp;。</li>
</ul>

<p><code>k</code>&nbsp;次操作以后，你需要将 <code>nums</code>&nbsp;中每一个数值对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;取余。</p>

<p>请你返回执行完 <code>k</code>&nbsp;次乘运算以及取余运算之后，最终的 <code>nums</code>&nbsp;数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,1,3,5,6], k = 5, multiplier = 2</span></p>

<p><span class="example-io"><b>输出：</b>[8,4,6,5,6]</span></p>

<p><strong>解释：</strong></p>

<table>
	<tbody>
		<tr>
			<th>操作</th>
			<th>结果</th>
		</tr>
		<tr>
			<td>1 次操作后</td>
			<td>[2, 2, 3, 5, 6]</td>
		</tr>
		<tr>
			<td>2 次操作后</td>
			<td>[4, 2, 3, 5, 6]</td>
		</tr>
		<tr>
			<td>3 次操作后</td>
			<td>[4, 4, 3, 5, 6]</td>
		</tr>
		<tr>
			<td>4 次操作后</td>
			<td>[4, 4, 6, 5, 6]</td>
		</tr>
		<tr>
			<td>5 次操作后</td>
			<td>[8, 4, 6, 5, 6]</td>
		</tr>
		<tr>
			<td>取余操作后</td>
			<td>[8, 4, 6, 5, 6]</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [100000,2000], k = 2, multiplier = 1000000</span></p>

<p><span class="example-io"><b>输出：</b>[999999307,999999993]</span></p>

<p><strong>解释：</strong></p>

<table>
	<tbody>
		<tr>
			<th>操作</th>
			<th>结果</th>
		</tr>
		<tr>
			<td>1 次操作后</td>
			<td>[100000, 2000000000]</td>
		</tr>
		<tr>
			<td>2 次操作后</td>
			<td>[100000000000, 2000000000]</td>
		</tr>
		<tr>
			<td>取余操作后</td>
			<td>[999999307, 999999993]</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= multiplier &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）+ 模拟

> **思考**
>
> 规则与 I 相同，但 $k\le 10^9$，不能逐次模拟。注意到一旦所有值都不小于原数组最大值 $m$，之后每次都是「当前最小变为新的最大」，每 $n$ 次恰好每人一轮。
>
> 先用堆把仍小于 $m$ 的元素乘到 $\ge m$ 或用尽 $k$。剩余次数按 $k//n$ 与 $k\% n$ 分配，快速幂写入并取模。 $\textit{multiplier}=1$ 时直接返回。

我们记数组 $\textit{nums}$ 的长度为 $n$，最大值为 $m$。

我们首先通过利用优先队列（小根堆），模拟操作，直到完成 $k$ 次操作或者堆中所有元素都大于等于 $m$。

此时，数组所有元素值都小于 $m \times \textit{multiplier}$，由于 $1 \leq m \leq 10^9$ 且 $1 \leq \textit{multiplier} \leq 10^6$，所以 $m \times \textit{multiplier} \leq 10^{15}$，是在 $64$ 位整数范围内的。

接下来，我们的每一次操作，都会将数组中的最小元素变成最大元素，因此在每 $n$ 次连续操作后，数组中的每个元素都恰好执行了一次乘法操作。

因此，我们在模拟过后，剩余 $k$ 次操作，那么数组中最小的 $k \bmod n$ 个元素将会执行 $\lfloor k / n \rfloor + 1$ 次乘法操作，其余的元素将会执行 $\lfloor k / n \rfloor$ 次乘法操作。

最后，我们将数组中的每个元素乘上对应的乘法次数，再取模 $10^9 + 7$ 即可，可以通过快速幂来计算。

时间复杂度 $O(n \log n \log M + n \log k)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $M$ 为数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min-Heap) + Simulation

> **Thinking**
>
> Same rule as I, but $k\le 10^9$, so we cannot simulate each step. Once every value is at least the original maximum $m$, each multiply turns the current min into a new max, and every $n$ operations touch each index once.
>
> A heap multiplies values still below $m$ until they catch up or $k$ runs out. The rest of $k$ is split as $k//n$ and $k\% n$, applied with fast pow and a modulus. If $\textit{multiplier}=1$, return immediately.

Let the length of the array $\textit{nums}$ be $n$, and the maximum value be $m$.

We first use a priority queue (min-heap) to simulate the operations until we complete $k$ operations or all elements in the heap are greater than or equal to $m$.

At this point, all elements in the array are less than $m \times \textit{multiplier}$. Since $1 \leq m \leq 10^9$ and $1 \leq \textit{multiplier} \leq 10^6$, $m \times \textit{multiplier} \leq 10^{15}$, which is within the range of a 64-bit integer.

Next, each operation will turn the smallest element in the array into the largest element. Therefore, after every $n$ consecutive operations, each element in the array will have undergone exactly one multiplication operation.

Thus, after the simulation, for the remaining $k$ operations, the smallest $k \bmod n$ elements in the array will undergo $\lfloor k / n \rfloor + 1$ multiplication operations, while the other elements will undergo $\lfloor k / n \rfloor$ multiplication operations.

Finally, we multiply each element in the array by the corresponding number of multiplication operations and take the result modulo $10^9 + 7$. This can be calculated using fast exponentiation.

The time complexity is $O(n \log n \log M + n \log k)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, k 与 multiplier"]) --> A{"multiplier == 1?"}
    A -->|"是"| B(["无需改变，直接取模返回"])
    A -->|"否"| C["小根堆循环将最小值乘倍率直到均不小于原最大值或 k 耗尽"]
    C --> D["剩余次数均分给所有元素 q = k / n，余数 r = k % n"]
    D --> E["前 r 小元素乘 multiplier^(q+1)，其余乘 multiplier^q (快速幂)"]
    E --> Z(["结果取模 10^9+7 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3266 Final Array State After K Multiplication Operations II.js](./3266%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-ii/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} multiplier
 * @return {number[]}
 */
var getFinalState = function(nums, k, multiplier) {
  const MOD = 1000000007n;
  const n = nums.length;
  const res = nums.slice();
  if (multiplier === 1) return res;

  let mx = nums[0];
  const heap = new Heap((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  for (let i = 0; i < n; i++) {
    if (nums[i] > mx) mx = nums[i];
    heap.push([nums[i], i]);
  }

  while (k > 0 && heap.peek()[0] < mx) {
    const top = heap.pop();
    top[0] *= multiplier;
    heap.push(top);
    k--;
  }

  function modPow(base, exp) {
    let ans = 1n;
    let b = BigInt(base) % MOD;
    let e = BigInt(exp);
    while (e > 0n) {
      if ((e & 1n) === 1n) ans = (ans * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1n;
    }
    return ans;
  }

  const q = Math.floor(k / n);
  const rem = k % n;
  const powQ = modPow(multiplier, q);
  const powQ1 = (powQ * BigInt(multiplier)) % MOD;

  for (let i = 0; i < n; i++) {
    const [val, idx] = heap.pop();
    const factor = i < rem ? powQ1 : powQ;
    res[idx] = Number(((BigInt(val) % MOD) * factor) % MOD);
  }
  return res;
};
```

### Go

> 源码：[3266 Final Array State After K Multiplication Operations II.go](./3266%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20II.go)

```go
// @desc see:https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-ii/description/

func getFinalState(nums []int, k int, multiplier int) []int {
	if multiplier == 1 {
		return nums
	}
	n := len(nums)
	pq := make(hp, n)
	for i, x := range nums {
		pq[i] = pair{x, i}
	}
	heap.Init(&pq)
	m := slices.Max(nums)
	for ; k > 0 && pq[0].x < m; k-- {
		x := pq[0]
		heap.Pop(&pq)
		x.x *= multiplier
		heap.Push(&pq, x)
	}
	const mod int = 1e9 + 7

	for i := range nums {
		p := heap.Pop(&pq).(pair)
		x, j := p.x, p.i
		power := k / n
		if i < k%n {
			power++
		}
		nums[j] = (x % mod) * qpow(multiplier, power, mod) % mod
	}
	return nums
}

func qpow(a, n, mod int) int {
	ans := 1 % mod
	a = a % mod
	for n > 0 {
		if n&1 == 1 {
			ans = (ans * a) % mod
		}
		a = (a * a) % mod
		n >>= 1
	}
	return int(ans)
}

type pair struct{ x, i int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].x < h[j].x || h[i].x == h[j].x && h[i].i < h[j].i }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(x any)        { *h = append(*h, x.(pair)) }
func (h *hp) Pop() (x any)      { a := *h; x = a[len(a)-1]; *h = a[:len(a)-1]; return x }
```

### Rust

> 源码：[3266 Final Array State After K Multiplication Operations II.rs](./3266%20Final%20Array%20State%20After%20K%20Multiplication%20Operations%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-ii/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn get_final_state(mut nums: Vec<i32>, k: i32, multiplier: i32) -> Vec<i32> {
        if multiplier == 1 {
            return nums;
        }
        const MOD: i64 = 1_000_000_007;

        fn mod_pow(mut a: i64, mut e: i64) -> i64 {
            let mut res = 1i64;
            a %= MOD;
            while e > 0 {
                if e & 1 == 1 {
                    res = res * a % MOD;
                }
                a = a * a % MOD;
                e >>= 1;
            }
            res
        }

        let n = nums.len();
        let m = *nums.iter().max().unwrap() as i64;
        let mul = multiplier as i64;
        let mut k = k as usize;

        let mut pq: BinaryHeap<Reverse<(i64, usize)>> = nums
            .iter()
            .enumerate()
            .map(|(i, &x)| Reverse((x as i64, i)))
            .collect();

        while k > 0 && pq.peek().unwrap().0.0 < m {
            let Reverse((x, i)) = pq.pop().unwrap();
            pq.push(Reverse((x * mul, i)));
            k -= 1;
        }

        for i in 0..n {
            let Reverse((x, j)) = pq.pop().unwrap();
            let power = k / n + if i < k % n { 1 } else { 0 };
            nums[j] = ((x % MOD) * mod_pow(mul, power as i64) % MOD) as i32;
        }
        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3266](https://leetcode.cn/problems/final-array-state-after-k-multiplication-operations-ii/description/) · [LeetCode #3266](https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-ii/description/)。
