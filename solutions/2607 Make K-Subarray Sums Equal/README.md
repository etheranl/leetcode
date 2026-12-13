# [2607. 使子数组元素和相等 (Make K-Subarray Sums Equal)](https://leetcode.cn/problems/make-k-subarray-sums-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`数论`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/make-k-subarray-sums-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-k-subarray-sums-equal/description/) | 源码：[JavaScript](./2607%20Make%20K-Subarray%20Sums%20Equal.js) · [Go](./2607%20Make%20K-Subarray%20Sums%20Equal.go) · [Rust](./2607%20Make%20K-Subarray%20Sums%20Equal.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>arr</code> 和一个整数 <code>k</code> 。数组 <code>arr</code> 是一个循环数组。换句话说，数组中的最后一个元素的下一个元素是数组中的第一个元素，数组中第一个元素的前一个元素是数组中的最后一个元素。</p>

<p>你可以执行下述运算任意次：</p>

<ul>
	<li>选中 <code>arr</code> 中任意一个元素，并使其值加上 <code>1</code> 或减去 <code>1</code> 。</li>
</ul>

<p>执行运算使每个长度为 <code>k</code> 的 <strong>子数组</strong> 的元素总和都相等，返回所需要的最少运算次数。</p>

<p><strong>子数组</strong> 是数组的一个连续部分。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [1,4,1,3], k = 2
<strong>输出：</strong>1
<strong>解释：</strong>在下标为 1 的元素那里执行一次运算，使其等于 3 。
执行运算后，数组变为 [1,3,1,3] 。
- 0 处起始的子数组为 [1, 3] ，元素总和为 4 
- 1 处起始的子数组为 [3, 1] ，元素总和为 4 
- 2 处起始的子数组为 [1, 3] ，元素总和为 4 
- 3 处起始的子数组为 [3, 1] ，元素总和为 4 
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [2,5,5,7], k = 3
<strong>输出：</strong>5
<strong>解释：</strong>在下标为 0 的元素那里执行三次运算，使其等于 5 。在下标为 3 的元素那里执行两次运算，使其等于 5 。
执行运算后，数组变为 [5,5,5,5] 。
- 0 处起始的子数组为 [5, 5, 5] ，元素总和为 15
- 1 处起始的子数组为 [5, 5, 5] ，元素总和为 15
- 2 处起始的子数组为 [5, 5, 5] ，元素总和为 15
- 3 处起始的子数组为 [5, 5, 5] ，元素总和为 15
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= arr.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= arr[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学（裴蜀定理） + 中位数贪心

> **思考**
>
> 相邻长度为 $k$ 的子数组和相等，化简后得到 $\textit{arr}_i=\textit{arr}_{i+k}$。数组又是环状的，故间隔 $k$ 与间隔 $n$ 的完全剩余系必须取同一值。
>
> 由裴蜀定理，这些下标按 $\gcd(n,k)$ 分成若干独立链。链内元素须改成同一个数，操作次数为到某目标的绝对差之和，中位数使其最小。
>
> 因此对每个剩余类排序后取中位数，累加偏差。

题目要求每个长度为 $k$ 的子数组的元素总和相等，那么有以下等式成立：

$$
\textit{arr}_i + \textit{arr}_{i + 1} + \cdots + \textit{arr}_{i + k - 1} = \textit{arr}_{i + 1} + \textit{arr}_{i + 2} + \cdots + \textit{arr}_{i + k}
$$

化简得：

$$
\textit{arr}_i = \textit{arr}_{i + k}
$$

也即是说，数组 $\textit{arr}$ 有一个大小为 $k$ 的循环节，而由于数组 $\textit{arr}$ 是一个循环数组，那么数组 $\textit{arr}$ 也有一个长度为 $n$ 的循环节。换句话说，数组 $\textit{arr}$ 上间隔为 $k$，以及间隔为 $n$ 的元素均相等。即有：

$$
\textit{arr}_i = \textit{arr}_{i + k \times x + n \times y}
$$

根据裴蜀定理，有 $a \times x + b \times y = \gcd(a, b)$，因此，有：

$$
\textit{arr}_i = \textit{arr}_{i + k \times x + n \times y} = \textit{arr}_{i + \gcd(k, n)}
$$

因此，数组 $\textit{arr}$ 上的元素可以分为 $\gcd(k, n)$ 组，每组的元素间隔为 $\gcd(k, n)$，且每一组中的所有元素均相等。对于每一组，我们可以将其元素按照大小排序，然后取中位数，即可将该组中的所有元素变为中位数。对于所有组，我们将其中位数之差的绝对值求和，即为答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Equal sums of adjacent windows of length $k$ simplify to $\textit{arr}_i=\textit{arr}_{i+k}$. The array is circular, so residues spaced by $k$ and by $n$ must share one value.
>
> Bézout's identity splits the indices into $\gcd(n,k)$ independent chains. Elements on a chain must become one number; the $L_1$ cost is minimized at the median.
>
> Sort each residue class, take its median, and sum the deviations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入循环数组 arr 与 k"]) --> A["计算步长周期 g = gcd(n, k)"]
    A --> B["按模 g 划分出 g 条独立同余链"]
    B --> C["取出第 i 条链元素并升序排序"]
    C --> D["取中位数 mid 并累加链内元素到 mid 绝对差"]
    D --> E{"已处理完所有 g 条链?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回总最小操作次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2607 Make K-Subarray Sums Equal.js](./2607%20Make%20K-Subarray%20Sums%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-k-subarray-sums-equal/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
function makeSubKSumEqual(arr, k) {
    const n = arr.length;
    const g = gcd(n, k);
    let ans = 0;
    for(let i = 0; i < g; ++i){
        const t = [];
        for(let j = i; j < n; j += g){
            t.push(arr[j]);
        }
        t.sort((a, b)=>a - b);
        const mid = t[t.length >> 1];
        for (const x of t){
            ans += Math.abs(x - mid);
        }
    }
    return ans;
}
function gcd(a, b) {
    if (b === 0) {
        return a;
    }
    return gcd(b, a % b);
}
```

### Go

> 源码：[2607 Make K-Subarray Sums Equal.go](./2607%20Make%20K-Subarray%20Sums%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/make-k-subarray-sums-equal/description/

func makeSubKSumEqual(arr []int, k int) (ans int64) {
	n := len(arr)
	g := gcd(n, k)
	for i := 0; i < g; i++ {
		t := []int{}
		for j := i; j < n; j += g {
			t = append(t, arr[j])
		}
		sort.Ints(t)
		mid := t[len(t)/2]
		for _, x := range t {
			ans += int64(abs(x - mid))
		}
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[2607 Make K-Subarray Sums Equal.rs](./2607%20Make%20K-Subarray%20Sums%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/make-k-subarray-sums-equal/description/

impl Solution {
    pub fn make_sub_k_sum_equal(arr: Vec<i32>, k: i32) -> i64 {
        0i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2607](https://leetcode.cn/problems/make-k-subarray-sums-equal/description/) · [LeetCode #2607](https://leetcode.com/problems/make-k-subarray-sums-equal/description/)。
