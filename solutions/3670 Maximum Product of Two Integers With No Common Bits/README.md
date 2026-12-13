# [3670. 没有公共位的整数最大乘积 (Maximum Product of Two Integers With No Common Bits)](https://leetcode.cn/problems/maximum-product-of-two-integers-with-no-common-bits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-of-two-integers-with-no-common-bits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-of-two-integers-with-no-common-bits/description/) | 源码：[JavaScript](./3670%20Maximum%20Product%20of%20Two%20Integers%20With%20No%20Common%20Bits.js) · [Go](./3670%20Maximum%20Product%20of%20Two%20Integers%20With%20No%20Common%20Bits.go) · [Rust](./3670%20Maximum%20Product%20of%20Two%20Integers%20With%20No%20Common%20Bits.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>请你找到两个&nbsp;<strong>不同&nbsp;</strong>的下标&nbsp;<code>i</code> 和 <code>j</code>，使得 <code>nums[i] * nums[j]</code> 的&nbsp;<strong>乘积最大化&nbsp;</strong>，并且 <code>nums[i]</code> 和 <code>nums[j]</code> 的二进制表示中没有任何公共的置位 (set bit)。</p>

<p>返回这样一对数的&nbsp;<strong>最大&nbsp;</strong>可能乘积。如果不存在这样的数对，则返回 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2,3,4,5,6,7]</span></p>

<p><strong>输出：</strong><span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p>最佳数对为 3 (011) 和 4 (100)。它们没有公共的置位，并且 <code>3 * 4 = 12</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [5,6,4]</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>每一对数字都有至少一个公共置位。因此，答案是 0。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [64,8,32]</span></p>

<p><strong>输出：</strong><span class="example-io">2048</span></p>

<p><strong>解释：</strong></p>

<p>没有任意一对数字共享公共置位，因此答案是两个最大元素的乘积：64 和 32 (<code>64 * 32 = 2048</code>)。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 选两个按位与为 $0$ 的数，最大化乘积。枚举对为平方级；值的位数不多，可用子集 DP。
>
> 令 $f[s]$ 为所有「被 $s$ 覆盖」的输入值中的最大者。对每个 $x$ 用其补集掩码查询 $f$，乘积更新答案。
>
> 先把每个输入写入 $f[x]$，再按位从低到高做高维前缀最大，使 $f[s]$ 吸收全部子掩码。查询补集即可保证无公共 $1$ 位。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Pick two numbers with AND zero and maximize their product. Pair enumeration is quadratic; the bit width is small enough for a subset DP.
>
> Let $f[s]$ be the largest input that is a subset of $s$. For each $x$, query the complement mask in $f$ and update the product.
>
> Seed $f[x]$ from the input, then SOS-max over bits so $f[s]$ absorbs every submask. A complement query guarantees disjoint ones.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["求最大位宽 bitLen, 申请 dp[0..2^bitLen-1]"]
    A --> B["将每个输入值写入 dp[x] = x"]
    B --> C["按二进制位做高维前缀最大 (SOS DP)"]
    C --> D["遍历 x, 查询其按位取反掩码 comp 的 dp[comp]"]
    D --> E["用 x × dp[comp] 更新最大乘积"]
    E --> Z(["返回无公共位最大乘积"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3670 Maximum Product of Two Integers With No Common Bits.js](./3670%20Maximum%20Product%20of%20Two%20Integers%20With%20No%20Common%20Bits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-two-integers-with-no-common-bits/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
  let maxVal = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  const bitLen = 32 - Math.clz32(maxVal);
  const size = 1 << bitLen;
  const dp = new Int32Array(size);
  for (let i = 0; i < nums.length; i++) {
    dp[nums[i]] = nums[i];
  }

  for (let i = 0; i < bitLen; i++) {
    const half = 1 << i;
    const step = half << 1;
    for (let j = 0; j < size; j += step) {
      for (let k = j; k < j + half; k++) {
        if (dp[k] > dp[k + half]) dp[k + half] = dp[k];
      }
    }
  }

  const fullMask = size - 1;
  let result = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const prod = x * dp[fullMask ^ x];
    if (prod > result) result = prod;
  }
  return result;
};
```

### Go

> 源码：[3670 Maximum Product of Two Integers With No Common Bits.go](./3670%20Maximum%20Product%20of%20Two%20Integers%20With%20No%20Common%20Bits.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-of-two-integers-with-no-common-bits/description/

func goodSubsetofBinaryMatrix1(grid [][]int) []int {
	n := len(grid[0])
	maskToIdx := make([]int, 1<<n)
	for i := range maskToIdx {
		maskToIdx[i] = -1
	}
	u := 1<<n - 1
	for i, row := range grid {
		mask := 0
		for j, x := range row {
			mask |= x << j
		}
		if mask == 0 {
			return []int{i}
		}
		if maskToIdx[mask] >= 0 {
			// 之前判断过，无需重复判断
			continue
		}
		c := u ^ mask // mask 的补集
		for y := c; y > 0; y = (y - 1) & c {
			j := maskToIdx[y]
			if j >= 0 {
				return []int{min(i, j), max(i, j)}
			}
		}
		maskToIdx[mask] = i
	}
	return nil
}

func goodSubsetofBinaryMatrix(grid [][]int) []int {
	n := len(grid[0])
	f := make([]int, 1<<n)
	for i := range f {
		f[i] = -1
	}
	for i, row := range grid {
		mask := 0
		for j, x := range row {
			mask |= x << j
		}
		if mask == 0 {
			return []int{i}
		}
		f[mask] = i
	}

	u := 1<<n - 1
	for b := range n {
		for s := 1; s < u; s++ {
			s |= 1 << b
			f[s] = max(f[s], f[s^1<<b])
			i := f[s]
			if i < 0 {
				continue
			}
			j := f[u^s]
			if j >= 0 {
				return []int{min(i, j), max(i, j)}
			}
		}
	}
	return nil
}
```

### Rust

> 源码：[3670 Maximum Product of Two Integers With No Common Bits.rs](./3670%20Maximum%20Product%20of%20Two%20Integers%20With%20No%20Common%20Bits.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-of-two-integers-with-no-common-bits/description/

impl Solution {
    pub fn max_product(nums: Vec<i32>) -> i64 {
        let mx = *nums.iter().max().unwrap_or(&0);
        if mx <= 0 {
            return 0;
        }
        let b = (32 - (mx as u32).leading_zeros()) as usize;
        let size = 1usize << b;
        let u = size - 1;
        let mut dp = vec![0i32; size];
        for &x in &nums {
            dp[x as usize] = x;
        }
        for bit in 0..b {
            let mut s = 1usize << bit;
            while s < size {
                dp[s] = dp[s].max(dp[s ^ (1 << bit)]);
                s = (s + 1) | (1 << bit);
            }
        }
        let mut ans = 0i64;
        for &x in &nums {
            let comp = u ^ (x as usize);
            ans = ans.max(x as i64 * dp[comp] as i64);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3670](https://leetcode.cn/problems/maximum-product-of-two-integers-with-no-common-bits/description/) · [LeetCode #3670](https://leetcode.com/problems/maximum-product-of-two-integers-with-no-common-bits/description/)。
