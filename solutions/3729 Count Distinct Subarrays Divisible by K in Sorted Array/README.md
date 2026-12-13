# [3729. 统计有序数组中可被 K 整除的子数组数量 (Count Distinct Subarrays Divisible by K in Sorted Array)](https://leetcode.cn/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/description/) | 源码：[JavaScript](./3729%20Count%20Distinct%20Subarrays%20Divisible%20by%20K%20in%20Sorted%20Array.js) · [Go](./3729%20Count%20Distinct%20Subarrays%20Divisible%20by%20K%20in%20Sorted%20Array.go) · [Rust](./3729%20Count%20Distinct%20Subarrays%20Divisible%20by%20K%20in%20Sorted%20Array.rs)

## 题目描述

<p>给你一个按&nbsp;<strong>非降序&nbsp;</strong>排列的整数数组 <code>nums</code> 和一个正整数 <code>k</code>。</p>

<p>如果 <code>nums</code> 的某个&nbsp;<strong>子数组&nbsp;</strong>的元素和可以被 <code>k</code>&nbsp;<strong>整除</strong>，则称其为&nbsp;<strong>良好&nbsp;</strong>子数组。</p>

<p>返回一个整数，表示 <code>nums</code> 中&nbsp;<strong>不同&nbsp;</strong>的&nbsp;<strong>良好&nbsp;</strong>子数组的数量。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续且&nbsp;<b>非空&nbsp;</b>的一段元素序列。</p>

<p>当两个子数组的数值序列不同，它们就被视为&nbsp;<strong>不同&nbsp;</strong>的子数组。例如，在 <code>[1, 1, 1]</code> 中，有 3 个&nbsp;<strong>不同&nbsp;</strong>的子数组，分别是 <code>[1]</code>、<code>[1, 1]</code> 和 <code>[1, 1, 1]</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>良好子数组为 <code>[1, 2]</code>、<code>[3]</code> 和 <code>[1, 2, 3]</code>。例如，<code>[1, 2, 3]</code> 是良好的，因为其元素和为 <code>1 + 2 + 3 = 6</code>，且 <code>6 % k = 6 % 3 = 0</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,2,2,2,2], k = 6</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>良好子数组为 <code>[2, 2, 2]</code> 和 <code>[2, 2, 2, 2, 2, 2]</code>。例如，<code>[2, 2, 2]</code> 是良好的，因为其元素和为 <code>2 + 2 + 2 = 6</code>，且 <code>6 % k = 6 % 6 = 0</code>。</p>

<p>注意，<code>[2, 2, 2]</code> 只计数一次。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code> 为非降序排列。</li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 数组非降序， $n\le 10^5$。先用前缀和模 $k$ 统计所有和可被 $k$ 整除的子数组，其中相同数值的子数组被算了多次。再按相等段扣除「值相同但长度不同、且该段和能被 $k$ 整除」的重复，得到数值序列不同的个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The array is nondecreasing and $n\le 10^5$. Prefix sums modulo $k$ count every subarray whose sum is divisible by $k$, but identical value sequences are over-counted. We then walk equal-value runs and subtract the extra copies whose length makes the run-sum divisible by $k$, leaving distinct sequences.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非降序数组 nums 与 k"]) --> A["遍历统计前缀和模 k 同余的子数组总数 ans"]
    A --> B{"扫描连续相等值段 [i, j)?"}
    B -->|"是"| C["段长 L = j - i，枚举段内长度 t = 1..L"]
    C --> D{"t * nums[i] % k == 0?"}
    D -->|"是"| E["扣除重复计数 (L - t) 次"]
    E --> C
    D -->|"否"| C
    C -->|"段内结束"| B
    B -->|"否"| Z(["返回去重后子数组数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3729 Count Distinct Subarrays Divisible by K in Sorted Array.js](./3729%20Count%20Distinct%20Subarrays%20Divisible%20by%20K%20in%20Sorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function numGoodSubarrays(nums, k) {
    let ans = 0;
    let s = 0;
    const cnt = new Map();
    cnt.set(0, 1);
    for (const x of nums){
        s = (s + x) % k;
        ans += cnt.get(s) ?? 0;
        cnt.set(s, (cnt.get(s) ?? 0) + 1);
    }
    const n = nums.length;
    for(let i = 0; i < n;){
        let j = i + 1;
        while(j < n && nums[j] === nums[i])++j;
        const m = j - i;
        for(let h = 1; h <= m; ++h){
            if (nums[i] * h % k === 0) {
                ans -= m - h;
            }
        }
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[3729 Count Distinct Subarrays Divisible by K in Sorted Array.go](./3729%20Count%20Distinct%20Subarrays%20Divisible%20by%20K%20in%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/description/

func numGoodSubarrays(nums []int, k int) (ans int64) {
    s := 0
    cnt := map[int]int{0: 1}
    for _, x := range nums {
        s = (s + x) % k
        ans += int64(cnt[s])
        cnt[s]++
    }

    n := len(nums)
    for i := 0; i < n; {
        j := i + 1
        for j < n && nums[j] == nums[i] {
            j++
        }
        m := j - i
        for h := 1; h <= m; h++ {
            if int64(nums[i])*int64(h)%int64(k) == 0 {
                ans -= int64(m - h)
            }
        }
        i = j
    }
    return
}
```

### Rust

> 源码：[3729 Count Distinct Subarrays Divisible by K in Sorted Array.rs](./3729%20Count%20Distinct%20Subarrays%20Divisible%20by%20K%20in%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn num_good_subarrays(nums: Vec<i32>, k: i32) -> i64 {
        let k64 = k as i64;
        let mut s = 0i64;
        let mut cnt: HashMap<i64, i64> = HashMap::new();
        cnt.insert(0, 1);
        let mut ans = 0i64;
        for &x in &nums {
            s = (s + x as i64).rem_euclid(k64);
            let e = cnt.entry(s).or_insert(0);
            ans += *e;
            *e += 1;
        }

        let n = nums.len();
        let mut i = 0;
        while i < n {
            let mut j = i + 1;
            while j < n && nums[j] == nums[i] {
                j += 1;
            }
            let m = j - i;
            for h in 1..=m {
                if (nums[i] as i64 * h as i64) % k64 == 0 {
                    ans -= (m - h) as i64;
                }
            }
            i = j;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3729](https://leetcode.cn/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/description/) · [LeetCode #3729](https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/description/)。
