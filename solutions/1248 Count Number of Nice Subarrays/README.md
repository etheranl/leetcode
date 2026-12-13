# [1248. 统计「优美子数组」 (Count Number of Nice Subarrays)](https://leetcode.cn/problems/count-number-of-nice-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-nice-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-nice-subarrays/description/) | 源码：[JavaScript](./1248%20Count%20Number%20of%20Nice%20Subarrays.js) · [Go](./1248%20Count%20Number%20of%20Nice%20Subarrays.go) · [Rust](./1248%20Count%20Number%20of%20Nice%20Subarrays.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code> 和一个整数 <code>k</code>。如果某个连续子数组中恰好有 <code>k</code> 个奇数数字，我们就认为这个子数组是「<strong>优美子数组</strong>」。</p>

<p>请返回这个数组中 <strong>「优美子数组」</strong> 的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,2,1,1], k = 3
<strong>输出：</strong>2
<strong>解释：</strong>包含 3 个奇数的子数组是 [1,1,2,1] 和 [1,2,1,1] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,6], k = 1
<strong>输出：</strong>0
<strong>解释：</strong>数列中不包含任何奇数，所以不存在优美子数组。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,2,1,2,2,1,2,2,2], k = 2
<strong>输出：</strong>16
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10^5</code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 数组或哈希表

> **思考**
>
> 恰好 $k$ 个奇数的子数组， $n \le 5\times 10^4$。奇数看成 $1$、偶数看成 $0$ 后，即前缀和之差为 $k$ 的区间个数。
>
> 扫描时维护奇数个数 $t$，用计数器查已出现的 $t-k$ 次，再登记当前 $t$。前缀和把「恰好 $k$ 个奇数」变成哈希表上的一次查询。

题目求子数组中恰好有 $k$ 个奇数的子数组个数，我们可以求出每个前缀数组中奇数的个数 $t$，记录在数组或哈希表 $\textit{cnt}$ 中。对于每个前缀数组，我们只需要求出前缀数组中奇数个数为 $t-k$ 的前缀数组个数，即为以当前前缀数组结尾的子数组个数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Array or Hash Table

> **Thinking**
>
> We want subarrays with exactly $k$ odds, $n \le 5\times 10^4$. Treating odds as $1$ and evens as $0$, these are intervals whose prefix sums differ by $k$.
>
> While scanning we keep the odd count $t$, look up how often $t-k$ has appeared, then record $t$. The prefix sum turns “exactly $k$ odds” into one map query.

The problem asks for the number of subarrays that contain exactly $k$ odd numbers. We can calculate the number of odd numbers $t$ in each prefix array and record it in an array or hash table $\textit{cnt}$. For each prefix array, we only need to find the number of prefix arrays with $t-k$ odd numbers, which is the number of subarrays ending with the current prefix array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标奇数数 k"]) --> A["初始化前缀计数 cnt[0] = 1，奇数和 t = 0"]
    A --> B["遍历元素 v，累加奇偶性 t += v & 1"]
    B --> C["若 t ≥ k 则将 cnt[t - k] 计入答案 ans"]
    C --> D["登记当前前缀奇数和 cnt[t] 自增 1"]
    D --> E{"数组扫描完毕?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回优美子数组总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1248 Count Number of Nice Subarrays.js](./1248%20Count%20Number%20of%20Nice%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-nice-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function numberOfSubarrays(nums, k) {
    const n = nums.length;
    const cnt = Array(n + 1).fill(0);
    cnt[0] = 1;
    let [t, ans] = [
        0,
        0
    ];
    for (const v of nums){
        t += v & 1;
        ans += cnt[t - k] ?? 0;
        cnt[t] += 1;
    }
    return ans;
}
```

### Go

> 源码：[1248 Count Number of Nice Subarrays.go](./1248%20Count%20Number%20of%20Nice%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-nice-subarrays/description/

func numberOfSubarrays(nums []int, k int) (ans int) {
	n := len(nums)
	cnt := make([]int, n+1)
	cnt[0] = 1
	t := 0
	for _, v := range nums {
		t += v & 1
		if t >= k {
			ans += cnt[t-k]
		}
		cnt[t]++
	}
	return
}
```

### Rust

> 源码：[1248 Count Number of Nice Subarrays.rs](./1248%20Count%20Number%20of%20Nice%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-nice-subarrays/description/

use std::cmp::Ordering;

impl Solution {
    pub fn number_of_subarrays(nums: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned();
        let mut result = 0;
        let mut count = 0;
        let mut min_start = 0;
        let mut max_start = 0;

        for &num in &nums {
            count += u32::from(num % 2 != 0);

            match count.cmp(&k) {
                Ordering::Less => {}
                Ordering::Equal => {
                    while nums[max_start] % 2 == 0 {
                        max_start += 1;
                    }

                    result += max_start - min_start + 1;
                }
                Ordering::Greater => {
                    while nums[min_start] % 2 == 0 {
                        min_start += 1;
                    }

                    count -= 1;
                    min_start += 1;
                    max_start = min_start;

                    while nums[max_start] % 2 == 0 {
                        max_start += 1;
                    }

                    result += max_start - min_start + 1;
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1248](https://leetcode.cn/problems/count-number-of-nice-subarrays/description/) · [LeetCode #1248](https://leetcode.com/problems/count-number-of-nice-subarrays/description/)。
