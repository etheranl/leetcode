# [4059. 字典序最大的答案数组 (Lexicographically Largest Power Array)](https://leetcode.cn/problems/lexicographically-largest-power-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-largest-power-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-largest-power-array/description/) | 源码：[JavaScript](./4059%20Lexicographically%20Largest%20Power%20Array.js) · [Go](./4059%20Lexicographically%20Largest%20Power%20Array.go) · [Rust](./4059%20Lexicographically%20Largest%20Power%20Array.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。你可以重新排列其中的元素以形成任意 <strong>排列</strong> <code>perm</code>。</p>

<p>定义一个长度为 15 的数组 <code>power</code>。对于每个 <code>0 &lt;= i &lt; 15</code>，考查&nbsp;<code>perm</code> 的前 <code>j</code> 个元素的第 <code>(14 - i)</code>&nbsp;位，<code>power[i]</code>&nbsp;是满足这些位全为 <code>1</code>&nbsp;的最大整数 <code>j</code>（其中 <code>0 &lt;= j &lt;= n</code>）。</p>

<p>二进制位的位置从右向左编号，从第 <code>0</code>&nbsp;位开始。</p>

<p>返回可能得到的 <strong>字典序最大</strong> 的 <code>power</code> 数组。</p>

<p><strong>排列</strong> 是数组中所有元素的一种重新排列。</p>

<p><strong>置位</strong> 指的是数字在二进制表示中对应位的值为 1。</p>

<p>对于两个长度相同的数组，如果在它们不同的第一个下标处，数组 <code>a</code> 包含的元素大于数组 <code>b</code> 中的元素，则称数组 <code>a</code> 的 <strong>字典序大于</strong> 数组 <code>b</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [7,5]</span></p>

<p><strong>输出：</strong><span class="example-io">[0,0,0,0,0,0,0,0,0,0,0,0,2,1,2]</span></p>

<p><strong>解释：</strong></p>

<p>选择 <code>perm = [7, 5]</code>。</p>

<ul>
	<li>两个元素的第 2 位都置位了，因此 <code>power[12] = 2</code>。</li>
	<li>第一个元素的第 1 位置位了，但第二个元素没有，因此 <code>power[13] = 1</code>。</li>
	<li>两个元素的第 0 位都置位了，因此 <code>power[14] = 2</code>。</li>
</ul>

<p>第一个元素的所有更高位都未置位，因此其余项都为 0。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,1,7]</span></p>

<p><strong>输出：</strong><span class="example-io">[0,0,0,0,0,0,0,0,0,0,0,0,1,2,3]</span></p>

<p><strong>解释：</strong></p>

<p>选择 <code>perm = [7, 3, 1]</code>。</p>

<ul>
	<li>第一个元素的第 2 位置位了，但第二个元素没有，因此 <code>power[12] = 1</code>。</li>
	<li>前两个元素的第 1 位都置位了，但第三个元素没有，因此 <code>power[13] = 2</code>。</li>
	<li>所有三个元素的第 0 位都置位了，因此 <code>power[14] = 3</code>。</li>
</ul>

<p>第一个元素的所有更高位都未置位，因此其余项都为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt; 2<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 分组细化

> **思考**
>
> 要让长度为 $15$ 的数组 $\textit{power}$ 字典序最大，自然应当从高位到低位（第 $14$ 位到第 $0$ 位）依次贪心最大化每一项 $\textit{power}[k]$。
>
> 高位的决策对排列 $\textit{perm}$ 施加的约束，本质上是把所有元素划分成若干有序分组 $\textit{groups} = [G_0, G_1, \ldots]$：前一组的所有元素必须排在后一组之前，而同一分组内部的元素仍可任意重排。
>
> 考虑当前二进制位时，按组顺序向后累加该位为 $1$ 的元素个数：只要某一组全为 $1$，整组都计入前缀并继续看下一组；一旦遇到第一个包含 $0$ 的分组，就必须把该组中所有该位为 $1$ 的元素放到组内最前面，前缀也必然在此截断，同时把该组拆成「$1$ 组」和「$0$ 组」两段，供后续低位继续决策。

令 $L = 15$，初始化有序分组 $\textit{groups} = [\textit{nums}]$，表示初始时所有元素可任意排列。

按二进制位 $i$ 从 $L - 1$ 到 $0$ 依次遍历，令 $\textit{bit} = 1 \ll i$，当前位的最长全 $1$ 前缀长度 $\textit{prefix} = 0$：

1. 依次扫描 $\textit{groups}$ 中的每个分组 $\textit{group}$，收集其中满足 $x \mathbin{\&} \textit{bit} \ne 0$ 的元素构成数组 $\textit{ones}$，并将 $\textit{ones}.\text{length}$ 累加到 $\textit{prefix}$。
2. 若 $\textit{ones}.\text{length} = \textit{group}.\text{length}$，说明该组所有元素在第 $i$ 位均为 $1$，继续检查下一分组。
3. 否则，该组存在第 $i$ 位为 $0$ 的元素，全 $1$ 前缀只能延伸到该组的 $\textit{ones}$ 为止：
   - 若 $\textit{ones}.\text{length} > 0$，收集该组中第 $i$ 位为 $0$ 的元素构成 $\textit{zeros}$，用 $\textit{ones}$ 和 $\textit{zeros}$ 原地替换 $\textit{groups}[j]$（锁定先后顺序）；若 $\textit{ones}$ 为空则无需拆分。
   - 直接跳出分组循环。
4. 记录 $\textit{result}[L - 1 - i] = \textit{prefix}$。

遍历完所有 $15$ 位后返回 $\textit{result}$。

时间复杂度 $O(n L)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，$L = 15$ 是二进制位数。

## Solution Explanation (English)

### Solution 1: Greedy + Group Refinement

> **Thinking**
>
> To make the length-$15$ array $\textit{power}$ lexicographically largest, we should naturally maximize each entry $\textit{power}[k]$ greedily from the highest bit down to the lowest bit (bit $14$ down to bit $0$).
>
> The constraints imposed by higher-bit decisions on the permutation $\textit{perm}$ essentially partition all elements into an ordered list of groups $\textit{groups} = [G_0, G_1, \ldots]$: every element in an earlier group must appear before every element in a later group, while elements within the same group can still be freely permuted.
>
> When considering the current bit, we scan the groups in order and accumulate the count of elements with that bit set to $1$: as long as an entire group has bit $1$, the whole group contributes to the prefix and we move to the next group; as soon as we encounter the first group containing a $0$, we must place all $1$-bit elements of that group at the front of the group, the all-$1$ prefix necessarily stops there, and we split that group into a "$1$-group" followed by a "$0$-group" for subsequent lower-bit decisions.

Let $L = 15$, and initialize the ordered groups as $\textit{groups} = [\textit{nums}]$, meaning all elements can initially be arranged in any order.

Iterate over the bit index $i$ from $L - 1$ down to $0$, setting $\textit{bit} = 1 \ll i$ and the longest all-$1$ prefix length for the current bit to $\textit{prefix} = 0$:

1. Scan each group $\textit{group}$ in $\textit{groups}$ in order, collect all elements satisfying $x \mathbin{\&} \textit{bit} \ne 0$ into an array $\textit{ones}$, and add $\textit{ones}.\text{length}$ to $\textit{prefix}$.
2. If $\textit{ones}.\text{length} = \textit{group}.\text{length}$, every element in this group has bit $i$ set to $1$, so continue to the next group.
3. Otherwise, this group contains elements with bit $i$ equal to $0$, so the all-$1$ prefix can extend no further than the $\textit{ones}$ in this group:
   - If $\textit{ones}.\text{length} > 0$, collect the elements in this group with bit $i$ equal to $0$ into $\textit{zeros}$ and replace $\textit{groups}[j]$ in place with $\textit{ones}$ and $\textit{zeros}$ (locking their relative order); if $\textit{ones}$ is empty, no split is needed.
   - Break out of the group loop immediately.
4. Record $\textit{result}[L - 1 - i] = \textit{prefix}$.

After processing all $15$ bits, return $\textit{result}$.

The time complexity is $O(n L)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$ and $L = 15$ is the number of bits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数数组 nums"]) --> A["初始化单一有序分组 groups = [nums]"]
    A --> B["从高位 i = 14 向下遍历至第 0 位"]
    B --> C["按组序累积当前位能置 1 的元素数量决定 result[i]"]
    C --> D["将每组裂解为该位含 1 与含 0 的两个有序子组"]
    D --> E{"是否已处理完第 0 位?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回字典序最大的答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4059 Lexicographically Largest Power Array.js](./4059%20Lexicographically%20Largest%20Power%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-largest-power-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var largestPower = function(nums) {
    const L = 15;
    const result = new Array(L);
    let groups = [nums.slice()];
    for (let i = L - 1; i >= 0; i--) {
        const bit = 1 << i;
        let prefix = 0;
        for (let j = 0; j < groups.length; j++) {
            const group = groups[j];
            const ones = [];
            for (let t = 0; t < group.length; t++) {
                if (group[t] & bit) ones.push(group[t]);
            }
            prefix += ones.length;
            if (ones.length !== group.length) {
                if (ones.length > 0) {
                    const zeros = [];
                    for (let t = 0; t < group.length; t++) {
                        if (!(group[t] & bit)) zeros.push(group[t]);
                    }
                    groups.splice(j, 1, ones, zeros);
                }
                break;
            }
        }
        result[L - 1 - i] = prefix;
    }
    return result;
};
```

### Go

> 源码：[4059 Lexicographically Largest Power Array.go](./4059%20Lexicographically%20Largest%20Power%20Array.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-largest-power-array/description/

import (
	"math/bits"
	"slices"
)
func largestPower1(nums []int) []int {
	ans := [15]int{}
	slices.SortFunc(nums, func(a, b int) int { return b - a })
	maxWidth := bits.Len(uint(nums[0]))
	for i := maxWidth - 1; i >= 0; i-- {
		// 找最长前缀连续 1
		j := 0
		for j < len(nums) && nums[j]>>i&1 > 0 {
			j++
		}
		ans[14-i] = j

		// [0, j-1] 这一位都是 1，后面无关紧要，为方便排序，全置为 0
		for ; j < len(nums); j++ {
			nums[j] &^= 1 << i
		}
		slices.SortFunc(nums, func(a, b int) int { return b - a })
	}
	return ans[:]
}

func largestPower(nums []int) []int {
	ans := [15]int{}
	groups := [][]int{nums}
	maxWidth := bits.Len(uint(slices.Max(nums)))

	for i := maxWidth - 1; i >= 0; i-- {
		nxt := [][]int{}
		cnt := 0

		for j, a := range groups {
			// 手动排 groups[j]
			var ones, zeros []int
			for _, x := range a {
				if x>>i&1 > 0 {
					ones = append(ones, x)
				} else {
					zeros = append(zeros, x)
				}
			}

			cnt += len(ones)
			// 1 排前面，0 排后面
			if len(ones) > 0 {
				nxt = append(nxt, ones)
			}
			if len(zeros) > 0 {
				nxt = append(nxt, zeros)
				// 遇到 0，剩下的 groups[j] 不再排序
				nxt = append(nxt, groups[j+1:]...)
				break
			}
		}

		ans[14-i] = cnt
		groups = nxt
	}

	return ans[:]
}
```

### Rust

> 源码：[4059 Lexicographically Largest Power Array.rs](./4059%20Lexicographically%20Largest%20Power%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-largest-power-array/description/

impl Solution {
    pub fn largest_power(nums: Vec<i32>) -> Vec<i32> {
        let mut ans = vec![0i32; 15];
        let mx = *nums.iter().max().unwrap_or(&0) as u32;
        let max_width = (32 - mx.leading_zeros()) as usize;
        let mut groups = vec![nums];

        for i in (0..max_width).rev() {
            let mut nxt = Vec::new();
            let mut cnt = 0usize;
            for (j, a) in groups.iter().enumerate() {
                let mut ones = Vec::new();
                let mut zeros = Vec::new();
                for &x in a {
                    if (x >> i) & 1 > 0 {
                        ones.push(x);
                    } else {
                        zeros.push(x);
                    }
                }
                cnt += ones.len();
                if !ones.is_empty() {
                    nxt.push(ones);
                }
                if !zeros.is_empty() {
                    nxt.push(zeros);
                    nxt.extend_from_slice(&groups[j + 1..]);
                    break;
                }
            }
            ans[14 - i] = cnt as i32;
            groups = nxt;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #4059](https://leetcode.cn/problems/lexicographically-largest-power-array/description/) · [LeetCode #4059](https://leetcode.com/problems/lexicographically-largest-power-array/description/)。
