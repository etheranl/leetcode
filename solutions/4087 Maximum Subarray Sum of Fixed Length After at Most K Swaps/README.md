# [4087. 最多交换 K 次的最大固定长度子数组的最大和 (Maximum Subarray Sum of Fixed Length After at Most K Swaps) 🔒](https://leetcode.cn/problems/maximum-subarray-sum-of-fixed-length-after-at-most-k-swaps/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray-sum-of-fixed-length-after-at-most-k-swaps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray-sum-of-fixed-length-after-at-most-k-swaps/description/) | 源码：[JavaScript](./4087%20Maximum%20Subarray%20Sum%20of%20Fixed%20Length%20After%20at%20Most%20K%20Swaps.js) · [Go](./4087%20Maximum%20Subarray%20Sum%20of%20Fixed%20Length%20After%20at%20Most%20K%20Swaps.go) · [Rust](./4087%20Maximum%20Subarray%20Sum%20of%20Fixed%20Length%20After%20at%20Most%20K%20Swaps.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>length</code> 和 <code>k</code>。</p>

<p>你可以对 <code>nums</code> 执行&nbsp;<strong>至多</strong> <code>k</code> 次交换操作。</p>

<p>在一次交换操作中，你可以选择两个&nbsp;<strong>不同&nbsp;</strong>的下标 <code>i</code> 和 <code>j</code>，交换 <code>nums[i]</code> 和 <code>nums[j]</code>。</p>

<p>返回执行交换操作后，长度&nbsp;<strong>恰好&nbsp;</strong>为 <code>length</code> 的<span data-keyword="subarray-nonempty">子数组</span>的&nbsp;<strong>最大可能元素和</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,-1,0,2], length = 2, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>交换下标 1 和 3 处的元素，得到 <code>[1, 2, 0, -1]</code>。</li>
	<li>子数组 <code>[1, 2]</code> 的长度为 2，元素和为 3。</li>
	<li>由于 1 和 2 是数组中最大的两个元素，因此不存在长度为 2 且元素和更大的子数组。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,3,2,4], length = 3, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">11</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>交换下标 2 和 3 处的元素，得到 <code>[4, 3, 4, 2]</code>。</li>
	<li>子数组 <code>[4, 3, 4]</code> 的长度为 3，元素和为 11。</li>
	<li>这是数组中最大的三个元素之和，因此不可能得到更大的答案。只需要一次交换操作。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-1,-2], length = 2, k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">-3</span></p>

<p><strong>解释：</strong></p>

<p>不允许执行交换操作。唯一一个长度为 2 的子数组是 <code>[-1, -2]</code>，其元素和为 -3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 300</code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= length &lt;= nums.length</code></li>
	<li><code>0 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举窗口并贪心交换

> **思考**
>
> $n$ 不超过 $300$，逐个计算长度为 $\textit{length}$ 的窗口完全来得及。每个窗口再去枚举交换哪些下标，组合数会随 $k$ 指数上升。
>
> 瓶颈在窗口边界上。窗内两个元素互换、窗外两个元素互换，都不改变这个窗口的和；只有把窗内元素和窗外元素对换，窗口和才会变化。因此有用的交换次数不会超过 $\min(k,\textit{length},n-\textit{length})$。
>
> 窗口和只有在换入值大于换出值时才会增加，因此要用窗外较大的值替换窗内较小的值。把窗内升序、窗外降序之后，第 $j$ 次交换的收益单调不增，从最小的窗内元素开始配对，收益一旦非正就可以停止。所有窗口里这样得到的最大和就是答案。

选定起点为 $i$ 的窗口，记窗内升序为 $a_0 \le a_1 \le \cdots$，窗外降序为 $b_0 \ge b_1 \ge \cdots$。交换 $t$ 次以后，窗口和的增量等于换入之和减去换出之和。对固定的 $t$，最优选择是换入窗外最大的 $t$ 个数、换出窗内最小的 $t$ 个数，增量为 $\sum_{j=0}^{t-1}(b_j-a_j)$。若某个换入值不在这 $t$ 个最大元素之中，把它换成尚未使用的更大元素，和不会下降；若某个换出值不在这 $t$ 个最小元素之中，把它换成尚未换出的更小元素，和同样不会下降。

由于 $b_j-a_j$ 单调不增，正收益构成一个前缀。实际交换次数取这个前缀的长度与 $\min(k,\textit{length},n-\textit{length})$ 的较小值。把原窗口和加上对应的收益，就得到该起点的最大和；答案是所有起点中的最大值。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Enumerate Windows and Swap Greedily

> **Thinking**
>
> $n$ is at most $300$, so every window of length $\textit{length}$ can be evaluated directly. Choosing which indices to swap inside a window grows exponentially with $k$.
>
> The bottleneck is the window boundary. Swapping two elements that are both inside the window, or both outside it, does not change that window's sum. Only an exchange across the boundary does, so the number of useful swaps is at most $\min(k,\textit{length},n-\textit{length})$.
>
> The sum grows only when the incoming value is larger than the outgoing one, so a larger outside value should replace a smaller inside value. After the inside values are sorted in ascending order and the outside values in descending order, the gain of the $j$-th swap is non-increasing. Pair from the smallest inside value and stop at the first non-positive gain. The best sum among all windows is the answer.

Fix the window starting at index $i$. Write the inside values in non-decreasing order $a_0 \le a_1 \le \cdots$ and the outside values in non-increasing order $b_0 \ge b_1 \ge \cdots$. After $t$ swaps, the change in the window sum equals the sum of the incoming values minus the sum of the outgoing values. For a fixed $t$, the optimal choice brings in the $t$ largest outside values and sends out the $t$ smallest inside values, for a change of $\sum_{j=0}^{t-1}(b_j-a_j)$. If an incoming value is outside that set, replacing it with a larger unused outside value cannot decrease the sum. If an outgoing value is not one of those $t$ smallest inside values, replacing it with a smaller inside value that has not yet been sent out cannot decrease the sum either.

Because $b_j-a_j$ is non-increasing, the positive terms form a prefix. The number of swaps actually used is the smaller of that prefix length and $\min(k,\textit{length},n-\textit{length})$. Adding the corresponding gains to the original window sum gives the best sum for that starting index, and the answer is the maximum over all starting indices.

The time complexity is $O(n^2 \log n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、length 与 k"]) --> A["计算有效交换上限 maxSwaps = min(k, length, n-length)"]
    A --> B["枚举窗口起点 i 从 0 到 n - length"]
    B --> C["窗内升序排列 internal 与窗外降序排列 external"]
    C --> D["计算原窗口和并依次贪心交换 external 大于 internal 的对"]
    D --> E["最多交换 maxSwaps 次并更新全局最大和 ans"]
    E --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4087 Maximum Subarray Sum of Fixed Length After at Most K Swaps.js](./4087%20Maximum%20Subarray%20Sum%20of%20Fixed%20Length%20After%20at%20Most%20K%20Swaps.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-sum-of-fixed-length-after-at-most-k-swaps/description/
 */

function maxSum(nums, length, k) {
    const n = nums.length;
    const maxSwaps = Math.min(k, length, n - length);
    let ans = -Infinity;
    for(let i = 0; i <= n - length; ++i){
        const internal = nums.slice(i, i + length).sort((a, b)=>a - b);
        const external = [
            ...nums.slice(0, i),
            ...nums.slice(i + length)
        ].sort((a, b)=>b - a);
        let total = internal.reduce((a, b)=>a + b, 0);
        for(let j = 0; j < maxSwaps; ++j){
            const gain = external[j] - internal[j];
            if (gain <= 0) {
                break;
            }
            total += gain;
        }
        ans = Math.max(ans, total);
    }
    return ans;
}
```

### Go

> 源码：[4087 Maximum Subarray Sum of Fixed Length After at Most K Swaps.go](./4087%20Maximum%20Subarray%20Sum%20of%20Fixed%20Length%20After%20at%20Most%20K%20Swaps.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-of-fixed-length-after-at-most-k-swaps/description/

func maxSum(nums []int, length int, k int) int64 {
	n := len(nums)
	maxSwaps := min(k, min(length, n-length))
	ans := int64(math.MinInt64)
	for i := 0; i <= n-length; i++ {
		internal := make([]int, length)
		copy(internal, nums[i:i+length])
		external := make([]int, 0, n-length)
		external = append(external, nums[:i]...)
		external = append(external, nums[i+length:]...)
		sort.Ints(internal)
		sort.Slice(external, func(a, b int) bool { return external[a] > external[b] })
		var total int64
		for _, v := range internal {
			total += int64(v)
		}
		for j := 0; j < maxSwaps; j++ {
			gain := int64(external[j]) - int64(internal[j])
			if gain <= 0 {
				break
			}
			total += gain
		}
		ans = max(ans, total)
	}
	return ans
}
```

### Rust

> 源码：[4087 Maximum Subarray Sum of Fixed Length After at Most K Swaps.rs](./4087%20Maximum%20Subarray%20Sum%20of%20Fixed%20Length%20After%20at%20Most%20K%20Swaps.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-of-fixed-length-after-at-most-k-swaps/description/

impl Solution {
    pub fn max_sum(nums: Vec<i32>, length: i32, k: i32) -> i64 {
        let n = nums.len();
        let length = length as usize;
        let max_swaps = (k as usize).min(length).min(n - length);
        let mut ans = i64::MIN;

        for i in 0..=n - length {
            let mut internal = nums[i..i + length].to_vec();
            let mut external = Vec::with_capacity(n - length);
            external.extend_from_slice(&nums[..i]);
            external.extend_from_slice(&nums[i + length..]);

            internal.sort_unstable();
            external.sort_unstable_by(|a, b| b.cmp(a));

            let mut total: i64 = internal.iter().map(|&v| v as i64).sum();
            for j in 0..max_swaps {
                let gain = external[j] as i64 - internal[j] as i64;
                if gain <= 0 {
                    break;
                }
                total += gain;
            }
            ans = ans.max(total);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4087](https://leetcode.cn/problems/maximum-subarray-sum-of-fixed-length-after-at-most-k-swaps/description/) · [LeetCode #4087](https://leetcode.com/problems/maximum-subarray-sum-of-fixed-length-after-at-most-k-swaps/description/)。
