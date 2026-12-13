# [3392. 统计符合条件长度为 3 的子数组数目 (Count Subarrays of Length Three With a Condition)](https://leetcode.cn/problems/count-subarrays-of-length-three-with-a-condition/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-of-length-three-with-a-condition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-of-length-three-with-a-condition/description/) | 源码：[JavaScript](./3392%20Count%20Subarrays%20of%20Length%20Three%20With%20a%20Condition.js) · [Go](./3392%20Count%20Subarrays%20of%20Length%20Three%20With%20a%20Condition.go) · [Rust](./3392%20Count%20Subarrays%20of%20Length%20Three%20With%20a%20Condition.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，请你返回长度为 3 的 <span data-keyword="subarray-nonempty">子数组</span> 的数量，满足第一个数和第三个数的和恰好为第二个数的一半。</p>

<p><strong>子数组</strong>&nbsp;指的是一个数组中连续 <strong>非空</strong>&nbsp;的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,1,4,1]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>只有子数组&nbsp;<code>[1,4,1]</code>&nbsp;包含 3 个元素且第一个和第三个数字之和是中间数字的一半。number.</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><b>解释：</b></p>

<p><code>[1,1,1]</code>&nbsp;是唯一长度为 3 的子数组，但第一个数和第三个数的和不是第二个数的一半。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 100</code></li>
	<li><code><font face="monospace">-100 &lt;= nums[i] &lt;= 100</font></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 长度为 $3$ 的子数组满足两翼之和的两倍等于中间。 $n \le 100$，枚举中间下标即可。
>
> 对每个 $i \in [1,n-2]$ 判断 $(\textit{nums}[i-1]+\textit{nums}[i+1])\times 2 = \textit{nums}[i]$，计数为真的个数。

我们遍历数组 $\textit{nums}$ 每个长度为 $3$ 的子数组，判断第一个数和第三个数的和乘以 $2$ 是否等于第二个数，若是，答案加 $1$。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> A length-$3$ subarray is counted when twice the sum of the wings equals the middle. With $n \le 100$ we enumerate the middle index.
>
> For each $i \in [1,n-2]$ we test $(\textit{nums}[i-1]+\textit{nums}[i+1])\times 2 = \textit{nums}[i]$ and count the successes.

We traverse each subarray of length $3$ in the array $\textit{nums}$ and check if twice the sum of the first and third numbers equals the second number. If it does, we increment the answer by $1$.

After traversing, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化计数 ans = 0"]
    A --> B["遍历中间下标 i ∈ [1, n-2]"]
    B --> C{"(nums[i-1] + nums[i+1]) × 2 等于 nums[i]?"}
    C -->|"是"| D["ans 加 1"]
    C -->|"否"| B
    D --> B
    B --> Z(["返回符合条件的子数组数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3392 Count Subarrays of Length Three With a Condition.js](./3392%20Count%20Subarrays%20of%20Length%20Three%20With%20a%20Condition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-of-length-three-with-a-condition/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countSubarrays(nums) {
    let ans = 0;
    for(let i = 1; i + 1 < nums.length; ++i){
        if ((nums[i - 1] + nums[i + 1]) * 2 === nums[i]) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[3392 Count Subarrays of Length Three With a Condition.go](./3392%20Count%20Subarrays%20of%20Length%20Three%20With%20a%20Condition.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-of-length-three-with-a-condition/description/

func countSubarrays(nums []int) (ans int) {
	for i := 1; i+1 < len(nums); i++ {
		if (nums[i-1]+nums[i+1])*2 == nums[i] {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3392 Count Subarrays of Length Three With a Condition.rs](./3392%20Count%20Subarrays%20of%20Length%20Three%20With%20a%20Condition.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-of-length-three-with-a-condition/description/

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        for i in 1..nums.len() - 1 {
            if (nums[i - 1] + nums[i + 1]) * 2 == nums[i] {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3392](https://leetcode.cn/problems/count-subarrays-of-length-three-with-a-condition/description/) · [LeetCode #3392](https://leetcode.com/problems/count-subarrays-of-length-three-with-a-condition/description/)。
