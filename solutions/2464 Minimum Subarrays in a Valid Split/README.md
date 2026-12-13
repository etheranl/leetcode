# [2464. 有效分割中的最少子数组数目 (Minimum Subarrays in a Valid Split) 🔒](https://leetcode.cn/problems/minimum-subarrays-in-a-valid-split/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-subarrays-in-a-valid-split/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-subarrays-in-a-valid-split/description/) | 源码：[JavaScript](./2464%20Minimum%20Subarrays%20in%20a%20Valid%20Split.js) · [Go](./2464%20Minimum%20Subarrays%20in%20a%20Valid%20Split.go) · [Rust](./2464%20Minimum%20Subarrays%20in%20a%20Valid%20Split.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code>。</p>

<p>如果要将整数数组 <code>nums</code> 拆分为&nbsp;<strong>子数组&nbsp;</strong>后是&nbsp;<strong>有效的</strong>，则必须满足:</p>

<ul>
	<li>每个子数组的第一个和最后一个元素的最大公约数&nbsp;<strong>大于</strong> <code>1</code>，且</li>
	<li><code>nums</code> 的每个元素只属于一个子数组。</li>
</ul>

<p>返回 <code>nums</code>&nbsp;的&nbsp;<strong>有效&nbsp;</strong>子数组拆分中的&nbsp;<strong>最少&nbsp;</strong>子数组数目。如果不能进行有效的子数组拆分，则返回 <code>-1</code>。</p>

<p><b>注意</b>:</p>

<ul>
	<li>两个数的&nbsp;<strong>最大公约数&nbsp;</strong>是能整除两个数的最大正整数。</li>
	<li><strong>子数组&nbsp;</strong>是数组中连续的非空部分。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [2,6,3,4,3]
<strong>输出:</strong> 2
<strong>解释:</strong> 我们可以通过以下方式创建一个有效的分割: [2,6] | [3,4,3].
- 第一个子数组的起始元素是 2，结束元素是 6。它们的最大公约数是 2，大于 1。
- 第二个子数组的起始元素是 3，结束元素是 3。它们的最大公约数是 3，大于 1。
可以证明，2 是我们在有效分割中可以获得的最少子数组数。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [3,5]
<strong>输出:</strong> 2
<strong>解释:</strong> 我们可以通过以下方式创建一个有效的分割: [3] | [5].
- 第一个子数组的起始元素是 3，结束元素是 3。它们的最大公约数是 3，大于 1。
- 第二个子数组的起始元素是 5，结束元素是 5。它们的最大公约数是 5，大于 1。
可以证明，2 是我们在有效分割中可以获得的最少子数组数。
</pre>

<p><strong>示例&nbsp;3:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,1]
<strong>输出:</strong> -1
<strong>解释:</strong> 不可能创建有效的分割。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 一段合法当且仅当两端 $\gcd>1$，分割份数最少。从 $i$ 枚举右端 $j$，能切开则 $1+\textit{dfs}(j+1)$。 $n$ 通常不大，记忆化 $O(n^2)$ 次 $\textit{gcd}$。无法分割则返回 $-1$。

我们设计一个函数 $\textit{dfs}(i)$ 表示从下标 $i$ 开始的最小分割数。对于下标 $i$，我们可以枚举所有的分割点 $j$，即 $i \leq j \lt n$，其中 $n$ 为数组长度。对于每个分割点 $j$，我们需要判断 $\textit{nums}[i]$ 和 $\textit{nums}[j]$ 的最大公约数是否大于 $1$，如果大于 $1$，则可以进行分割，此时分割数为 $1 + \textit{dfs}(j + 1)$，否则分割数为 $+\infty$。最后我们取所有分割数的最小值即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> A piece is valid iff the GCD of its endpoints exceeds $1$, and we want the fewest pieces. From $i$, try every right end $j$ and take $1+\textit{dfs}(j+1)$ when the GCD allows. Memoized $O(n^2)$ GCDs; return $-1$ if unbounded.

We design a function $\textit{dfs}(i)$ to represent the minimum number of partitions starting from index $i$. For index $i$, we can enumerate all partition points $j$, i.e., $i \leq j < n$, where $n$ is the length of the array. For each partition point $j$, we need to determine whether the greatest common divisor of $\textit{nums}[i]$ and $\textit{nums}[j]$ is greater than $1$. If it is greater than $1$, we can partition, and the number of partitions is $1 + \textit{dfs}(j + 1)$; otherwise, the number of partitions is $+\infty$. Finally, we take the minimum of all partition numbers.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 dp[0] = 0，其余 dp[1..n] 为无穷大"]
    A --> B["外层枚举子数组左端 i（需 dp[i] 有效）"]
    B --> C["内层枚举子数组右端 j ≥ i"]
    C --> D{"gcd(nums[i], nums[j]) 大于 1?"}
    D -->|"是"| E["更新 dp[j+1] = min(dp[j+1], dp[i] + 1)"]
    D -->|"否"| C
    E --> C
    C -->|"循环结束"| Z(["若 dp[n] 有效返回 dp[n]，否则返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2464 Minimum Subarrays in a Valid Split.js](./2464%20Minimum%20Subarrays%20in%20a%20Valid%20Split.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-subarrays-in-a-valid-split/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var validSubarraySplit = function(nums) {
  const n = nums.length;
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;

  for (let i = 0; i < n; i++) {
    if (dp[i] === Infinity) continue;

    for (let j = i; j < n; j++) {
      if (gcd(nums[i], nums[j]) > 1) {
        dp[j + 1] = Math.min(dp[j + 1], dp[i] + 1);
      }
    }
  }

  return dp[n] === Infinity ? -1 : dp[n];

  function gcd(a, b) {
    while (b !== 0) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  }
};
```

### Go

> 源码：[2464 Minimum Subarrays in a Valid Split.go](./2464%20Minimum%20Subarrays%20in%20a%20Valid%20Split.go)

```go
// @desc see:https://leetcode.com/problems/minimum-subarrays-in-a-valid-split/description/

func validSubarraySplit(nums []int) int {
	n := len(nums)
	f := make([]int, n)
	var dfs func(int) int
	const inf int = 0x3f3f3f3f
	dfs = func(i int) int {
		if i >= n {
			return 0
		}
		if f[i] > 0 {
			return f[i]
		}
		ans := inf
		for j := i; j < n; j++ {
			if gcd(nums[i], nums[j]) > 1 {
				ans = min(ans, 1+dfs(j+1))
			}
		}
		f[i] = ans
		return ans
	}
	ans := dfs(0)
	if ans < inf {
		return ans
	}
	return -1
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[2464 Minimum Subarrays in a Valid Split.rs](./2464%20Minimum%20Subarrays%20in%20a%20Valid%20Split.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-subarrays-in-a-valid-split/description/

impl Solution {
    pub fn valid_subarray_split(nums: Vec<i32>) -> i32 {
        const INF: i32 = 0x3f3f_3f3f;
        let n = nums.len();
        let mut f = vec![-1i32; n];

        fn gcd(mut a: i32, mut b: i32) -> i32 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        fn dfs(i: usize, nums: &[i32], f: &mut [i32]) -> i32 {
            let n = nums.len();
            if i >= n {
                return 0;
            }
            if f[i] != -1 {
                return f[i];
            }
            let mut ans = INF;
            for j in i..n {
                if gcd(nums[i], nums[j]) > 1 {
                    ans = ans.min(1 + dfs(j + 1, nums, f));
                }
            }
            f[i] = ans;
            ans
        }

        let ans = dfs(0, &nums, &mut f);
        if ans < INF { ans } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2464](https://leetcode.cn/problems/minimum-subarrays-in-a-valid-split/description/) · [LeetCode #2464](https://leetcode.com/problems/minimum-subarrays-in-a-valid-split/description/)。
