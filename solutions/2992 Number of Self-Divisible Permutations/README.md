# [2992. 自整除排列的数量 (Number of Self-Divisible Permutations) 🔒](https://leetcode.cn/problems/number-of-self-divisible-permutations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`动态规划`、`回溯`、`位掩码`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-self-divisible-permutations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-self-divisible-permutations/description/) | 源码：[JavaScript](./2992%20Number%20of%20Self-Divisible%20Permutations.js) · [Go](./2992%20Number%20of%20Self-Divisible%20Permutations.go) · [Rust](./2992%20Number%20of%20Self-Divisible%20Permutations.rs)

## 题目描述

<p>给定一个整数 <code>n</code>，返回 <strong>下标从 1 开始</strong> 的数组 <code>nums = [1, 2, ..., n]</code>的 <strong>可能的排列数量</strong>，使其满足 <strong>自整除</strong> 条件。</p>

<p>如果对于每个 <code>1 &lt;= i &lt;= n</code>，满足 <code><span data-keyword="gcd-function">gcd</span>(a[i], i) == 1</code>，数组 <code>nums</code> 就是 <strong>自整除</strong> 的。</p>

<p>数组的 <strong>排列</strong>&nbsp;是对数组元素的重新排序，例如，下面是数组 <code>[1, 2, 3]</code>&nbsp;的所有排列：</p>

<ul>
	<li><code>[1, 2, 3]</code></li>
	<li><code>[1, 3, 2]</code></li>
	<li><code>[2, 1, 3]</code></li>
	<li><code>[2, 3, 1]</code></li>
	<li><code>[3, 1, 2]</code></li>
	<li><code>[3, 2, 1]</code></li>
</ul>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>n = 1
<b>输出：</b>1
<b>解释：</b>数组 [1] 只有一个排列，它是自整除的。
</pre>

<p><b>示例 2：</b></p>

<pre>
<b>输入：</b>n = 2
<b>输出：1</b>
<b>解释：</b>数组 [1,2] 有 2 个排列，但只有其中一个是自整除的：
nums = [1,2]：这不是自整除的，因为 gcd(nums[2], 2) != 1。
nums = [2,1]：这是自整除的，因为 gcd(nums[1], 1) == 1 并且 gcd(nums[2], 2) == 1。
</pre>

<p><b>示例 3：</b></p>

<pre>
<b>输入：</b>n = 3
<b>输出：</b>3
<b>解释：</b>数组 [1,2,3] 有 3 个自整除的排列：[1,2,3]、[2,1,3]、[3,2,1]。
其他 3 个排列不能满足自整除条件。因此答案是 3。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= n &lt;= 12</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 记忆化搜索

> **思考**
>
> 排列满足 $\gcd(i, \textit{perm}_i)=1$。 $n$ 很小，可用二进制 $\textit{mask}$ 记录已用数字。 $\textit{dfs}(\textit{mask})$ 的下一个位置是 $\textit{bit\_count}+1$，枚举未用且与位置互质的 $j$。
>
> 记忆化状态 $2^n$，每位再乘 $n$，可接受。

我们可以用一个二进制数 $\textit{mask}$ 来表示当前排列的状态，其中第 $i$ 位为 $1$ 表示数字 $i$ 已经被使用，为 $0$ 表示数字 $i$ 还未被使用。

那么，我们设计一个函数 $\textit{dfs}(\textit{mask})$，表示从当前排列的状态 $\textit{mask}$ 开始，能够构造出的满足题目要求的排列的数量。答案即为 $\textit{dfs}(0)$。

我们可以用记忆化搜索的方法来计算 $\textit{dfs}(\textit{mask})$ 的值。

在计算 $\textit{dfs}(\textit{mask})$ 的过程中，我们用 $i$ 表示当前要加入排列的是第几个数字，如果 $i \gt n$，说明排列已经构造完毕，我们可以返回 $1$。

否则，我们枚举当前排列中还未被使用的数字 $j$，如果 $i$ 和 $j$ 满足题目要求，那么我们就可以将 $j$ 加入排列中，此时状态变为 $\textit{mask} \mid 2^j$，其中 $|$ 表示按位或运算。由于 $j$ 已经被使用，因此我们需要递归计算 $\textit{dfs}(\textit{mask} \mid 2^j)$ 的值，并将其累加到 $\textit{dfs}(\textit{mask})$ 上。

最终，我们可以得到 $\textit{dfs}(0)$ 的值，即为答案。

时间复杂度 $O(n 2^n)$，空间复杂度 $O(2^n)$。其中 $n$ 为排列的长度。

## Solution Explanation (English)

### Solution 1: State Compression + Memoization Search

> **Thinking**
>
> A permutation must satisfy $\gcd(i, \textit{perm}_i)=1$. $n$ is tiny, so a bit mask records used values. $\textit{dfs}(\textit{mask})$ fills position $\textit{bit\_count}+1$ with an unused $j$ coprime to that position.
>
> $2^n$ states times $n$ choices fit.

We can use a binary number $\textit{mask}$ to represent the current permutation state, where the $i$-th bit is $1$ indicates that the number $i$ has been used, and $0$ indicates that the number $i$ has not been used yet.

Then, we design a function $\textit{dfs}(\textit{mask})$, which represents the number of permutations that can be constructed from the current permutation state $\textit{mask}$ and meet the requirements of the problem. The answer is $\textit{dfs}(0)$.

We can use the method of memoization search to calculate the value of $\textit{dfs}(\textit{mask})$.

In the process of calculating $\textit{dfs}(\textit{mask})$, we use $i$ to indicate which number is to be added to the permutation. If $i \gt n$, it means that the permutation has been constructed, and we can return $1$.

Otherwise, we enumerate the numbers $j$ that have not been used in the current permutation. If $i$ and $j$ meet the requirements of the problem, then we can add $j$ to the permutation. At this time, the state becomes $\textit{mask} \mid 2^j$, where $|$ represents bitwise OR operation. Since $j$ has been used, we need to recursively calculate the value of $\textit{dfs}(\textit{mask} \mid 2^j)$ and add it to $\textit{dfs}(\textit{mask})$.

Finally, we can get the value of $\textit{dfs}(0)$, which is the answer.

The time complexity is $O(n 2^n)$, and the space complexity is $O(2^n)$, where $n$ is the length of the permutation.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["初始化记忆化数组 f，调用 dfs(0)"]
    A --> B["计算当前位置 i = bitCount(mask) + 1"]
    B --> C{"i 大于 n?"}
    C -->|"是"| D(["返回 1"])
    C -->|"否"| E["枚举未用数字 j∈[1,n] 且 gcd(i,j)=1，累加 dfs(mask 或 2^j)"]
    E --> F(["记忆并返回 f[mask]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2992 Number of Self-Divisible Permutations.js](./2992%20Number%20of%20Self-Divisible%20Permutations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-self-divisible-permutations/description/
 */

function selfDivisiblePermutationCount(n) {
    const f = Array(1 << n + 1).fill(-1);
    const dfs = (mask)=>{
        if (f[mask] !== -1) {
            return f[mask];
        }
        const i = bitCount(mask) + 1;
        if (i > n) {
            return 1;
        }
        f[mask] = 0;
        for(let j = 1; j <= n; ++j){
            if ((mask >> j & 1) === 0 && gcd(i, j) === 1) {
                f[mask] += dfs(mask | 1 << j);
            }
        }
        return f[mask];
    };
    return dfs(0);
}
function gcd(a, b) {
    while(b !== 0){
        const t = a % b;
        a = b;
        b = t;
    }
    return a;
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[2992 Number of Self-Divisible Permutations.go](./2992%20Number%20of%20Self-Divisible%20Permutations.go)

```go
// @desc see:https://leetcode.com/problems/number-of-self-divisible-permutations/description/

func selfDivisiblePermutationCount(n int) int {
	f := make([]int, 1<<(n+1))
	for i := range f {
		f[i] = -1
	}
	var dfs func(int) int
	dfs = func(mask int) int {
		if f[mask] != -1 {
			return f[mask]
		}
		i := bits.OnesCount(uint(mask)) + 1
		if i > n {
			return 1
		}
		f[mask] = 0
		for j := 1; j <= n; j++ {
			if mask>>j&1 == 0 && gcd(i, j) == 1 {
				f[mask] += dfs(mask | 1<<j)
			}
		}
		return f[mask]
	}
	return dfs(0)
}

func gcd(a, b int) int {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}
```

### Rust

> 源码：[2992 Number of Self-Divisible Permutations.rs](./2992%20Number%20of%20Self-Divisible%20Permutations.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-self-divisible-permutations/description/

impl Solution {
    pub fn self_divisible_permutation_count(n: i32) -> i32 {
        fn gcd(mut a: usize, mut b: usize) -> usize {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        let n = n as usize;
        let mut f = vec![0i32; 1usize << n];
        f[(1usize << n) - 1] = 1;
        for mask in (0usize..((1usize << n) - 1)).rev() {
            let i = mask.count_ones() as usize + 1;
            let mut sum = 0;
            for j in 0..n {
                if (mask >> j) & 1 == 0 && gcd(i, j + 1) == 1 {
                    sum += f[mask | (1 << j)];
                }
            }
            f[mask] = sum;
        }
        f[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2992](https://leetcode.cn/problems/number-of-self-divisible-permutations/description/) · [LeetCode #2992](https://leetcode.com/problems/number-of-self-divisible-permutations/description/)。
