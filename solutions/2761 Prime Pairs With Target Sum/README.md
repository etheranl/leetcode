# [2761. 和等于目标值的质数对 (Prime Pairs With Target Sum)](https://leetcode.cn/problems/prime-pairs-with-target-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`枚举`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/prime-pairs-with-target-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/prime-pairs-with-target-sum/description/) | 源码：[JavaScript](./2761%20Prime%20Pairs%20With%20Target%20Sum.js) · [Go](./2761%20Prime%20Pairs%20With%20Target%20Sum.go) · [Rust](./2761%20Prime%20Pairs%20With%20Target%20Sum.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 。如果两个整数 <code>x</code> 和 <code>y</code> 满足下述条件，则认为二者形成一个质数对：</p>

<ul>
	<li><code>1 &lt;= x &lt;= y &lt;= n</code></li>
	<li><code>x + y == n</code></li>
	<li><code>x</code> 和 <code>y</code> 都是质数</li>
</ul>

<p>请你以二维有序列表的形式返回符合题目要求的所有 <code>[x<sub>i</sub>, y<sub>i</sub>]</code> ，列表需要按 <code>x<sub>i</sub></code> 的 <strong>非递减顺序</strong> 排序。如果不存在符合要求的质数对，则返回一个空数组。</p>

<p><strong>注意：</strong>质数是大于 <code>1</code> 的自然数，并且只有两个因子，即它本身和 <code>1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 10
<strong>输出：</strong>[[3,7],[5,5]]
<strong>解释：</strong>在这个例子中，存在满足条件的两个质数对。 
这两个质数对分别是 [3,7] 和 [5,5]，按照题面描述中的方式排序后返回。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 2
<strong>输出：</strong>[]
<strong>解释：</strong>可以证明不存在和为 2 的质数对，所以返回一个空数组。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 枚举

> **思考**
>
> 找出所有 $x+y=n$ 且两者皆质、 $x\le y$ 的数对。对每个 $x$ 试除判断质数，在 $n\le 10^6$ 时偏慢。
>
> 先用埃氏筛标记 $[2,n)$ 中的质数，再枚举 $x\in[2,n/2]$，若 $x$ 与 $n-x$ 都为质则输出。

我们先预处理出 $n$ 范围内的所有质数，记录在数组 $\textit{primes}$ 中，其中 $\textit{primes}[i]$ 为 `true` 表示 $i$ 是一个质数。

接下来，我们在 $[2, \frac{n}{2}]$ 的范围内枚举 $x$，那么 $y = n - x$，如果 $\textit{primes}[x]$ 和 $\textit{primes}[y]$ 均为 `true`，那么 $(x, y)$ 是一个质数对，添加到答案中。

枚举结束后，返回答案即可。

时间复杂度 $O(n \log \log n)$，空间复杂度 $O(n)$。其中 $n$ 是题目给定的数字。

## Solution Explanation (English)

### Solution 1: Preprocessing + Enumeration

> **Thinking**
>
> Find pairs of primes $x\le y$ with $x+y=n$. Trial division for every $x$ is slow at $n\le 10^6$.
>
> Sieve primality on $[2,n)$, then enumerate $x\in[2,n/2]$ and emit the pair when both $x$ and $n-x$ are prime.

First, we pre-process all the prime numbers within the range of $n$, and record them in the array $\textit{primes}$, where $\textit{primes}[i]$ is `true` if $i$ is a prime number.

Next, we enumerate $x$ in the range of $[2, \frac{n}{2}]$. In this case, $y = n - x$. If both $\textit{primes}[x]$ and $\textit{primes}[y]$ are `true`, then $(x, y)$ is a pair of prime numbers, which is added to the answer.

After the enumeration is complete, we return the answer.

The time complexity is $O(n \log \log n)$, and the space complexity is $O(n)$, where $n$ is the number given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标和 n"]) --> A["用埃氏筛预处理 [2, n) 的质数布尔表 primes"]
    A --> B["枚举较小加数 x = 2..floor(n/2)"]
    B --> C{"primes[x] 且 primes[n - x] 均为真?"}
    C -->|"是"| D["将数对 [x, n - x] 加入结果集 ans"]
    C -->|"否"| E{"x 是否枚举完毕?"}
    D --> E
    E -->|"否"| B
    E -->|"是"| Z(["返回所有质数对 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2761 Prime Pairs With Target Sum.js](./2761%20Prime%20Pairs%20With%20Target%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/prime-pairs-with-target-sum/description/
 */

/**
 * @param {number} n
 * @return {number[][]}
 */
function findPrimePairs(n) {
    const primes = new Array(n).fill(true);
    for(let i = 2; i < n; ++i){
        if (primes[i]) {
            for(let j = i + i; j < n; j += i){
                primes[j] = false;
            }
        }
    }
    const ans = [];
    for(let x = 2; x <= n / 2; ++x){
        const y = n - x;
        if (primes[x] && primes[y]) {
            ans.push([
                x,
                y
            ]);
        }
    }
    return ans;
}
```

### Go

> 源码：[2761 Prime Pairs With Target Sum.go](./2761%20Prime%20Pairs%20With%20Target%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/prime-pairs-with-target-sum/description/

func findPrimePairs(n int) (ans [][]int) {
	primes := make([]bool, n)
	for i := range primes {
		primes[i] = true
	}
	for i := 2; i < n; i++ {
		if primes[i] {
			for j := i + i; j < n; j += i {
				primes[j] = false
			}
		}
	}
	for x := 2; x <= n/2; x++ {
		y := n - x
		if primes[x] && primes[y] {
			ans = append(ans, []int{x, y})
		}
	}
	return
}
```

### Rust

> 源码：[2761 Prime Pairs With Target Sum.rs](./2761%20Prime%20Pairs%20With%20Target%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/prime-pairs-with-target-sum/description/

impl Solution {
    pub fn find_prime_pairs(n: i32) -> Vec<Vec<i32>> {
        let n = n.cast_unsigned() as usize;
        let mut result = Vec::new();

        if n >= 4 {
            let mut is_composites = vec![false; n - 3].into_boxed_slice();

            for step in 2..=n.isqrt() {
                if !is_composites[step - 2] {
                    let mut i = step * step - 2;

                    while let Some(is_composite) = is_composites.get_mut(i) {
                        *is_composite = true;
                        i += step;
                    }
                }
            }

            result.extend(
                (2..)
                    .zip(is_composites[..n / 2 - 1].iter().zip(is_composites.iter().rev()))
                    .filter(|&(_, (&lhs_is_composite, &rhs_is_composite))| !lhs_is_composite && !rhs_is_composite)
                    .map(|(lhs, _)| vec![lhs, n as i32 - lhs]),
            );
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2761](https://leetcode.cn/problems/prime-pairs-with-target-sum/description/) · [LeetCode #2761](https://leetcode.com/problems/prime-pairs-with-target-sum/description/)。
