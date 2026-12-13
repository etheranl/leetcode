# [3556. 最大质数子字符串之和 (Sum of Largest Prime Substrings)](https://leetcode.cn/problems/sum-of-largest-prime-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`数论`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-largest-prime-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-largest-prime-substrings/description/) | 源码：[JavaScript](./3556%20Sum%20of%20Largest%20Prime%20Substrings.js) · [Go](./3556%20Sum%20of%20Largest%20Prime%20Substrings.go) · [Rust](./3556%20Sum%20of%20Largest%20Prime%20Substrings.rs)

## 题目描述

<p data-end="157" data-start="30">给定一个字符串 <code>s</code>，找出可以由其&nbsp;<strong>子字符串&nbsp;</strong>组成的&nbsp;<strong>3个最大的不同质数&nbsp;</strong>的和。</p>

<p data-end="269" data-start="166">返回这些质数的&nbsp;<strong>总和&nbsp;</strong>，如果少于 3 个不同的质数，则返回&nbsp;<strong>所有&nbsp;</strong>不同质数的和。</p>

<p data-end="269" data-start="166">质数是大于 1 且只有两个因数的自然数：1和它本身。</p>

<p data-end="269" data-start="166"><strong>子字符串&nbsp;</strong>是字符串中的一个连续字符序列。&nbsp;</p>

<p data-end="370" data-is-last-node="" data-is-only-node="" data-start="271"><strong data-end="280" data-start="271">注意：</strong>每个质数即使出现在&nbsp;<strong>多个&nbsp;</strong>子字符串中，也只能计算&nbsp;<strong>一次&nbsp;</strong>。此外，将子字符串转换为整数时，忽略任何前导零。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "12234"</span></p>

<p><strong>输出：</strong> <span class="example-io">1469</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li data-end="136" data-start="16">由 <code>"12234"</code> 的子字符串形成的不同质数为 2 ，3 ，23 ，223 和 1223。</li>
	<li data-end="226" data-start="137">最大的 3 个质数是 1223、223 和 23。它们的和是 1469。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "111"</span></p>

<p><strong>输出：</strong> <span class="example-io">11</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li data-end="339" data-start="244">由 <code>"111"</code> 的子字符串形成的不同质数是 11。</li>
	<li data-end="412" data-is-last-node="" data-start="340">由于只有一个质数，所以结果是 11。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li data-end="39" data-start="18"><code>1 &lt;= s.length &lt;= 10</code></li>
	<li data-end="68" data-is-last-node="" data-start="40"><code>s</code> 仅由数字组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 哈希表

> **思考**
>
> 子串对应的整数最多 $O(n^2)$ 个， $n$ 不大，可以全部枚举并判质数。题目要不同质数中最大的三个之和。
>
> 用集合去重后排序取末三位求和；不足三个则全加。从每个起点累乘 $10$ 加下一位，避免反复转换字符串。

我们可以枚举所有的子字符串，然后判断它们是否是质数。由于题目要求我们返回最大的 3 个不同质数的和，因此我们可以使用一个哈希表来存储所有的质数。

在遍历完所有的子字符串后，我们将哈希表中的质数按从小到大的顺序排序，然后取出最大的 3 个质数进行求和。

如果哈希表中质数的数量小于 3，则返回所有质数的和。

时间复杂度 $O(n^2 \sqrt{M})$，空间复杂度 $O(n^2)$。其中 $n$ 为字符串的长度，而 $M$ 为字符串中最大的子字符串的值。

## Solution Explanation (English)

### Solution 1: Enumeration + Hash Table

> **Thinking**
>
> A string of modest length has $O(n^2)$ substring integers, so we can enumerate them and test primality. The answer is the sum of the three largest distinct primes.
>
> Store primes in a set, sort, and add the last three (or all of them if fewer). Grow the integer from each start by $x = 10x + \textit{digit}$ instead of reparsing strings.

We can enumerate all substrings and check whether they are prime numbers. Since the problem requires us to return the sum of the largest 3 distinct primes, we can use a hash table to store all the primes.

After traversing all substrings, we sort the primes in the hash table in ascending order, and then take the largest 3 primes to calculate the sum.

If there are fewer than 3 primes in the hash table, return the sum of all primes.

The time complexity is $O(n^2 \sqrt{M})$, and the space complexity is $O(n^2)$, where $n$ is the length of the string and $M$ is the value of the largest substring.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 s"]) --> A["双层循环枚举子串并累乘 10 构造整数 x"]
    A --> B["调用试除法判断 x 是否为质数"]
    B --> C{"x 是质数?"}
    C -->|"是"| D["加入集合 Set 去重保存"]
    C -->|"否"| E["继续枚举下一子串"]
    D --> F["对集合内全部质数升序排序"]
    F --> Z(["取最大的至多 3 个质数求和返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3556 Sum of Largest Prime Substrings.js](./3556%20Sum%20of%20Largest%20Prime%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-largest-prime-substrings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function sumOfLargestPrimes(s) {
    const st = new Set();
    const n = s.length;
    for(let i = 0; i < n; i++){
        let x = 0;
        for(let j = i; j < n; j++){
            x = x * 10 + Number(s[j]);
            if (isPrime(x)) {
                st.add(x);
            }
        }
    }
    const sorted = Array.from(st).sort((a, b)=>a - b);
    const topThree = sorted.slice(-3);
    return topThree.reduce((sum, val)=>sum + val, 0);
}
function isPrime(x) {
    if (x < 2) return false;
    for(let i = 2; i * i <= x; i++){
        if (x % i === 0) return false;
    }
    return true;
}
```

### Go

> 源码：[3556 Sum of Largest Prime Substrings.go](./3556%20Sum%20of%20Largest%20Prime%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-largest-prime-substrings/description/

func sumOfLargestPrimes(s string) (ans int64) {
	st := make(map[int64]struct{})
	n := len(s)

	for i := 0; i < n; i++ {
		var x int64 = 0
		for j := i; j < n; j++ {
			x = x*10 + int64(s[j]-'0')
			if isPrime(x) {
				st[x] = struct{}{}
			}
		}
	}

	nums := make([]int64, 0, len(st))
	for num := range st {
		nums = append(nums, num)
	}
	sort.Slice(nums, func(i, j int) bool { return nums[i] < nums[j] })
	for i := len(nums) - 1; i >= 0 && len(nums)-i <= 3; i-- {
		ans += nums[i]
	}
	return
}

func isPrime(x int64) bool {
	if x < 2 {
		return false
	}
	sqrtX := int64(math.Sqrt(float64(x)))
	for i := int64(2); i <= sqrtX; i++ {
		if x%i == 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[3556 Sum of Largest Prime Substrings.rs](./3556%20Sum%20of%20Largest%20Prime%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-largest-prime-substrings/description/

use std::collections::BTreeSet;

impl Solution {
    pub fn sum_of_largest_primes(s: String) -> i64 {
        fn is_prime(x: i64) -> bool {
            if x < 2 {
                return false;
            }
            if x == 2 {
                return true;
            }
            if x % 2 == 0 {
                return false;
            }
            let mut i = 3i64;
            while i * i <= x {
                if x % i == 0 {
                    return false;
                }
                i += 2;
            }
            true
        }

        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut primes = BTreeSet::new();

        for i in 0..n {
            let mut x = 0i64;
            for j in i..n {
                x = x * 10 + (bytes[j] - b'0') as i64;
                if is_prime(x) {
                    primes.insert(x);
                }
            }
        }

        primes.iter().rev().take(3).sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3556](https://leetcode.cn/problems/sum-of-largest-prime-substrings/description/) · [LeetCode #3556](https://leetcode.com/problems/sum-of-largest-prime-substrings/description/)。
