# [3969. 求和后首尾数字相同的有效子数组 I (Valid Subarrays With Matching Sum Digits I)](https://leetcode.cn/problems/valid-subarrays-with-matching-sum-digits-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`枚举`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-subarrays-with-matching-sum-digits-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/description/) | 源码：[JavaScript](./3969%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20I.js) · [Go](./3969%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20I.go) · [Rust](./3969%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20I.rs)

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
	<li><code>1 &lt;= nums.length &lt;= 1500</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= x &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n\le 1500$，枚举子数组 $O(n^2)$ 可行。固定左端累加和 $s$，判断 $s$ 的个位与最高位是否都等于 $x$。
>
> 个位即 $s\bmod 10$，最高位将 $s$ 转成字符串取首字符即可。双重循环计数。

我们可以枚举数组的左端点 $l$，对于每个 $l$，我们在 $[l, n)$ 的范围内枚举子数组的右端点 $r$，并统计 $\textit{nums}[l..r]$ 的和，如果满足条件，则答案加一。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $n\le 1500$, so enumerating subarrays in $O(n^2)$ is fine. Fix the left end, accumulate $s$, and test whether both the last and first digits of $s$ equal $x$.
>
> The last digit is $s\bmod 10$; the first is the leading character of $\textit{str}(s)$. Count with the double loop.

We can enumerate the left endpoint $l$ of the subarray, and for each $l$, we enumerate the right endpoint $r$ in the range $[l, n)$, and calculate the sum of $\textit{nums}[l..r]$. If it satisfies the conditions, the answer is increased by one.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标数字 x"]) --> A["外层循环枚举子数组左端点 l"]
    A --> B["内层向右扩展右端点 r 并累加子数组和 s"]
    B --> C{"s % 10 等于 x 且 s 最高位数字等于 x?"}
    C -->|"是"| D["有效子数组计数 ans 加 1"]
    C -->|"否"| B
    D --> B
    B -->|"枚举完成"| Z(["返回计数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3969 Valid Subarrays With Matching Sum Digits I.js](./3969%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
function countValidSubarrays(nums, x) {
    const n = nums.length;
    let ans = 0;
    for(let l = 0; l < n; l++){
        let s = 0;
        for(let r = l; r < n; r++){
            s += nums[r];
            if (s % 10 === x && Number(s.toString()[0]) === x) {
                ans++;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3969 Valid Subarrays With Matching Sum Digits I.go](./3969%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20I.go)

```go
// @desc see:https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/description/

func countValidSubarrays(nums []int, x int) (ans int) {
    n := len(nums)

	for l := 0; l < n; l++ {
		var s int64
		for r := l; r < n; r++ {
			s += int64(nums[r])
			if s%10 == int64(x) && int(strconv.FormatInt(s, 10)[0]-'0') == x {
				ans++
			}
		}
	}

	return
}
```

### Rust

> 源码：[3969 Valid Subarrays With Matching Sum Digits I.rs](./3969%20Valid%20Subarrays%20With%20Matching%20Sum%20Digits%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/description/

impl Solution {
    pub fn count_valid_subarrays(nums: Vec<i32>, x: i32) -> i32 {
        let n = nums.len();
        let x64 = x as i64;
        let mut ans = 0;

        for l in 0..n {
            let mut s = 0i64;
            for &num in &nums[l..n] {
                s += num as i64;
                if s % 10 == x64 {
                    let mut t = s;
                    while t >= 10 {
                        t /= 10;
                    }
                    if t == x64 {
                        ans += 1;
                    }
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3969](https://leetcode.cn/problems/valid-subarrays-with-matching-sum-digits-i/description/) · [LeetCode #3969](https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/description/)。
