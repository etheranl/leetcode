# [4064. 至多一次取反能被 K 整除的最长子数组 II (Longest Subarray Divisible by K with At Most One Negation II)](https://leetcode.cn/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/description/) | 源码：[JavaScript](./4064%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20II.js) · [Go](./4064%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20II.go) · [Rust](./4064%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20II.rs)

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
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 3000</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> $n$ 可以到 $10^5$。若像上一题那样枚举被取反的位置，再对每种情形扫描前缀和，时间是 $O(n^2)$，无法在时限内完成。 $k\le 3000$，余数只有这么多种。
>
> 子数组和模 $k$ 等于右端前缀减去左端前缀。取反一个元素 $x$ 后，这个差减少 $2x$，右端余数等于左端余数加上 $2(x\bmod k)$。同一个左端余数只需要最早的前缀，更晚的位置得到的子数组更短。
>
> 这些最早位置按出现顺序处理。扫描右端点时，当前元素给出取反所用的余数，把已经能包含它、且还没登记过的左端余数写到目标余数上。每一对余数只写一次，右端余数上留下的最小左端点就是以该位置结尾的最长合法子数组。

设 $p[0]=0$， $p[i+1]=(p[i]+\textit{nums}[i])\bmod k$。子数组 $\textit{nums}[L..R]$ 的和模 $k$ 为 $p[R+1]-p[L]$。取反其中的 $\textit{nums}[t]$ 时，令 $a=\textit{nums}[t]\bmod k$，和减少 $2\textit{nums}[t]$。存在 $t\in[L,R]$ 满足

$$
p[R+1]\equiv p[L]+2a\pmod{k}
$$

时，该子数组合法。完全不取反时，条件是 $p[R+1]\equiv p[L]$。长度是 $(R+1)-L$，固定右端点时左端点越小越好。

$\textit{first}[q]$ 是余数 $q$ 第一次出现的前缀下标。把出现过的余数按 $\textit{first}$ 从小到大排成 $\textit{order}$。 $\textit{best}[s]$ 保存右端前缀余数为 $s$ 时目前可用的最小左端点，初始为 $\textit{first}[s]$；余数尚未出现时写成哨兵。初始值对应完全不取反。

从左到右扫描下标 $i$，令 $a=\textit{nums}[i]\bmod k$。指针记下每个 $a$ 已经处理到 $\textit{order}$ 的哪里。 $\textit{first}[q]\le i$ 的余数 $q$ 都能把位置 $i$ 包进子数组，于是

$$
t=(q+2a)\bmod k,\qquad \textit{best}[t]=\min(\textit{best}[t],\textit{first}[q]).
$$

取反位置 $i$ 之后，从 $\textit{first}[q]$ 延伸到任意更右的端点、且右端余数为 $t$ 的子数组都合法。指针只向前移动，每一对 $(a,q)$ 只处理一次。随后的右端点仍然包含 $i$， $\textit{best}$ 中保留的是最小左端点。

$s=p[i+1]$。 $\textit{best}[s]$ 不是哨兵时，用 $i+1-\textit{best}[s]$ 更新答案。负数取模后余数落在 $[0,k)$。

时间复杂度 $O(n+k^2)$，空间复杂度 $O(n+k)$。

## Solution Explanation (English)

### Solution 1: Prefix Sums

> **Thinking**
>
> $n$ can be $10^5$. Enumerating the negated index and scanning prefix sums for each choice, as in the previous problem, takes $O(n^2)$ and does not finish in time. Here $k\le 3000$, so there are only that many residues.
>
> A subarray sum modulo $k$ is the right prefix minus the left prefix. Negating an element $x$ decreases that difference by $2x$, so the right residue equals the left residue plus $2(x\bmod k)$. Each left residue needs only its earliest prefix; a later index produces a shorter subarray.
>
> Those earliest indices are handled in the order they appear. While scanning the right end, the current element supplies the residue used for negation, and every left residue that can already cover it and has not been recorded for this residue is written onto the target residue. Each pair of residues is written once, and the smallest left end stored for the right residue is the longest valid subarray ending there.

Let $p[0]=0$ and $p[i+1]=(p[i]+\textit{nums}[i])\bmod k$. The sum of $\textit{nums}[L..R]$ is $p[R+1]-p[L]$ modulo $k$. Negating $\textit{nums}[t]$ inside it, with $a=\textit{nums}[t]\bmod k$, decreases the sum by $2\textit{nums}[t]$. The subarray is valid when some $t\in[L,R]$ satisfies

$$
p[R+1]\equiv p[L]+2a\pmod{k},
$$

and it is also valid with no negation when $p[R+1]\equiv p[L]$. The length is $(R+1)-L$, so a fixed right end wants the smallest left end.

$\textit{first}[q]$ is the first prefix index whose residue is $q$. Sort the residues that occur by $\textit{first}$ into $\textit{order}$. $\textit{best}[s]$ stores the smallest left end currently known for a right prefix of residue $s$. It starts as $\textit{first}[s]$, or as a sentinel when that residue has not occurred. The initial values cover the case with no negation.

Scan index $i$ from left to right and let $a=\textit{nums}[i]\bmod k$. A pointer remembers how far each residue $a$ has walked through $\textit{order}$. Every residue $q$ with $\textit{first}[q]\le i$ can include position $i$, so set

$$
t=(q+2a)\bmod k,\qquad \textit{best}[t]=\min(\textit{best}[t],\textit{first}[q]).
$$

After negating index $i$, a subarray that starts at $\textit{first}[q]$ and ends at any later right end of residue $t$ is valid. The pointer only moves forward, so each pair $(a,q)$ is handled once. Later right ends still contain $i$, and $\textit{best}$ keeps the smallest left end.

Let $s=p[i+1]$. When $\textit{best}[s]$ is not the sentinel, update the answer with $i+1-\textit{best}[s]$. Negative values are reduced into $[0,k)$.

The time complexity is $O(n+k^2)$, and the space complexity is $O(n+k)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与模数 k"]) --> A["计算模 k 前缀和数组 p 并记录各余数最早位置"]
    A --> B["先按原前缀和相同余数更新不取反最长长度"]
    B --> C["扫描各元素并按最早左端余数表推算取反后目标余数"]
    C --> D["在对应目标余数记录中匹配合法最远右端点更新 ans"]
    D --> E{"是否扫描完全部元素?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回最大长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4064 Longest Subarray Divisible by K with At Most One Negation II.js](./4064%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function longestSubarray(nums, k) {
    const n = nums.length;
    const p = new Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        p[i + 1] = (p[i] + nums[i]) % k;
        if (p[i + 1] < 0) {
            p[i + 1] += k;
        }
    }
    const first = new Array(k).fill(-1);
    for(let i = 0; i <= n; ++i){
        if (first[p[i]] === -1) {
            first[p[i]] = i;
        }
    }
    const order = Array.from({
        length: k
    }, (_, q)=>q).filter((q)=>first[q] !== -1);
    order.sort((a, b)=>first[a] - first[b]);
    const pos = new Array(k).fill(0);
    const best = first.map((x)=>x === -1 ? n + 1 : x);
    let ans = 0;
    for(let i = 0; i < n; ++i){
        let a = nums[i] % k;
        if (a < 0) {
            a += k;
        }
        while(pos[a] < order.length && first[order[pos[a]]] <= i){
            const q = order[pos[a]++];
            const t = (q + 2 * a) % k;
            best[t] = Math.min(best[t], first[q]);
        }
        const s = p[i + 1];
        if (best[s] !== n + 1) {
            ans = Math.max(ans, i + 1 - best[s]);
        }
    }
    return ans;
}
```

### Go

> 源码：[4064 Longest Subarray Divisible by K with At Most One Negation II.go](./4064%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20II.go)

```go
// @desc see:https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/description/

func longestSubarray(nums []int, k int) int {
	n := len(nums)
	p := make([]int, n+1)
	for i := 0; i < n; i++ {
		p[i+1] = (p[i] + nums[i]) % k
		if p[i+1] < 0 {
			p[i+1] += k
		}
	}

	first := make([]int, k)
	for i := range first {
		first[i] = -1
	}
	for i := 0; i <= n; i++ {
		if first[p[i]] == -1 {
			first[p[i]] = i
		}
	}

	order := make([]int, 0, k)
	for q := 0; q < k; q++ {
		if first[q] != -1 {
			order = append(order, q)
		}
	}

	slices.SortFunc(order, func(a, b int) int {
		return first[a] - first[b]
	})

	pos := make([]int, k)
	best := make([]int, k)
	for q := 0; q < k; q++ {
		if first[q] == -1 {
			best[q] = int(^uint(0) >> 1)
		} else {
			best[q] = first[q]
		}
	}

	ans := 0
	for i, x := range nums {
		a := x % k
		if a < 0 {
			a += k
		}

		for pos[a] < len(order) && first[order[pos[a]]] <= i {
			q := order[pos[a]]
			pos[a]++
			t := (q + 2*a) % k
			best[t] = min(best[t], first[q])
		}

		s := p[i+1]
		if best[s] != int(^uint(0)>>1) {
			ans = max(ans, i+1-best[s])
		}
	}
	return ans
}
```

### Rust

> 源码：[4064 Longest Subarray Divisible by K with At Most One Negation II.rs](./4064%20Longest%20Subarray%20Divisible%20by%20K%20with%20At%20Most%20One%20Negation%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/description/

impl Solution {
    pub fn longest_subarray(nums: Vec<i32>, k: i32) -> i32 {
        let n = nums.len();
        let ku = k as usize;
        let k64 = k as i64;
        let mut p = vec![0usize; n + 1];
        for i in 0..n {
            p[i + 1] = (p[i] as i64 + nums[i] as i64).rem_euclid(k64) as usize;
        }

        let mut first = vec![usize::MAX; ku];
        for (i, &rem) in p.iter().enumerate() {
            if first[rem] == usize::MAX {
                first[rem] = i;
            }
        }

        let mut order: Vec<usize> = (0..ku).filter(|&q| first[q] != usize::MAX).collect();
        order.sort_unstable_by_key(|&q| first[q]);

        let mut pos = vec![0usize; ku];
        let mut best = first.clone();

        let mut ans = 0usize;
        for (i, &x) in nums.iter().enumerate() {
            let a = (x as i64).rem_euclid(k64) as usize;
            while pos[a] < order.len() && first[order[pos[a]]] <= i {
                let q = order[pos[a]];
                pos[a] += 1;
                let t = (q + 2 * a) % ku;
                best[t] = best[t].min(first[q]);
            }
            let s = p[i + 1];
            if best[s] != usize::MAX {
                ans = ans.max(i + 1 - best[s]);
            }
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4064](https://leetcode.cn/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/description/) · [LeetCode #4064](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/description/)。
