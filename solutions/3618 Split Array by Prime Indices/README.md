# [3618. 根据质数下标分割数组 (Split Array by Prime Indices)](https://leetcode.cn/problems/split-array-by-prime-indices/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/split-array-by-prime-indices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-array-by-prime-indices/description/) | 源码：[JavaScript](./3618%20Split%20Array%20by%20Prime%20Indices.js) · [Go](./3618%20Split%20Array%20by%20Prime%20Indices.go) · [Rust](./3618%20Split%20Array%20by%20Prime%20Indices.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>根据以下规则将 <code>nums</code> 分割成两个数组 <code>A</code> 和 <code>B</code>：</p>

<ul>
	<li><code>nums</code> 中位于&nbsp;<strong>质数 </strong>下标的元素必须放入数组 <code>A</code>。</li>
	<li>所有其他元素必须放入数组 <code>B</code>。</li>
</ul>

<p>返回两个数组和的&nbsp;<strong>绝对&nbsp;</strong>差值：<code>|sum(A) - sum(B)|</code>。</p>

<p><strong>质数&nbsp;</strong>是一个大于 1 的自然数，它只有两个因子，1和它本身。</p>

<p><strong>注意</strong>：空数组的和为 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,3,4]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>数组中唯一的质数下标是 2，所以 <code>nums[2] = 4</code> 被放入数组 <code>A</code>。</li>
	<li>其余元素 <code>nums[0] = 2</code> 和 <code>nums[1] = 3</code> 被放入数组 <code>B</code>。</li>
	<li><code>sum(A) = 4</code>，<code>sum(B) = 2 + 3 = 5</code>。</li>
	<li>绝对差值是 <code>|4 - 5| = 1</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [-1,5,7,0]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>数组中的质数下标是 2 和 3，所以 <code>nums[2] = 7</code> 和 <code>nums[3] = 0</code> 被放入数组 <code>A</code>。</li>
	<li>其余元素 <code>nums[0] = -1</code> 和 <code>nums[1] = 5</code> 被放入数组 <code>B</code>。</li>
	<li><code>sum(A) = 7 + 0 = 7</code>，<code>sum(B) = -1 + 5 = 4</code>。</li>
	<li>绝对差值是 <code>|7 - 4| = 3</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：埃氏筛 + 模拟

> **思考**
>
> 答案是质数下标之和与非质数下标之和的差的绝对值，等价于对每个 $i$ 把 $\textit{nums}[i]$ 加上或减去。下标范围到 $10^5$，每次试除判断质数偏慢。
>
> 埃氏筛一次性标记 $[0,10^5]$ 的质数性。遍历时质数下标取正、否则取负，最后取绝对值和。
>
> 筛表可预处理复用，单次询问只需线性扫一遍数组。

我们可以用埃氏筛法预处理出 $[0, 10^5]$ 范围内的所有质数。然后遍历数组 $\textit{nums}$，对于 $\textit{nums}[i]$，如果 $i$ 是质数，则将 $\textit{nums}[i]$ 加到答案中，否则将 $-\textit{nums}[i]$ 加到答案中。最后返回答案的绝对值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sieve of Eratosthenes + Simulation

> **Thinking**
>
> The answer is the absolute difference between the sum at prime indices and the sum at composite indices, i.e. a signed sum over $i$. Indices reach $10^5$, so trial division per index is wasteful.
>
> The sieve of Eratosthenes marks primality on $[0,10^5]$. Walk the array, add $x$ at a prime index and $-x$ otherwise, then take the absolute value.
>
> The sieve can be reused; each query is a single linear scan.

We can use the Sieve of Eratosthenes to preprocess all prime numbers in the range $[0, 10^5]$. Then we iterate through the array $\textit{nums}$. For $\textit{nums}[i]$, if $i$ is a prime number, we add $\textit{nums}[i]$ to the answer; otherwise, we add $-\textit{nums}[i]$ to the answer. Finally, we return the absolute value of the answer.

Ignoring the preprocessing time and space, the time complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["埃氏筛预处理下标范围的质数表 primes"]
    A --> B["初始化差值累加器 ans = 0"]
    B --> C["遍历下标 i = 0..n-1"]
    C --> D{"下标 i 是否为质数?"}
    D -->|"是"| E["ans += nums[i]"]
    D -->|"否"| F["ans -= nums[i]"]
    E --> G["循环结束取 ans 绝对值"]
    F --> G
    G --> Z(["返回绝对值结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3618 Split Array by Prime Indices.js](./3618%20Split%20Array%20by%20Prime%20Indices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-array-by-prime-indices/description/
 */

const M = 100000 + 10;
const primes = Array(M).fill(true);
const init = (()=>{
    primes[0] = primes[1] = false;
    for(let i = 2; i < M; i++){
        if (primes[i]) {
            for(let j = i + i; j < M; j += i){
                primes[j] = false;
            }
        }
    }
})();
/**
 * @param {number[]} nums
 * @return {number}
 */
function splitArray(nums) {
    let ans = 0;
    for(let i = 0; i < nums.length; i++){
        ans += primes[i] ? nums[i] : -nums[i];
    }
    return Math.abs(ans);
}
```

### Go

> 源码：[3618 Split Array by Prime Indices.go](./3618%20Split%20Array%20by%20Prime%20Indices.go)

```go
// @desc see:https://leetcode.com/problems/split-array-by-prime-indices/description/

const M = 100000 + 10

var primes [M]bool

func init() {
	for i := 0; i < M; i++ {
		primes[i] = true
	}
	primes[0], primes[1] = false, false

	for i := 2; i < M; i++ {
		if primes[i] {
			for j := i + i; j < M; j += i {
				primes[j] = false
			}
		}
	}
}

func splitArray(nums []int) (ans int64) {
	for i, num := range nums {
		if primes[i] {
			ans += int64(num)
		} else {
			ans -= int64(num)
		}
	}
	return max(ans, -ans)
}
```

### Rust

> 源码：[3618 Split Array by Prime Indices.rs](./3618%20Split%20Array%20by%20Prime%20Indices.rs)

```rust
// @desc see:https://leetcode.com/problems/split-array-by-prime-indices/description/

impl Solution {
    pub fn split_array(nums: Vec<i32>) -> i64 {
        let mut nums = nums;
        let mut diff = i64::from(nums[..nums.len().min(2)].iter().sum::<i32>());

        if let Some(&third) = nums.get(2) {
            diff -= i64::from(third);

            for factor in 2..=(nums.len() - 1).isqrt() {
                nums[factor * factor..].iter_mut().step_by(factor).for_each(|num| {
                    if *num != i32::MIN {
                        diff += i64::from(*num);
                        *num = i32::MIN;
                    }
                });
            }

            nums[3..].iter().step_by(2).for_each(|&num| {
                if num != i32::MIN {
                    diff -= i64::from(num);
                }
            });
        } else {
            diff = i64::from(nums.iter().sum::<i32>());
        }

        diff.wrapping_abs()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3618](https://leetcode.cn/problems/split-array-by-prime-indices/description/) · [LeetCode #3618](https://leetcode.com/problems/split-array-by-prime-indices/description/)。
