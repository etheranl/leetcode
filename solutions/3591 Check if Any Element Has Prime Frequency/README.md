# [3591. 检查元素频次是否为质数 (Check if Any Element Has Prime Frequency)](https://leetcode.cn/problems/check-if-any-element-has-prime-frequency/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-any-element-has-prime-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-any-element-has-prime-frequency/description/) | 源码：[JavaScript](./3591%20Check%20if%20Any%20Element%20Has%20Prime%20Frequency.js) · [Go](./3591%20Check%20if%20Any%20Element%20Has%20Prime%20Frequency.go) · [Rust](./3591%20Check%20if%20Any%20Element%20Has%20Prime%20Frequency.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果数组中任一元素的&nbsp;<strong>频次&nbsp;</strong>是&nbsp;<strong>质数</strong>，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>元素 <code>x</code> 的&nbsp;<strong>频次&nbsp;</strong>是它在数组中出现的次数。</p>

<p>质数是一个大于 1 的自然数，并且只有两个因数：1 和它本身。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>数字 4 的频次是 2，而 2 是质数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>所有元素的频次都是 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,2,4,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>数字 2 和 4 的频次都是质数。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 判断质数

> **思考**
>
> 只需判断是否存在某个元素的出现次数为质数。先计数，再对频次做试除判质。
>
> 频次不超过 $n$，试除到平方根即可。有一个质数频次则真，否则假。

我们用一个哈希表 $\textit{cnt}$ 统计每个元素的频次。然后遍历 $\textit{cnt}$ 中的值，判断是否有质数，如果有则返回 `true`，否则返回 `false`。

时间复杂度 $O(n \sqrt{M})$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是 $\textit{cnt}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Counting + Prime Check

> **Thinking**
>
> We only need whether some value’s frequency is prime. Count first, then trial-divide each frequency.
>
> A frequency is at most $n$, so testing up to its square root is enough. Return true on the first prime frequency.

We use a hash table $\textit{cnt}$ to count the frequency of each element. Then, we iterate through the values in $\textit{cnt}$ and check if any of them is a prime number. If there is a prime, return `true`; otherwise, return `false`.

The time complexity is $O(n \sqrt{M})$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$ and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["用哈希表 cnt 统计每个元素的出现频次"]
    A --> B["遍历 cnt 中的每个频次值 c"]
    B --> C{"c ≥ 2 且试除 2..sqrt(c) 无整除?"}
    C -->|"是"| D(["存在质数频次 返回 true"])
    C -->|"否"| E{"还有未检查的频次?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3591 Check if Any Element Has Prime Frequency.js](./3591%20Check%20if%20Any%20Element%20Has%20Prime%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-any-element-has-prime-frequency/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function checkPrimeFrequency(nums) {
    const cnt = {};
    for (const x of nums){
        cnt[x] = (cnt[x] || 0) + 1;
    }
    for (const x of Object.values(cnt)){
        if (isPrime(x)) {
            return true;
        }
    }
    return false;
}
function isPrime(x) {
    if (x < 2) {
        return false;
    }
    for(let i = 2; i * i <= x; i++){
        if (x % i === 0) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[3591 Check if Any Element Has Prime Frequency.go](./3591%20Check%20if%20Any%20Element%20Has%20Prime%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/check-if-any-element-has-prime-frequency/description/

func checkPrimeFrequency(nums []int) bool {
	cnt := make(map[int]int)
	for _, x := range nums {
		cnt[x]++
	}
	for _, x := range cnt {
		if isPrime(x) {
			return true
		}
	}
	return false
}

func isPrime(x int) bool {
	if x < 2 {
		return false
	}
	for i := 2; i*i <= x; i++ {
		if x%i == 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[3591 Check if Any Element Has Prime Frequency.rs](./3591%20Check%20if%20Any%20Element%20Has%20Prime%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-any-element-has-prime-frequency/description/

impl Solution {
    pub fn check_prime_frequency(nums: Vec<i32>) -> bool {
        let mut counts = [0_u8; 101];

        for num in nums {
            counts[num.cast_unsigned() as usize] += 1;
        }

        counts.iter().any(|count| {
            matches!(
                count,
                2 | 3
                    | 5
                    | 7
                    | 11
                    | 13
                    | 17
                    | 19
                    | 23
                    | 29
                    | 31
                    | 37
                    | 41
                    | 43
                    | 47
                    | 53
                    | 59
                    | 61
                    | 67
                    | 71
                    | 73
                    | 79
                    | 83
                    | 89
                    | 97
            )
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3591](https://leetcode.cn/problems/check-if-any-element-has-prime-frequency/description/) · [LeetCode #3591](https://leetcode.com/problems/check-if-any-element-has-prime-frequency/description/)。
