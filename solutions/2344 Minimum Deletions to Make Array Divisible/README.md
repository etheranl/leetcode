# [2344. 使数组可以被整除的最少删除次数 (Minimum Deletions to Make Array Divisible)](https://leetcode.cn/problems/minimum-deletions-to-make-array-divisible/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`最大公约数`、`数论`、`排序`、`堆（优先队列）`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-deletions-to-make-array-divisible/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/description/) | 源码：[JavaScript](./2344%20Minimum%20Deletions%20to%20Make%20Array%20Divisible.js) · [Go](./2344%20Minimum%20Deletions%20to%20Make%20Array%20Divisible.go) · [Rust](./2344%20Minimum%20Deletions%20to%20Make%20Array%20Divisible.rs)

## 题目描述

<p>给你两个正整数数组&nbsp;<code>nums</code> 和&nbsp;<code>numsDivide</code>&nbsp;。你可以从&nbsp;<code>nums</code>&nbsp;中删除任意数目的元素。</p>

<p>请你返回使 <code>nums</code>&nbsp;中 <strong>最小</strong>&nbsp;元素可以整除 <code>numsDivide</code>&nbsp;中所有元素的 <strong>最少</strong>&nbsp;删除次数。如果无法得到这样的元素，返回 <code>-1</code>&nbsp;。</p>

<p>如果&nbsp;<code>y % x == 0</code>&nbsp;，那么我们说整数&nbsp;<code>x</code>&nbsp;整除&nbsp;<code>y</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [2,3,2,4,3], numsDivide = [9,6,9,3,15]
<b>输出：</b>2
<b>解释：</b>
[2,3,2,4,3] 中最小元素是 2 ，它无法整除 numsDivide 中所有元素。
我们从 nums 中删除 2 个大小为 2 的元素，得到 nums = [3,4,3] 。
[3,4,3] 中最小元素为 3 ，它可以整除 numsDivide 中所有元素。
可以证明 2 是最少删除次数。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [4,3,6], numsDivide = [8,2,6,10]
<b>输出：</b>-1
<b>解释：</b>
我们想 nums 中的最小元素可以整除 numsDivide 中的所有元素。
没有任何办法可以达到这一目的。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length, numsDivide.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], numsDivide[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 排序

> **思考**
>
> 删去若干元素后，剩下的最小值须整除 $\textit{numsDivide}$ 中每一个。该最小值必是 $\gcd(\textit{numsDivide})$ 的因子。 $n$ 可达 $10^5$。
>
> 先求 $x=\gcd(\textit{numsDivide})$，再将 $\textit{nums}$ 升序扫描，第一个整除 $x$ 的值之前的个数即为删除次数；若没有则无解。

如果一个元素能整除数组 $\textit{numsDivide}$ 所有元素，那么这个元素是所有 $\textit{numsDivide}[i]$ 的最大公约数 $x$ 的因子。因此，我们可以先求出 $\textit{numsDivide}$ 的最大公约数 $x$。

接下来，将数组 $\textit{nums}$ 排序，然后从头到尾遍历数组 $\textit{nums}$，找到第一个是最大公约数 $x$ 的因子的元素，返回当前元素下标即可。

时间复杂度 $O(m + \log M + n \log n)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums}$ 和 $\textit{numsDivide}$ 的长度，而 $M$ 是数组 $\textit{numsDivide}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Math + Sorting

> **Thinking**
>
> After deletions the remaining minimum must divide every entry of $\textit{numsDivide}$, hence it is a divisor of $x=\gcd(\textit{numsDivide})$. $n$ can be $10^5$.
>
> Compute $x$, sort $\textit{nums}$, and return the index of the first divisor of $x$. If none exists, the answer is $-1$.

If an element can divide every value in $\textit{numsDivide}$, it is a divisor of their GCD $x$. Compute $x$, sort $\textit{nums}$, and return the index of the first divisor of $x$.

The time complexity is $O(m + \log M + n \log n)$, where $n$ and $m$ are the lengths of $\textit{nums}$ and $\textit{numsDivide}$, and $M$ is the maximum value in $\textit{numsDivide}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 numsDivide"]) --> A["计算 numsDivide 所有元素的最大公约数 g"]
    A --> B["将 nums 升序排列"]
    B --> C["从左到右扫描 nums[i]"]
    C --> D{"g 能被 nums[i] 整除?"}
    D -->|"是"| E(["返回需删除的前缀个数 i"])
    D -->|"否"| C
    C -->|"遍历结束未找到"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2344 Minimum Deletions to Make Array Divisible.js](./2344%20Minimum%20Deletions%20to%20Make%20Array%20Divisible.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} numsDivide
 * @return {number}
 */
var minOperations = function(nums, numsDivide) {
  const targetGcd = numsDivide.reduce(gcd);
  nums.sort((a, b) => a - b);

  for (let i = 0; i < nums.length; i++) {
    if (targetGcd % nums[i] === 0) {
      return i;
    }
  }

  return -1;

  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }
};
```

### Go

> 源码：[2344 Minimum Deletions to Make Array Divisible.go](./2344%20Minimum%20Deletions%20to%20Make%20Array%20Divisible.go)

```go
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/description/

func minOperations(nums []int, numsDivide []int) int {
	x := 0
	for _, v := range numsDivide {
		x = gcd(x, v)
	}
	sort.Ints(nums)
	for i, v := range nums {
		if x%v == 0 {
			return i
		}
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

> 源码：[2344 Minimum Deletions to Make Array Divisible.rs](./2344%20Minimum%20Deletions%20to%20Make%20Array%20Divisible.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/description/

use std::mem;

impl Solution {
    fn gcd(mut x: u32, mut y: u32) -> u32 {
        while y != 0 {
            (x, y) = (y, x % y);
        }

        x
    }

    fn partition_by(nums: &mut [u32], mut f: impl FnMut(u32) -> bool) -> usize {
        let mut result = 0;
        let mut iter = nums.iter_mut();

        'outer: while let Some(left) = iter.next() {
            if !f(*left) {
                loop {
                    if let Some(right) = iter.next_back() {
                        if f(*right) {
                            mem::swap(left, right);

                            break;
                        }
                    } else {
                        break 'outer;
                    }
                }
            }

            result += 1;
        }

        result
    }

    pub fn min_operations(nums: Vec<i32>, nums_divide: Vec<i32>) -> i32 {
        let vec_i32_to_u32 = |v: Vec<i32>| v.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut nums = vec_i32_to_u32(nums);
        let nums_divide = vec_i32_to_u32(nums_divide);
        let mut gcd = 0;

        for num in nums_divide {
            gcd = Self::gcd(num, gcd);
        }

        let nums = nums.as_mut_slice();
        let split = Self::partition_by(nums, |num| gcd % num == 0);
        let (left, right) = nums.split_at(split);

        left.iter().copied().min().map_or(-1, |min| {
            right.iter().fold(0, |count, &num| count + i32::from(num < min))
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2344](https://leetcode.cn/problems/minimum-deletions-to-make-array-divisible/description/) · [LeetCode #2344](https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/description/)。
