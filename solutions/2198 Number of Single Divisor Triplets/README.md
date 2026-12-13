# [2198. 单因数三元组 (Number of Single Divisor Triplets) 🔒](https://leetcode.cn/problems/number-of-single-divisor-triplets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`计数`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-single-divisor-triplets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-single-divisor-triplets/description/) | 源码：[JavaScript](./2198%20Number%20of%20Single%20Divisor%20Triplets.js) · [Go](./2198%20Number%20of%20Single%20Divisor%20Triplets.go) · [Rust](./2198%20Number%20of%20Single%20Divisor%20Triplets.rs)

## 题目描述

<p>给定一个下标从 <strong>0</strong> 开始的正整数数组 <code>nums</code>。由三个&nbsp;<strong>不同&nbsp;</strong>索引&nbsp;<code>(i, j, k)</code> 组成的三元组，如果 <code>nums[i] + nums[j] + nums[k]</code> 能被 <code>nums[i]</code>、<code>nums[j]</code>&nbsp;或 <code>nums[k]</code> 中的&nbsp;<strong>一个&nbsp;</strong>整除，则称为 <code>nums</code> 的&nbsp;<strong>单因数三元组</strong>。</p>

<p>返回 <em><code>nums</code> 的单因数三元组</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [4,6,7,3,2]
<strong>输出:</strong> 12
<strong>解释:
</strong>三元组索引 (0, 3, 4), (0, 4, 3), (3, 0, 4), (3, 4, 0), (4, 0, 3), 和 (4, 3, 0) 的值为 [4, 3, 2] (或者说排列为 [4, 3, 2]).
4 + 3 + 2 = 9 只能被 3 整除，所以所有的三元组都是单因数三元组。
三元组索引 (0, 2, 3), (0, 3, 2), (2, 0, 3), (2, 3, 0), (3, 0, 2), 和 (3, 2, 0) 的值为 [4, 7, 3]  (或者说排列为 [4, 7, 3]).
4 + 7 + 3 = 14 只能被 7 整除，所以所有的三元组都是单因数三元组。
一共有 12 个单因数三元组。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,2]
<strong>输出:</strong> 6
<strong>提示:</strong>
三元组索引 (0, 1, 2), (0, 2, 1), (1, 0, 2), (1, 2, 0), (2, 0, 1), 和 (2, 1, 0) 的值为 [1, 2, 2] (或者说排列为 [1, 2, 2]).
1 + 2 + 2 = 5 只能被 1 整除，所以所有的三元组都是单因数三元组。
一共有6个单因数三元组。</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,1,1]
<strong>输出:</strong> 0
<strong>提示:</strong>
没有单因数三元组。
注意 (0, 1, 2) 不是单因数三元组。 因为 nums[0] + nums[1] + nums[2] = 3，3 可以被 nums[0], nums[1], nums[2] 整除。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> 三元组值和只能被三个数中的恰好一个整除。下标有序的排列都算，但 $n\le 10^5$ 不能枚举三元组。值域只有 $[1,100]$，可枚举值再按重数组合。
>
> 统计每个值的出现次数，三重循环 $a,b,c\in[1,100]$，若 $a+b+c$ 恰被其中一个整除，则按 $a,b,c$ 是否相等用排列数 $x(x-1)z$ 等公式计入。
>
> 复杂度与值域立方成正比，与 $n$ 无关。

我们注意到，数组 $\textit{nums}$ 的元素的范围是 $[1, 100]$，因此我们可以枚举三个数 $a, b, c$，其中 $a, b, c \in [1, 100]$，然后判断 $a + b + c$ 是否只能被 $a, b, c$ 中的一个数整除。如果是，则我们可以计算出以 $a, b, c$ 为元素的单因数三元组的个数。具体计算方法如下：

- 如果 $a = b$，那么以 $a, b, c$ 为元素的单因数三元组的个数为 $x \times (x - 1) \times z$，其中 $x$, $y$, $z$ 分别表示 $a$, $b$, $c$ 在数组 $\textit{nums}$ 中出现的次数。
- 如果 $a = c$，那么以 $a, b, c$ 为元素的单因数三元组的个数为 $x \times (x - 1) \times y$。
- 如果 $b = c$，那么以 $a, b, c$ 为元素的单因数三元组的个数为 $x \times y \times (y - 1)$。
- 如果 $a, b, c$ 互不相等，那么以 $a, b, c$ 为元素的单因数三元组的个数为 $x \times y \times z$。

最后，我们将所有的单因数三元组的个数相加即可。

时间复杂度 $O(M^3)$，空间复杂度 $O(M)$。其中 $M$ 为数组 $\textit{nums}$ 中元素的取值范围。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> A triplet’s sum must be divisible by exactly one of the three values. Ordered index triples count, but $n\le 10^5$ forbids enumerating indices. Values lie in $[1,100]$, so we enumerate values and multiply by frequencies.
>
> Count each value, then loop $a,b,c$ in $[1,100]$. If $a+b+c$ has exactly one divisor among them, add the corresponding product of frequencies, using $x(x-1)z$ when two of the values coincide.
>
> The cost is cubic in the value range, independent of $n$.

We notice that the range of elements in the array `nums` is $[1, 100]$. Therefore, we can enumerate three numbers $a, b, c$, where $a, b, c \in [1, 100]$, and then determine whether $a + b + c$ can only be divided by one of $a, b, c$. If so, we can calculate the number of single-factor triples with $a, b, c$ as elements. The specific calculation method is as follows:

- If $a = b$, then the number of single-factor triples with $a, b, c$ as elements is $x \times (x - 1) \times z$, where $x$, $y$, $z$ represent the number of occurrences of $a$, $b$, $c$ in the array `nums` respectively.
- If $a = c$, then the number of single-factor triples with $a, b, c$ as elements is $x \times (x - 1) \times y$.
- If $b = c$, then the number of single-factor triples with $a, b, c$ as elements is $x \times y \times (y - 1)$.
- If $a, b, c$ are all different, then the number of single-factor triples with $a, b, c$ as elements is $x \times y \times z$.

Finally, we add up the numbers of all single-factor triples.

The time complexity is $O(M^3)$, and the space complexity is $O(M)$, where $M$ is the range of elements in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入值域 1 至 100 的数组 nums"]) --> A["统计各数值频次 cnt[1..100]，置 ans = 0"]
    A --> B["三重循环枚举值域三元组 (a, b, c)"]
    B --> C{"和 s = a+b+c 恰能被其中 1 个整除?"}
    C -->|"否"| B
    C -->|"是"| D["按 a, b, c 相等关系计算有序下标排列数"]
    D --> E["将排列数累加至 ans"]
    E --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2198 Number of Single Divisor Triplets.js](./2198%20Number%20of%20Single%20Divisor%20Triplets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-single-divisor-triplets/description/
 */

function singleDivisorTriplet(nums) {
    const cnt = Array(101).fill(0);
    for (const x of nums){
        ++cnt[x];
    }
    let ans = 0;
    const f = (a, b)=>a % b === 0 ? 1 : 0;
    for(let a = 1; a <= 100; ++a){
        for(let b = 1; b <= 100; ++b){
            for(let c = 1; c <= 100; ++c){
                const s = a + b + c;
                const t = f(s, a) + f(s, b) + f(s, c);
                if (t === 1) {
                    if (a === b) {
                        ans += cnt[a] * (cnt[a] - 1) * cnt[c];
                    } else if (a === c) {
                        ans += cnt[a] * (cnt[a] - 1) * cnt[b];
                    } else if (b === c) {
                        ans += cnt[b] * (cnt[b] - 1) * cnt[a];
                    } else {
                        ans += cnt[a] * cnt[b] * cnt[c];
                    }
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2198 Number of Single Divisor Triplets.go](./2198%20Number%20of%20Single%20Divisor%20Triplets.go)

```go
// @desc see:https://leetcode.com/problems/number-of-single-divisor-triplets/description/

func singleDivisorTriplet(nums []int) (ans int64) {
	cnt := [101]int{}
	for _, x := range nums {
		cnt[x]++
	}
	f := func(a, b int) int {
		if a%b == 0 {
			return 1
		}
		return 0
	}
	for a := 1; a <= 100; a++ {
		for b := 1; b <= 100; b++ {
			for c := 1; c <= 100; c++ {
				s := a + b + c
				t := f(s, a) + f(s, b) + f(s, c)
				if t == 1 {
					if a == b {
						ans += int64(cnt[a] * (cnt[a] - 1) * cnt[c])
					} else if a == c {
						ans += int64(cnt[a] * (cnt[a] - 1) * cnt[b])
					} else if b == c {
						ans += int64(cnt[b] * (cnt[b] - 1) * cnt[a])
					} else {
						ans += int64(cnt[a] * cnt[b] * cnt[c])
					}
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[2198 Number of Single Divisor Triplets.rs](./2198%20Number%20of%20Single%20Divisor%20Triplets.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-single-divisor-triplets/description/

impl Solution {
    pub fn single_divisor_triplet(nums: Vec<i32>) -> i64 {
        let mut cnt = [0i64; 101];
        for x in nums {
            cnt[x as usize] += 1;
        }
        let f = |a: usize, b: usize| -> i32 { i32::from(a % b == 0) };
        let mut ans = 0i64;
        for a in 1..=100 {
            if cnt[a] == 0 {
                continue;
            }
            for b in 1..=100 {
                if cnt[b] == 0 {
                    continue;
                }
                for c in 1..=100 {
                    if cnt[c] == 0 {
                        continue;
                    }
                    let s = a + b + c;
                    if f(s, a) + f(s, b) + f(s, c) == 1 {
                        if a == b {
                            ans += cnt[a] * (cnt[a] - 1) * cnt[c];
                        } else if a == c {
                            ans += cnt[a] * (cnt[a] - 1) * cnt[b];
                        } else if b == c {
                            ans += cnt[b] * (cnt[b] - 1) * cnt[a];
                        } else {
                            ans += cnt[a] * cnt[b] * cnt[c];
                        }
                    }
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2198](https://leetcode.cn/problems/number-of-single-divisor-triplets/description/) · [LeetCode #2198](https://leetcode.com/problems/number-of-single-divisor-triplets/description/)。
