# [1787. 使所有区间的异或结果为零 (Make the XOR of All Segments Equal to Zero)](https://leetcode.cn/problems/make-the-xor-of-all-segments-equal-to-zero/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`动态规划`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/make-the-xor-of-all-segments-equal-to-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/description/) | 源码：[JavaScript](./1787%20Make%20the%20XOR%20of%20All%20Segments%20Equal%20to%20Zero.js) · [Go](./1787%20Make%20the%20XOR%20of%20All%20Segments%20Equal%20to%20Zero.go) · [Rust](./1787%20Make%20the%20XOR%20of%20All%20Segments%20Equal%20to%20Zero.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>​​​ 和一个整数 <code>k</code>​​​​​ 。区间 <code>[left, right]</code>（<code>left <= right</code>）的 <strong>异或结果</strong> 是对下标位于 <code>left</code> 和 <code>right</code>（包括 <code>left</code> 和 <code>right</code> ）之间所有元素进行 <code>XOR</code> 运算的结果：<code>nums[left] XOR nums[left+1] XOR ... XOR nums[right]</code> 。</p>

<p>返回数组中 <strong>要更改的最小元素数</strong> ，以使所有长度为 <code>k</code> 的区间异或结果等于零。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,0,3,0], k = 1
<strong>输出：</strong>3
<strong>解释：</strong>将数组 [<strong>1</strong>,<strong>2</strong>,0,<strong>3</strong>,0] 修改为 [<strong>0</strong>,<strong>0</strong>,0,<strong>0</strong>,0]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,4,5,2,1,7,3,4,7], k = 3
<strong>输出：</strong>3
<strong>解释：</strong>将数组 [3,4,<strong>5</strong>,<strong>2</strong>,<strong>1</strong>,7,3,4,7] 修改为 [3,4,<strong>7</strong>,<strong>3</strong>,<strong>4</strong>,7,3,4,7]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,4,1,2,5,1,2,6], k = 3
<strong>输出：</strong>3
<strong>解释：</strong>将数组[1,2,<strong>4,</strong>1,2,<strong>5</strong>,1,2,<strong>6</strong>] 修改为 [1,2,<strong>3</strong>,1,2,<strong>3</strong>,1,2,<strong>3</strong>]</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= k <= nums.length <= 2000</code></li>
	<li><code>​​​​​​0 <= nums[i] < 2<sup>10</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每个长 $k$ 的窗口异或为 $0$，推出 $\textit{nums}[i]=\textit{nums}[i+k]$，即答案以 $k$ 为周期，且一个周期异或为 $0$。值不超过 $2^{10}$，可按余数组 DP。
>
> $f[j]$ 表示当前已处理的组异或为 $j$ 的最少修改。一组要么全改成新值（代价为组大小），要么改成组内已有的 $v$（省下 $\textit{cnt}[v]$）。滚动到第 $k$ 组后取 $f[0]$。

注意到数组 $\textit{nums}$ 在修改之后，任意长度为 $k$ 的区间异或结果都等于 $0$，那么对于任意的 $i$，都有：

$$
\textit{nums}[i] \oplus \textit{nums}[i+1] \oplus ... \oplus \textit{nums}[i+k-1] = 0
$$

以及

$$
\textit{nums}[i+1] \oplus \textit{nums}[i+2] \oplus ... \oplus \textit{nums}[i+k] = 0
$$

结合上面两个等式以及异或运算的性质，可以得到 $\textit{nums}[i] \oplus \textit{nums}[i+k] = 0$，即 $\textit{nums}[i]=\textit{nums}[i+k]$，我们发现，修改后的数组 $\textit{nums}$ 中的元素是以周期为 $k$ 的循环，对模 $k$ 同余的一组数必然只能取固定值，同时需要满足前 $k$ 个数异或结果为 $0$。

我们先对每一组 $i$ 进行计数，每一组的元素个数为 $\textit{size}[i]$，每一组值为 $v$ 的元素个数为 $\textit{cnt}[i][v]$。

接下来，我们可以用动态规划来求解。设 $f[i][j]$ 表示前 $i+1$ 组异或和为 $j$ 的最小修改次数。由于每一组的值只与前一组的值有关，因此我们可以用滚动数组优化空间复杂度。

重新定义 $f[j]$ 表示处理到当前组，且异或和为 $j$ 的最小修改次数。

状态转移时，有两种选择：一是将当前组的数全部都修改为同一个值，那么我们可以选择上一个代价最小的那个，加上这一组的元素个数 $\textit{size}[i]$，此时的代价为 $\min{f[0..n]} + \textit{size}[i]$；二是将当前组的数全部修改为当前组的某个值 $j$，枚举 $j$ 以及当前组的元素 $v$，那么前面的代价为 $f[j \oplus v]$，此时的代价为 $f[j \oplus v] + \textit{size}[i] - \textit{cnt}[i][v]$。取最小值即可。

最终答案为 $f[0]$。

时间复杂度 $O(2^{C} k + n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $C$ 为 $\textit{nums}$ 中元素二进制表示的最大位数，本题中 $C=10$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Every window of length $k$ XORing to $0$ implies $\textit{nums}[i]=\textit{nums}[i+k]$: the answer is periodic with period $k$ and one period XORs to $0$. Values fit in $10$ bits, so DP by residue class.
>
> $f[j]$ is the fewest changes so that processed groups XOR to $j$. A group is rewritten to a fresh value (cost $=$ group size) or to an existing $v$ (saving $\textit{cnt}[v]$). After $k$ groups take $f[0]$.

Notice that after modifying the array $\textit{nums}$, the XOR result of any interval of length $k$ is equal to $0$. Therefore, for any $i$, we have:

$$
\textit{nums}[i] \oplus \textit{nums}[i+1] \oplus ... \oplus \textit{nums}[i+k-1] = 0
$$

and

$$
\textit{nums}[i+1] \oplus \textit{nums}[i+2] \oplus ... \oplus \textit{nums}[i+k] = 0
$$

Combining the two equations and the properties of XOR operation, we can get $\textit{nums}[i] \oplus \textit{nums}[i+k] = 0$, which means $\textit{nums}[i]=\textit{nums}[i+k]$. We find that the elements in the modified array $\textit{nums}$ are cyclic with a period of $k$. The numbers congruent modulo $k$ can only take a fixed value, and the XOR result of the first $k$ numbers must be $0$.

First, we count each group $i$, the number of elements in each group is $\textit{size}[i]$, and the number of elements with value $v$ in each group is $\textit{cnt}[i][v]$.

Next, we can use dynamic programming to solve it. Let $f[i][j]$ represent the minimum number of modifications with the XOR sum of the first $i+1$ groups being $j$. Since the value of each group is only related to the value of the previous group, we can use a rolling array to optimize the space complexity.

Redefine $f[j]$ to represent the minimum number of modifications with the XOR sum being $j$ when processing to the current group.

When transitioning states, there are two choices: one is to modify all the numbers in the current group to the same value, then we can choose the one with the smallest previous cost, plus the number of elements $\textit{size}[i]$ in this group, the cost is $\min{f[0..n]} + \textit{size}[i]$; the second is to modify all the numbers in the current group to some value $j$ of the current group, enumerate $j$ and the element $v$ of the current group, then the previous cost is $f[j \oplus v]$, the cost is $f[j \oplus v] + \textit{size}[i] - \textit{cnt}[i][v]$. Take the minimum value.

The final answer is $f[0]$.

The time complexity is $O(2^{C} k + n)$, where $n$ is the length of the array $\textit{nums}$, and $C$ is the maximum number of bits in the binary representation of the elements in $\textit{nums}$, in this problem $C=10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与区间长度 k"]) --> A["按 i % k 分组，统计每组各数频次 cnt"]
    A --> B["初始化 DP 数组 f[0..1023]，仅 f[0] = 0"]
    B --> C["依次处理第 i 组，求上轮全局最小代价 minPrev"]
    C --> D["基准转移: 整组全改新值，代价 minPrev + size"]
    D --> E["枚举组内已有值 v，尝试保留 v 以减免 cnt[v] 次修改"]
    E --> Z(["k 组处理完毕，返回 f[0]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1787 Make the XOR of All Segments Equal to Zero.js](./1787%20Make%20the%20XOR%20of%20All%20Segments%20Equal%20to%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minChanges = function(nums, k) {
  const n = nums.length;
  const maxVal = 1 << 10;
  const groups = new Array(k).fill().map(() => new Map());

  for (let i = 0; i < n; i++) {
    groups[i % k].set(nums[i], (groups[i % k].get(nums[i]) || 0) + 1);
  }

  const dp = new Array(maxVal).fill(n);
  dp[0] = 0;

  for (let pos = 0; pos < k; pos++) {
    const prevDp = [...dp];
    dp.fill(n);
    const groupSize = Math.floor(n / k) + (pos < n % k ? 1 : 0);
    const minPrev = Math.min(...prevDp);

    for (let xor = 0; xor < maxVal; xor++) {
      if (prevDp[xor] === n) continue;
      for (const [val, count] of groups[pos]) {
        const newXor = xor ^ val;
        dp[newXor] = Math.min(dp[newXor], prevDp[xor] + groupSize - count);
      }
    }

    for (let xor = 0; xor < maxVal; xor++) {
      dp[xor] = Math.min(dp[xor], minPrev + groupSize);
    }
  }

  return dp[0];
};
```

### Go

> 源码：[1787 Make the XOR of All Segments Equal to Zero.go](./1787%20Make%20the%20XOR%20of%20All%20Segments%20Equal%20to%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/description/

func minChanges(nums []int, k int) int {
	n := 1 << 10
	cnt := make([]map[int]int, k)
	for i := range cnt {
		cnt[i] = map[int]int{}
	}
	size := make([]int, k)
	for i, v := range nums {
		cnt[i%k][v]++
		size[i%k]++
	}
	f := make([]int, n)
	for i := 1; i < n; i++ {
		f[i] = 0x3f3f3f3f
	}
	for i, sz := range size {
		g := make([]int, n)
		x := slices.Min(f) + sz
		for i := range g {
			g[i] = x
		}
		for j := 0; j < n; j++ {
			for v, c := range cnt[i] {
				g[j] = min(g[j], f[j^v]+sz-c)
			}
		}
		f = g
	}
	return f[0]
}
```

### Rust

> 源码：[1787 Make the XOR of All Segments Equal to Zero.rs](./1787%20Make%20the%20XOR%20of%20All%20Segments%20Equal%20to%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/description/

use std::array;

impl Solution {
    pub fn min_changes(nums: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;

        assert!(k >= 1 && k <= nums.len());

        let mut cache = [u16::MAX; 1024];
        let mut column_nums = Vec::new();

        cache[0] = 0;

        for i in 0..k {
            let mut counts = [0_u16; 1024];
            let iter = nums[i..].iter().step_by(k).map(|&x| x.cast_unsigned() as usize);
            let rows = iter.len() as u16;

            for num in iter {
                let count = &mut counts[num];

                if *count == 0 {
                    column_nums.push(num);
                }

                *count += 1;
            }

            let base_min_changes = cache.iter().copied().min().unwrap() + rows;

            cache = array::from_fn(|target| {
                let mut min_changes = base_min_changes;

                for &last in &column_nums {
                    min_changes = min_changes.min((rows - counts[last]).saturating_add(cache[target ^ last]));
                }

                min_changes
            });

            column_nums.clear();
        }

        i32::from(cache[0])
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1787](https://leetcode.cn/problems/make-the-xor-of-all-segments-equal-to-zero/description/) · [LeetCode #1787](https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/description/)。
