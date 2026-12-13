# [4093. 至多 K 次数字重排后的最大和 (Maximize Sum After At Most K Digit Rearrangements)](https://leetcode.cn/problems/maximize-sum-after-at-most-k-digit-rearrangements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-sum-after-at-most-k-digit-rearrangements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/description/) | 源码：[JavaScript](./4093%20Maximize%20Sum%20After%20At%20Most%20K%20Digit%20Rearrangements.js) · [Go](./4093%20Maximize%20Sum%20After%20At%20Most%20K%20Digit%20Rearrangements.go) · [Rust](./4093%20Maximize%20Sum%20After%20At%20Most%20K%20Digit%20Rearrangements.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>在一次操作中，你可以选择 <code>nums</code> 中的任意一个元素，并以任意顺序<strong>重新排列</strong>其十进制数字，组成一个新的整数。</p>

<p>返回在执行<strong>至多</strong> <code>k</code> 次操作后，数组元素之和的<strong>最大值</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [123,45], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">366</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 <code>nums[0] = 123</code>，重新排列其数字，得到 321。</li>
	<li>数组变为 <code>[321, 45]</code>。因此，元素之和为 <code>321 + 45 = 366</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [102,90,14], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">341</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 <code>nums[0] = 102</code>，重新排列其数字，得到 210。</li>
	<li>选择 <code>nums[2] = 14</code>，重新排列其数字，得到 41。</li>
	<li>数组变为 <code>[210, 90, 41]</code>。因此，元素之和为 <code>210 + 90 + 41 = 341</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> $n$ 达到 $10^5$，每个数至多有 $10$ 位。一次操作只重排一个数的各位，数组和的增量等于重排后的值减去原值。
>
> 把各位从大到小排回去，得到的就是这个数能达到的最大值，增量不会为负。不同数的增量互不影响，操作应当用在增量最大的那些数上。
>
> 先对每个数算出最大重排 $t[i]$，按下标的增量 $t[i]-\textit{nums}[i]$ 从大到小排序。前 $k$ 个换成 $t[i]$，其余保留原值，再求和。

对每个 $\textit{nums}[i]$ 统计数字 $0$ 到 $9$ 的出现次数，再从 $9$ 到 $0$ 依次拼回，得到重排后的最大值 $t[i]$。 $\textit{nums}[i]\ge 1$，所以最高位是最大的那个数字，结果没有前导零。增量 $t[i]-\textit{nums}[i]$ 非负。

将下标按增量从大到小排序。排序后的前 $k$ 个位置取 $t$ 中的值，其余位置保留 $\textit{nums}$ 中的原值，这些数的和就是答案。增量非负，少做几次操作不会得到更大的和，因此至多 $k$ 次时选取增量最大的 $k$ 个数即可。

每个数的位数是常数。时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> $n$ reaches $10^5$, and each value has at most $10$ digits. One operation rearranges the digits of a single number, so the change in the array sum is the rearranged value minus the original value.
>
> Writing the digits from largest to smallest produces the largest integer those digits can form, and the gain is never negative. Gains of different numbers do not interfere, so the operations should be spent on the numbers with the largest gains.
>
> Compute the maximum rearrangement $t[i]$ for every number, then sort the indices by the gain $t[i]-\textit{nums}[i]$ in descending order. Replace the first $k$ values by $t[i]$, keep the rest unchanged, and sum them.

For each $\textit{nums}[i]$, count the occurrences of digits $0$ through $9$, then append them from $9$ down to $0$. The result $t[i]$ is the largest rearrangement. Since $\textit{nums}[i]\ge 1$, the leading digit is the largest digit and is not zero. The gain $t[i]-\textit{nums}[i]$ is nonnegative.

Sort the indices by gain in descending order. After sorting, take the value from $t$ for the first $k$ positions and keep the original $\textit{nums}$ value for the rest. Their sum is the answer. A nonnegative gain means performing fewer operations cannot increase the sum, so at most $k$ operations means choosing the $k$ largest gains.

Each number has a constant number of digits. The time complexity is $O(n \log n)$ and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与操作上限 k"]) --> A["统计每个 nums[i] 的数字频次并降序拼出最大重排 t[i]"]
    A --> B["计算每个位置的增量 t[i] - nums[i] 并从大到小排序"]
    B --> C["求原数组总和并额外加上前 k 个最大增量"]
    C --> Z(["返回最大总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4093 Maximize Sum After At Most K Digit Rearrangements.js](./4093%20Maximize%20Sum%20After%20At%20Most%20K%20Digit%20Rearrangements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximizeSum(nums, k) {
    const f = (x)=>{
        const cnt = Array(10).fill(0);
        while(x > 0){
            const v = x % 10;
            x = Math.floor(x / 10);
            cnt[v]++;
        }
        let y = 0;
        for(let i = 9; i >= 0; i--){
            for(let j = 0; j < cnt[i]; j++){
                y = y * 10 + i;
            }
        }
        return y;
    };
    const n = nums.length;
    const t = nums.map((x)=>f(x));
    const ids = Array.from({
        length: n
    }, (_, i)=>i);
    ids.sort((i, j)=>t[j] - nums[j] - (t[i] - nums[i]));
    let ans = 0;
    for(let i = 0; i < n; i++){
        const x = nums[ids[i]];
        ans += i < k ? t[ids[i]] : x;
    }
    return ans;
}
```

### Go

> 源码：[4093 Maximize Sum After At Most K Digit Rearrangements.go](./4093%20Maximize%20Sum%20After%20At%20Most%20K%20Digit%20Rearrangements.go)

```go
// @desc see:https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/description/

func maximizeSum(nums []int, k int) int64 {
	f := func(x int) int {
		cnt := [10]int{}
		for x > 0 {
			v := x % 10
			x /= 10
			cnt[v]++
		}
		y := 0
		for i := 9; i >= 0; i-- {
			for j := 0; j < cnt[i]; j++ {
				y = y*10 + i
			}
		}
		return y
	}
	n := len(nums)
	t := make([]int, n)
	ids := make([]int, n)
	for i, x := range nums {
		t[i] = f(x)
		ids[i] = i
	}
	sort.Slice(ids, func(i, j int) bool {
		return t[ids[i]]-nums[ids[i]] > t[ids[j]]-nums[ids[j]]
	})
	var ans int64
	for i := 0; i < n; i++ {
		x := nums[ids[i]]
		if i < k {
			ans += int64(t[ids[i]])
		} else {
			ans += int64(x)
		}
	}
	return ans
}
```

### Rust

> 源码：[4093 Maximize Sum After At Most K Digit Rearrangements.rs](./4093%20Maximize%20Sum%20After%20At%20Most%20K%20Digit%20Rearrangements.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/description/

impl Solution {
    pub fn maximize_sum(nums: Vec<i32>, k: i32) -> i64 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = k.cast_unsigned() as usize;
        let mut sum = 0;

        for num in &mut nums {
            let mut digits = [0; 10];
            let mut i = 0;
            let mut x = *num;

            while x != 0 {
                digits[i] = x % 10;
                x /= 10;
                i += 1;
            }

            let digits = &mut digits[..i];

            digits.sort_unstable();

            let max = digits.iter().rev().fold(0, |max, &x| max * 10 + x);

            sum += u64::from(*num);
            *num = max - *num;
        }

        let n = nums.len();

        nums.select_nth_unstable(n - k);

        nums[n - k..]
            .iter()
            .fold(sum, |sum, &x| sum + u64::from(x))
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4093](https://leetcode.cn/problems/maximize-sum-after-at-most-k-digit-rearrangements/description/) · [LeetCode #4093](https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/description/)。
