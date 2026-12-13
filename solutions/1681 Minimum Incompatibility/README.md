# [1681. 最小不兼容性 (Minimum Incompatibility)](https://leetcode.cn/problems/minimum-incompatibility/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-incompatibility/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-incompatibility/description/) | 源码：[JavaScript](./1681%20Minimum%20Incompatibility.js) · [Go](./1681%20Minimum%20Incompatibility.go) · [Rust](./1681%20Minimum%20Incompatibility.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>​​​ 和一个整数 <code>k</code> 。你需要将这个数组划分到 <code>k</code> 个相同大小的子集中，使得同一个子集里面没有两个相同的元素。</p>

<p>一个子集的 <strong>不兼容性</strong> 是该子集里面最大值和最小值的差。</p>

<p>请你返回将数组分成 <code>k</code> 个子集后，各子集 <strong>不兼容性 </strong>的<strong> 和</strong> 的 <strong>最小值</strong> ，如果无法分成分成 <code>k</code> 个子集，返回 <code>-1</code> 。</p>

<p>子集的定义是数组中一些数字的集合，对数字顺序没有要求。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,1,4], k = 2
<b>输出：</b>4
<b>解释：</b>最优的分配是 [1,2] 和 [1,4] 。
不兼容性和为 (2-1) + (4-1) = 4 。
注意到 [1,1] 和 [2,4] 可以得到更小的和，但是第一个集合有 2 个相同的元素，所以不可行。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [6,3,8,1,3,1,2,2], k = 4
<b>输出：</b>6
<b>解释：</b>最优的子集分配为 [1,2]，[2,3]，[6,8] 和 [1,3] 。
不兼容性和为 (2-1) + (3-2) + (8-6) + (3-1) = 6 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [5,3,3,6,3,3], k = 3
<b>输出：</b>-1
<b>解释：</b>没办法将这些数字分配到 3 个子集且满足每个子集里没有相同数字。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= k <= nums.length <= 16</code></li>
	<li><code>nums.length</code> 能被 <code>k</code> 整除。</li>
	<li><code>1 <= nums[i] <= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 状态压缩 + 动态规划

> **思考**
>
> 把数组均分成 $k$ 组，组内元素互异，最小化各组 $(\max-\min)$ 之和。 $n \le 16$，子集 DP 可行。
>
> 预处理所有大小为 $m=n/k$ 且无重复的子集的不兼容性 $g[i]$。 $f[S]$ 为已选下标集合 $S$ 的最小代价，枚举 $S$ 的补集中无重复的 $m$ 元子集转移。
>
> 无法划分则 $f[2^n-1]$ 仍为无穷，返回 $-1$。

不妨设划分后每个子集的大小为 $m$，那么 $m=\frac{n}{k}$，其中 $n$ 是数组的长度。

我们可以枚举所有的子集 $i$，其中 $i \in [0, 2^n)$，如果子集 $i$ 的二进制表示中有 $m$ 个 $1$，并且子集 $i$ 中的元素没有重复，那么我们就可以计算出子集 $i$ 的不兼容性，记为 $g[i]$，即 $g[i]=\max_{j \in i} \{\textit{nums}[j]\} - \min_{j \in i} \{\textit{nums}[j]\}$。

接下来，我们可以使用动态规划来求解。

我们定义 $f[i]$ 表示当前已经划分的子集状态为 $i$ 时，子集的不兼容性和的最小值。初始时 $f[0]=0$，表示没有任何元素被划分到子集中，其余 $f[i]=+\infty$。

对于状态 $i$，我们找出所有未被划分且不重复的元素，用一个状态 $\textit{mask}$ 表示，如果状态 $\textit{mask}$ 中的元素个数大于等于 $m$，那么我们就枚举 $\textit{mask}$ 的所有子集 $j$，并且满足 $j \subset \textit{mask}$，那么 $f[i \cup j]=\min \{f[i \cup j], f[i]+g[j]\}$。

最后，如果 $f[2^n-1]=+\infty$，那么说明无法划分成 $k$ 个子集，返回 $-1$，否则返回 $f[2^n-1]$。

时间复杂度 $O(3^n)$，空间复杂度 $O(2^n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + State Compression + Dynamic Programming

> **Thinking**
>
> Partition into $k$ groups of distinct values, minimizing the sum of $(\max-\min)$. $n \le 16$ allows subset DP.
>
> Precompute incompatibility $g[i]$ for every size-$m=n/k$ subset without duplicates. $f[S]$ is the min cost of chosen index set $S$; transition over duplicate-free $m$-subsets of the complement.
>
> If $f[2^n-1]$ stays infinite, return $-1$.

Let's assume that the size of each subset after partitioning is $m$, so $m=\frac{n}{k}$, where $n$ is the length of the array.

We can enumerate all subsets $i$, where $i \in [0, 2^n)$, if the binary representation of subset $i$ has $m$ ones, and the elements in subset $i$ are not repeated, then we can calculate the incompatibility of subset $i$, denoted as $g[i]$, i.e., $g[i]=\max_{j \in i} \{\textit{nums}[j]\} - \min_{j \in i} \{\textit{nums}[j]\}$.

Next, we can use dynamic programming to solve.

We define $f[i]$ as the minimum sum of incompatibilities when the current partitioned subset state is $i$. Initially, $f[0]=0$, which means no elements are partitioned into the subset, and the rest $f[i]=+\infty$.

For state $i$, we find all undivided and non-repeated elements, represented by a state $\textit{mask}$. If the number of elements in state $\textit{mask}$ is greater than or equal to $m$, then we enumerate all subsets $j$ of $\textit{mask}$, and satisfy $j \subset \textit{mask}$, then $f[i \cup j]=\min \{f[i \cup j], f[i]+g[j]\}$.

Finally, if $f[2^n-1]=+\infty$, it means that it cannot be partitioned into $k$ subsets, return $-1$, otherwise return $f[2^n-1]$.

The time complexity is $O(3^n)$, and the space complexity is $O(2^n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k，计算 m = n / k"]) --> A["预处理无重复 m 元子集代价 g[mask]"]
    A --> B["初始化状态压缩数组 f，f[0] = 0"]
    B --> C["枚举已选掩码 mask 及补集子集 sub"]
    C --> D{"sub 含 m 个元素且互异?"}
    D -->|"是"| E["转移 f[mask | sub] = min(f[mask | sub], f[mask] + g[sub])"]
    D -->|"否"| C
    E --> F{"f[全集] 仍为无穷大?"}
    F -->|"是"| G(["返回 -1"])
    F -->|"否"| Z(["返回 f[全集]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1681 Minimum Incompatibility.js](./1681%20Minimum%20Incompatibility.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-incompatibility/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minimumIncompatibility(nums, k) {
    const n = nums.length;
    const m = Math.floor(n / k);
    const g = Array(1 << n).fill(-1);
    for(let i = 1; i < 1 << n; ++i){
        if (bitCount(i) !== m) {
            continue;
        }
        const s = new Set();
        let [mi, mx] = [
            20,
            0
        ];
        for(let j = 0; j < n; ++j){
            if (i >> j & 1) {
                if (s.has(nums[j])) {
                    break;
                }
                s.add(nums[j]);
                mi = Math.min(mi, nums[j]);
                mx = Math.max(mx, nums[j]);
            }
        }
        if (s.size === m) {
            g[i] = mx - mi;
        }
    }
    const inf = 1e9;
    const f = Array(1 << n).fill(inf);
    f[0] = 0;
    for(let i = 0; i < 1 << n; ++i){
        if (f[i] === inf) {
            continue;
        }
        const s = new Set();
        let mask = 0;
        for(let j = 0; j < n; ++j){
            if ((i >> j & 1) === 0 && !s.has(nums[j])) {
                s.add(nums[j]);
                mask |= 1 << j;
            }
        }
        if (s.size < m) {
            continue;
        }
        for(let j = mask; j; j = j - 1 & mask){
            if (g[j] !== -1) {
                f[i | j] = Math.min(f[i | j], f[i] + g[j]);
            }
        }
    }
    return f[(1 << n) - 1] === inf ? -1 : f[(1 << n) - 1];
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[1681 Minimum Incompatibility.go](./1681%20Minimum%20Incompatibility.go)

```go
// @desc see:https://leetcode.com/problems/minimum-incompatibility/description/

func minimumIncompatibility(nums []int, k int) int {
	n := len(nums)
	m := n / k
	const inf = 1 << 30
	f := make([]int, 1<<n)
	g := make([]int, 1<<n)
	for i := range g {
		f[i] = inf
		g[i] = -1
	}
	for i := 1; i < 1<<n; i++ {
		if bits.OnesCount(uint(i)) != m {
			continue
		}
		s := map[int]struct{}{}
		mi, mx := 20, 0
		for j, x := range nums {
			if i>>j&1 == 1 {
				if _, ok := s[x]; ok {
					break
				}
				s[x] = struct{}{}
				mi = min(mi, x)
				mx = max(mx, x)
			}
		}
		if len(s) == m {
			g[i] = mx - mi
		}
	}
	f[0] = 0
	for i := 0; i < 1<<n; i++ {
		if f[i] == inf {
			continue
		}
		s := map[int]struct{}{}
		mask := 0
		for j, x := range nums {
			if _, ok := s[x]; !ok && i>>j&1 == 0 {
				s[x] = struct{}{}
				mask |= 1 << j
			}
		}
		if len(s) < m {
			continue
		}
		for j := mask; j > 0; j = (j - 1) & mask {
			if g[j] != -1 {
				f[i|j] = min(f[i|j], f[i]+g[j])
			}
		}
	}
	if f[1<<n-1] == inf {
		return -1
	}
	return f[1<<n-1]
}
```

### Rust

> 源码：[1681 Minimum Incompatibility.rs](./1681%20Minimum%20Incompatibility.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-incompatibility/description/

impl Solution {
    fn normalize_nums(mut nums: Vec<i32>) -> ([u8; 16], u8) {
        nums.sort_unstable();

        let mut result = [0_u8; 16];
        let n = nums.len() as u8;

        for (target, source) in result.iter_mut().zip(nums) {
            *target = source as _;
        }

        (result, n)
    }

    fn combinations(selected: u16, mut available: u16, mut available_count: u8, required: u8, f: &mut impl FnMut(u16)) {
        if required == 0 {
            f(selected);
        } else {
            for _ in 0..available_count - (required - 1) {
                let last_bit = available.isolate_lowest_one();

                available ^= last_bit;
                available_count -= 1;

                Self::combinations(selected | last_bit, available, available_count, required - 1, f);
            }
        }
    }

    pub fn minimum_incompatibility(nums: Vec<i32>, k: i32) -> i32 {
        let (nums, n) = Self::normalize_nums(nums);
        let total_bits = if n < 16 { (1_u16 << n) - 1 } else { u16::MAX };

        #[expect(clippy::large_stack_arrays, reason = "by-design")]
        let mut cache = [0_u8; 65536];

        #[expect(clippy::large_stack_arrays, reason = "by-design")]
        let mut set_incompatibility = [u8::MAX; 65536];

        let set_size = n / k as u8;

        Self::combinations(0, total_bits, n, set_size, &mut |bits| {
            let mut x = bits;
            let mut prev = 0;

            while x != 0 {
                let num = nums[x.trailing_zeros() as usize];

                if num == prev {
                    return;
                }

                prev = num;
                x &= x - 1;
            }

            let min_value = nums[bits.trailing_zeros() as usize];
            let max_value = nums[15 - bits.leading_zeros() as usize];

            set_incompatibility[usize::from(bits)] = max_value - min_value;
        });

        let mut total_size = set_size;

        while total_size <= n {
            Self::combinations(0, total_bits, n, total_size, &mut |selected| {
                let last_bit = selected.isolate_lowest_one();
                let mut min_incompatibility = u8::MAX;

                Self::combinations(
                    last_bit,
                    selected ^ last_bit,
                    total_size - 1,
                    set_size - 1,
                    &mut |last_set| {
                        min_incompatibility = min_incompatibility.min(
                            cache[usize::from(selected ^ last_set)]
                                .saturating_add(set_incompatibility[usize::from(last_set)]),
                        );
                    },
                );

                cache[usize::from(selected)] = min_incompatibility;
            });

            total_size += set_size;
        }

        i32::from(cache[usize::from(total_bits)] as i8)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1681](https://leetcode.cn/problems/minimum-incompatibility/description/) · [LeetCode #1681](https://leetcode.com/problems/minimum-incompatibility/description/)。
