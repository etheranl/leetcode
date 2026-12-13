# [3937. 使数组变为模交替数组的最少操作次数 I (Minimum Operations to Make Array Modulo Alternating I)](https://leetcode.cn/problems/minimum-operations-to-make-array-modulo-alternating-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-modulo-alternating-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-i/description/) | 源码：[JavaScript](./3937%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20I.js) · [Go](./3937%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20I.go) · [Rust](./3937%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p>在一步操作中，你可以将 <code>nums</code> 中的任意元素 <strong>增加</strong> 或 <strong>减少</strong> 1 。</p>

<p>如果存在两个 <strong>不同</strong> 的整数 <code>x</code> 和 <code>y</code> （<code>0 &lt;= x, y &lt; k</code>）满足以下条件，则称数组为 <strong>模交替</strong> 数组：</p>

<ul>
	<li>对于每个 <strong>偶数</strong> 下标 <code>i</code> ，<code>nums[i] % k == x</code></li>
	<li>对于每个 <strong>奇数</strong> 下标 <code>i</code> ，<code>nums[i] % k == y</code></li>
</ul>

<p>返回使 <code>nums</code> 成为 <strong>模交替</strong> 数组所需的 <strong>最少</strong> 操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,2,8], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>让我们为偶数下标选择 <code>x = 1</code> ，为奇数下标选择 <code>y = 2</code> 。</li>
	<li>执行以下操作：
	<ul>
		<li>将 <code>nums[1] = 4</code> 增加 1 ，得到 <code>nums = [1, 5, 2, 8]</code> 。</li>
		<li>将 <code>nums[2] = 2</code> 减少 1 ，得到 <code>nums = [1, 5, 1, 8]</code> 。</li>
	</ul>
	</li>
	<li>现在，对于偶数下标，<code>nums[i] % k = 1</code> ，对于奇数下标，<code>nums[i] % k = 2</code> 。</li>
	<li>因此，所需的总操作次数为 2 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>nums[1]</code> 增加 1 得到 <code>nums = [1, 2, 1]</code> ，满足 <code>x = 1</code> 且 <code>y = 2</code> 的条件。</li>
	<li>因此，所需的总操作次数为 1 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>2 &lt;= k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n\le 100$、 $k\le 100$，枚举偶数位目标余数 $x$ 与奇数位目标余数 $y$（ $x\neq y$）共 $k(k-1)$ 种，对每种把每个元素旋到目标的环距 $\min(|t-v|,k-|t-v|)$ 求和。
>
> 先把数组对 $k$ 取模，再双重枚举即可得到最少操作。 $O(nk^2)$ 在该约束下可行。

我们可以枚举偶数下标的目标值 $x$ 和奇数下标的目标值 $y$，其中 $0 \leq x, y < k$ 且 $x \neq y$。对于每个元素，我们计算将其变为目标值所需的操作次数，并累加得到总操作次数。最后返回所有枚举结果中的最小值。

时间复杂度 $O(nk^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $n\le 100$ and $k\le 100$, so we may enumerate the even-index residue $x$ and the odd-index residue $y$ ($x\neq y$) — $k(k-1)$ pairs — and sum the circular distances $\min(|t-v|,k-|t-v|)$.
>
> Reduce the array modulo $k$ first, then run the double enumeration. $O(nk^2)$ fits the limits.

We can enumerate the target value $x$ for even indices and the target value $y$ for odd indices, where $0 \leq x, y < k$ and $x \neq y$. For each element, we calculate the number of operations required to change it to the target value, and accumulate the total number of operations. Finally, we return the minimum value among all enumeration results.

The time complexity is $O(nk^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与模数 k"]) --> A["将所有 nums[i] 对 k 取模"]
    A --> B["双重枚举偶位目标 x 与奇位目标 y 且 x ≠ y"]
    B --> C["累加每元素到目标余数的环距 min(|t-v|, k-|t-v|)"]
    C --> D["用当前总操作数更新全局最小值 ans"]
    D --> B
    B -->|"枚举完成"| Z(["返回最少操作次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3937 Minimum Operations to Make Array Modulo Alternating I.js](./3937%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minOperations(nums, k) {
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        nums[i] %= k;
    }
    let ans = Infinity;
    for(let x = 0; x < k; ++x){
        for(let y = 0; y < k; ++y){
            if (x !== y) {
                let cnt = 0;
                for(let i = 0; i < n; ++i){
                    const target = (i & 1) === 0 ? x : y;
                    const diff = Math.abs(target - nums[i]);
                    cnt += Math.min(diff, k - diff);
                }
                ans = Math.min(ans, cnt);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3937 Minimum Operations to Make Array Modulo Alternating I.go](./3937%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-i/description/

func minOperations(nums []int, k int) int {
	for i, v := range nums {
		nums[i] = v % k
	}

	ans := int(^uint(0) >> 1)

	for x := 0; x < k; x++ {
		for y := 0; y < k; y++ {
			if x != y {
				cnt := 0

				for i, v := range nums {
					target := x
					if i&1 == 1 {
						target = y
					}

					diff := abs(target - v)
					cnt += min(diff, k-diff)
				}

				ans = min(ans, cnt)
			}
		}
	}

	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3937 Minimum Operations to Make Array Modulo Alternating I.rs](./3937%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-i/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i32 {
        let rems: Vec<i32> = nums.into_iter().map(|v| v.rem_euclid(k)).collect();
        let mut ans = i32::MAX;
        for x in 0..k {
            for y in 0..k {
                if x == y {
                    continue;
                }
                let mut cnt = 0;
                for (i, &v) in rems.iter().enumerate() {
                    let target = if i & 1 == 1 { y } else { x };
                    let diff = (target - v).abs();
                    cnt += diff.min(k - diff);
                }
                ans = ans.min(cnt);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3937](https://leetcode.cn/problems/minimum-operations-to-make-array-modulo-alternating-i/description/) · [LeetCode #3937](https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-i/description/)。
