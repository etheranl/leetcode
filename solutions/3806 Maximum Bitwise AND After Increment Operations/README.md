# [3806. 增加操作后最大按位与的结果 (Maximum Bitwise AND After Increment Operations)](https://leetcode.cn/problems/maximum-bitwise-and-after-increment-operations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-bitwise-and-after-increment-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-bitwise-and-after-increment-operations/description/) | 源码：[JavaScript](./3806%20Maximum%20Bitwise%20AND%20After%20Increment%20Operations.js) · [Go](./3806%20Maximum%20Bitwise%20AND%20After%20Increment%20Operations.go) · [Rust](./3806%20Maximum%20Bitwise%20AND%20After%20Increment%20Operations.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>k</code> 与 <code>m</code>。</p>

<p>你 <strong>最多</strong> 可以执行 <code>k</code> 次操作。在每次操作中，你可以选择任意下标 <code>i</code> 并将 <code>nums[i]</code> <strong>增加</strong> 1。</p>

<p>返回在执行最多 <code>k</code> 次操作后，任意大小为 <code>m</code> 的 <strong>子集</strong> 的 <strong>按位与</strong>&nbsp;结果的 <strong>最大</strong> 可能值。</p>
数组的 <strong>子集</strong> 是指从数组中选择的一组元素。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2], k = 8, m = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>我们需要一个大小为 <code>m = 2</code> 的子集。选择下标 <code>[0, 2]</code>。</li>
	<li>使用 3 次操作将 <code>nums[0] = 3</code> 增加到 6，并使用 4 次操作将 <code>nums[2] = 2</code> 增加到 6。</li>
	<li>总共使用的操作次数为 7，不大于 <code>k = 8</code>。</li>
	<li>这两个选定的值变为 <code>[6, 6]</code>，它们的按位与结果是 <code>6</code>，这是可能的最大值。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,8,4], k = 7, m = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>我们需要一个大小为 <code>m = 3</code> 的子集。选择下标 <code>[0, 1, 3]</code>。</li>
	<li>使用 3 次操作将 <code>nums[0] = 1</code> 增加到 4，使用 2 次操作将 <code>nums[1] = 2</code> 增加到 4，并保持 <code>nums[3] = 4</code> 不变。</li>
	<li>总共使用的操作次数为 5，不大于 <code>k = 7</code>。</li>
	<li>这三个选定的值变为 <code>[4, 4, 4]</code>，它们的按位与结果是 4，这是可能的最大值。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1], k = 3, m = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>我们需要一个大小为 <code>m = 2</code> 的子集。选择下标 <code>[0, 1]</code>。</li>
	<li>将两个值分别从 1 增加到 2，各使用 1 次操作。</li>
	<li>总共使用的操作次数为 2，不大于 <code>k = 3</code>。</li>
	<li>这两个选定的值变为 <code>[2, 2]</code>，它们的按位与结果是 2，这是可能的最大值。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= m &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：试填法 + 位运算

> **思考**
>
> 至多 $k$ 次加一后，任选 $m$ 个数使其按位与最大。 $n \le 5 \times 10^4$，不能枚举子集。
>
> 按位与越大，通常要求更高位为 $1$。从高位到低位试填：假设答案已含更高位，再问当前位能否也取 $1$。
>
> 将一个数抬到不低于目标值 $\textit{target}$，只需修到 $\textit{target}$ 中第一个冲突位及以下，代价由低位掩码差给出。
>
> 对每个试填目标算出全体代价，取最小的 $m$ 个之和与 $k$ 比较，能放下则保留该位。试填法保证高位优先。

我们从最高位开始枚举每一位，尝试将该位加入最终的按位与结果中。对于当前尝试的按位与结果 $\textit{target}$，我们计算将数组中的每个元素增加到至少 $\textit{target}$ 所需的最小操作数。

具体做法是找出 $\textit{target}$ 从高到低第一个位为 $1$，而当前元素对应位为 $0$ 的位置 $j - 1$，那么我们只需要将当前元素增加到 $\textit{target}$ 在低 $j$ 位的值即可，所需的操作数为 $(\textit{target} \& 2^{j} - 1) - (\textit{nums}[i] \& 2^{j} - 1)$。我们将所有元素所需的操作数存入数组 $\textit{cost}$ 中，并对其进行排序，取前 $m$ 个元素的操作数之和，如果不超过 $k$，则说明可以将按位与结果的该位加入最终结果中。

时间复杂度 $O(n \log n \log M)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Greedy Bit Construction + Bit Manipulation

> **Thinking**
>
> After at most $k$ increments we pick $m$ numbers to maximize their AND. $n \le 5 \times 10^4$ rules out subset enumeration.
>
> A larger AND prefers high bits set. We try bits from high to low: given higher bits already chosen, ask whether the current bit can be $1$.
>
> Raising a value to at least $\textit{target}$ only needs to fix the first conflicting bit and below; the cost is a low-bit mask difference.
>
> For each candidate we sort costs and test whether the cheapest $m$ sum to at most $k$. Keeping a bit when the test passes yields a greedy high-bit-first answer.

We enumerate each bit from the highest bit, attempting to include that bit in the final bitwise AND result. For the currently attempted bitwise AND result $\textit{target}$, we calculate the minimum number of operations required to increase each element in the array to at least $\textit{target}$.

Specifically, we find the position $j - 1$ where $\textit{target}$ has the first bit set to $1$ from high to low, while the current element has the corresponding bit set to $0$. Then we only need to increase the current element to the value of $\textit{target}$ in the lower $j$ bits. The required number of operations is $(\textit{target} \& 2^{j} - 1) - (\textit{nums}[i] \& 2^{j} - 1)$. We store the required number of operations for all elements in the array $\textit{cost}$, sort it, and take the sum of the first $m$ elements. If it does not exceed $k$, it means we can include this bit in the final bitwise AND result.

The time complexity is $O(n \log n \log M)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$ and $M$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、操作上限 k 与选取个数 m"]) --> A["从最高有效位到第 0 位试填答案 ans"]
    A --> B["构造目标位掩码 target = ans | (1 左移 bit)"]
    B --> C["对每个 nums[i] 计算抬升至包含 target 的最小代价"]
    C --> D["取最小的 m 个代价求和 s"]
    D --> E{"总代价 s ≤ k?"}
    E -->|"是"| F["确认保留该位 ans = target"]
    E -->|"否"| A
    F --> A
    A -->|"试填完所有位"| Z(["返回最大按位与 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3806 Maximum Bitwise AND After Increment Operations.js](./3806%20Maximum%20Bitwise%20AND%20After%20Increment%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-bitwise-and-after-increment-operations/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} m
 * @return {number}
 */
function maximumAND(nums, k, m) {
    const mx = 32 - Math.clz32(Math.max(...nums) + k);
    let ans = 0;
    const n = nums.length;
    const cost = new Array(n);
    for(let bit = mx - 1; bit >= 0; bit--){
        let target = ans | 1 << bit;
        for(let i = 0; i < n; i++){
            const x = nums[i];
            const diff = target & ~x;
            const j = diff === 0 ? 0 : 32 - Math.clz32(diff);
            const mask = (1 << j) - 1;
            cost[i] = (target & mask) - (x & mask);
        }
        cost.sort((a, b)=>a - b);
        let sum = 0;
        for(let i = 0; i < m; i++){
            sum += cost[i];
        }
        if (sum <= k) {
            ans = target;
        }
    }
    return ans;
}
```

### Go

> 源码：[3806 Maximum Bitwise AND After Increment Operations.go](./3806%20Maximum%20Bitwise%20AND%20After%20Increment%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/maximum-bitwise-and-after-increment-operations/description/

func maximumAND(nums []int, k int, m int) int {
	mx := bits.Len(uint(slices.Max(nums) + k))

	ans := 0
	cost := make([]int, len(nums))

	for bit := mx - 1; bit >= 0; bit-- {
		target := ans | (1 << bit)
		for i, x := range nums {
			j := bits.Len(uint(target & ^x))
			mask := (1 << j) - 1
			cost[i] = (target & mask) - (x & mask)
		}
		sort.Ints(cost)
		sum := 0
		for i := 0; i < m; i++ {
			sum += cost[i]
		}
		if sum <= k {
			ans = target
		}
	}

	return ans
}
```

### Rust

> 源码：[3806 Maximum Bitwise AND After Increment Operations.rs](./3806%20Maximum%20Bitwise%20AND%20After%20Increment%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-bitwise-and-after-increment-operations/description/

impl Solution {
    pub fn maximum_and(nums: Vec<i32>, k: i32, m: i32) -> i32 {
        let max_val = (*nums.iter().max().unwrap() as i64) + k as i64;
        let mx = 64 - (max_val as u64).leading_zeros();
        let mut ans = 0i64;
        let mut cost = vec![0i64; nums.len()];
        let k64 = k as i64;
        let m_usize = m as usize;

        for bit in (0..mx).rev() {
            let target = ans | (1i64 << bit);
            for (i, &x) in nums.iter().enumerate() {
                let x64 = x as i64;
                let j = 64 - ((target & !x64) as u64).leading_zeros();
                let mask = (1i64 << j) - 1;
                cost[i] = (target & mask) - (x64 & mask);
            }
            cost.sort_unstable();
            let sum: i64 = cost[..m_usize].iter().sum();
            if sum <= k64 {
                ans = target;
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3806](https://leetcode.cn/problems/maximum-bitwise-and-after-increment-operations/description/) · [LeetCode #3806](https://leetcode.com/problems/maximum-bitwise-and-after-increment-operations/description/)。
