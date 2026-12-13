# [3681. 子序列最大 XOR 值 (Maximum XOR of Subsequences)](https://leetcode.cn/problems/maximum-xor-of-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-xor-of-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-xor-of-subsequences/description/) | 源码：[JavaScript](./3681%20Maximum%20XOR%20of%20Subsequences.js) · [Go](./3681%20Maximum%20XOR%20of%20Subsequences.go) · [Rust](./3681%20Maximum%20XOR%20of%20Subsequences.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，其中每个元素都是非负整数。</p>

<p>选择 <strong>两个</strong> 子序列 <code>nums</code>（它们可以为空并且&nbsp;<strong>允许</strong><strong>重叠</strong>），每个子序列保留原始元素的顺序，并且定义：</p>

<ul>
	<li><code>X</code> 是第一个子序列中所有元素的按位 XOR。</li>
	<li><code>Y</code> 是第二个子序列中所有元素的按位 XOR。</li>
</ul>

<p>返回 <strong>最大</strong> 的 <code>X XOR Y</code> 值。</p>

<p><strong>子序列</strong> 是通过删除某些或不删除任何元素，而不改变剩余元素的顺序，从另一个数组派生出的数组。</p>

<p><strong>注意：</strong>一个&nbsp;<strong>空&nbsp;</strong>子序列的 XOR 为 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>选择子序列：</p>

<ul>
	<li>第一个子序列 <code>[2]</code>，其 XOR 为 2。</li>
	<li>第二个子序列 <code>[2,3]</code>，其 XOR 为 1。</li>
</ul>

<p>然后，两个子序列的 XOR 为 <code>2 XOR 1 = 3</code>。</p>

<p>这是从任何两个子序列中可以得到的最大 XOR 值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>选择子序列：</p>

<ul>
	<li>第一个子序列 <code>[5]</code>，其 XOR 为 5。</li>
	<li>第二个子序列 <code>[2]</code>，其 XOR 为 2。</li>
</ul>

<p>然后，两个子序列的 XOR 为 <code>5 XOR 2 = 7</code>。</p>

<p>这是从任何两个子序列中可以得到的最大 XOR 值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子序列的异或即子集异或（顺序无关）。最大子集异或由线性基给出： $n\le 10^5$ 时插入每个数，再从高位贪心。
>
> 从高位到低位，若当前位还能使答案变大则异或上该位的基。空子集为 $0$，至少可选最大的单元素，故结果非负。
>
> 每位至多保留一个基向量，插入与查询均为 $O(\log A)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subsequence XOR is a subset XOR. The maximum is given by a linear basis: insert every value, then greedy from the high bit. $n\le 10^5$ is fine.
>
> From the high bit downward, XOR the basis vector in when it enlarges the answer. The empty subset is $0$ and a singleton is available, so the result is nonnegative.
>
> Each bit keeps at most one basis vector; insert and query are $O(\log A)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 31 位异或线性基 basis[30..0]"]
    A --> B["遍历元素 x 从高位到低位插入线性基"]
    B --> C["初始化 ans = 0"]
    C --> D["从第 30 位到第 0 位贪心尝试异或 basis[i]"]
    D --> E{"ans XOR basis[i] 大于 ans?"}
    E -->|"是"| F["更新 ans = ans XOR basis[i]"]
    E -->|"否"| Z(["低位继续, 结束后返回 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3681 Maximum XOR of Subsequences.js](./3681%20Maximum%20XOR%20of%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-xor-of-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxXorSubsequences = function(nums) {
    const basis = new Int32Array(31);
    for (let x of nums) {
        for (let i = 30; i >= 0; i--) {
            if (!((x >> i) & 1)) continue;
            if (basis[i] === 0) {
                basis[i] = x;
                break;
            }
            x ^= basis[i];
        }
    }
    let ans = 0;
    for (let i = 30; i >= 0; i--) {
        if ((ans ^ basis[i]) > ans) ans ^= basis[i];
    }
    return ans;
};
```

### Go

> 源码：[3681 Maximum XOR of Subsequences.go](./3681%20Maximum%20XOR%20of%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/maximum-xor-of-subsequences/description/

import (
	"math/bits"
	"slices"
)
type xorBasis []int

// n 为值域最大值 U 的二进制长度，例如 U=1e9 时 n=30
func newXorBasis(n int) xorBasis {
	return make(xorBasis, n)
}

func (b xorBasis) insert(x int) {
	// 从高到低遍历，保证计算 maxXor 的时候，参与 XOR 的基的最高位（或者说二进制长度）是互不相同的
	for i := len(b) - 1; i >= 0; i-- {
		if x>>i == 0 { // 由于大于 i 的位都被我们异或成了 0，所以 x>>i 的结果只能是 0 或 1
			continue
		}
		if b[i] == 0 { // x 和之前的基是线性无关的
			b[i] = x // 新增一个基，最高位为 i
			return
		}
		x ^= b[i] // 保证每个基的二进制长度互不相同
	}
	// 正常循环结束，此时 x=0，说明一开始的 x 可以被已有基表出，不是一个线性无关基
}

func (b xorBasis) maxXor() (res int) {
	// 从高到低贪心：越高的位，越必须是 1
	// 由于每个位的基至多一个，所以每个位只需考虑异或一个基，若能变大，则异或之
	for i := len(b) - 1; i >= 0; i-- {
		res = max(res, res^b[i])
	}
	return
}

func maxXorSubsequences(nums []int) int {
	u := slices.Max(nums)
	m := bits.Len(uint(u))
	b := newXorBasis(m)
	for _, x := range nums {
		b.insert(x)
	}
	return b.maxXor()
}
```

### Rust

> 源码：[3681 Maximum XOR of Subsequences.rs](./3681%20Maximum%20XOR%20of%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-xor-of-subsequences/description/

impl Solution {
    pub fn max_xor_subsequences(nums: Vec<i32>) -> i32 {
        let u = *nums.iter().max().unwrap_or(&0) as u32;
        let m = (32 - u.leading_zeros()) as usize;
        let mut b = vec![0i32; m];

        for &mut_x in &nums {
            let mut x = mut_x;
            for i in (0..m).rev() {
                if (x >> i) == 0 {
                    continue;
                }
                if b[i] == 0 {
                    b[i] = x;
                    break;
                }
                x ^= b[i];
            }
        }

        let mut res = 0i32;
        for &v in b.iter().rev() {
            res = res.max(res ^ v);
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3681](https://leetcode.cn/problems/maximum-xor-of-subsequences/description/) · [LeetCode #3681](https://leetcode.com/problems/maximum-xor-of-subsequences/description/)。
