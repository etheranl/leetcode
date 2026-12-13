# [1879. 两个数组最小的异或值之和 (Minimum XOR Sum of Two Arrays)](https://leetcode.cn/problems/minimum-xor-sum-of-two-arrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`、`匈牙利算法`、`二分图`、`SSP 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-xor-sum-of-two-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/description/) | 源码：[JavaScript](./1879%20Minimum%20XOR%20Sum%20of%20Two%20Arrays.js) · [Go](./1879%20Minimum%20XOR%20Sum%20of%20Two%20Arrays.go) · [Rust](./1879%20Minimum%20XOR%20Sum%20of%20Two%20Arrays.rs)

## 题目描述

<p>给你两个整数数组 <code>nums1</code> 和 <code>nums2</code> ，它们长度都为 <code>n</code> 。</p>

<p>两个数组的 <strong>异或值之和</strong> 为 <code>(nums1[0] XOR nums2[0]) + (nums1[1] XOR nums2[1]) + ... + (nums1[n - 1] XOR nums2[n - 1])</code> （<strong>下标从 0 开始</strong>）。</p>

<ul>
	<li>比方说，<code>[1,2,3]</code> 和 <code>[3,2,1]</code> 的 <strong>异或值之和</strong> 等于 <code>(1 XOR 3) + (2 XOR 2) + (3 XOR 1) = 2 + 0 + 2 = 4</code> 。</li>
</ul>

<p>请你将 <code>nums2</code> 中的元素重新排列，使得 <strong>异或值之和</strong> <strong>最小</strong> 。</p>

<p>请你返回重新排列之后的 <strong>异或值之和</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums1 = [1,2], nums2 = [2,3]
<b>输出：</b>2
<b>解释：</b>将 <code>nums2</code> 重新排列得到 <code>[3,2] 。</code>
异或值之和为 (1 XOR 3) + (2 XOR 2) = 2 + 0 = 2 。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums1 = [1,0,3], nums2 = [5,3,4]
<b>输出：</b>8
<b>解释：</b>将 <code>nums2 重新排列得到</code> <code>[5,4,3] 。</code>
异或值之和为 (1 XOR 5) + (0 XOR 4) + (3 XOR 3) = 4 + 4 + 0 = 8 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length</code></li>
	<li><code>n == nums2.length</code></li>
	<li><code>1 &lt;= n &lt;= 14</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划

> **思考**
>
> 将 $\textit{nums2}$ 重排后与 $\textit{nums1}$ 对应异或再求和，求最小值。 $n\le 14$，排列有 $n!$ 种，穷举偏紧，适合状压。
>
> $f[i][j]$ 表示已配 $\textit{nums1}$ 的前 $i$ 个、所用 $\textit{nums2}$ 下标集合为 $j$ 的最小异或和。枚举 $j$ 中最后一个匹配的 $k$，由 $f[i-1][j\oplus 2^k]$ 转移。

我们注意到 $n \leq 14$，因此，我们可以考虑使用状态压缩动态规划的方法求解本题。

我们用一个长度为 $n$ 的二进制数表示当前的状态，第 $i$ 位为 $1$ 表示 $\textit{nums2}[i]$ 已经被选择，为 $0$ 表示 $\textit{nums2}[i]$ 还未被选择。

我们定义 $f[i][j]$ 表示 $\textit{nums1}$ 的前 $i$ 个数中，选择了 $\textit{nums2}$ 的 $i$ 个数，且当前所选数字的状态为 $j$ 时，数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的异或值之和的最小值。初始时 $f[0][0]=0$，其余 $f[i][j]=+\infty$。

我们可以枚举 $\textit{nums1}$ 的第 $i$ 个数 $x$，然后在 $[0,2^n)$ 的范围内枚举状态 $j$，转移方程为 $f[i][j]=\min(f[i][j],f[i-1][j\oplus 2^k]+(x\oplus \textit{nums2}[k]))$，其中 $k$ 是 $j$ 的二进制表示中的某个 $1$ 所在的位置。

最后答案为 $f[n][2^n-1]$。

时间复杂度 $O(n^2 2^n)$，空间复杂度 $O(n 2^n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We permute $\textit{nums2}$ to minimize $\sum \textit{nums1}[i]\oplus \textit{nums2}[\pi(i)]$. $n\le 14$ makes $n!$ tight; subset DP fits.
>
> $f[i][j]$ is the minimum XOR-sum after pairing the first $i$ values of $\textit{nums1}$ using the index set $j$ of $\textit{nums2}$. Try each bit $k$ in $j$ as the partner of $\textit{nums1}[i-1]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 f[n+1][2^n] = ∞, f[0][0] = 0"]) --> A["枚举已匹配长度 i = 1..n 与集合掩码 j"]
    A --> B["枚举 j 中为 1 的第 k 位作为 nums1[i-1] 的匹配"]
    B --> C["转移 f[i][j] = min(f[i][j], f[i-1][j ^ 2^k] + (nums1[i-1] ^ nums2[k]))"]
    C --> B
    B --> A
    A -->|"计算完成"| Z(["返回 f[n][2^n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1879 Minimum XOR Sum of Two Arrays.js](./1879%20Minimum%20XOR%20Sum%20of%20Two%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function minimumXORSum(nums1, nums2) {
    const n = nums1.length;
    const f = Array(n + 1).fill(0).map(()=>Array(1 << n).fill(1 << 30));
    f[0][0] = 0;
    for(let i = 1; i <= n; ++i){
        for(let j = 0; j < 1 << n; ++j){
            for(let k = 0; k < n; ++k){
                if ((j >> k & 1) === 1) {
                    f[i][j] = Math.min(f[i][j], f[i - 1][j ^ 1 << k] + (nums1[i - 1] ^ nums2[k]));
                }
            }
        }
    }
    return f[n][(1 << n) - 1];
}
```

### Go

> 源码：[1879 Minimum XOR Sum of Two Arrays.go](./1879%20Minimum%20XOR%20Sum%20of%20Two%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/description/

func minimumXORSum(nums1 []int, nums2 []int) int {
	n := len(nums1)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, 1<<n)
		for j := range f[i] {
			f[i][j] = 1 << 30
		}
	}
	f[0][0] = 0
	for i := 1; i <= n; i++ {
		for j := 0; j < 1<<n; j++ {
			for k := 0; k < n; k++ {
				if j>>k&1 == 1 {
					f[i][j] = min(f[i][j], f[i-1][j^(1<<k)]+(nums1[i-1]^nums2[k]))
				}
			}
		}
	}
	return f[n][(1<<n)-1]
}
```

### Rust

> 源码：[1879 Minimum XOR Sum of Two Arrays.rs](./1879%20Minimum%20XOR%20Sum%20of%20Two%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/description/

impl Solution {
    pub fn minimum_xor_sum(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        assert_eq!(nums1.len(), nums2.len());

        let n = nums1.len();
        let mut cache = vec![0_u32; 1 << n].into_boxed_slice();

        for selection in 1_usize..cache.len() {
            let bottom_num = nums2[(selection.count_ones() - 1) as usize];
            let mut value = u32::MAX;
            let mut remaining_bits = selection;

            loop {
                let top_index = remaining_bits.trailing_zeros();
                let probe = 1 << top_index;

                value = value.min(cache[selection ^ probe] + (nums1[top_index as usize] ^ bottom_num).cast_unsigned());

                remaining_bits ^= probe;

                if remaining_bits == 0 {
                    break;
                }
            }

            cache[selection] = value;
        }

        cache.last().copied().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1879](https://leetcode.cn/problems/minimum-xor-sum-of-two-arrays/description/) · [LeetCode #1879](https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/description/)。
