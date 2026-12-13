# [4075. 最长有韧性的子数组 I (Longest Resilient Subarray I)](https://leetcode.cn/problems/longest-resilient-subarray-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-resilient-subarray-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-resilient-subarray-i/description/) | 源码：[JavaScript](./4075%20Longest%20Resilient%20Subarray%20I.js) · [Go](./4075%20Longest%20Resilient%20Subarray%20I.go) · [Rust](./4075%20Longest%20Resilient%20Subarray%20I.rs)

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
	<li><code>1 &lt;= nums.length &lt;= 2500</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：同余分段

> **思考**
>
> 子数组长度可以到 $2500$。把每个区间都枚举出来，再逐个位置检查删除后的剩余和，计算量是三次方，超出了这个规模。
>
> 每个位置都要求 $\textit{sum}-a_i$ 能被 $k$ 整除，也就是每个 $a_i$ 都与 $\textit{sum}$ 模 $k$ 同余。区间内的元素模 $k$ 因此全部相同。记这个余数为 $r$，长度 $L$ 还要满足 $(L-1)r\equiv 0\pmod{k}$。
>
> 相同余数只连成若干连续段。段内长度每次增加 $1$，条件又只和当前长度以及 $r$ 有关，顺着每一段走一遍就能记下所有合法长度。

先把每个元素对 $k$ 取模。模 $k$ 相同的元素组成若干连续段。设当前段的余数是 $r$，段内已经连续出现了 $\textit{cnt}$ 个元素。长度为 $1$ 时剩余和为 $0$，这一段始终有韧性。当

$$
r\cdot(\textit{cnt}-1)\equiv 0\pmod{k}
$$

时，这一段长度为 $\textit{cnt}$ 的前缀是有韧性子数组，用它更新答案。余数发生变化时重新开始计数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Congruent Runs

> **Thinking**
>
> A subarray can be as long as $2500$. Enumerating every interval and then checking the sum after each deletion is cubic, which is too much for this limit.
>
> Requiring $\textit{sum}-a_i$ to be divisible by $k$ at every index means every $a_i$ is congruent to $\textit{sum}$ modulo $k$. All elements in the subarray therefore share one residue $r$, and the length $L$ must also satisfy $(L-1)r\equiv 0\pmod{k}$.
>
> Equal residues form contiguous runs. Inside a run the length grows by $1$, and the condition depends only on that length and $r$, so one pass over each run records every feasible length.

Reduce every element modulo $k$. Equal residues form contiguous runs. Let $r$ be the residue of the current run and $\textit{cnt}$ its current length. A run of length $1$ is always resilient, because the remaining sum is $0$. Whenever

$$
r\cdot(\textit{cnt}-1)\equiv 0\pmod{k},
$$

the prefix of length $\textit{cnt}$ is resilient, and the answer is updated with $\textit{cnt}$. A change of residue starts a new run.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["初始化 ans = 0 与连续同余段长 cnt = 0"]
    A --> B["遍历元素并计算余数 x = nums[i] mod k"]
    B --> C{"i 大于 0 且与前项同余?"}
    C -->|"是"| D["cnt 加 1"]
    C -->|"否"| E["重置 cnt = 1"]
    D --> F{"x × (cnt - 1) mod k == 0?"}
    E --> F
    F -->|"是"| G["更新 ans = max(ans, cnt)"]
    F -->|"否"| B
    G --> B
    G -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4075 Longest Resilient Subarray I.js](./4075%20Longest%20Resilient%20Subarray%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-resilient-subarray-i/description/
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

> 源码：[4075 Longest Resilient Subarray I.go](./4075%20Longest%20Resilient%20Subarray%20I.go)

```go
// @desc see:https://leetcode.com/problems/longest-resilient-subarray-i/description/

func resilientSubarray(nums []int, k int) int {
	ans, cnt := 0, 0
	for i, v := range nums {
		x := v % k
		if i > 0 && nums[i-1]%k == x {
			cnt++
		} else {
			cnt = 1
		}
		if x*(cnt-1)%k == 0 {
			ans = max(ans, cnt)
		}
	}
	return ans
}
```

### Rust

> 源码：[4075 Longest Resilient Subarray I.rs](./4075%20Longest%20Resilient%20Subarray%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-resilient-subarray-i/description/

impl Solution {
    pub fn resilient_subarray(nums: Vec<i32>, k: i32) -> i32 {
        let mut ans = 0i32;
        let mut cnt = 0i32;
        for (i, &v) in nums.iter().enumerate() {
            let x = v % k;
            if i > 0 && nums[i - 1] % k == x {
                cnt += 1;
            } else {
                cnt = 1;
            }
            if (x as i64 * (cnt as i64 - 1)) % (k as i64) == 0 {
                ans = ans.max(cnt);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4075](https://leetcode.cn/problems/longest-resilient-subarray-i/description/) · [LeetCode #4075](https://leetcode.com/problems/longest-resilient-subarray-i/description/)。
