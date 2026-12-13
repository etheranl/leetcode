# [1262. 可被三整除的最大和 (Greatest Sum Divisible by Three)](https://leetcode.cn/problems/greatest-sum-divisible-by-three/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/greatest-sum-divisible-by-three/description/) · [LeetCode 英文题面](https://leetcode.com/problems/greatest-sum-divisible-by-three/description/) | 源码：[JavaScript](./1262%20Greatest%20Sum%20Divisible%20by%20Three.js) · [Go](./1262%20Greatest%20Sum%20Divisible%20by%20Three.go) · [Rust](./1262%20Greatest%20Sum%20Divisible%20by%20Three.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>，请你找出并返回能被三整除的元素 <strong>最大和</strong>。</p>

<ol>
</ol>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,6,5,1,8]
<strong>输出：</strong>18
<strong>解释：</strong>选出数字 3, 6, 1 和 8，它们的和是 18（可被 3 整除的最大和）。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [4]
<strong>输出：</strong>0
<strong>解释：</strong>4 不能被 3 整除，所以无法选出数字，返回 0。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4,4]
<strong>输出：</strong>12
<strong>解释：</strong>选出数字 1, 3, 4 以及 4，它们的和是 12（可被 3 整除的最大和）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 4 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 要最大子序列和能被 $3$ 整除。 $n \le 4\times 10^4$，不能枚举子集。和模 $3$ 只有三种余数，选或不选当前数只在这三种状态间转移。
>
> $f[i][j]$ 为前 $i$ 个数中模 $3$ 余 $j$ 的最大和。不选则继承，选则从余数 $j-x$ 加上 $x$。答案为 $f[n][0]$。余数把目标约束压成常数个状态。

我们定义 $f[i][j]$ 表示前 $i$ 个数中选取若干个数，使得这若干个数的和模 $3$ 余 $j$ 的最大值。初始时 $f[0][0]=0$，其余为 $-\infty$。

对于 $f[i][j]$，我们可以考虑第 $i$ 个数 $x$ 的状态：

- 如果我们不选 $x$，那么 $f[i][j]=f[i-1][j]$；
- 如果我们选 $x$，那么 $f[i][j]=f[i-1][(j-x \bmod 3 + 3)\bmod 3]+x$。

因此我们可以得到状态转移方程：

$$
f[i][j]=\max\{f[i-1][j],f[i-1][(j-x \bmod 3 + 3)\bmod 3]+x\}
$$

最终答案为 $f[n][0]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> We want the maximum subsequence sum divisible by $3$. $n \le 4\times 10^4$ forbids subsets. A sum has only three remainders modulo $3$, and taking or skipping the current value moves among those three.
>
> $f[i][j]$ is the best sum of the first $i$ numbers with remainder $j$. Skip inherits; take adds $x$ from remainder $j-x$. The answer is $f[n][0]$. Remainders collapse the constraint to a constant number of states.

We define $f[i][j]$ as the maximum sum of several numbers selected from the first $i$ numbers, such that the sum modulo $3$ equals $j$. Initially, $f[0][0]=0$, and the rest are $-\infty$.

For $f[i][j]$, we can consider the state of the $i$th number $x$:

- If we do not select $x$, then $f[i][j]=f[i-1][j]$;
- If we select $x$, then $f[i][j]=f[i-1][(j-x \bmod 3 + 3)\bmod 3]+x$.

Therefore, we can get the state transition equation:

$$
f[i][j]=\max\{f[i-1][j],f[i-1][(j-x \bmod 3 + 3)\bmod 3]+x\}
$$

The final answer is $f[n][0]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 f[0]=0, f[1]=f[2]=-∞"]
    A --> B["遍历元素 x"]
    B --> C["复制旧状态并枚举余数 j=0,1,2"]
    C --> D["转移 g[(j+x)%3] = max(原值, f[j]+x)"]
    D --> E{"还有未遍历元素?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回 f[0]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1262 Greatest Sum Divisible by Three.js](./1262%20Greatest%20Sum%20Divisible%20by%20Three.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/greatest-sum-divisible-by-three/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSumDivThree(nums) {
    const n = nums.length;
    const inf = 1 << 30;
    const f = Array(n + 1).fill(0).map(()=>Array(3).fill(-inf));
    f[0][0] = 0;
    for(let i = 1; i <= n; ++i){
        const x = nums[i - 1];
        for(let j = 0; j < 3; ++j){
            f[i][j] = Math.max(f[i - 1][j], f[i - 1][(j - x % 3 + 3) % 3] + x);
        }
    }
    return f[n][0];
}
```

### Go

> 源码：[1262 Greatest Sum Divisible by Three.go](./1262%20Greatest%20Sum%20Divisible%20by%20Three.go)

```go
// @desc see:https://leetcode.com/problems/greatest-sum-divisible-by-three/description/

func maxSumDivThree(nums []int) int {
	n := len(nums)
	const inf = 1 << 30
	f := make([][3]int, n+1)
	f[0] = [3]int{0, -inf, -inf}
	for i, x := range nums {
		i++
		for j := 0; j < 3; j++ {
			f[i][j] = max(f[i-1][j], f[i-1][(j-x%3+3)%3]+x)
		}
	}
	return f[n][0]
}
```

### Rust

> 源码：[1262 Greatest Sum Divisible by Three.rs](./1262%20Greatest%20Sum%20Divisible%20by%20Three.rs)

```rust
// @desc see:https://leetcode.com/problems/greatest-sum-divisible-by-three/description/

impl Solution {
    fn add(lhs: u32, rhs: u32) -> u32 {
        if lhs == 0 { 0 } else { lhs + rhs }
    }

    pub fn max_sum_div_three(nums: Vec<i32>) -> i32 {
        let mut cache = (0, 0, 0);

        for num in nums {
            let num = num.cast_unsigned();

            cache = match num % 3 {
                0 => (cache.0 + num, Self::add(cache.1, num), Self::add(cache.2, num)),
                1 => (
                    cache.0.max(Self::add(cache.2, num)),
                    cache.1.max(cache.0 + num),
                    cache.2.max(Self::add(cache.1, num)),
                ),
                _ => (
                    cache.0.max(Self::add(cache.1, num)),
                    cache.1.max(Self::add(cache.2, num)),
                    cache.2.max(cache.0 + num),
                ),
            };
        }

        cache.0 as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1262](https://leetcode.cn/problems/greatest-sum-divisible-by-three/description/) · [LeetCode #1262](https://leetcode.com/problems/greatest-sum-divisible-by-three/description/)。
