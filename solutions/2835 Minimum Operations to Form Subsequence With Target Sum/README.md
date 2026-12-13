# [2835. 使子序列的和等于目标的最少操作次数 (Minimum Operations to Form Subsequence With Target Sum)](https://leetcode.cn/problems/minimum-operations-to-form-subsequence-with-target-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-form-subsequence-with-target-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-form-subsequence-with-target-sum/description/) | 源码：[JavaScript](./2835%20Minimum%20Operations%20to%20Form%20Subsequence%20With%20Target%20Sum.js) · [Go](./2835%20Minimum%20Operations%20to%20Form%20Subsequence%20With%20Target%20Sum.go) · [Rust](./2835%20Minimum%20Operations%20to%20Form%20Subsequence%20With%20Target%20Sum.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的数组&nbsp;<code>nums</code>&nbsp;，它包含 <strong>非负</strong>&nbsp;整数，且全部为 <code>2</code>&nbsp;的幂，同时给你一个整数&nbsp;<code>target</code>&nbsp;。</p>

<p>一次操作中，你必须对数组做以下修改：</p>

<ul>
	<li>选择数组中一个元素&nbsp;<code>nums[i]</code>&nbsp;，满足&nbsp;<code>nums[i] &gt; 1</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[i]</code>&nbsp;从数组中删除。</li>
	<li>在 <code>nums</code>&nbsp;的 <strong>末尾</strong>&nbsp;添加 <strong>两个</strong>&nbsp;数，值都为&nbsp;<code>nums[i] / 2</code>&nbsp;。</li>
</ul>

<p>你的目标是让 <code>nums</code>&nbsp;的一个 <strong>子序列</strong>&nbsp;的元素和等于&nbsp;<code>target</code>&nbsp;，请你返回达成这一目标的 <strong>最少操作次数</strong>&nbsp;。如果无法得到这样的子序列，请你返回 <code>-1</code>&nbsp;。</p>

<p>数组中一个 <strong>子序列</strong>&nbsp;是通过删除原数组中一些元素，并且不改变剩余元素顺序得到的剩余数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,8], target = 7
<b>输出：</b>1
<b>解释：</b>第一次操作中，我们选择元素 nums[2] 。数组变为 nums = [1,2,4,4] 。
这时候，nums 包含子序列 [1,2,4] ，和为 7 。
无法通过更少的操作得到和为 7 的子序列。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,32,1,2], target = 12
<b>输出：</b>2
<b>解释：</b>第一次操作中，我们选择元素 nums[1] 。数组变为 nums = [1,1,2,16,16] 。
第二次操作中，我们选择元素 nums[3] 。数组变为 nums = [1,1,2,16,8,8] 。
这时候，nums 包含子序列 [1,1,2,8] ，和为 12 。
无法通过更少的操作得到和为 12 的子序列。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,32,1], target = 35
<b>输出：</b>-1
<b>解释：</b>无法得到和为 35 的子序列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 2<sup>30</sup></code></li>
	<li><code>nums</code>&nbsp;只包含非负整数，且均为 2 的幂。</li>
	<li><code>1 &lt;= target &lt; 2<sup>31</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 位运算

> **思考**
>
> 操作把一个大于 $1$ 的幂次拆成两个相等的较小幂次，数组总和不变。若总和小于 $\textit{target}$ 则无解。按位统计后，从低到高凑齐 $\textit{target}$ 的每一个 $1$：不足时把更高位拆下来，拆一次计一次操作。

观察题目中的操作，我们发现，每次操作实际上是把一个大于 $1$ 的数拆分为两个相等的数，这意味着操作后数组的元素和不会发生变化。因此，如果数组的元素和 $s$ 小于 $\textit{target}$，则无法通过题目描述的操作得到和为 $\textit{target}$ 的子序列，直接返回 $-1$ 即可。否则，我们一定可以通过拆分操作，使得数组某个子序列的元素和等于 $\textit{target}$。

另外，拆分操作实际上会把二进制高位为 $1$ 的数置为 $0$，并把低一位的数加上 $2$。因此，我们先用一个长度为 $32$ 的数组记录数组 $\textit{nums}$ 所有元素的二进制表示中每个二进制位上 $1$ 的出现次数。

接下来，从 $\textit{target}$ 的低位开始遍历，对于 $\textit{target}$ 的第 $i$ 位，如果当前位数字为 $0$，则直接跳过，即 $i = i + 1$。如果当前位数字为 $1$，我们需要在数组 $\textit{cnt}$ 中，找到最小的数字 $j$（其中 $j \ge i$），使得 $\textit{cnt}[j] \gt 0$，然后我们将该位的数字 $1$ 往低位 $i$ 拆分，即把 $\textit{cnt}[j]$ 减 $1$，而 $\textit{cnt}[i..j-1]$ 的每一位置为 $1$，操作次数为 $j-i$。接下来，我们令 $j = i$，然后 $i = i + 1$。重复上述操作，直到 $i$ 超出数组 $\textit{cnt}$ 的下标范围，返回此时的操作次数。

注意，如果 $j \lt i$，实际上两个低位的 $1$ 可以合并成一个高一位的 $1$。因此，如果 $j \lt i$，我们将 $\frac{\textit{cnt}[j]}{2}$ 加到 $\textit{cnt}[j+1]$ 中，并将 $\textit{cnt}[j]$ 取模 $2$，然后令 $j = j + 1$，继续上述操作。

时间复杂度 $O(n \log M)$，空间复杂度 $O(\log M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Greedy + Bit Manipulation

> **Thinking**
>
> Each operation splits a power of two into two equal smaller ones and leaves the total sum unchanged. If the sum is below $\textit{target}$, there is no answer. After counting bits, we satisfy each $1$ of $\textit{target}$ from low to high, splitting a higher bit when the current bit is short, and charge one operation per split.

Observing the operation in the problem, we find that each operation actually splits a number greater than $1$ into two equal numbers, which means that the sum of the elements in the array will not change after the operation. Therefore, if the sum of the elements in the array $s$ is less than $\textit{target}$, it is impossible to obtain a subsequence with a sum of $\textit{target}$ through the operation described in the problem, and we can directly return $-1$. Otherwise, we can definitely make the sum of some subsequences in the array equal to $\textit{target}$ through the split operation.

In addition, the split operation will actually set the binary high bit of the number to $0$ and add $2$ to the lower bit. Therefore, we first use an array of length $32$ to record the number of times $1$ appears on each binary bit in the binary representation of all elements in the array $\textit{nums}$.

Next, starting from the low bit of $\textit{target}$, for the $i$th bit of $\textit{target}$, if the current bit number is $0$, skip it directly, that is, $i = i + 1$. If the current bit number is $1$, we need to find the smallest number $j$ (where $j \ge i$) in the array $\textit{cnt}$ such that $\textit{cnt}[j] > 0$, and then we split the number $1$ at this bit to the lower bit $i$, that is, subtract $1$ from $\textit{cnt}[j]$, and set each bit from $i$ to $j-1$ in $\textit{cnt}$ to $1$, and the number of operations is $j-i$. Next, we let $j = i$, and then $i = i + 1$. Repeat the above operation until $i$ exceeds the index range of the array $\textit{cnt}$, and return the number of operations at this time.

Note that if $j < i$, actually two lower bits of $1$ can be combined into a higher bit of $1$. Therefore, if $j < i$, we add $\frac{\textit{cnt}[j]}{2}$ to $\textit{cnt}[j+1]$, and take $\textit{cnt}[j]$ modulo $2$, then let $j = j + 1$, and continue the above operation.

The time complexity is $O(n \log M)$, and the space complexity is $O(\log M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 target"]) --> A["统计总和 s 与各二进制位数量 cnt[0..31]"]
    A --> B{"s 小于 target?"}
    B -->|"是"| C(["无法凑出返回 -1"])
    B -->|"否"| D["从低到高枚举位 i，维护可用低位和"]
    D --> E{"target 第 i 位为 1 且可用低位和不足?"}
    E -->|"是"| F["拆解更高非零位 j，累加操作次数 j - i"]
    E -->|"否"| G["扣除 2 的 i 次方并继续处理更高位"]
    F --> G
    G --> D
    D -->|"全部位处理完"| Z(["返回最少操作次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2835 Minimum Operations to Form Subsequence With Target Sum.js](./2835%20Minimum%20Operations%20to%20Form%20Subsequence%20With%20Target%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-form-subsequence-with-target-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function minOperations(nums, target) {
    let s = 0;
    const cnt = Array(32).fill(0);
    for (const x of nums){
        s += x;
        for(let i = 0; i < 32; ++i){
            if (x >> i & 1) {
                ++cnt[i];
            }
        }
    }
    if (s < target) {
        return -1;
    }
    let [ans, i, j] = [
        0,
        0,
        0
    ];
    while(1){
        while(i < 32 && (target >> i & 1) === 0){
            ++i;
        }
        if (i === 32) {
            return ans;
        }
        while(j < i){
            cnt[j + 1] += cnt[j] >> 1;
            cnt[j] %= 2;
            ++j;
        }
        while(cnt[j] == 0){
            cnt[j] = 1;
            j++;
        }
        ans += j - i;
        cnt[j]--;
        j = i;
        i++;
    }
}
```

### Go

> 源码：[2835 Minimum Operations to Form Subsequence With Target Sum.go](./2835%20Minimum%20Operations%20to%20Form%20Subsequence%20With%20Target%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-form-subsequence-with-target-sum/description/

func minOperations(nums []int, target int) (ans int) {
	s := 0
	cnt := [32]int{}
	for _, x := range nums {
		s += x
		for i := 0; i < 32; i++ {
			if x>>i&1 > 0 {
				cnt[i]++
			}
		}
	}
	if s < target {
		return -1
	}
	var i, j int
	for {
		for i < 32 && target>>i&1 == 0 {
			i++
		}
		if i == 32 {
			return
		}
		for j < i {
			cnt[j+1] += cnt[j] >> 1
			cnt[j] %= 2
			j++
		}
		for cnt[j] == 0 {
			cnt[j] = 1
			j++
		}
		ans += j - i
		cnt[j]--
		j = i
		i++
	}
}
```

### Rust

> 源码：[2835 Minimum Operations to Form Subsequence With Target Sum.rs](./2835%20Minimum%20Operations%20to%20Form%20Subsequence%20With%20Target%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-form-subsequence-with-target-sum/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, target: i32) -> i32 {
        let mut s = 0i64;
        let mut cnt = [0i64; 32];
        for x in nums {
            s += x as i64;
            for i in 0..31 {
                if (x >> i) & 1 == 1 {
                    cnt[i] += 1;
                }
            }
        }
        if s < target as i64 {
            return -1;
        }
        let mut ans = 0i32;
        let mut i = 0usize;
        let mut j = 0usize;
        loop {
            while i < 32 && ((target >> i) & 1) == 0 {
                i += 1;
            }
            if i == 32 {
                return ans;
            }
            while j < i {
                cnt[j + 1] += cnt[j] >> 1;
                cnt[j] %= 2;
                j += 1;
            }
            while cnt[j] == 0 {
                cnt[j] = 1;
                j += 1;
            }
            ans += (j - i) as i32;
            cnt[j] -= 1;
            j = i;
            i += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2835](https://leetcode.cn/problems/minimum-operations-to-form-subsequence-with-target-sum/description/) · [LeetCode #2835](https://leetcode.com/problems/minimum-operations-to-form-subsequence-with-target-sum/description/)。
