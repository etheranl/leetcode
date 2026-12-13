# [2614. 对角线上的质数 (Prime In Diagonal)](https://leetcode.cn/problems/prime-in-diagonal/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`矩阵`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/prime-in-diagonal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/prime-in-diagonal/description/) | 源码：[JavaScript](./2614%20Prime%20In%20Diagonal.js) · [Go](./2614%20Prime%20In%20Diagonal.go) · [Rust](./2614%20Prime%20In%20Diagonal.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的二维整数数组 <code>nums</code> 。</p>

<p>返回位于 <code>nums</code> 至少一条 <strong>对角线</strong> 上的最大 <strong>质数</strong> 。如果任一对角线上均不存在质数，返回<em> 0 。</em></p>

<p>注意：</p>

<ul>
	<li>如果某个整数大于 <code>1</code> ，且不存在除 <code>1</code> 和自身之外的正整数因子，则认为该整数是一个质数。</li>
	<li>如果存在整数 <code>i</code> ，使得&nbsp;<code>nums[i][i] = val</code> 或者&nbsp;<code>nums[i][nums.length - i - 1]= val</code> ，则认为整数 <code>val</code> 位于 <code>nums</code> 的一条对角线上。</li>
</ul>

<p><img alt="" src="./images/screenshot-2023-03-06-at-45648-pm.png" style="width: 181px; height: 121px;" /></p>

<p>在上图中，一条对角线是 <strong>[1,5,9]</strong> ，而另一条对角线是<strong> [3,5,7]</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [[1,2,3],[5,6,7],[9,10,11]]
<strong>输出：</strong>11
<strong>解释：</strong>数字 1、3、6、9 和 11 是所有 "位于至少一条对角线上" 的数字。由于 11 是最大的质数，故返回 11 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [[1,2,3],[5,17,7],[9,11,10]]
<strong>输出：</strong>17
<strong>解释：</strong>数字 1、3、9、10 和 17 是所有满足"位于至少一条对角线上"的数字。由于 17 是最大的质数，故返回 17 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 300</code></li>
	<li><code>nums.length == nums<sub>i</sub>.length</code></li>
	<li><code>1 &lt;= nums<span style="">[i][j]</span>&nbsp;&lt;= 4*10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 模拟

> **思考**
>
> 只需考察主、副对角线上的数，矩阵阶不超过 $300$，每个数不超过 $4\times 10^6$。对对角元做试除判断质数，复杂度约 $O(n \sqrt{M})$，足以通过。
>
> 小于 $2$ 的数不是质数；其余试除到平方根。遍历时同时更新两条对角线上的最大质数。

我们实现一个函数 `is_prime`，判断一个数是否为质数。

然后遍历数组，判断对角线上的数是否为质数，如果是，更新答案。

时间复杂度 $O(n \sqrt{M})$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别为数组的行数和数组中的最大值。

## Solution Explanation (English)

### Solution 1: Math + Simulation

> **Thinking**
>
> Only the two diagonals matter. The order is at most $300$ and values at most $4\times 10^6$, so trial division on diagonal entries, $O(n \sqrt{M})$, is enough.
>
> Integers below $2$ are not prime; others are tested up to the square root. We scan both diagonals and keep the largest prime.

We implement a function `is_prime` to check whether a number is prime.

Then we iterate the array and check whether the numbers on the diagonals are prime. If so, we update the answer.

The time complexity is $O(n \sqrt{M})$, and the space complexity is $O(1)$, where $n$ and $M$ are the number of rows of the array and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入方阵 nums"]) --> A["初始化最大质数 ans = 0"]
    A --> B["遍历行下标 i = 0 到 n-1"]
    B --> C["提取主对角元 nums[i][i] 与副对角元 nums[i][n-1-i]"]
    C --> D{"对角元素 ≥ 2 且试除 2..sqrt 无因数?"}
    D -->|"是"| E["用该质数更新 ans = max(ans, val)"]
    D -->|"否"| F{"遍历完所有行?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2614 Prime In Diagonal.js](./2614%20Prime%20In%20Diagonal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/prime-in-diagonal/description/
 */

/**
 * @param {number[][]} nums
 * @return {number}
 */
var diagonalPrime = function (nums) {
    let ans = 0;
    const n = nums.length;
    for (let i = 0; i < n; i++) {
        if (isPrime(nums[i][i])) {
            ans = Math.max(ans, nums[i][i]);
        }
        if (isPrime(nums[i][n - i - 1])) {
            ans = Math.max(ans, nums[i][n - i - 1]);
        }
    }
    return ans;
};

function isPrime(x) {
    if (x < 2) {
        return false;
    }
    for (let i = 2; i * i <= x; i++) {
        if (x % i === 0) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[2614 Prime In Diagonal.go](./2614%20Prime%20In%20Diagonal.go)

```go
// @desc see:https://leetcode.com/problems/prime-in-diagonal/description/

func diagonalPrime(nums [][]int) (ans int) {
	n := len(nums)
	for i, row := range nums {
		if isPrime(row[i]) {
			ans = max(ans, row[i])
		}
		if isPrime(row[n-i-1]) {
			ans = max(ans, row[n-i-1])
		}
	}
	return
}

func isPrime(x int) bool {
	if x < 2 {
		return false
	}
	for i := 2; i <= x/i; i++ {
		if x%i == 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[2614 Prime In Diagonal.rs](./2614%20Prime%20In%20Diagonal.rs)

```rust
// @desc see:https://leetcode.com/problems/prime-in-diagonal/description/

impl Solution {
    pub fn diagonal_prime(nums: Vec<Vec<i32>>) -> i32 {
        let mut ans = 0;
        let n = nums.len();

        for (i, row) in nums.iter().enumerate() {
            if Self::is_prime(row[i]) && row[i] > ans {
                ans = row[i];
            }
            if Self::is_prime(row[n - i - 1]) && row[n - i - 1] > ans {
                ans = row[n - i - 1];
            }
        }

        ans
    }

    fn is_prime(n: i32) -> bool {
        if n < 2 {
            return false;
        }

        let upper = (n as f64).sqrt() as i32;
        for i in 2..=upper {
            if n % i == 0 {
                return false;
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2614](https://leetcode.cn/problems/prime-in-diagonal/description/) · [LeetCode #2614](https://leetcode.com/problems/prime-in-diagonal/description/)。
