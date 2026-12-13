# [4063. 至多一次取反能被 K 整除的最长子数组 I (Longest Subarray Divisible by K with At Most One Negation I)](https://leetcode.cn/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/description/) | 源码：[JavaScript](./4063%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20I.js) · [Go](./4063%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20I.go) · [Rust](./4063%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>如果一个子数组的和能够被 <code>k</code> 整除，或者在&nbsp;<strong>将该子数组中的一个元素取反&nbsp;</strong>后能使和被 <code>k</code> 整除，则称该子数组是&nbsp;<strong>有效的&nbsp;</strong>。</p>

<p>将一个元素取反意味着将其值 <code>x</code> 替换为 <code>-x</code>。</p>

<p>返回&nbsp;<strong>最长有效子数组的长度&nbsp;</strong>。如果不存在有效的子数组，则返回 0。</p>

<p><strong>子数组&nbsp;</strong>是数组中一个连续且非空的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,1,2], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>整个数组的和为 7，且 <code>7 % 3 = 1</code>，因此它不能被 <code>k = 3</code> 整除。</li>
	<li>将 <code>nums[2] = 2</code> 取反，其和变为 <code>4 + 1 − 2 = 3</code>，能够被 <code>k</code> 整除。</li>
	<li>因此，整个数组是一个有效子数组，其长度为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,3,4], k = 7</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>整个数组的和为 12，且将其中任何一个元素取反都无法使其和被 7 整除。</li>
	<li>然而，子数组 <code>[3, 4]</code> 的和为 7，无需任何取反操作即可被 <code>k = 7</code> 整除。</li>
	<li>因此，最长有效子数组的长度为 2。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,5], k = 6</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>整个数组的和为 9，且将其中任何一个元素取反都无法使其和被 6 整除。</li>
	<li>子数组 <code>[2, 2]</code> 的和为 4。将其中任意一个元素取反会使其变为 <code>[-2, 2]</code> 或 <code>[2, -2]</code>，这两者的和皆为 0。</li>
	<li>因此，最长有效子数组的长度为 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举取反位置

> **思考**
>
> 子数组和能被 $k$ 整除，等价于两端前缀和模 $k$ 相等。直接枚举每个子数组，再尝试取反其中的每个元素，大约是 $O(n^3)$。 $n\le 1000$，还需要再降一阶。
>
> 把元素 $x$ 取反，所有包含它的子数组和都减少 $2x$，不包含它的子数组和不变。取反位置只有 $n$ 种，再加上完全不取反，每种情形都只要找最长的、和能被 $k$ 整除的子数组。
>
> 前缀和模 $k$ 的每个余数只保留第一次出现的下标。右端点再次遇到同一余数时，左端点越早，子数组越长。不含被取反元素的子数组在原数组上已经统计过。

把 $\textit{nums}[i]$ 取反后，包含下标 $i$ 的子数组和减少 $2\times\textit{nums}[i]$，不含 $i$ 的子数组和不变。对原数组，以及依次把每一个位置取反后的数组，分别求「和能被 $k$ 整除的最长子数组」，答案是这些长度的最大值。

扫描时维护前缀和模 $k$ 的余数，余数统一落到 $[0, k)$。每个余数只记录第一次出现的下标，余数 $0$ 初始对应下标 $-1$。扫到下标 $i$ 时，若当前余数曾经出现在下标 $j$，则 $\textit{nums}[j+1..i]$ 的和能被 $k$ 整除，长度为 $i-j$。Python、Java、Go 和 TypeScript 用哈希表保存这些下标。C++ 用长度为 $k$ 的数组，下标就是余数，扫描时用参数标出被取反的位置。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。C++ 每次重置这个数组，时间复杂度 $O(n(n+k))$，空间复杂度 $O(k)$。

## Solution Explanation (English)

### Solution 1: Enumerate the Negated Index

> **Thinking**
>
> A subarray sum is divisible by $k$ exactly when the prefix sums at its two ends are congruent modulo $k$. Enumerating every subarray and then every element inside it is about $O(n^3)$. Since $n\le 1000$, the search has to drop an order of magnitude.
>
> Negating $x$ decreases the sum of every subarray that contains it by $2x$, and leaves every other subarray unchanged. There are $n$ choices for the negated index, plus the choice of negating nothing. Each choice only needs the longest subarray whose sum is divisible by $k$.
>
> Each prefix residue modulo $k$ keeps the first index where it appears. Meeting that residue again makes an earlier left end a longer subarray. A subarray that misses the negated index was already counted on the original array.

After $\textit{nums}[i]$ is negated, every subarray that contains index $i$ loses $2\times\textit{nums}[i]$, and every subarray that misses $i$ keeps its sum. Run the divisible-subarray search on the original array and again after negating each index in turn. The answer is the maximum of those lengths.

The scan keeps the prefix sum modulo $k$, with the residue folded into $[0, k)$. Each residue keeps the first index where it appears, and residue $0$ starts at index $-1$. At index $i$, if the current residue was seen at index $j$, then the sum of $\textit{nums}[j+1..i]$ is divisible by $k$ and the length is $i-j$. Python, Java, Go, and TypeScript store those indices in a hash map. C++ uses an array of length $k$, indexed by the residue, and passes the negated index as a parameter.

The time complexity is $O(n^2)$ and the space complexity is $O(n)$. C++ resets that array on every scan, so its time complexity is $O(n(n+k))$ and its space complexity is $O(k)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与模数 k"]) --> A["定义 f: 哈希记余数首次位置求最长整除子数组"]
    A --> B["先计算不取反时的最大长度作为初值 ans"]
    B --> C["循环枚举将元素 nums[i] 取反为 -nums[i]"]
    C --> D["调用 f 计算新数组最长整除子数组并更新 ans"]
    D --> E{"是否枚举完所有位置?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回最大子数组长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4063 Longest Subarray Divisible by K with At Most One Negation I.js](./4063%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function longestSubarray(nums, k) {
    const f = (nums)=>{
        const d = new Map([
            [
                0,
                -1
            ]
        ]);
        let s = 0, res = 0;
        for(let i = 0; i < nums.length; ++i){
            s = (s + nums[i]) % k;
            if (s < 0) {
                s += k;
            }
            if (d.has(s)) {
                res = Math.max(res, i - d.get(s));
            } else {
                d.set(s, i);
            }
        }
        return res;
    };
    let ans = f(nums);
    for(let i = 0; i < nums.length; ++i){
        nums[i] = -nums[i];
        ans = Math.max(ans, f(nums));
        nums[i] = -nums[i];
    }
    return ans;
}
```

### Go

> 源码：[4063 Longest Subarray Divisible by K with At Most One Negation I.go](./4063%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20I.go)

```go
// @desc see:https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/description/

func longestSubarray(nums []int, k int) int {
	f := func(nums []int) int {
		d := map[int]int{0: -1}
		s, res := 0, 0
		for i, x := range nums {
			s = (s + x) % k
			if s < 0 {
				s += k
			}
			if j, ok := d[s]; ok {
				res = max(res, i-j)
			} else {
				d[s] = i
			}
		}
		return res
	}

	ans := f(nums)
	for i, x := range nums {
		nums[i] = -x
		ans = max(ans, f(nums))
		nums[i] = x
	}
	return ans
}
```

### Rust

> 源码：[4063 Longest Subarray Divisible by K with At Most One Negation I.rs](./4063%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_subarray(mut nums: Vec<i32>, k: i32) -> i32 {
        let f = |arr: &[i32]| -> i32 {
            let mut d: HashMap<i32, i32> = HashMap::new();
            d.insert(0, -1);
            let mut s = 0_i64;
            let k64 = k as i64;
            let mut res = 0;
            for (i, &x) in arr.iter().enumerate() {
                s = (s + x as i64).rem_euclid(k64);
                let rem = s as i32;
                let idx = i as i32;
                if let Some(&j) = d.get(&rem) {
                    res = res.max(idx - j);
                } else {
                    d.insert(rem, idx);
                }
            }
            res
        };

        let mut ans = f(&nums);
        for i in 0..nums.len() {
            let x = nums[i];
            nums[i] = -x;
            ans = ans.max(f(&nums));
            nums[i] = x;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4063](https://leetcode.cn/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/description/) · [LeetCode #4063](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/description/)。
