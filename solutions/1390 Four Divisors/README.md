# [1390. 四因数 (Four Divisors)](https://leetcode.cn/problems/four-divisors/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`筛法`、`质因数分解`
>
> [力扣中文题面](https://leetcode.cn/problems/four-divisors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/four-divisors/description/) | 源码：[JavaScript](./1390%20Four%20Divisors.js) · [Go](./1390%20Four%20Divisors.go) · [Rust](./1390%20Four%20Divisors.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，请你返回该数组中恰有四个因数的这些整数的各因数之和。如果数组中不存在满足题意的整数，则返回 <code>0</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [21,4,7]
<strong>输出：</strong>32
<strong>解释：</strong>
21 有 4 个因数：1, 3, 7, 21
4 有 3 个因数：1, 2, 4
7 有 2 个因数：1, 7
答案仅为 21 的所有因数的和。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [21,21]
<strong>输出:</strong> 64
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,3,4,5]
<strong>输出:</strong> 0</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：因数分解

> **思考**
>
> 因数恰好四个的数，把其因数和加入答案。 $\textit{nums}[i] \le 10^5$，对每个数试到 $\sqrt{x}$ 即可枚尽因数。计数与求和同步进行，个数恰为 $4$ 时返回该和，否则贡献 $0$。

我们可以对每个数进行因数分解，如果因数的个数为 $4$ 个，那么这个数就是符合题意的数，我们将其因数累加到答案中即可。

时间复杂度 $O(n \sqrt{n})$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Factor Decomposition

> **Thinking**
>
> Sum the divisors of every integer that has exactly four divisors. Values are at most $10^5$, so trial division up to $\sqrt{x}$ lists them all. We count and sum together and keep the sum only when the count is $4$.

We can perform factor decomposition on each number. If the number of factors is $4$, then this number meets the requirements of the problem, and we can add its factors to the answer.

The time complexity is $O(n \sqrt{n})$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["遍历数组中每个数 x"]
    A --> B["枚举 i 从 2 到 sqrt(x) 统计因数个数与因数和"]
    B --> C{"整除时同步计入 i 与 x/i（避免平方根重复）"}
    C --> D{"最终因数个数恰好等于 4?"}
    D -->|"是"| E["将该数所有因数和累加进总答案"]
    D -->|"否"| F["该数贡献为 0"]
    E --> Z(["返回总因数和"])
    F --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1390 Four Divisors.js](./1390%20Four%20Divisors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/four-divisors/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumFourDivisors(nums) {
    const f = (x)=>{
        let cnt = 2;
        let s = x + 1;
        for(let i = 2; i * i <= x; ++i){
            if (x % i === 0) {
                ++cnt;
                s += i;
                if (i * i !== x) {
                    ++cnt;
                    s += Math.floor(x / i);
                }
            }
        }
        return cnt === 4 ? s : 0;
    };
    return nums.reduce((acc, x)=>acc + f(x), 0);
}
```

### Go

> 源码：[1390 Four Divisors.go](./1390%20Four%20Divisors.go)

```go
// @desc see:https://leetcode.com/problems/four-divisors/description/

func sumFourDivisors(nums []int) (ans int) {
	f := func(x int) int {
		cnt, s := 2, x+1
		for i := 2; i <= x/i; i++ {
			if x%i == 0 {
				cnt++
				s += i
				if i*i != x {
					cnt++
					s += x / i
				}
			}
		}
		if cnt == 4 {
			return s
		}
		return 0
	}
	for _, x := range nums {
		ans += f(x)
	}
	return
}
```

### Rust

> 源码：[1390 Four Divisors.rs](./1390%20Four%20Divisors.rs)

```rust
// @desc see:https://leetcode.com/problems/four-divisors/description/

impl Solution {
    pub fn sum_four_divisors(nums: Vec<i32>) -> i32 {
        let f = |x: i32| -> i32 {
            let mut cnt = 2;
            let mut s = x + 1;
            let mut i = 2;
            while i <= x / i {
                if x % i == 0 {
                    cnt += 1;
                    s += i;
                    if i * i != x {
                        cnt += 1;
                        s += x / i;
                    }
                }
                i += 1;
            }
            if cnt == 4 {
                s
            } else {
                0
            }
        };
        let mut ans = 0;
        for x in nums {
            ans += f(x);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1390](https://leetcode.cn/problems/four-divisors/description/) · [LeetCode #1390](https://leetcode.com/problems/four-divisors/description/)。
