# [3728. 边界与内部和相等的稳定子数组 (Stable Subarrays With Equal Boundary and Interior Sum)](https://leetcode.cn/problems/stable-subarrays-with-equal-boundary-and-interior-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/stable-subarrays-with-equal-boundary-and-interior-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/description/) | 源码：[JavaScript](./3728%20Stable%20Subarrays%20With%20Equal%20Boundary%20and%20Interior%20Sum.js) · [Go](./3728%20Stable%20Subarrays%20With%20Equal%20Boundary%20and%20Interior%20Sum.go) · [Rust](./3728%20Stable%20Subarrays%20With%20Equal%20Boundary%20and%20Interior%20Sum.rs)

## 题目描述

<p>给你一个整数数组 <code>capacity</code>。</p>

<p>当满足以下条件时，子数组 <code>capacity[l..r]</code> 被视为&nbsp;<strong>稳定</strong> 数组：</p>

<ul>
	<li>其长度&nbsp;<strong>至少&nbsp;</strong>为 3。</li>
	<li><strong>首&nbsp;</strong>元素与&nbsp;<strong>尾&nbsp;</strong>元素都等于它们之间所有元素的&nbsp;<strong>和</strong>（即 <code>capacity[l] = capacity[r] = capacity[l + 1] + capacity[l + 2] + ... + capacity[r - 1]</code>）。</li>
</ul>

<p>返回一个整数，表示&nbsp;<strong>稳定子数组&nbsp;</strong>的数量。</p>

<p><strong>子数组&nbsp;</strong>是数组中的连续且非空的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">capacity = [9,3,3,3,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>[9,3,3,3,9]</code> 是稳定数组，因为首尾元素都是 9，且它们之间元素之和为 <code>3 + 3 + 3 = 9</code>。</li>
	<li><code>[3,3,3]</code> 是稳定数组，因为首尾元素都是 3，且它们之间元素之和为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">capacity = [1,2,3,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>不存在长度至少为 3 且首尾元素相等的子数组，因此答案为 0。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">capacity = [-4,4,0,0,-8,-4]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><code>[-4,4,0,0,-8,-4]</code> 是稳定数组，因为首尾元素都是 -4，且它们之间元素之和为 <code>4 + 0 + 0 + (-8) = -4</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= capacity.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= capacity[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表 + 枚举

> **思考**
>
> $n\le 10^5$，不能枚举所有长度至少为 $3$ 的区间。稳定条件写成前缀和后，右端点 $r$ 对应的左端点须满足 $\textit{capacity}[l]=\textit{capacity}[r]$ 且内部和等于该值。枚举 $r$ 时把合法的 $l=r-2$ 插入哈希表，按 $(\textit{capacity}[r],s[r])$ 查询即可。

我们定义一个前缀和数组 $s$，其中 $s[i]$ 表示数组 $\textit{capacity}$ 中前 $i$ 个元素的和，即 $s[i] = \textit{capacity}[0] + \textit{capacity}[1] + \ldots + \textit{capacity}[i-1]$。初始时 $s[0] = 0$。

根据题意，子数组 $\textit{capacity}[l..r]$ 是稳定数组的条件是：

$$
\textit{capacity}[l] = \textit{capacity}[r] = \textit{capacity}[l + 1] + \textit{capacity}[l + 2] + \ldots + \textit{capacity}[r - 1]
$$

即：

$$
\textit{capacity}[l] = \textit{capacity}[r] = s[r] - s[l + 1]
$$

我们可以枚举右端点 $r$，对于每个 $r$，计算左端点 $l = r - 2$，并将满足条件的左端点信息存储在哈希表中。具体地，我们使用一个哈希表 $\textit{cnt}$ 来记录每个键值对 $(\textit{capacity}[l], \textit{capacity}[l] + s[l + 1])$ 出现的次数。

当我们枚举到右端点 $r$ 时，我们可以通过查询哈希表 $\textit{cnt}$ 来获取满足条件的左端点数量，即键值对 $(\textit{capacity}[r], s[r])$ 出现的次数，并将其累加到答案中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table + Enumeration

> **Thinking**
>
> $n\le 10^5$ forbids enumerating all segments of length at least $3$. After writing the condition with prefix sums, a right end $r$ needs a left end with the same boundary value whose interior sum equals that value. While scanning $r$ we insert the candidate $l=r-2$ into a hash map and query the pair $(\textit{capacity}[r],s[r])$.

We define a prefix sum array $s$, where $s[i]$ represents the sum of the first $i$ elements in the array $\textit{capacity}$, that is, $s[i] = \textit{capacity}[0] + \textit{capacity}[1] + \ldots + \textit{capacity}[i-1]$. Initially, $s[0] = 0$.

According to the problem statement, a subarray $\textit{capacity}[l..r]$ is a stable array if:

$$
\textit{capacity}[l] = \textit{capacity}[r] = \textit{capacity}[l + 1] + \textit{capacity}[l + 2] + \ldots + \textit{capacity}[r - 1]
$$

That is:

$$
\textit{capacity}[l] = \textit{capacity}[r] = s[r] - s[l + 1]
$$

We can enumerate the right endpoint $r$. For each $r$, we calculate the left endpoint $l = r - 2$, and store the information of the left endpoints that meet the condition in a hash table. Specifically, we use a hash table $\textit{cnt}$ to record the number of occurrences of each key-value pair $(\textit{capacity}[l], \textit{capacity}[l] + s[l + 1])$.

When we enumerate the right endpoint $r$, we can query the hash table $\textit{cnt}$ to get the number of left endpoints that meet the condition, that is, the number of occurrences of the key-value pair $(\textit{capacity}[r], s[r])$, and add it to the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 capacity"]) --> A["预处理前缀和数组 s，初始化哈希表 cnt"]
    A --> B{"枚举右端点 r = 2..n-1?"}
    B -->|"是"| C["将左端点 l = r - 2 键 (cap[l], s[l+1]) 计入 cnt"]
    C --> D["查询键 (cap[r], s[r] - cap[r]) 的频次累加到 ans"]
    D --> B
    B -->|"否"| Z(["返回稳定子数组数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3728 Stable Subarrays With Equal Boundary and Interior Sum.js](./3728%20Stable%20Subarrays%20With%20Equal%20Boundary%20and%20Interior%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/description/
 */

/**
 * @param {number[]} capacity
 * @return {number}
 */
function countStableSubarrays(capacity) {
    const n = capacity.length;
    const s = Array(n + 1).fill(0);
    for(let i = 1; i <= n; i++){
        s[i] = s[i - 1] + capacity[i - 1];
    }
    const cnt = new Map();
    let ans = 0;
    for(let r = 2; r < n; r++){
        const l = r - 2;
        const keyL = `${capacity[l]},${capacity[l] + s[l + 1]}`;
        cnt.set(keyL, (cnt.get(keyL) || 0) + 1);
        const keyR = `${capacity[r]},${s[r]}`;
        ans += cnt.get(keyR) || 0;
    }
    return ans;
}
```

### Go

> 源码：[3728 Stable Subarrays With Equal Boundary and Interior Sum.go](./3728%20Stable%20Subarrays%20With%20Equal%20Boundary%20and%20Interior%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/description/

func countStableSubarrays(capacity []int) (ans int64) {
	n := len(capacity)
	s := make([]int64, n+1)
	for i := 1; i <= n; i++ {
		s[i] = s[i-1] + int64(capacity[i-1])
	}

	type key struct {
		first  int
		second int64
	}

	cnt := make(map[key]int)

	for r := 2; r < n; r++ {
		l := r - 2
		keyL := key{capacity[l], int64(capacity[l]) + s[l+1]}
		cnt[keyL] += 1

		keyR := key{capacity[r], s[r]}
		ans += int64(cnt[keyR])
	}

	return
}
```

### Rust

> 源码：[3728 Stable Subarrays With Equal Boundary and Interior Sum.rs](./3728%20Stable%20Subarrays%20With%20Equal%20Boundary%20and%20Interior%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_stable_subarrays(capacity: Vec<i32>) -> i64 {
        let n = capacity.len();
        let mut s = vec![0i64; n + 1];
        for i in 1..=n {
            s[i] = s[i - 1] + capacity[i - 1] as i64;
        }

        let mut cnt: HashMap<(i32, i64), i64> = HashMap::new();
        let mut ans = 0i64;
        for r in 2..n {
            let l = r - 2;
            let key_l = (capacity[l], capacity[l] as i64 + s[l + 1]);
            *cnt.entry(key_l).or_insert(0) += 1;

            let key_r = (capacity[r], s[r]);
            if let Some(&c) = cnt.get(&key_r) {
                ans += c;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3728](https://leetcode.cn/problems/stable-subarrays-with-equal-boundary-and-interior-sum/description/) · [LeetCode #3728](https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/description/)。
