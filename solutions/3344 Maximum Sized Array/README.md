# [3344. 最大尺寸数组 (Maximum Sized Array) 🔒](https://leetcode.cn/problems/maximum-sized-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sized-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sized-array/description/) | 源码：[JavaScript](./3344%20Maximum%20Sized%20Array.js) · [Go](./3344%20Maximum%20Sized%20Array.go) · [Rust](./3344%20Maximum%20Sized%20Array.rs)

## 题目描述

<p>给定一个正整数&nbsp;<code>s</code>，令&nbsp;<code>A</code>&nbsp;为一个&nbsp;<code>n × n × n</code>&nbsp;的三维数组，其中每个元素&nbsp;<code>A[i][j][k]</code>&nbsp;定义为：</p>

<ul>
	<li><code>A[i][j][k] = i * (j OR k)</code>，其中&nbsp;<code>0 &lt;= i, j, k &lt; n</code>。</li>
</ul>

<p>返回使数组 <code>A</code> 中所有元素的和不超过 <code>s</code>&nbsp;的 <strong>最大的</strong>&nbsp;<code>n</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = 10</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>n = 2</code><strong>&nbsp;</strong>时数组&nbsp;<code>A</code> 的元素：
    <ul>
    	<li><code>A[0][0][0] = 0 * (0 OR 0) = 0</code></li>
    	<li><code>A[0][0][1] = 0 * (0 OR 1) = 0</code></li>
    	<li><code>A[0][1][0] = 0 * (1 OR 0) = 0</code></li>
    	<li><code>A[0][1][1] = 0 * (1 OR 1) = 0</code></li>
    	<li><code>A[1][0][0] = 1 * (0 OR 0) = 0</code></li>
    	<li><code>A[1][0][1] = 1 * (0 OR 1) = 1</code></li>
    	<li><code>A[1][1][0] = 1 * (1 OR 0) = 1</code></li>
    	<li><code>A[1][1][1] = 1 * (1 OR 1) = 1</code></li>
    </ul>
    </li>
    <li>数组&nbsp;<code>A</code>&nbsp;中元素的总和为 3，没有超过 10，所以&nbsp;<code>n</code>&nbsp;的最大值为 2。</li>

</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = 0</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>n = 1</code><strong>&nbsp;</strong>时数组&nbsp;<code>A</code> 的元素：
    <ul>
    	<li><code>A[0][0][0] = 0 * (0 OR 0) = 0</code></li>
    </ul>
    </li>
    <li>数组&nbsp;<code>A</code>&nbsp;中元素的总和为&nbsp;0，没有超过 0，所以&nbsp;<code>n</code>&nbsp;的最大值为 1。</li>

</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= s &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 二分查找

> **思考**
>
> $f(n)=\sum_{i,j,k<n} (i\cdot(j\lor k))$ 随 $n$ 单调，求最大的 $n$ 使 $f(n)\le s$。 $s \le 10^{15}$，直接三重循环不可行，但可估出 $n$ 不超过约 $1320$。
>
> 将 $i$ 提出后， $f(n)$ 等于 $\big(\sum_{j,k<n}(j\lor k)\big)\cdot n(n-1)/2$ 的同类形式。预处理 $f[i]=\sum_{x=0}^{i-1}\sum_{y=0}^{i}(x\lor y)$ 的递推前缀即可。
>
> 二分最大 $m$ 使 $f[m-1]\cdot(m-1)\cdot m/2 \le s$。

我们可以粗略估算出 $n$ 的最大值，对于 $j \lor k$，结果的和大致为 $n^2 (n - 1) / 2$，再与 $i \in [0, n)$ 的每个 $i$ 相乘，结果约等于 $(n-1)^5 / 4$，要使得 $(n - 1)^5 / 4 \leq s$，那么 $n \leq 1320$。

因此，我们不妨预处理出 $f[n] = \sum_{i=0}^{n-1} \sum_{j=0}^{i} (i \lor j)$，然后使用二分查找找到最大的 $n$，使得 $f[n-1] \cdot (n-1) \cdot n / 2 \leq s$。

时间复杂度方面，预处理的时间复杂度为 $O(n^2)$，二分查找的时间复杂度为 $O(\log n)$，因此总时间复杂度为 $O(n^2 + \log n)$。空间复杂度为 $O(n)$。

## Solution Explanation (English)

### Solution 1: Preprocessing + Binary Search

> **Thinking**
>
> $f(n)=\sum_{i,j,k<n}(i\cdot(j\lor k))$ grows with $n$; we want the largest $n$ with $f(n)\le s$. Triple loops fail for $s \le 10^{15}$, but $n$ is at most about $1320$.
>
> Factoring out $i$ reduces the sum to a prefix of pairwise ORs. We precompute $f[i]$ by adding $i$ and $2(i\lor j)$ for $j<i$.
>
> Binary search then finds the largest $m$ with $f[m-1]\cdot(m-1)\cdot m/2 \le s$.

We can roughly estimate the maximum value of $n$. For $j \lor k$, the sum of the results is approximately $n^2 (n - 1) / 2$. Multiplying this by each $i \in [0, n)$, the result is approximately $(n-1)^5 / 4$. To ensure $(n - 1)^5 / 4 \leq s$, we have $n \leq 1320$.

Therefore, we can preprocess $f[n] = \sum_{i=0}^{n-1} \sum_{j=0}^{i} (i \lor j)$, and then use binary search to find the largest $n$ such that $f[n-1] \cdot (n-1) \cdot n / 2 \leq s$.

In terms of time complexity, the preprocessing has a time complexity of $O(n^2)$, and the binary search has a time complexity of $O(\log n)$. Therefore, the total time complexity is $O(n^2 + \log n)$. The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入上界 s"]) --> A["预处理一维递推前缀和 f[i] = Σ(j OR k)"]
    A --> B["设定二分范围 l = 1, r = 1330"]
    B --> C["取中点 m，计算三维总和 f[m-1] * (m-1) * m / 2"]
    C --> D{"总和 ≤ s?"}
    D -->|"是"| E["m 可行，令 l = m 尝试更大尺寸"]
    D -->|"否"| F["超出上界，令 r = m - 1"]
    E --> G{"l 小于 r?"}
    F --> G
    G -->|"是"| C
    G -->|"否"| Z(["返回最大合法数组尺寸 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3344 Maximum Sized Array.js](./3344%20Maximum%20Sized%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sized-array/description/
 */

const MX = 1330;
const f = Array(MX).fill(0n);
(()=>{
    f[0] = 0n;
    for(let i = 1; i < MX; i++){
        f[i] = f[i - 1] + BigInt(i);
        for(let j = 0; j < i; j++){
            f[i] += BigInt(2) * BigInt(i | j);
        }
    }
})();
function maxSizedArray(s) {
    let l = 1, r = MX;
    const target = BigInt(s);
    while(l < r){
        const m = l + r + 1 >> 1;
        if (f[m - 1] * BigInt(m - 1) * BigInt(m) / BigInt(2) <= target) {
            l = m;
        } else {
            r = m - 1;
        }
    }
    return l;
}
```

### Go

> 源码：[3344 Maximum Sized Array.go](./3344%20Maximum%20Sized%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sized-array/description/

const MX = 1330

var f [MX]int64

func init() {
	f[0] = 0
	for i := 1; i < MX; i++ {
		f[i] = f[i-1] + int64(i)
		for j := 0; j < i; j++ {
			f[i] += 2 * int64(i|j)
		}
	}
}

func maxSizedArray(s int64) int {
	l, r := 1, MX
	for l < r {
		m := (l + r + 1) >> 1
		if f[m-1]*int64(m-1)*int64(m)/2 <= s {
			l = m
		} else {
			r = m - 1
		}
	}
	return l
}
```

### Rust

> 源码：[3344 Maximum Sized Array.rs](./3344%20Maximum%20Sized%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sized-array/description/

impl Solution {
    pub fn max_sized_array(s: i64) -> i32 {
        const MX: usize = 1330;
        let mut f = vec![0i64; MX];
        for i in 1..MX {
            let mut acc = f[i - 1] + i as i64;
            for j in 0..i {
                acc += 2 * ((i | j) as i64);
            }
            f[i] = acc;
        }

        let mut l = 1usize;
        let mut r = MX;
        while l < r {
            let m = (l + r + 1) >> 1;
            let mm = m as i64;
            if f[m - 1] * (mm - 1) * mm / 2 <= s {
                l = m;
            } else {
                r = m - 1;
            }
        }
        l as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3344](https://leetcode.cn/problems/maximum-sized-array/description/) · [LeetCode #3344](https://leetcode.com/problems/maximum-sized-array/description/)。
