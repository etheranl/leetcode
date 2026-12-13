# [2859. 计算 K 置位下标对应元素的和 (Sum of Values at Indices With K Set Bits)](https://leetcode.cn/problems/sum-of-values-at-indices-with-k-set-bits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-values-at-indices-with-k-set-bits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-values-at-indices-with-k-set-bits/description/) | 源码：[JavaScript](./2859%20Sum%20of%20Values%20at%20Indices%20With%20K%20Set%20Bits.js) · [Go](./2859%20Sum%20of%20Values%20at%20Indices%20With%20K%20Set%20Bits.go) · [Rust](./2859%20Sum%20of%20Values%20at%20Indices%20With%20K%20Set%20Bits.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p>请你用整数形式返回 <code>nums</code> 中的特定元素之 <strong>和</strong> ，这些特定元素满足：其对应下标的二进制表示中恰存在 <code>k</code> 个置位。</p>

<p>整数的二进制表示中的 1 就是这个整数的 <strong>置位</strong> 。</p>

<p>例如，<code>21</code> 的二进制表示为 <code>10101</code> ，其中有 <code>3</code> 个置位。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,10,1,5,2], k = 1
<strong>输出：</strong>13
<strong>解释：</strong>下标的二进制表示是： 
0 = 000<sub>2</sub>
1 = 001<sub>2</sub>
2 = 010<sub>2</sub>
3 = 011<sub>2</sub>
4 = 100<sub>2 
</sub>下标 1、2 和 4 在其二进制表示中都存在 k = 1 个置位。
因此，答案为 nums[1] + nums[2] + nums[4] = 13 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,3,2,1], k = 2
<strong>输出：</strong>1
<strong>解释：</strong>下标的二进制表示是： 
0 = 00<sub>2</sub>
1 = 01<sub>2</sub>
2 = 10<sub>2</sub>
3 = 11<sub>2
</sub>只有下标 3 的二进制表示中存在 k = 2 个置位。
因此，答案为 nums[3] = 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n$ 不大，直接判断每个下标的二进制 $1$ 的个数是否等于 $k$ 并累加对应元素即可。

我们直接遍历每个下标 $i$，判断其二进制表示中 $1$ 的个数是否等于 $k$，如果等于则将其对应的元素累加到答案 $\textit{ans}$ 中。

遍历结束后，返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n$ is small enough that we can test `bit_count` of every index against $k$ and sum the matching values.

We directly traverse each index $i$, and check whether the number of $1$s in its binary representation is equal to $k$. If it is, we add the corresponding element to the answer $\textit{ans}$.

After the traversal ends, we return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["初始化累加和 ans = 0，遍历下标 i = 0..n-1"]
    A --> B["用 n &= n - 1 循环统计 i 的二进制 1 个数"]
    B --> C{"置位个数等于 k?"}
    C -->|"是"| D["ans 加上 nums[i]"]
    C -->|"否"| A
    D --> A
    A -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2859 Sum of Values at Indices With K Set Bits.js](./2859%20Sum%20of%20Values%20at%20Indices%20With%20K%20Set%20Bits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-values-at-indices-with-k-set-bits/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function sumIndicesWithKSetBits(nums, k) {
    let ans = 0;
    for(let i = 0; i < nums.length; ++i){
        if (bitCount(i) === k) {
            ans += nums[i];
        }
    }
    return ans;
}
function bitCount(n) {
    let count = 0;
    while(n){
        n &= n - 1;
        count++;
    }
    return count;
}
```

### Go

> 源码：[2859 Sum of Values at Indices With K Set Bits.go](./2859%20Sum%20of%20Values%20at%20Indices%20With%20K%20Set%20Bits.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-values-at-indices-with-k-set-bits/description/

func sumIndicesWithKSetBits(nums []int, k int) (ans int) {
	for i, x := range nums {
		if bits.OnesCount(uint(i)) == k {
			ans += x
		}
	}
	return
}
```

### Rust

> 源码：[2859 Sum of Values at Indices With K Set Bits.rs](./2859%20Sum%20of%20Values%20at%20Indices%20With%20K%20Set%20Bits.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-values-at-indices-with-k-set-bits/description/

impl Solution {
    pub fn combinations(n: u8, mut k: u8, base: usize, f: &mut impl FnMut(usize) -> bool) -> bool {
        if k == 0 {
            f(base)
        } else {
            k -= 1;

            for i in k..n {
                if Self::combinations(i, k, base | (1 << i), f) {
                    return true;
                }
            }

            false
        }
    }

    pub fn sum_indices_with_k_set_bits(nums: Vec<i32>, k: i32) -> i32 {
        let mut result = 0;

        Self::combinations(16, k as _, 0, &mut |index| {
            nums.get(index).is_none_or(|num| {
                result += num;

                false
            })
        });

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2859](https://leetcode.cn/problems/sum-of-values-at-indices-with-k-set-bits/description/) · [LeetCode #2859](https://leetcode.com/problems/sum-of-values-at-indices-with-k-set-bits/description/)。
