# [3972. 求和后首尾数字相同的有效子数组 II (Valid Subarrays With Matching Sum Digits II) 🔒](https://leetcode.cn/problems/valid-subarrays-with-matching-sum-digits-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-subarrays-with-matching-sum-digits-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-ii/description/) | 源码：[JavaScript](./3972%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20II.js) · [Go](./3972%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20II.go) · [Rust](./3972%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数数字 <code>x</code>。</p>

<p>如果一个<strong>&nbsp;子数组</strong> <code>nums[l..r]</code> 的元素和同时满足以下两个条件，则认为该子数组是&nbsp;<strong>有效子数组</strong>：</p>

<ul>
	<li>该和的首位数字等于 <code>x</code>。</li>
	<li>该和的末位数字等于 <code>x</code>。</li>
</ul>

<p>返回有效子数组的数量。</p>

<p><strong>子数组</strong>&nbsp;是数组中一个连续<b>、非空</b>&nbsp;的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,100,1], x = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>有效子数组为：</p>

<ul>
	<li><code>nums[0..0]</code>：<code>sum = 1</code></li>
	<li><code>nums[0..1]</code>：<code>sum = 1 + 100 = 101</code></li>
	<li><code>nums[1..2]</code>：<code>sum = 100 + 1 = 101</code></li>
	<li><code>nums[2..2]</code>：<code>sum = 1</code></li>
</ul>

<p>因此，答案为 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1], x = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>唯一的子数组是 <code>nums[0..0]</code>，其和为 1，不满足条件。</p>

<p>因此，答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= x &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 相对 I， $n\le 10^5$，不能枚举子数组。和的个位为 $x$ 是前缀和模 $10$ 的差，最高位为 $x$ 则依赖和的数量级，处理更麻烦。
>
> 把前缀和按模 $10$ 分桶，枚举右端时在满足个位条件的左端中，再筛最高位。数量级分段后可用有序容器或数位性质统计。
>
> 仓库中该题尚无实现代码，思考止于「前缀和模 $10$ + 最高位约束」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Part I enumerated subarrays; now $n\le 10^5$. The last digit of a sum is a prefix-sum difference modulo $10$; the first digit depends on magnitude and is harder.
>
> Bucket prefix sums by residue modulo $10$. For each right end, count left ends that match the last-digit condition and whose range sum has leading digit $x$, after splitting by order of magnitude.
>
> This directory has no implemented solution yet; the walkthrough stops at prefix sums modulo $10$ plus a leading-digit filter.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长数组 nums 与数字 x"]) --> A["计算前缀和数组 prefix"]
    A --> B["枚举最高位数量级 base=1,10,100..."]
    B --> C["确定子数组和所在数量级区间 [x*base, (x+1)*base-1]"]
    C --> D["双指针滑动维护左端前缀和并按模 10 分桶计数"]
    D --> E["查询并累加满足末位同为 x 的左端点数"]
    E --> B
    B -->|"超出总和上限"| Z(["返回有效子数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3972 Valid Subarrays With Matching Sum Digits II.js](./3972%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-ii/description/
 */

var countValidSubarrays = function(nums, x) {
  const n = nums.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

  const total = prefix[n];
  let result = 0;
  const cnt = new Int32Array(10);
  for (let base = 1; x * base <= total; base *= 10) {
    cnt.fill(0);
    const lowDiff = x * base;
    const highDiff = (x + 1) * base;
    let left = 0, right = 0;
    for (let i = 0; i < n; i++) {
      const pi = prefix[i + 1];
      const upper = pi - lowDiff;
      while (prefix[right] <= upper) {
        cnt[prefix[right] % 10]++;
        right++;
      }
      const lower = pi - highDiff;
      while (prefix[left] <= lower) {
        cnt[prefix[left] % 10]--;
        left++;
      }
      result += cnt[(pi % 10 - x + 10) % 10];
    }
  }
  return result;
};
```

### Go

> 源码：[3972 Valid Subarrays With Matching Sum Digits II.go](./3972%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20II.go)

```go
// @desc see:https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-ii/description/

func countValidSubarrays(nums []int, x int) int64 {
	n := len(nums)
	prefix := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + int64(nums[i])
	}

	total := prefix[n]
	var result int64
	var cnt [10]int
	x64 := int64(x)
	for base := int64(1); x64*base <= total; base *= 10 {
		cnt = [10]int{}
		lowDiff := x64 * base
		highDiff := (x64 + 1) * base
		left, right := 0, 0
		for i := 0; i < n; i++ {
			pi := prefix[i+1]
			upper := pi - lowDiff
			for right <= i && prefix[right] <= upper {
				cnt[prefix[right]%10]++
				right++
			}
			lower := pi - highDiff
			for left <= i && prefix[left] <= lower {
				cnt[prefix[left]%10]--
				left++
			}
			rem := (int(pi%10) - x + 10) % 10
			result += int64(cnt[rem])
		}
	}
	return result
}
```

### Rust

> 源码：[3972 Valid Subarrays With Matching Sum Digits II.rs](./3972%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-ii/description/

impl Solution {
    pub fn count_valid_subarrays(nums: Vec<i32>, x: i32) -> i64 {
        let n = nums.len();
        let x64 = x as i64;
        let mut prefix = vec![0i64; n + 1];
        for (i, &v) in nums.iter().enumerate() {
            prefix[i + 1] = prefix[i] + v as i64;
        }

        let total = prefix[n];
        let mut result = 0i64;
        let mut base = 1i64;
        while let Some(low_diff) = x64.checked_mul(base) {
            if low_diff > total {
                break;
            }
            let mut cnt = [0i64; 10];
            let high_diff = (x64 + 1).saturating_mul(base);
            let mut left = 0usize;
            let mut right = 0usize;
            for i in 0..n {
                let pi = prefix[i + 1];
                let upper = pi - low_diff;
                while right <= n && prefix[right] <= upper {
                    cnt[(prefix[right] % 10) as usize] += 1;
                    right += 1;
                }
                let lower = pi - high_diff;
                while left <= n && prefix[left] <= lower {
                    cnt[(prefix[left] % 10) as usize] -= 1;
                    left += 1;
                }
                result += cnt[((pi % 10 - x64 + 10) % 10) as usize];
            }
            match base.checked_mul(10) {
                Some(next_base) => base = next_base,
                None => break,
            }
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3972](https://leetcode.cn/problems/valid-subarrays-with-matching-sum-digits-ii/description/) · [LeetCode #3972](https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-ii/description/)。
