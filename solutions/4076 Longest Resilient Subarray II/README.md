# [4076. 最长有韧性的子数组 II (Longest Resilient Subarray II)](https://leetcode.cn/problems/longest-resilient-subarray-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-resilient-subarray-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-resilient-subarray-ii/description/) | 源码：[JavaScript](./4076%20Longest%20Resilient%20Subarray%20II.js) · [Go](./4076%20Longest%20Resilient%20Subarray%20II.go) · [Rust](./4076%20Longest%20Resilient%20Subarray%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>如果对一个子数组中的&nbsp;<strong>每一个&nbsp;</strong>元素，<strong>删除&nbsp;</strong>该元素后，<strong>剩余&nbsp;</strong>元素的&nbsp;<strong>和能被</strong> <code>k</code> <strong>整除 </strong>，那么称它是&nbsp;<strong>有韧性的&nbsp;</strong>。</p>

<p>对于长度为 1 的子数组，剩余元素的和为 0，可以被 <code>k</code> 整除。</p>

<p>返回&nbsp;<strong>最长有韧性子数组&nbsp;</strong>的长度。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的&nbsp;<strong>非空&nbsp;</strong>元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,4,6,3], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>[2, 4, 6]</code> 的和为 12，删除 2、4 和 6 后的剩余和分别为 10、8 和 6，它们都能被 2 整除。因此，答案是 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,7,1], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>[1, 4, 7, 1]</code> 的和为 13，删除 1、4、7 和 1 后的剩余和分别为 12、9、6 和 12，它们都能被 3 整除。因此，答案是 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,5,4,8], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><code>[5, 5]</code> 不是有韧性的，因为删除任意一个 5 都会剩下 5，而 5 不能被 4 整除。</p>

<p>子数组 <code>[4, 8]</code> 的和为 12，删除 4 和 8 后的剩余和分别为 8 和 4，它们都能被 4 整除。因此，答案是 2。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：同余分段

> **思考**
>
> $n$ 达到 $10^5$ 以后，按区间枚举剩余和已经放不下这个规模。有韧性仍然等价于整段元素模 $k$ 同余：余数为 $r$、长度为 $L$ 时，需要 $(L-1)r\equiv 0\pmod{k}$。
>
> 因此只沿着相等余数的连续段把长度逐一增加，条件成立就更新答案。
>
> $r$ 和段长都可以到 $10^5$，乘积 $r\cdot(\textit{cnt}-1)$ 会超过 $32$ 位整数。判断能否整除时按 $64$ 位计算。

先把每个元素对 $k$ 取模。模 $k$ 相同的元素组成若干连续段。设当前段的余数是 $r$，段内已经连续出现了 $\textit{cnt}$ 个元素。长度为 $1$ 时剩余和为 $0$，这一段始终有韧性。当

$$
r\cdot(\textit{cnt}-1)\equiv 0\pmod{k}
$$

时，这一段长度为 $\textit{cnt}$ 的前缀是有韧性子数组，用它更新答案。 $r$ 与 $\textit{cnt}$ 都可以达到 $10^5$，上面的乘积用 $64$ 位整数计算。余数发生变化时重新开始计数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Congruent Runs

> **Thinking**
>
> Once $n$ reaches $10^5$, enumerating intervals and recomputing the remaining sums no longer fits. A resilient subarray is still exactly a block of equal residues modulo $k$: if the residue is $r$ and the length is $L$, then $(L-1)r\equiv 0\pmod{k}$.
>
> The scan therefore walks each run of equal residues, increases the length by one, and updates the answer whenever the condition holds.
>
> Both $r$ and the run length can be as large as $10^5$, so the product $r\cdot(\textit{cnt}-1)$ exceeds a $32$-bit integer. The divisibility test is computed with $64$-bit arithmetic.

Reduce every element modulo $k$. Equal residues form contiguous runs. Let $r$ be the residue of the current run and $\textit{cnt}$ its current length. A run of length $1$ is always resilient, because the remaining sum is $0$. Whenever

$$
r\cdot(\textit{cnt}-1)\equiv 0\pmod{k},
$$

the prefix of length $\textit{cnt}$ is resilient, and the answer is updated with $\textit{cnt}$. Both $r$ and $\textit{cnt}$ can reach $10^5$, so the product is computed with $64$-bit integers. A change of residue starts a new run.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大规模数组 nums 与 k"]) --> A["初始化 ans = 0 与连续同余长度 cnt = 0"]
    A --> B["遍历并取模 x = nums[i] mod k"]
    B --> C{"当前余数等于前一项余数?"}
    C -->|"是"| D["段长 cnt 递增 1"]
    C -->|"否"| E["新开同余段 cnt = 1"]
    D --> F{"按 64 位检验 x × (cnt - 1) mod k == 0?"}
    E --> F
    F -->|"是"| G["更新 ans = max(ans, cnt)"]
    F -->|"否"| B
    G --> B
    G -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4076 Longest Resilient Subarray II.js](./4076%20Longest%20Resilient%20Subarray%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-resilient-subarray-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function resilientSubarray(nums, k) {
    let ans = 0, cnt = 0;
    for(let i = 0; i < nums.length; i++){
        const x = nums[i] % k;
        if (i > 0 && nums[i - 1] % k === x) {
            cnt++;
        } else {
            cnt = 1;
        }
        if (x * (cnt - 1) % k === 0) {
            ans = Math.max(ans, cnt);
        }
    }
    return ans;
}
```

### Go

> 源码：[4076 Longest Resilient Subarray II.go](./4076%20Longest%20Resilient%20Subarray%20II.go)

```go
// @desc see:https://leetcode.com/problems/longest-resilient-subarray-ii/description/

func resilientSubarray(nums []int, k int) int {
	ans, cnt := 0, 0
	for i, v := range nums {
		x := v % k
		if i > 0 && nums[i-1]%k == x {
			cnt++
		} else {
			cnt = 1
		}
		if int64(x)*int64(cnt-1)%int64(k) == 0 {
			ans = max(ans, cnt)
		}
	}
	return ans
}
```

### Rust

> 源码：[4076 Longest Resilient Subarray II.rs](./4076%20Longest%20Resilient%20Subarray%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-resilient-subarray-ii/description/

use std::num::NonZero;

impl Solution {
    fn shrink(k: NonZero<u32>, mut length: u32, remainder: u32, mut sum_remainder: u32) -> u32 {
        while remainder != sum_remainder {
            if sum_remainder < remainder {
                sum_remainder += k.get();
            }

            sum_remainder -= remainder;
            length -= 1;
        }

        length
    }

    pub fn resilient_subarray(nums: Vec<i32>, k: i32) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = NonZero::<u32>::new(k.cast_unsigned()).unwrap();
        let mut iter = nums.iter().copied();
        let mut length = 1;
        let mut remainder = iter.next().unwrap() % k;
        let mut sum_remainder = remainder;
        let mut result = 1_u32;

        for num in iter {
            let r = num % k;

            if r == remainder {
                length += 1;
                sum_remainder += r;

                if sum_remainder >= k.get() {
                    sum_remainder -= k.get();
                }
            } else {
                if length > result {
                    result = result.max(Self::shrink(k, length, remainder, sum_remainder));
                }

                length = 1;
                remainder = r;
                sum_remainder = r;
            }
        }

        if length > result {
            result = result.max(Self::shrink(k, length, remainder, sum_remainder));
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4076](https://leetcode.cn/problems/longest-resilient-subarray-ii/description/) · [LeetCode #4076](https://leetcode.com/problems/longest-resilient-subarray-ii/description/)。
