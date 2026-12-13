# [3034. 匹配模式数组的子数组数目 I (Number of Subarrays That Match a Pattern I)](https://leetcode.cn/problems/number-of-subarrays-that-match-a-pattern-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串匹配`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-subarrays-that-match-a-pattern-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-i/description/) | 源码：[JavaScript](./3034%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20I.js) · [Go](./3034%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20I.go) · [Rust](./3034%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20I.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;，和一个下标从 <code>0</code>&nbsp;开始长度为 <code>m</code>&nbsp;的整数数组&nbsp;<code>pattern</code>&nbsp;，<code>pattern</code>&nbsp;数组只包含整数&nbsp;<code>-1</code>&nbsp;，<code>0</code>&nbsp;和&nbsp;<code>1</code>&nbsp;。</p>

<p>大小为 <code>m + 1</code>&nbsp;的<span data-keyword="subarray">子数组</span>&nbsp;<code>nums[i..j]</code>&nbsp;如果对于每个元素 <code>pattern[k]</code>&nbsp;都满足以下条件，那么我们说这个子数组匹配模式数组&nbsp;<code>pattern</code>&nbsp;：</p>

<ul>
	<li>如果 <code>pattern[k] == 1</code> ，那么 <code>nums[i + k + 1] &gt; nums[i + k]</code></li>
	<li>如果&nbsp;<code>pattern[k] == 0</code>&nbsp;，那么&nbsp;<code>nums[i + k + 1] == nums[i + k]</code></li>
	<li>如果&nbsp;<code>pattern[k] == -1</code>&nbsp;，那么&nbsp;<code>nums[i + k + 1] &lt; nums[i + k]</code></li>
</ul>

<p>请你返回匹配 <code>pattern</code>&nbsp;的 <code>nums</code>&nbsp;子数组的 <strong>数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4,5,6], pattern = [1,1]
<b>输出：</b>4
<b>解释：</b>模式 [1,1] 说明我们要找的子数组是长度为 3 且严格上升的。在数组 nums 中，子数组 [1,2,3] ，[2,3,4] ，[3,4,5] 和 [4,5,6] 都匹配这个模式。
所以 nums 中总共有 4 个子数组匹配这个模式。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,4,4,1,3,5,5,3], pattern = [1,0,-1]
<b>输出：</b>2
<strong>解释：</strong>这里，模式数组 [1,0,-1] 说明我们需要找的子数组中，第一个元素小于第二个元素，第二个元素等于第三个元素，第三个元素大于第四个元素。在 nums 中，子数组 [1,4,4,1] 和 [3,5,5,3] 都匹配这个模式。
所以 nums 中总共有 2 个子数组匹配这个模式。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= m == pattern.length &lt; n</code></li>
	<li><code>-1 &lt;= pattern[i] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 模式描述相邻元素的升降关系， $n \le 100$。每个长度为 $m+1$ 的窗口都可以直接对照模式。
>
> 把相邻比较映射为 $-1,0,1$ 后，窗口与模式逐位相等则计数。
>
> 枚举起点并在 $O(m)$ 内验证即可。

我们可以枚举数组 `nums` 的所有长度为 $m + 1$ 的子数组，然后判断是否满足模式数组 `pattern`，如果满足则答案加一。

时间复杂度 $O(nm)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums}$ 和 $\textit{pattern}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The pattern encodes adjacent up/down/equal relations and $n \le 100$. Every window of length $m+1$ can be checked directly.
>
> Mapping each adjacent pair to $-1,0,1$ makes a window a match iff it equals the pattern.
>
> We enumerate starts and verify each in $O(m)$.

We can enumerate all subarrays of array `nums` with a length of $m + 1$, and then check whether they match the pattern array `pattern`. If they do, we increment the answer by one.

The time complexity is $O(nm)$, and the space complexity is $O(1)$, where $n$ and $m$ are the lengths of the arrays $\textit{nums}$ and $\textit{pattern}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与模式 pattern"]) --> A["初始化计数 ans = 0"]
    A --> B["枚举子数组起点 i = 0 到 n - m - 1"]
    B --> C["逐位比较 nums[i+k] 与 nums[i+k+1] 得到关系值"]
    C --> D{"所有 k ∈ [0, m) 均等于 pattern[k]?"}
    D -->|"是"| E["ans 加 1"]
    D -->|"否"| F["跳过当前起点"]
    E --> G{"枚举完所有起点?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3034 Number of Subarrays That Match a Pattern I.js](./3034%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} pattern
 * @return {number}
 */
function countMatchingSubarrays(nums, pattern) {
    const f = (a, b)=>a === b ? 0 : a < b ? 1 : -1;
    const n = nums.length;
    const m = pattern.length;
    let ans = 0;
    for(let i = 0; i < n - m; ++i){
        let ok = 1;
        for(let k = 0; k < m && ok; ++k){
            if (f(nums[i + k], nums[i + k + 1]) !== pattern[k]) {
                ok = 0;
            }
        }
        ans += ok;
    }
    return ans;
}
```

### Go

> 源码：[3034 Number of Subarrays That Match a Pattern I.go](./3034%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20I.go)

```go
// @desc see:https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-i/description/

func countMatchingSubarrays(nums []int, pattern []int) (ans int) {
	f := func(a, b int) int {
		if a == b {
			return 0
		}
		if a < b {
			return 1
		}
		return -1
	}
	n, m := len(nums), len(pattern)
	for i := 0; i < n-m; i++ {
		ok := 1
		for k := 0; k < m && ok == 1; k++ {
			if f(nums[i+k], nums[i+k+1]) != pattern[k] {
				ok = 0
			}
		}
		ans += ok
	}
	return
}
```

### Rust

> 源码：[3034 Number of Subarrays That Match a Pattern I.rs](./3034%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-i/description/

impl Solution {
    fn compute_prefix_function(pattern: &[i32]) -> Box<[u32]> {
        let mut result = vec![0; pattern.len()].into_boxed_slice();
        let mut matched = 0;
        let mut i = 0;

        for c in &pattern[1..] {
            i += 1;

            loop {
                if pattern[matched] == *c {
                    matched += 1;
                    result[i] = matched as _;
                } else if let Some(&new_matched) = result.get(matched.wrapping_sub(1)) {
                    matched = new_matched as usize;

                    continue;
                }

                break;
            }
        }

        result
    }

    fn kmp(s: impl Iterator<Item = u8>, pattern: &[i32]) -> u32 {
        let prefix_function = Self::compute_prefix_function(pattern);
        let new_matches = *prefix_function.last().unwrap() as usize;
        let mut matched = 0;
        let mut result = 0;

        s.for_each(|actual| {
            loop {
                if let Some(&expected) = pattern.get(matched) {
                    if actual == expected as u8 {
                        matched += 1;
                    } else if let Some(&new_matched) = prefix_function.get(matched.wrapping_sub(1)) {
                        matched = new_matched as usize;

                        continue;
                    }

                    break;
                }

                result += 1;
                matched = new_matches;
            }
        });

        result + u32::from(matched == pattern.len())
    }

    pub fn count_matching_subarrays(nums: Vec<i32>, divisors: Vec<i32>) -> i32 {
        Self::kmp(
            nums.windows(2).map(|window| {
                let [lhs, rhs] = window.try_into().unwrap();

                rhs.cmp(&lhs) as _
            }),
            &divisors,
        )
        .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3034](https://leetcode.cn/problems/number-of-subarrays-that-match-a-pattern-i/description/) · [LeetCode #3034](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-i/description/)。
