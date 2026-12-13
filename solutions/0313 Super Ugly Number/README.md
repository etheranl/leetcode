# [313. 超级丑数 (Super Ugly Number)](https://leetcode.cn/problems/super-ugly-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/super-ugly-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/super-ugly-number/description/) | 源码：[JavaScript](./313%20Super%20Ugly%20Number.js) · [Go](./313%20Super%20Ugly%20Number.go) · [Rust](./313%20Super%20Ugly%20Number.rs)

## 题目描述

<p><strong>超级丑数</strong> 是一个正整数，并满足其所有质因数都出现在质数数组 <code>primes</code> 中。</p>

<p>给你一个整数 <code>n</code> 和一个整数数组 <code>primes</code> ，返回第 <code>n</code> 个 <strong>超级丑数</strong> 。</p>

<p>题目数据保证第 <code>n</code> 个 <strong>超级丑数</strong> 在 <strong>32-bit</strong> 带符号整数范围内。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 12, <code>primes</code> = <code>[2,7,13,19]</code>
<strong>输出：</strong>32 
<strong>解释：</strong>给定长度为 4 的质数数组 primes = [2,7,13,19]，前 12 个超级丑数序列为：[1,2,4,7,8,13,14,16,19,26,28,32] 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1, primes = [2,3,5]
<strong>输出：</strong>1
<strong>解释：</strong>1 不含质因数，因此它的所有质因数都在质数数组 primes = [2,3,5] 中。
</pre>

&nbsp;

<div class="top-view__1vxA">
<div class="original__bRMd">
<div>
<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= primes.length &lt;= 100</code></li>
	<li><code>2 &lt;= primes[i] &lt;= 1000</code></li>
	<li>题目数据<strong> 保证</strong> <code>primes[i]</code> 是一个质数</li>
	<li><code>primes</code> 中的所有值都 <strong>互不相同</strong> ，且按 <strong>递增顺序</strong> 排列</li>
</ul>
</div>
</div>
</div>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> 超级丑数只含给定质因子。若从小到大枚举正整数并试除，当 $n$ 很大时线性扫描过慢。
>
> 从 $1$ 出发，每次弹出堆顶 $x$，再把 $x\times p$ 压回（防止溢出）。遇 $x$ 能被当前 $p$ 整除则停止后续质数，相当于欧拉筛去重。弹出 $n$ 次即为第 $n$ 个。

我们用一个优先队列（小根堆）维护所有可能的超级丑数，初始时将 $1$ 放入队列中。

每次从队列中取出最小的超级丑数 $x$，将 $x$ 乘以数组 `primes` 中的每个数，将乘积放入队列中，然后重复上述操作 $n$ 次即可得到第 $n$ 个超级丑数。

由于题目保证第 $n$ 个超级丑数在 $32$ 位带符号整数范围内，因此，我们将乘积放入队列之前，可以先判断乘积是否超过 $2^{31} - 1$，如果超过，则不需要将乘积放入队列中。另外，可以使用欧拉筛优化。

时间复杂度 $O(nm \log (nm))$，空间复杂度 $O(nm)$。其中 $m$ 和 $n$ 分别为数组 $\textit{primes}$ 的长度和给定的整数 $n$。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min Heap)

> **Thinking**
>
> A super ugly number uses only the given primes. Trial-dividing every integer is too slow for large $n$.
>
> Start from $1$, pop the heap minimum $x$, and push $x\times p$ when it does not overflow. If $x$ is divisible by the current prime, skip later primes (Euler-sieve style). The $n$-th pop is the answer.

We use a priority queue (min heap) to maintain all possible super ugly numbers, initially putting $1$ into the queue.

Each time we take the smallest super ugly number $x$ from the queue, multiply $x$ by each number in the array `primes`, and put the product into the queue. Repeat the above operation $n$ times to get the $n$th super ugly number.

Since the problem guarantees that the $n$th super ugly number is within the range of a 32-bit signed integer, before we put the product into the queue, we can first check whether the product exceeds $2^{31} - 1$. If it does, there is no need to put the product into the queue. In addition, the Euler sieve can be used for optimization.

The time complexity is $O(nm \log (nm))$, and the space complexity is $O(nm)$, where $m$ and $n$ are the length of the array $\textit{primes}$ and the given integer $n$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与质数列表 primes"]) --> A["初始化 ugly = [1] 及各质数指针数组 idx = [0...]"]
    A --> B{"ugly.length 小于 n?"}
    B -->|"否"| Z(["返回 ugly[n-1]"])
    B -->|"是"| C["计算所有候选 ugly[idx[i]] × primes[i] 的最小值 next"]
    C --> D["将 next 追加到 ugly 末尾"]
    D --> E["所有乘积等于 next 的指针 idx[i]++ 去重"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[313 Super Ugly Number.js](./313%20Super%20Ugly%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/super-ugly-number/description/
 */

/**
 * @param {number} n
 * @param {number[]} primes
 * @return {number}
 */
var nthSuperUglyNumber = function (n, primes) {
  const ugly = [1], idx = new Array(primes.length).fill(0);
  while (ugly.length < n) {
    let next = Infinity;
    for (let i = 0; i < primes.length; i++) next = Math.min(next, ugly[idx[i]] * primes[i]);
    ugly.push(next);
    for (let i = 0; i < primes.length; i++) if (ugly[idx[i]] * primes[i] === next) idx[i]++;
  }
  return ugly[n - 1];
};
```

### Go

> 源码：[313 Super Ugly Number.go](./313%20Super%20Ugly%20Number.go)

```go
// @desc see:https://leetcode.com/problems/super-ugly-number/description/

func nthSuperUglyNumber(n int, primes []int) (x int) {
	q := hp{[]int{1}}
	for n > 0 {
		n--
		x = heap.Pop(&q).(int)
		for _, k := range primes {
			if x <= math.MaxInt32/k {
				heap.Push(&q, k*x)
			}
			if x%k == 0 {
				break
			}
		}
	}
	return
}

type hp struct{ sort.IntSlice }

func (h *hp) Push(v any) { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
```

### Rust

> 源码：[313 Super Ugly Number.rs](./313%20Super%20Ugly%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/super-ugly-number/description/

impl Solution {
    pub fn nth_super_ugly_number(n: i32, primes: Vec<i32>) -> i32 {
        let n = n as _;
        let mut cache = Vec::with_capacity(n);
        let mut indices = vec![0; primes.len()];
        let mut prev = 1;

        cache.push(1);

        while cache.len() != n {
            let mut v = i32::MAX;

            for (index, &prime) in indices.iter_mut().zip(&primes) {
                let new_value = cache[*index] * prime;

                if new_value == prev {
                    *index += 1;

                    v = v.min(cache[*index] * prime);
                } else {
                    v = v.min(new_value);
                }
            }

            cache.push(v);
            prev = v;
        }

        prev
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #313](https://leetcode.cn/problems/super-ugly-number/description/) · [LeetCode #313](https://leetcode.com/problems/super-ugly-number/description/)。
