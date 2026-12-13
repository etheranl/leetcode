# [3036. 匹配模式数组的子数组数目 II (Number of Subarrays That Match a Pattern II)](https://leetcode.cn/problems/number-of-subarrays-that-match-a-pattern-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串匹配`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-subarrays-that-match-a-pattern-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-ii/description/) | 源码：[JavaScript](./3036%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20II.js) · [Go](./3036%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20II.go) · [Rust](./3036%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20II.rs)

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
	<li><code>2 &lt;= n == nums.length &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= m == pattern.length &lt; n</code></li>
	<li><code>-1 &lt;= pattern[i] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n$ 升至 $10^6$，I 中对每个窗口验证模式会超时。
>
> 相邻关系序列长度为 $n-1$，在其上做模式匹配等价于字符串匹配，KMP 为线性。
>
> 先把 $\textit{nums}$ 转成 $-1/0/1$ 序列，再对 $\textit{pattern}$ 跑 KMP，匹配次数即答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n$ is now $10^6$, so checking every window as in part I times out.
>
> The adjacent-relation sequence has length $n-1$. Matching the pattern on it is ordinary string matching and KMP is linear.
>
> We map $\textit{nums}$ to a $-1/0/1$ sequence and run KMP against $\textit{pattern}$; the number of hits is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 pattern"]) --> A["将 nums 相邻比较转为 -1, 0, 1 关系序列 text"]
    A --> B["预处理 pattern 的 KMP 前缀函数 pi"]
    B --> C["指针遍历 text, 失配时按 pi 回退匹配长度 d"]
    C --> D{"字符匹配且 d 达到 pattern 长度?"}
    D -->|"是"| E["ans 加 1, d 回退为 pi[d - 1]"]
    D -->|"否"| F["继续读取 text 下一位置"]
    E --> G{"text 扫描完毕?"}
    F --> G
    G -->|"否"| C
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3036 Number of Subarrays That Match a Pattern II.js](./3036%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-ii/description/
 */

class Solution {
    countMatchingSubarrays(nums, pattern) {
        for(let i = 0; i < nums.length - 1; i++){
            if (nums[i + 1] > nums[i]) nums[i] = 1;
            else if (nums[i + 1] < nums[i]) nums[i] = -1;
            else nums[i] = 0;
        }
        nums[nums.length - 1] = 2;
        const n = nums.length;
        const m = pattern.length;
        const l = new Array(m);
        let d = 0;
        l[0] = 0;
        let i = 1;
        while(i < m){
            if (pattern[i] === pattern[d]) {
                d++;
                l[i] = d;
                i++;
            } else {
                if (d !== 0) {
                    d = l[d - 1];
                } else {
                    l[i] = 0;
                    i++;
                }
            }
        }
        let res = 0;
        i = 0;
        let j = 0;
        while(n - i >= m - j){
            if (pattern[j] === nums[i]) {
                j++;
                i++;
            }
            if (j === m) {
                res++;
                j = l[j - 1];
            } else if (i < n && pattern[j] !== nums[i]) {
                if (j !== 0) j = l[j - 1];
                else i++;
            }
        }
        return res;
    }
}
/**
 * @param {number[]} nums
 * @param {number[]} pattern
 * @return {number}
 */
function countMatchingSubarrays(nums, pattern) {
    const solution = new Solution();
    return solution.countMatchingSubarrays(nums, pattern);
}
```

### Go

> 源码：[3036 Number of Subarrays That Match a Pattern II.go](./3036%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20II.go)

```go
// @desc see:https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-ii/description/

func countMatchingSubarrays(nums []int, pattern []int) int {
	N := len(pattern)
	ps := make([]int, N+1)
	ps[0], ps[1] = -1, 0
	for i, p := 2, 0; i <= N; i++ {
		x := pattern[i-1]
		for p >= 0 && pattern[p] != x {
			p = ps[p]
		}
		p++
		ps[i] = p
	}
	res := 0
	M := len(nums)
	for i, p := 1, 0; i < M; i++ {
		t := nums[i] - nums[i-1]
		switch {
		case t > 0:
			t = 1
		case t < 0:
			t = -1
		}
		for p >= 0 && pattern[p] != t {
			p = ps[p]
		}
		if p++; p == N {
			res++
			p = ps[p]
		}
	}
	return res
}
```

### Rust

> 源码：[3036 Number of Subarrays That Match a Pattern II.rs](./3036%20Number%20of%20Subarrays%20That%20Match%20a%20Pattern%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-ii/description/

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

    fn kmp(s: impl Iterator<Item = i32>, pattern: &[i32]) -> u32 {
        let prefix_function = Self::compute_prefix_function(pattern);
        let new_matches = *prefix_function.last().unwrap() as usize;
        let mut matched = 0;
        let mut result = 0;

        s.for_each(|actual| {
            loop {
                if let Some(&expected) = pattern.get(matched) {
                    if actual == expected {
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
- 题目来源：[力扣中文 #3036](https://leetcode.cn/problems/number-of-subarrays-that-match-a-pattern-ii/description/) · [LeetCode #3036](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-ii/description/)。
