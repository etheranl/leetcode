# [2143. 在两个数组的区间中选取数字 (Choose Numbers From Two Arrays in Range) 🔒](https://leetcode.cn/problems/choose-numbers-from-two-arrays-in-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/choose-numbers-from-two-arrays-in-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/choose-numbers-from-two-arrays-in-range/description/) | 源码：[JavaScript](./2143%20Choose%20Numbers%20From%20Two%20Arrays%20in%20Range.js) · [Go](./2143%20Choose%20Numbers%20From%20Two%20Arrays%20in%20Range.go) · [Rust](./2143%20Choose%20Numbers%20From%20Two%20Arrays%20in%20Range.rs)

## 题目描述

<p>给你两个 <strong>下标从 0 开始</strong>，长度为 <code>n</code> 的整数数组 <code>nums1</code> 和 <code>nums2</code>。</p>

<p>如果一个区间 <code>[l, r]</code> （<strong>包含左右端点</strong>，<code>0 &lt;= l &lt;= r &lt; n</code>）满足下列条件，那么这个区间就是 <strong>平衡</strong> 的：</p>

<ul>
	<li>对每个在区间 <code>[l, r]</code> 范围内的 <code>i</code>，你需要选取&nbsp;<code>nums1[i]</code> 或者&nbsp;<code>nums2[i]</code>；</li>
	<li>从 <code>nums1</code> 中选取的数字和与从 <code>nums2</code> 中选取的数字和相等。（如果你没有从某个数组中选取任何数字，那么数字和被视为 <code>0</code>）。</li>
</ul>

<p>如果两个 <strong>平衡</strong> 的区间 <code>[l<sub>1</sub>, r<sub>1</sub>]</code> 和 <code>[l<sub>2</sub>, r<sub>2</sub>]</code> 满足下列条件之一，那么它们就是 <strong>不同</strong> 的：</p>

<ul>
	<li><code>l<sub>1</sub> != l<sub>2</sub></code></li>
	<li><code>r<sub>1</sub> != r<sub>2</sub></code></li>
	<li>两个区间中的数字选取情况不同（也就是说，存在至少一个 <code>i</code>，使得在第一个区间中，<code>nums1[i]</code> 被选中, 而在第二个区间中，<code>nums2[i]</code> 被选中，或者相反的情况）。</li>
</ul>

<p>请返回 <strong>不同</strong> 的平衡的区间数目。由于答案可能很大，请返回答案 <strong>模 </strong><code>10<sup>9</sup>+7</code> 的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums1 = [1,2,5], nums2 = [2,6,3]
<strong>输出:</strong> 3
<strong>解释:</strong> 平衡的区间有:
- [0, 1], 我们选取 nums2[0] 和 nums1[1]。
  从 <code>nums1</code> 中选取的数字和与从 <code>nums2</code> 中选取的数字和相等: 2 = 2.
- [0, 2], 我们选取 nums1[0], nums2[1] 和 nums1[2]。
  从 <code>nums1</code> 中选取的数字和与从 <code>nums2</code> 中选取的数字和相等: 1 + 5 = 6。
- [0, 2], 我们选取 nums1[0], nums1[1] 和 nums2[2]。
  从 <code>nums1</code> 中选取的数字和与从 <code>nums2</code> 中选取的数字和相等: 1 + 2 = 3。
注意第二个区间和第三个区间是不同的。
因为在第二个平衡的区间中，我们选取了 nums2[1]，但是在第三个平衡的区间中，我们选取了 nums1[1]。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入:</strong> nums1 = [0,1], nums2 = [1,0]
<strong>输出:</strong> 4
<strong>解释:</strong> 平衡的区间有:
- [0, 0], 我们选取 nums1[0]。
  从 <code>nums1</code> 中选取的数字和与从 <code>nums2</code> 中选取的数字和相等: 0 = 0。
- [1, 1], 我们选取 nums2[1]。
  从 <code>nums1</code> 中选取的数字和与从 <code>nums2</code> 中选取的数字和相等: 0 = 0。
- [0, 1], 我们选取 nums1[0] 和 nums2[1]。
  从 <code>nums1</code> 中选取的数字和与从 <code>nums2</code> 中选取的数字和相等: 0 = 0。
- [0, 1], 我们选取 nums2[0] 和 nums1[1]。
  从 <code>nums1</code> 中选取的数字和与从 <code>nums2</code> 中选取的数字和相等: 1 = 1。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 平衡子数组要求从 $\textit{nums1}$ 与 $\textit{nums2}$ 对应位置各选一侧后两侧和相等。子数组个数为 $O(n^2)$，若每个都真的枚举选法则为指数级。 $n$ 与元素值都不大，可用和差做状态。
>
> 以右端 $i$ 结尾、两侧和之差为 $j$ 的方案数可从 $i-1$ 转移：第 $i$ 位选 $\textit{nums1}[i]$ 则差加 $a$，选 $\textit{nums2}[i]$ 则差减 $b$；该位也可单独作为新区间的起点。差可能为负，平移 $s_2=\sum\textit{nums2}$。
>
> $f[i][j]$ 按上述转移，答案累加 $f[i][s_2]$。

我们定义 $f[i][j]$ 表示以第 $i$ 个元素结尾，且从 $\textit{nums1}$ 中选取的数字和与从 $\textit{nums2}$ 中选取的数字和之差为 $j$ 的平衡区间的个数。由于差值可能为负数，因此，我们统一将 $j$ 加上 $s_2 = \sum_{k=0}^{n-1}\textit{nums2}[k]$，这样就可以保证 $j$ 为非负整数。

考虑 $f[i][j]$，我们可以单独将第 $i$ 个元素视为一个区间，那么 $f[i][\textit{nums1}[i] + s_2]$ 和 $f[i][-\textit{nums2}[i] + s_2]$ 都会增加 $1$。此外，如果 $i \gt 0$，我们也可以将第 $i$ 个元素添加到前面的某个区间中，我们在 $[0, s_1 + s_2]$ 范围内枚举 $j$，如果 $j \geq a$，那么 $f[i][j]$ 会增加 $f[i - 1][j - a]$，如果 $j + b \leq s_1 + s_2$，那么 $f[i][j]$ 会增加 $f[i - 1][j + b]$。

答案为 $\sum_{i=0}^{n-1}f[i][s_2]$。

时间复杂度 $O(n \times M)$，空间复杂度 $O(n \times M)$。其中 $n$ 和 $M$ 分别为数组 $\textit{nums1}$ 的长度以及数字和的最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A balanced subarray picks one side at each index so the two sums are equal. There are $O(n^2)$ subarrays and exponentially many assignments. Values are small enough to DP on the difference of sums.
>
> Let $f[i][j]$ be the number of balanced ranges ending at $i$ whose difference is $j$ (shifted by $s_2=\sum\textit{nums2}$). Item $i$ may start a new range on either side, or extend a range from $i-1$ by $+a$ or $-b$.
>
> Sum $f[i][s_2]$ over $i$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1、nums2, 设差值平移 offset = sum(nums2)"]) --> A["遍历下标 i = 0..n-1, 记 a = nums1[i], b = nums2[i]"]
    A --> B["第 i 位作新区起点: f[i][offset+a]++ 与 f[i][offset-b]++"]
    B --> C["从 i-1 转移: 将 f[i-1][j] 分别累加至 j+a 与 j-b"]
    C --> D["将和差归零项 f[i][offset] 累加进答案 ans 并取模"]
    D --> Z(["遍历结束, 返回平衡区间总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2143 Choose Numbers From Two Arrays in Range.js](./2143%20Choose%20Numbers%20From%20Two%20Arrays%20in%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/choose-numbers-from-two-arrays-in-range/description/
 */

function countSubranges(nums1, nums2) {
    const n = nums1.length;
    const s1 = nums1.reduce((a, b)=>a + b, 0);
    const s2 = nums2.reduce((a, b)=>a + b, 0);
    const f = Array(n).fill(0).map(()=>Array(s1 + s2 + 1).fill(0));
    const mod = 1e9 + 7;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const [a, b] = [
            nums1[i],
            nums2[i]
        ];
        f[i][a + s2]++;
        f[i][-b + s2]++;
        if (i) {
            for(let j = 0; j <= s1 + s2; ++j){
                if (j >= a) {
                    f[i][j] = (f[i][j] + f[i - 1][j - a]) % mod;
                }
                if (j + b <= s1 + s2) {
                    f[i][j] = (f[i][j] + f[i - 1][j + b]) % mod;
                }
            }
        }
        ans = (ans + f[i][s2]) % mod;
    }
    return ans;
}
```

### Go

> 源码：[2143 Choose Numbers From Two Arrays in Range.go](./2143%20Choose%20Numbers%20From%20Two%20Arrays%20in%20Range.go)

```go
// @desc see:https://leetcode.com/problems/choose-numbers-from-two-arrays-in-range/description/

func countSubranges(nums1 []int, nums2 []int) (ans int) {
	n := len(nums1)
	s1, s2 := sum(nums1), sum(nums2)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, s1+s2+1)
	}
	const mod int = 1e9 + 7
	for i, a := range nums1 {
		b := nums2[i]
		f[i][a+s2]++
		f[i][-b+s2]++
		if i > 0 {
			for j := 0; j <= s1+s2; j++ {
				if j >= a {
					f[i][j] = (f[i][j] + f[i-1][j-a]) % mod
				}
				if j+b <= s1+s2 {
					f[i][j] = (f[i][j] + f[i-1][j+b]) % mod
				}
			}
		}
		ans = (ans + f[i][s2]) % mod
	}
	return
}

func sum(nums []int) (ans int) {
	for _, x := range nums {
		ans += x
	}
	return
}
```

### Rust

> 源码：[2143 Choose Numbers From Two Arrays in Range.rs](./2143%20Choose%20Numbers%20From%20Two%20Arrays%20in%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/choose-numbers-from-two-arrays-in-range/description/

impl Solution {
    pub fn count_subranges(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let s1: usize = nums1.iter().map(|&x| x as usize).sum();
        let s2: usize = nums2.iter().map(|&x| x as usize).sum();
        let total = s1 + s2;
        let mut prev = vec![0i64; total + 1];
        let mut ans = 0i64;
        for (&a, &b) in nums1.iter().zip(&nums2) {
            let a = a as usize;
            let b = b as usize;
            let mut curr = vec![0i64; total + 1];
            curr[a + s2] += 1;
            curr[s2 - b] += 1;
            for j in 0..=total {
                if j >= a {
                    curr[j] = (curr[j] + prev[j - a]) % MOD;
                }
                if j + b <= total {
                    curr[j] = (curr[j] + prev[j + b]) % MOD;
                }
            }
            ans = (ans + curr[s2]) % MOD;
            prev = curr;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2143](https://leetcode.cn/problems/choose-numbers-from-two-arrays-in-range/description/) · [LeetCode #2143](https://leetcode.com/problems/choose-numbers-from-two-arrays-in-range/description/)。
