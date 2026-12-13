# [4032. 至多 K 个不同质因数集合的最长子数组 (Longest Subarray With at Most K Distinct Prime Factors)](https://leetcode.cn/problems/longest-subarray-with-at-most-k-distinct-prime-factors/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`数论`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subarray-with-at-most-k-distinct-prime-factors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/description/) | 源码：[JavaScript](./4032%20Longest%20Subarray%20With%20at%20Most%20K%20Distinct%20Prime%20Factors.js) · [Go](./4032%20Longest%20Subarray%20With%20at%20Most%20K%20Distinct%20Prime%20Factors.go) · [Rust](./4032%20Longest%20Subarray%20With%20at%20Most%20K%20Distinct%20Prime%20Factors.rs)

## 题目描述

<p>给你一个由正整数组成的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>一个 <strong>子数组</strong> 的 <strong>质因数集合</strong> 是其所有元素的 <strong>不同</strong><strong>质&nbsp;</strong>因数的 <strong>并集</strong>。</p>

<p>返回<strong>&nbsp;最长子数组的长度&nbsp;</strong>，其质因数集合中包含的不同质因子数量不超过&nbsp;<code>k</code> 。如果不存在这样的子数组，则返回 0。</p>

<p><strong>子数组</strong> 是数组中一段连续 <strong>非空</strong> 的元素序列。</p>

<p><strong>质数</strong> 是指在大于 1 的自然数中，除了 1 和它本身以外不再有其他因数的自然数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,6,10,12,11], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>[6, 10, 12]</code>：</p>

<ul>
	<li>6 的不同质因数是 <code>{2, 3}</code>。</li>
	<li>10 的不同质因数是 <code>{2, 5}</code>。</li>
	<li>12 的不同质因数是 <code>{2, 3}</code>。</li>
	<li>这些集合的并集是 <code>{2, 3, 5}</code>，包含 3 个不同质因数。</li>
</ul>

<p>没有更长的子数组满足条件。因此，答案是 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,6,9,18], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>整个数组 <code>[4, 6, 9, 18]</code>：</p>

<ul>
	<li>4 的不同质因数是 <code>{2}</code>。</li>
	<li>6 的不同质因数是 <code>{2, 3}</code>。</li>
	<li>9 的不同质因数是 <code>{3}</code>。</li>
	<li>18 的不同质因数是 <code>{2, 3}</code>。</li>
	<li>这些集合的并集是 <code>{2, 3}</code>，包含 2 个不同质因数。</li>
</ul>

<p>因为 <code>2 &lt;= 4</code>，所以整个数组是有效的。因此，答案是 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,10,15], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>所有长度至少为 2 的子数组的质因数集合均为 <code>{2, 3, 5}</code>，包含 3 个不同质因数。</p>

<p>因为 <code>3 &gt; 2</code>，只有长度为 1 的子数组是有效的。因此，答案是 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 滑动窗口

> **思考**
>
> 子数组合法当且仅当其中不同质因子的个数不超过 $k$，这一约束对窗口具有单调性，适合滑动窗口。
>
> 每个数若在线分解质因子， $n$ 与 $M=10^5$ 相乘偏大。先用筛法预处理 $[2,M]$ 内每个数的质因子列表，窗口扩张或收缩时按列表更新哈希表中的出现次数。
>
> 每当不同质因子个数回到 $k$ 以内，用窗口长度更新答案。

我们先预处理出 $[2, 10^5]$ 内每个数的质因数列表，记录在 $\textit{primes}$ 中。具体地，枚举 $i = 2, 3, \cdots, M$，若 $\textit{primes}[i]$ 为空，说明 $i$ 是质数，则将 $i$ 加入所有 $i$ 的倍数的质因数列表中。

然后使用滑动窗口求最长合法子数组。用哈希表 $\textit{cnt}$ 统计当前窗口内每个质因数的出现次数。右指针 $r$ 向右扩展时，将 $\textit{nums}[r]$ 的所有质因数加入窗口；当窗口内不同质因数的个数超过 $k$ 时，左指针 $l$ 向右收缩，将 $\textit{nums}[l]$ 的质因数从窗口中移除。每次窗口合法时，用窗口长度更新答案。

时间复杂度 $O(M \log \log M + n \log M)$，空间复杂度 $O(M \log \log M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M = 10^5$ 是数组元素的最大值。

## Solution Explanation (English)

### Solution 1: Preprocessing + Sliding Window

> **Thinking**
>
> A subarray is legal if and only if it has at most $k$ distinct prime factors. That constraint is monotone in the window, so a sliding window applies.
>
> Factoring every value online would multiply $n$ by $M=10^5$. A sieve stores the prime-factor lists on $[2,M]$; the window updates a hash table from those lists as it expands or shrinks.
>
> Whenever the number of distinct primes is again at most $k$, the window length updates the answer.

First, we preprocess the list of prime factors for every number in $[2, 10^5]$ and store them in $\textit{primes}$. Specifically, we enumerate $i = 2, 3, \cdots, M$. If $\textit{primes}[i]$ is empty, then $i$ is a prime, and we add $i$ to the prime-factor list of every multiple of $i$.

Then we use a sliding window to find the longest valid subarray. A hash table $\textit{cnt}$ records the occurrence count of each prime factor in the current window. When the right pointer $r$ expands, we add all prime factors of $\textit{nums}[r]$ to the window. When the number of distinct prime factors in the window exceeds $k$, the left pointer $l$ shrinks and we remove the prime factors of $\textit{nums}[l]$. Whenever the window is valid, we update the answer with the window length.

The time complexity is $O(M \log \log M + n \log M)$, and the space complexity is $O(M \log \log M)$, where $n$ is the length of $\textit{nums}$ and $M = 10^5$ is the maximum value of the array elements.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums 与上限 k"]) --> A["埃氏筛预处理 [2, 10^5] 各数质因子列表"]
    A --> B["右指针 r 移入元素并将其质因子计数加入窗口"]
    B --> C{"窗口内不同质因子个数 大于 k?"}
    C -->|"是"| D["左移指针 l 并扣减移出元素的质因子频次"]
    D --> C
    C -->|"否"| E["用当前窗口长度 r - l + 1 更新 ans"]
    E --> F{"右指针 r 到达末尾?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最长合法子数组长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4032 Longest Subarray With at Most K Distinct Prime Factors.js](./4032%20Longest%20Subarray%20With%20at%20Most%20K%20Distinct%20Prime%20Factors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/description/
 */

const MX = 100001;
const primes = Array.from({
    length: MX
}, ()=>[]);
for(let i = 2; i < MX; i++){
    if (primes[i].length === 0) {
        for(let j = i; j < MX; j += i){
            primes[j].push(i);
        }
    }
}
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function longestSubarray(nums, k) {
    const cnt = new Map();
    let ans = 0;
    let l = 0;
    for(let r = 0; r < nums.length; r++){
        for (const p of primes[nums[r]]){
            cnt.set(p, (cnt.get(p) ?? 0) + 1);
        }
        while(cnt.size > k){
            for (const p of primes[nums[l]]){
                cnt.set(p, cnt.get(p) - 1);
                if (cnt.get(p) === 0) {
                    cnt.delete(p);
                }
            }
            l++;
        }
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}
```

### Go

> 源码：[4032 Longest Subarray With at Most K Distinct Prime Factors.go](./4032%20Longest%20Subarray%20With%20at%20Most%20K%20Distinct%20Prime%20Factors.go)

```go
// @desc see:https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/description/

var primes [100001][]int

func init() {
	for i := 2; i < 100001; i++ {
		if len(primes[i]) == 0 {
			for j := i; j < 100001; j += i {
				primes[j] = append(primes[j], i)
			}
		}
	}
}

func longestSubarray(nums []int, k int) int {
	cnt := map[int]int{}

	ans := 0
	l := 0

	for r, x := range nums {

		for _, p := range primes[x] {
			cnt[p]++
		}

		for len(cnt) > k {
			for _, p := range primes[nums[l]] {
				cnt[p]--
				if cnt[p] == 0 {
					delete(cnt, p)
				}
			}
			l++
		}

		ans = max(ans, r-l+1)
	}

	return ans
}
```

### Rust

> 源码：[4032 Longest Subarray With at Most K Distinct Prime Factors.rs](./4032%20Longest%20Subarray%20With%20at%20Most%20K%20Distinct%20Prime%20Factors.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/description/

use std::collections::HashMap;
use std::sync::OnceLock;

impl Solution {
    pub fn longest_subarray(nums: Vec<i32>, k: i32) -> i32 {
        static PRIMES: OnceLock<Vec<Vec<i32>>> = OnceLock::new();

        let primes = PRIMES.get_or_init(|| {
            let mut primes = vec![Vec::<i32>::new(); 100001];

            for i in 2..100001 {
                if primes[i].is_empty() {
                    let mut j = i;
                    while j < 100001 {
                        primes[j].push(i as i32);
                        j += i;
                    }
                }
            }

            primes
        });

        let mut cnt: HashMap<i32, i32> = HashMap::new();

        let mut ans = 0;
        let mut l = 0usize;

        for r in 0..nums.len() {
            for &p in &primes[nums[r] as usize] {
                *cnt.entry(p).or_insert(0) += 1;
            }

            while cnt.len() > k as usize {
                for &p in &primes[nums[l] as usize] {
                    let v = cnt.get_mut(&p).unwrap();
                    *v -= 1;

                    if *v == 0 {
                        cnt.remove(&p);
                    }
                }

                l += 1;
            }

            ans = ans.max(r as i32 - l as i32 + 1);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4032](https://leetcode.cn/problems/longest-subarray-with-at-most-k-distinct-prime-factors/description/) · [LeetCode #4032](https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/description/)。
