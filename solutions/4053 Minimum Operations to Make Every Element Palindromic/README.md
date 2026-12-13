# [4053. 使每个元素变为回文数的最少操作次数 (Minimum Operations to Make Every Element Palindromic)](https://leetcode.cn/problems/minimum-operations-to-make-every-element-palindromic/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-every-element-palindromic/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/description/) | 源码：[JavaScript](./4053%20Minimum%20Operations%20to%20Make%20Every%20Element%20Palindromic.js) · [Go](./4053%20Minimum%20Operations%20to%20Make%20Every%20Element%20Palindromic.go) · [Rust](./4053%20Minimum%20Operations%20to%20Make%20Every%20Element%20Palindromic.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>一次<strong>&nbsp;操作&nbsp;</strong>中，你可以选择一个下标 <code>i</code>，并将 <code>nums[i]</code> 增加 2 或减少 2。</p>

<p>返回将 <code>nums</code> 中的每个元素都变为&nbsp;<strong>正回文整数&nbsp;</strong>所需的&nbsp;<strong>最少&nbsp;</strong>操作次数。不同元素可以变成不同的回文整数。</p>

<p>如果一个整数正着读和反着读都相同，则称其为<strong>&nbsp;回文整数&nbsp;</strong>。例如，121 是回文整数，而 123 不是。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [10,12,14,16]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>一种最优操作方案如下：</p>

<ul>
	<li>将 <code>nums[0]</code> 减少 2 一次，使其从 10 变为 8。</li>
	<li>将 <code>nums[1]</code> 减少 2 两次，使其从 12 变为 8。</li>
	<li>将 <code>nums[2]</code> 减少 2 三次，使其从 14 变为 8。</li>
	<li>将 <code>nums[3]</code> 增加 2 三次，使其从 16 变为 22。</li>
</ul>

<p>经过 <code>1 + 2 + 3 + 3 = 9</code> 次操作后，<code>nums = [8, 8, 8, 22]</code>，其中每个元素都是正回文整数。</p>

<p>可以证明，少于 9 次操作无法做到这一点。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [9,10,11,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>分别将 <code>nums[1]</code> 和 <code>nums[3]</code> 减少 2 一次。</p>

<p>经过 2 次操作后，<code>nums = [9, 8, 11, 8]</code>，其中每个元素都是正回文整数。</p>

<p>这两个元素各至少需要一次操作，因此最少操作次数为 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [125]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>将 <code>nums[0]</code> 减少 2 两次，使其从 125 变为 121，而 121 是一个正回文整数。</p>

<p>如果只执行一次操作，125 会变为 123 或 127，而它们都不是回文整数。因此，最少操作次数为 2。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理回文数 + 二分查找

> **思考**
>
> 每次操作将元素加减 $2$，奇偶性不变，因此 $\textit{nums}[i]$ 只能变成与它同奇偶的正回文。元素互不影响，答案是各元素到最近同奇偶回文的距离除以 $2$ 再求和。
>
> $n = 10^5$、值域 $10^9$，从 $x$ 出发一步步试到回文会超时。
>
> 回文由前半段镜像得到。枚举前缀 $1 \ldots 10^5$，分别拼出偶数位和奇数位回文，即可覆盖 $10^9$ 附近的全部回文。按奇偶分成两列有序表，对每个 $x$ 二分最近的同奇偶回文即可。

一次操作将某个元素加 $2$ 或减 $2$，因此元素的奇偶性不变，目标回文必须与原数同奇偶。各元素相互独立：对每个 $x$，找到最近的同奇偶正回文 $p$，贡献 $\lvert x - p \rvert / 2$。

预处理时枚举前缀 $i = 1, 2, \ldots, 10^5$，记 $s$ 为 $i$ 的十进制表示：

- 偶数长度回文： $s + \textit{reverse}(s)$
- 奇数长度回文： $s + \textit{reverse}(s[:-1])$

按奇偶分别放入两个列表并排序。该范围覆盖了不超过约 $12$ 位的全部回文，足以服务 $10^9$ 的值域。

对每个 $x$，在同奇偶列表中二分第一个不小于 $x$ 的回文，再与前一个回文比较，取较小距离并除以 $2$。

设回文个数为 $M$（约 $2 \times 10^5$）。预处理时间复杂度 $O(M \log M)$，单次询问 $O(\log M)$。总时间复杂度 $O(M \log M + n \log M)$，空间复杂度 $O(M)$。

## Solution Explanation (English)

### Solution 1: Precompute Palindromes + Binary Search

> **Thinking**
>
> Each operation adds or subtracts $2$, so parity never changes: $\textit{nums}[i]$ can only become a positive palindrome of the same parity. The elements are independent, and the answer is the sum of each value's distance to the nearest same-parity palindrome, divided by $2$.
>
> With $n = 10^5$ and values up to $10^9$, walking from $x$ by steps of $2$ until a palindrome appears is too slow.
>
> Every palindrome is a mirrored prefix. Enumerating prefixes $1 \ldots 10^5$ and forming both even-length and odd-length palindromes covers everything around $10^9$. Split them by parity, sort each list, and binary-search the nearest neighbor for every $x$.

An operation increments or decrements an element by $2$, so its parity is invariant and the target palindrome must have the same parity. The elements are independent: for each $x$, find the nearest same-parity positive palindrome $p$ and add $\lvert x - p \rvert / 2$.

During preprocessing, enumerate prefixes $i = 1, 2, \ldots, 10^5$ and let $s$ be the decimal representation of $i$:

- Even-length palindrome: $s + \textit{reverse}(s)$
- Odd-length palindrome: $s + \textit{reverse}(s[:-1])$

Store them in two lists by parity and sort each list. This range covers all palindromes with up to about $12$ digits, which is enough for values up to $10^9$.

For each $x$, binary-search the first palindrome that is at least $x$ in the same-parity list, compare it with the previous one, and take the smaller distance divided by $2$.

Let $M$ be the number of palindromes (about $2 \times 10^5$). Preprocessing takes $O(M \log M)$ and each query takes $O(\log M)$. The overall time complexity is $O(M \log M + n \log M)$, and the space complexity is $O(M)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["枚举前缀 1..10^5 拼出奇偶位数正回文数"]
    A --> B["按回文奇偶性分存两表 ps[0], ps[1] 并排序"]
    B --> C["遍历元素 x, 选取同奇偶的有序回文表"]
    C --> D["二分查找最接近 x 的回文数 p"]
    D --> E["累加操作次数 |x - p| / 2"]
    E --> Z(["返回全部元素最少操作总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4053 Minimum Operations to Make Every Element Palindromic.js](./4053%20Minimum%20Operations%20to%20Make%20Every%20Element%20Palindromic.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/description/
 */

const ps = [
    [],
    []
];
for(let i = 1; i <= 10 ** 5; i++){
    const s = String(i);
    const t1 = [
        ...s
    ].reverse().join('');
    const t2 = [
        ...s.slice(0, -1)
    ].reverse().join('');
    const x = Number(s + t1);
    ps[x & 1].push(x);
    const y = Number(s + t2);
    ps[y & 1].push(y);
}
ps[0].sort((a, b)=>a - b);
ps[1].sort((a, b)=>a - b);
/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    let ans = 0;
    for (const x of nums){
        const p = ps[x & 1];
        let l = 0;
        let r = p.length;
        while(l < r){
            const m = l + r >> 1;
            if (p[m] < x) {
                l = m + 1;
            } else {
                r = m;
            }
        }
        let t = Number.MAX_SAFE_INTEGER;
        if (l < p.length) {
            t = p[l] - x;
        }
        if (l > 0) {
            t = Math.min(t, x - p[l - 1]);
        }
        ans += Math.floor(t / 2);
    }
    return ans;
}
```

### Go

> 源码：[4053 Minimum Operations to Make Every Element Palindromic.go](./4053%20Minimum%20Operations%20to%20Make%20Every%20Element%20Palindromic.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/description/

var ps [2][]int64

func init() {
	for i := int64(1); i <= 100000; i++ {
		s := strconv.FormatInt(i, 10)
		t1 := reverse(s)
		t2 := reverse(s[:len(s)-1])
		x, _ := strconv.ParseInt(s+t1, 10, 64)
		ps[x&1] = append(ps[x&1], x)
		y, _ := strconv.ParseInt(s+t2, 10, 64)
		ps[y&1] = append(ps[y&1], y)
	}
	sort.Slice(ps[0], func(a, b int) bool { return ps[0][a] < ps[0][b] })
	sort.Slice(ps[1], func(a, b int) bool { return ps[1][a] < ps[1][b] })
}

func reverse(s string) string {
	b := []byte(s)
	for i, j := 0, len(b)-1; i < j; i, j = i+1, j-1 {
		b[i], b[j] = b[j], b[i]
	}
	return string(b)
}

func minOperations(nums []int) int64 {
	var ans int64
	for _, x := range nums {
		p := ps[x&1]
		i := sort.Search(len(p), func(i int) bool { return p[i] >= int64(x) })
		t := int64(1 << 62)
		if i < len(p) {
			t = p[i] - int64(x)
		}
		if i > 0 {
			t = min(t, int64(x)-p[i-1])
		}
		ans += t / 2
	}
	return ans
}
```

### Rust

> 源码：[4053 Minimum Operations to Make Every Element Palindromic.rs](./4053%20Minimum%20Operations%20to%20Make%20Every%20Element%20Palindromic.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/description/

use std::sync::OnceLock;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i64 {
        static PALINDROMES: OnceLock<[Vec<i64>; 2]> = OnceLock::new();
        let ps = PALINDROMES.get_or_init(|| {
            let mut ps = [Vec::new(), Vec::new()];
            for i in 1_i64..=100_000 {
                let s = i.to_string();
                let t1: String = s.chars().rev().collect();
                let t2: String = s[..s.len() - 1].chars().rev().collect();
                let x: i64 = format!("{s}{t1}").parse().unwrap();
                ps[(x & 1) as usize].push(x);
                let y: i64 = format!("{s}{t2}").parse().unwrap();
                ps[(y & 1) as usize].push(y);
            }
            ps[0].sort_unstable();
            ps[1].sort_unstable();
            ps
        });

        let mut ans = 0_i64;
        for x in nums {
            let x = x as i64;
            let p = &ps[(x & 1) as usize];
            let i = p.partition_point(|&v| v < x);
            let mut t = i64::MAX;
            if i < p.len() {
                t = p[i] - x;
            }
            if i > 0 {
                t = t.min(x - p[i - 1]);
            }
            ans += t / 2;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4053](https://leetcode.cn/problems/minimum-operations-to-make-every-element-palindromic/description/) · [LeetCode #4053](https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/description/)。
