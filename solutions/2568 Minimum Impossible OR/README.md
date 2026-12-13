# [2568. 最小无法得到的或值 (Minimum Impossible OR)](https://leetcode.cn/problems/minimum-impossible-or/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`脑筋急转弯`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-impossible-or/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-impossible-or/description/) | 源码：[JavaScript](./2568%20Minimum%20Impossible%20OR.js) · [Go](./2568%20Minimum%20Impossible%20OR.go) · [Rust](./2568%20Minimum%20Impossible%20OR.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>如果存在一些整数满足&nbsp;<code>0 &lt;= index<sub>1</sub> &lt; index<sub>2</sub> &lt; ... &lt; index<sub>k</sub> &lt; nums.length</code>&nbsp;，得到&nbsp;<code>nums[index<sub>1</sub>] | nums[index<sub>2</sub>] | ... | nums[index<sub>k</sub>] = x</code>&nbsp;，那么我们说&nbsp;<code>x</code>&nbsp;是&nbsp;<strong>可表达的</strong>&nbsp;。换言之，如果一个整数能由&nbsp;<code>nums</code>&nbsp;的某个子序列的或运算得到，那么它就是可表达的。</p>

<p>请你返回 <code>nums</code>&nbsp;不可表达的 <strong>最小非零整数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [2,1]
<b>输出：</b>4
<b>解释：</b>1 和 2 已经在数组中，因为 nums[0] | nums[1] = 2 | 1 = 3 ，所以 3 是可表达的。由于 4 是不可表达的，所以我们返回 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [5,3,2]
<b>输出：</b>1
<b>解释：</b>1 是最小不可表达的数字。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 2 的幂

> **思考**
>
> “可表达”指能由数组某个非空子集按位或得到。或运算只会把位打开，若所有小于 $2^k$ 的幂都在数组中，则 $[1,2^{k+1}-1]$ 均可表达。
>
> 因此最小不可表达数必是某个缺失的 $2$ 的幂。把数组放入集合后，从 $2^0$ 起找第一个不在集合中的幂。

我们从整数 $1$ 开始考虑，如果 $1$ 是可表达的，那么它必须出现在数组 `nums` 中；如果 $2$ 是可表达的，那么它必须出现在数组 `nums` 中；如果 $1$ 和 $2$ 都是可表达的，那么它们的或运算 $3$ 也是可表达的，以此类推。

因此，我们可以枚举 $2$ 的幂，如果当前枚举的 $2^i$ 不在数组 `nums` 中，那么 $2^i$ 就是不可表达的最小整数。

时间复杂度 $O(n + \log M)$，空间复杂度 $O(n)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Enumerate Powers of 2

> **Thinking**
>
> A value is expressible if it is the bitwise OR of some nonempty subset. OR only turns bits on, so if every power below $2^k$ is present, every integer in $[1,2^{k+1}-1]$ is expressible.
>
> The smallest missing value is therefore a missing power of two. Store the array in a set and return the first $2^i$ that is absent.

We start from the integer $1$. If $1$ is expressible, it must appear in the array `nums`. If $2$ is expressible, it must also appear in the array `nums`. If both $1$ and $2$ are expressible, then their bitwise OR operation $3$ is also expressible, and so on.

Therefore, we can enumerate the powers of $2$. If the currently enumerated $2^i$ is not in the array `nums`, then $2^i$ is the smallest unexpressible integer.

The time complexity is $O(n + \log M)$, and the space complexity is $O(n)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum value in the array $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["将数组 nums 所有元素存入哈希集合 set"]
    A --> B["从 i = 0 起依次枚举 2 的幂 val = 1 左移 i 位"]
    B --> C{"val 是否存在于集合 set 中?"}
    C -->|"是"| D["指数 i 加 1 继续检验下一幂"]
    D --> B
    C -->|"否"| Z(["返回首个缺失的 2 的幂 val"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2568 Minimum Impossible OR.js](./2568%20Minimum%20Impossible%20OR.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-impossible-or/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minImpossibleOR(nums) {
    const s = new Set();
    for (const x of nums){
        s.add(x);
    }
    for(let i = 0;; ++i){
        if (!s.has(1 << i)) {
            return 1 << i;
        }
    }
}
```

### Go

> 源码：[2568 Minimum Impossible OR.go](./2568%20Minimum%20Impossible%20OR.go)

```go
// @desc see:https://leetcode.com/problems/minimum-impossible-or/description/

func minImpossibleOR(nums []int) int {
	s := map[int]bool{}
	for _, x := range nums {
		s[x] = true
	}
	for i := 0; ; i++ {
		if !s[1<<i] {
			return 1 << i
		}
	}
}
```

### Rust

> 源码：[2568 Minimum Impossible OR.rs](./2568%20Minimum%20Impossible%20OR.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-impossible-or/description/

impl Solution {
    pub fn min_impossible_or(nums: Vec<i32>) -> i32 {
        let mut bits = 0;

        for num in nums {
            if num.cast_unsigned().is_power_of_two() {
                bits |= num;
            }
        }

        (!bits).isolate_lowest_one()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2568](https://leetcode.cn/problems/minimum-impossible-or/description/) · [LeetCode #2568](https://leetcode.com/problems/minimum-impossible-or/description/)。
