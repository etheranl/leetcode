# [3960. 频率平衡子数组 (Frequency Balance Subarray)](https://leetcode.cn/problems/frequency-balance-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/frequency-balance-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/frequency-balance-subarray/description/) | 源码：[JavaScript](./3960%20Frequency%20Balance%20Subarray.js) · [Go](./3960%20Frequency%20Balance%20Subarray.go) · [Rust](./3960%20Frequency%20Balance%20Subarray.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>定义<strong>&nbsp;频率平衡 <span data-keyword="subarray-nonempty">子数组</span>&nbsp;</strong>如下：</p>

<ul>
	<li>如果子数组只包含<strong>&nbsp;一种</strong>&nbsp;元素，则它是频率平衡的。</li>
	<li>否则，必然存在一个正整数 <code>f</code>，使得子数组中的每个不同值出现的次数要么是 <code>f</code>，要么是 <code>2 * f</code>，并且这两种 <span data-keyword="frequency-array">频率</span> <strong>都</strong>在不同值中出现。</li>
</ul>

<p>返回一个整数，表示&nbsp;<strong>最长</strong>&nbsp;频率平衡子数组的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,2,1,2,3,3,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>最长的频率平衡子数组是 <code>[2, 1, 2, 3, 3]</code>。</li>
	<li>出现频率最高的元素是 2 和 3，它们都出现了两次。</li>
	<li>剩余元素 1 出现了一次，满足要求。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,5,5,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>最长的频率平衡子数组是 <code>[5, 5, 5, 5]</code>。</li>
	<li>出现频率最高的元素是 5。</li>
	<li>不存在其他元素需要满足该条件。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>由于所有元素都只出现一次，因此最长频率平衡子数组的长度为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 哈希表

> **思考**
>
> $n\le 10^3$，枚举左右端点 $O(n^2)$ 可行。平衡要么「只有一种数」，要么「恰好两种数且其中一个的次数是另一个的两倍」。
>
> 固定左端 $l$，向右扩 $r$，用 $\textit{cnt}$ 维护值计数、 $\textit{freq}$ 维护「某次数出现了多少种值」。每次扩张后 $O(1)$ 判断两种形态，更新最长长度。

我们可以在 $[0, n)$ 的范围内枚举子数组的左端点 $l$，然后从左端点开始向右枚举右端点 $r$，在枚举的过程中使用两个哈希表 $\textit{cnt}$ 和 $\textit{freq}$ 分别记录子数组中每个元素出现的次数和每个出现次数出现的次数。

当满足以下任意一个条件时，更新答案 $\textit{ans} = \max(\textit{ans}, r - l + 1)$：

- 哈希表 $\textit{cnt}$ 中只有一种元素，即 $\textit{cnt}$ 的长度为 $1$；
- 哈希表 $\textit{freq}$ 中只有两种元素，即 $\textit{freq}$ 的长度为 $2$，并且其中一种元素的出现次数恰好是另一种元素出现次数的两倍；

枚举结束后，返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Hash Table

> **Thinking**
>
> $n\le 10^3$, so enumerating both ends in $O(n^2)$ is acceptable. Balance means either a single value, or exactly two values whose frequencies are in ratio $2:1$.
>
> Fix $l$ and extend $r$, keeping value counts in $\textit{cnt}$ and “how many values have this frequency” in $\textit{freq}$. Each extension checks the two shapes in $O(1)$ and updates the longest length.

We can enumerate the left endpoint $l$ of the subarray in the range $[0, n)$, then enumerate the right endpoint $r$ from left to right starting from $l$. During the enumeration, we use two hash tables $\textit{cnt}$ and $\textit{freq}$ to record the frequency of each element in the subarray and the frequency of each frequency value, respectively.

When either of the following conditions is satisfied, update the answer $\textit{ans} = \max(\textit{ans}, r - l + 1)$:

- There is only one distinct element in the hash table $\textit{cnt}$, i.e., the length of $\textit{cnt}$ is $1$;
- There are only two distinct frequency values in the hash table $\textit{freq}$, i.e., the length of $\textit{freq}$ is $2$, and one frequency value is exactly twice the other;

After the enumeration ends, return the answer $\textit{ans}$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["枚举子数组左端点 l"]
    A --> B["向右移动右端点 r 并更新值频次 cnt"]
    B --> C["同步维护频次种类表 freq"]
    C --> D{"仅 1 种数 或 恰 2 种数且频次呈 2 倍?"}
    D -->|"是"| E["更新最大平衡子数组长度 ans"]
    D -->|"否"| B
    E --> B
    B -->|"全部枚举完"| Z(["返回最长平衡长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3960 Frequency Balance Subarray.js](./3960%20Frequency%20Balance%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/frequency-balance-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function getLength(nums) {
    const n = nums.length;
    let ans = 1;
    for(let l = 0; l < n; l++){
        const cnt = new Map();
        const freq = new Map();
        for(let r = l; r < n; r++){
            const x = nums[r];
            const c = cnt.get(x) ?? 0;
            if ((freq.get(c) ?? 0) > 0) {
                const f = (freq.get(c) ?? 0) - 1;
                if (f === 0) {
                    freq.delete(c);
                } else {
                    freq.set(c, f);
                }
            }
            cnt.set(x, c + 1);
            freq.set(c + 1, (freq.get(c + 1) ?? 0) + 1);
            const cur = c + 1;
            if (cnt.size === 1 || freq.size === 2 && ((freq.get(cur * 2) ?? 0) > 0 || cur % 2 === 0 && (freq.get(cur / 2) ?? 0) > 0)) {
                ans = Math.max(ans, r - l + 1);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3960 Frequency Balance Subarray.go](./3960%20Frequency%20Balance%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/frequency-balance-subarray/description/

func getLength(nums []int) int {
	n := len(nums)
	ans := 1
	for l := 0; l < n; l++ {
		cnt := make(map[int]int)
		freq := make(map[int]int)
		for r := l; r < n; r++ {
			x := nums[r]
			c := cnt[x]
			if freq[c] > 0 {
				freq[c]--
				if freq[c] == 0 {
					delete(freq, c)
				}
			}
			cnt[x] = c + 1
			freq[cnt[x]]++
			cx := cnt[x]
			if len(cnt) == 1 || (len(freq) == 2 && (freq[cx*2] > 0 || (cx%2 == 0 && freq[cx/2] > 0))) {
				ans = max(ans, r-l+1)
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3960 Frequency Balance Subarray.rs](./3960%20Frequency%20Balance%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/frequency-balance-subarray/description/

use std::collections::HashMap;

impl Solution {
    pub fn get_length(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 1usize;
        for l in 0..n {
            let mut cnt: HashMap<i32, usize> = HashMap::new();
            let mut freq: HashMap<usize, usize> = HashMap::new();
            for r in l..n {
                let x = nums[r];
                let c = *cnt.get(&x).unwrap_or(&0);
                if c > 0 {
                    let f = freq.get_mut(&c).unwrap();
                    *f -= 1;
                    if *f == 0 {
                        freq.remove(&c);
                    }
                }
                let cx = c + 1;
                cnt.insert(x, cx);
                *freq.entry(cx).or_insert(0) += 1;

                if cnt.len() == 1
                    || (freq.len() == 2
                        && (freq.contains_key(&(cx * 2))
                            || (cx % 2 == 0 && freq.contains_key(&(cx / 2)))))
                {
                    ans = ans.max(r - l + 1);
                }
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3960](https://leetcode.cn/problems/frequency-balance-subarray/description/) · [LeetCode #3960](https://leetcode.com/problems/frequency-balance-subarray/description/)。
