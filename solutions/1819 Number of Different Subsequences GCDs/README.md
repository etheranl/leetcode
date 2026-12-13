# [1819. 序列中不同最大公约数的数目 (Number of Different Subsequences GCDs)](https://leetcode.cn/problems/number-of-different-subsequences-gcds/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`计数`、`最大公约数`、`数论`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-different-subsequences-gcds/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-different-subsequences-gcds/description/) | 源码：[JavaScript](./1819%20Number%20of%20Different%20Subsequences%20GCDs.js) · [Go](./1819%20Number%20of%20Different%20Subsequences%20GCDs.go) · [Rust](./1819%20Number%20of%20Different%20Subsequences%20GCDs.rs)

## 题目描述

<p>给你一个由正整数组成的数组 <code>nums</code> 。</p>

<p>数字序列的 <strong>最大公约数</strong> 定义为序列中所有整数的共有约数中的最大整数。</p>

<ul>
	<li>例如，序列 <code>[4,6,16]</code> 的最大公约数是 <code>2</code> 。</li>
</ul>

<p>数组的一个 <strong>子序列</strong> 本质是一个序列，可以通过删除数组中的某些元素（或者不删除）得到。</p>

<ul>
	<li>例如，<code>[2,5,10]</code> 是 <code>[1,2,1,<strong>2</strong>,4,1,<strong>5</strong>,<strong>10</strong>]</code> 的一个子序列。</li>
</ul>

<p>计算并返回 <code>nums</code> 的所有 <strong>非空</strong> 子序列中 <strong>不同</strong> 最大公约数的 <strong>数目</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/image-1.png" />
<pre>
<strong>输入：</strong>nums = [6,10,3]
<strong>输出：</strong>5
<strong>解释：</strong>上图显示了所有的非空子序列与各自的最大公约数。
不同的最大公约数为 6 、10 、3 、2 和 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,15,40,5,6]
<strong>输出：</strong>7
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= nums[i] <= 2 * 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 数学

> **思考**
>
> 子序列的 GCD 种类数最多不超过数组最大值 $mx$，但子序列有 $2^n$ 个， $n\le 10^5$，不能枚举。
>
> 一个数 $x$ 能成为某子序列的 GCD，当且仅当数组中 $x$ 的若干倍数的 GCD 恰好为 $x$。对每个 $x\in[1,mx]$ 枚举其倍数并累积 gcd，一旦得到 $x$ 即可计数并停止。倍数枚举的调和级数总复杂度为 $O(mx \log mx)$。

对于数组 $\textit{nums}$ 的所有子序列，其最大公约数一定不超过数组中的最大值 $mx$。

因此我们可以枚举 $[1,.. mx]$ 中的每个数 $x$，判断 $x$ 是否为数组 $\textit{nums}$ 的子序列的最大公约数，如果是，则答案加一。

那么问题转换为：判断 $x$ 是否为数组 $\textit{nums}$ 的子序列的最大公约数。我们可以通过枚举 $x$ 的倍数 $y$，判断 $y$ 是否在数组 $\textit{nums}$ 中，如果 $y$ 在数组 $\textit{nums}$ 中，则计算 $y$ 的最大公约数 $g$，如果出现 $g = x$，则 $x$ 是数组 $\textit{nums}$ 的子序列的最大公约数。

时间复杂度 $O(n + M \log M)$，空间复杂度 $O(M)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Enumeration + Mathematics

> **Thinking**
>
> Every subsequence GCD is at most the array maximum $mx$, yet there are $2^n$ subsequences and $n\le 10^5$, so we cannot enumerate them.
>
> A value $x$ is some subsequence GCD iff the GCD of the multiples of $x$ that appear in the array is exactly $x$. For each $x\in[1,mx]$ walk those multiples, updating a running gcd, and count $x$ as soon as the gcd becomes $x$. The harmonic sum of multiples is $O(mx \log mx)$.

For all sub-sequences of the array $\textit{nums}$, their greatest common divisor (GCD) will not exceed the maximum value $mx$ in the array.

Therefore, we can enumerate each number $x$ in $[1,.. mx]$, and determine whether $x$ is the GCD of a sub-sequence of the array $\textit{nums}$. If it is, then we increment the answer by one.

So the problem is transformed into: determining whether $x$ is the GCD of a sub-sequence of the array $\textit{nums}$. We can do this by enumerating the multiples $y$ of $x$, and checking whether $y$ exists in the array $\textit{nums}$. If $y$ exists in the array $\textit{nums}$, then we calculate the GCD $g$ of $y$. If $g = x$ occurs, then $x$ is the GCD of a sub-sequence of the array $\textit{nums}$.

The time complexity is $O(n + M \log M)$, and the space complexity is $O(M)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum value in the array $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["求最大值 maxNum 并用布尔数组 exists 标记元素"]
    A --> B{"枚举候选公约数 x = 1..maxNum"}
    B -->|"未结束"| C["初始化 g = 0，枚举倍数 y = x, 2x.. ≤ maxNum"]
    C --> D{"exists[y] 为 true?"}
    D -->|"是"| E["更新 g = gcd(g, y)"]
    E --> F{"g == x?"}
    F -->|"是"| G["ans 加 1，跳出内层枚举"]
    G --> B
    D -->|"否"| C
    F -->|"否"| C
    B -->|"结束"| Z(["返回不同 GCD 个数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1819 Number of Different Subsequences GCDs.js](./1819%20Number%20of%20Different%20Subsequences%20GCDs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-different-subsequences-gcds/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var countDifferentSubsequenceGCDs = function(nums) {
  const maxNum = Math.max(...nums);
  const exists = new Array(maxNum + 1).fill(false);
  let result = 0;

  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return a;
  }

  for (const num of nums) {
    exists[num] = true;
  }

  for (let i = 1; i <= maxNum; i++) {
    let currentGcd = 0;
    for (let j = i; j <= maxNum; j += i) {
      if (exists[j]) {
        currentGcd = currentGcd ? gcd(currentGcd, j) : j;
      }
    }
    if (currentGcd === i) result++;
  }

  return result;
};
```

### Go

> 源码：[1819 Number of Different Subsequences GCDs.go](./1819%20Number%20of%20Different%20Subsequences%20GCDs.go)

```go
// @desc see:https://leetcode.com/problems/number-of-different-subsequences-gcds/description/

func countDifferentSubsequenceGCDs(nums []int) (ans int) {
	mx := slices.Max(nums)
	vis := make([]bool, mx+1)
	for _, x := range nums {
		vis[x] = true
	}
	for x := 1; x <= mx; x++ {
		g := 0
		for y := x; y <= mx; y += x {
			if vis[y] {
				g = gcd(g, y)
				if g == x {
					ans++
					break
				}
			}
		}
	}
	return
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[1819 Number of Different Subsequences GCDs.rs](./1819%20Number%20of%20Different%20Subsequences%20GCDs.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-different-subsequences-gcds/description/

impl Solution {
    pub fn count_different_subsequence_gc_ds(nums: Vec<i32>) -> i32 {
        let mut nums_set =
            vec![false; nums.iter().fold(0_usize, |max, &x| max.max(x.cast_unsigned() as usize))].into_boxed_slice();

        for num in nums {
            nums_set[num.cast_unsigned() as usize - 1] = true;
        }

        let n = nums_set.len();

        let multiples = (0..n)
            .map(|i| {
                nums_set[i..]
                    .iter()
                    .step_by(i + 1)
                    .fold(0, |sum, &x| sum + u32::from(x))
            })
            .collect::<Box<_>>();

        drop(nums_set);

        let mut result = 0;

        for i in 0..n {
            let mut iter = multiples[i..].iter().step_by(i + 1).copied();
            let first_count = iter.next().unwrap();

            result += i32::from(first_count != 0 && iter.all(|count| count != first_count));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1819](https://leetcode.cn/problems/number-of-different-subsequences-gcds/description/) · [LeetCode #1819](https://leetcode.com/problems/number-of-different-subsequences-gcds/description/)。
