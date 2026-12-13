# [3115. 质数的最大距离 (Maximum Prime Difference)](https://leetcode.cn/problems/maximum-prime-difference/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`数论`、`素性测试`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-prime-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-prime-difference/description/) | 源码：[JavaScript](./3115%20Maximum%20Prime%20Difference.js) · [Go](./3115%20Maximum%20Prime%20Difference.go) · [Rust](./3115%20Maximum%20Prime%20Difference.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>返回两个（不一定不同的）质数在 <code>nums</code> 中&nbsp;<strong>下标</strong> 的 <strong>最大距离</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,2,9,5,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong> <code>nums[1]</code>、<code>nums[3]</code> 和 <code>nums[4]</code> 是质数。因此答案是 <code>|4 - 1| = 3</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,8,2,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong> <code>nums[2]</code> 是质数。因为只有一个质数，所以答案是 <code>|2 - 2| = 0</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 3 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li>输入保证 <code>nums</code> 中至少有一个质数。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 所求为最左质数与最右质数的下标差。若对每个质数对都计算距离，只是在重复取两端。
>
> 质数判定对单个值至多 $O(\sqrt{M})$，数组长度与值域都不大，找到两端即可。
>
> 因此从左找第一个质数下标 $i$，再从右找最后一个质数下标 $j$，返回 $j-i$。中间元素不必参与距离计算。

根据题目描述，我们需要找出第一个质数所在的下标 $i$，然后找出最后一个质数所在的下标 $j$，将 $j - i$ 作为答案返回即可。

因此，我们可以从左到右遍历数组，找到第一个质数所在的下标 $i$，然后从右到左遍历数组，找到最后一个质数所在的下标 $j$，答案即为 $j - i$。

时间复杂度 $O(n \sqrt{M})$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和数组中的最大值。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> The answer is the index gap between the leftmost and rightmost primes. Comparing every prime pair only rediscovers those two ends.
>
> Primality of a single value is $O(\sqrt{M})$, and both length and magnitude are modest, so locating the two ends is enough.
>
> Scan left for the first prime index $i$ and right for the last prime index $j$, then return $j-i$. Interior values never affect the distance.

According to the problem description, we need to find the index $i$ of the first prime number, then find the index $j$ of the last prime number, and return $j - i$ as the answer.

Therefore, we can traverse the array from left to right to find the index $i$ of the first prime number, then traverse the array from right to left to find the index $j$ of the last prime number. The answer is $j - i$.

The time complexity is $O(n \sqrt{M})$, and the space complexity is $O(1)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["定义试除法函数 isPrime"]
    A --> B["从左向右寻找第一个质数下标 i"]
    B --> C["从右向左寻找最后一个质数下标 j"]
    C --> D["计算两端距离 j - i"]
    D --> Z(["返回最大质数下标差"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3115 Maximum Prime Difference.js](./3115%20Maximum%20Prime%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-prime-difference/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumPrimeDifference(nums) {
    const isPrime = (x)=>{
        if (x < 2) {
            return false;
        }
        for(let i = 2; i <= x / i; i++){
            if (x % i === 0) {
                return false;
            }
        }
        return true;
    };
    for(let i = 0;; ++i){
        if (isPrime(nums[i])) {
            for(let j = nums.length - 1;; --j){
                if (isPrime(nums[j])) {
                    return j - i;
                }
            }
        }
    }
}
```

### Go

> 源码：[3115 Maximum Prime Difference.go](./3115%20Maximum%20Prime%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/maximum-prime-difference/description/

func maximumPrimeDifference(nums []int) int {
	for i := 0; ; i++ {
		if isPrime(nums[i]) {
			for j := len(nums) - 1; ; j-- {
				if isPrime(nums[j]) {
					return j - i
				}
			}
		}
	}
}

func isPrime(n int) bool {
	if n < 2 {
		return false
	}
	for i := 2; i <= n/i; i++ {
		if n%i == 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[3115 Maximum Prime Difference.rs](./3115%20Maximum%20Prime%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-prime-difference/description/

impl Solution {
    pub fn maximum_prime_difference(nums: Vec<i32>) -> i32 {
        const PRIMES: [u64; 2] = [0x_2820_8A20_A08A_28AC, 0x_8002_28A2_0208_8288];

        let mut iter = nums.iter().enumerate().filter_map(|(i, &num)| {
            let num = num as u8;

            PRIMES
                .get(usize::from(num / 64))
                .is_some_and(|&bits| bits & (1 << (num % 64)) != 0)
                .then_some(i)
        });

        let first = iter.next().unwrap();
        let last = iter.next_back().unwrap_or(first);

        (last - first) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3115](https://leetcode.cn/problems/maximum-prime-difference/description/) · [LeetCode #3115](https://leetcode.com/problems/maximum-prime-difference/description/)。
