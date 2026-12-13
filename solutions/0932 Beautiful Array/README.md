# [932. 漂亮数组 (Beautiful Array)](https://leetcode.cn/problems/beautiful-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`分治`
>
> [力扣中文题面](https://leetcode.cn/problems/beautiful-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/beautiful-array/description/) | 源码：[JavaScript](./932%20Beautiful%20Array.js) · [Go](./932%20Beautiful%20Array.go) · [Rust](./932%20Beautiful%20Array.rs)

## 题目描述

<p>如果长度为 <code>n</code> 的数组 <code>nums</code> 满足下述条件，则认为该数组是一个 <strong>漂亮数组</strong> ：</p>

<ul>
	<li><code>nums</code> 是由范围 <code>[1, n]</code> 的整数组成的一个排列。</li>
	<li>对于每个 <code>0 &lt;= i &lt; j &lt; n</code> ，均不存在下标 <code>k</code>（<code>i &lt; k &lt; j</code>）使得 <code>2 * nums[k] == nums[i] + nums[j]</code> 。</li>
</ul>

<p>给你整数 <code>n</code> ，返回长度为 <code>n</code> 的任一 <strong>漂亮数组</strong> 。本题保证对于给定的 <code>n</code> 至少存在一个有效答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>

<pre>
<strong>输入：</strong>n = 4
<strong>输出：</strong>[2,1,4,3]
</pre>

<p><strong class="example">示例 2 ：</strong></p>

<pre>
<strong>输入：</strong>n = 5
<strong>输出：</strong>[3,1,2,5,4]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：分治

> **思考**
>
> 漂亮数组禁止 $2A_k=A_i+A_j$。左侧为偶数，故只要 $A_i$ 与 $A_j$ 奇偶不同，中间任意 $k$ 都安全。把较小规模的漂亮数组仿射成全奇、全偶两段再拼接，仿射保持漂亮性，分治即可构造 $1..n$。

根据题意，漂亮数组 $A$ 需要满足对于任意 $i<k<j$, $A_k*2 \neq A_i+A_j$。

我们可以发现，不等式左侧一定是偶数，那么我们只要保证不等式右侧 $A_i$ 和 $A_j$ 分别是一奇一偶，那么不等式就恒成立。

利用分治，我们将 $n$ 缩小规模为原来的一半，递归调用，可以得到两个漂亮数组 $\textit{left}$, $\textit{right}$。我们将 $\textit{left}$ 中每个元素 $x_i$ 变为 $x_i*2-1$ 可以得到一个奇数数组；将 $\textit{right}$ 中每个元素 $x_i$ 变为 $x_i*2$，可以得到一个偶数数组。这两个数组仍然是漂亮数组。

> 基于一个性质，将漂亮数组中的每个元素 $x_i$ 变换为 $kx_i+b$，得到的数组仍然是漂亮数组。

将这两个漂亮数组合并在一起，由于满足一奇一偶，那么合并后的数组也是漂亮数组，从而得到了答案。

时间复杂度 $O(n \log n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A beautiful array forbids $2A_k=A_i+A_j$. The left side is even, so an odd/even pair $A_i,A_j$ is always safe. Affine-map a smaller beautiful array into the odds and the evens and concatenate; the map preserves beauty, and divide-and-conquer builds $1..n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A{"n == 1 或已在 memo?"}
    A -->|"是"| Z(["直接返回 [1] 或缓存结果"])
    A -->|"否"| B["递归构造左半 ceil(n/2) 与右半 floor(n/2)"]
    B --> C["左半线性映射为奇数: 2x - 1"]
    C --> D["右半线性映射为偶数: 2x"]
    D --> E["拼接奇偶两段存入 memo"]
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[932 Beautiful Array.js](./932%20Beautiful%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/beautiful-array/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
var beautifulArray = function(n) {
  const memo = new Map();
  return helper(n);

  function helper(size) {
    if (memo.has(size)) return memo.get(size);
    if (size === 1) return [1];

    const odds = helper(Math.ceil(size / 2));
    const evens = helper(Math.floor(size / 2));
    const result = [
      ...odds.map(x => x * 2 - 1),
      ...evens.map(x => x * 2)
    ];

    memo.set(size, result);
    return result;
  }
};
```

### Go

> 源码：[932 Beautiful Array.go](./932%20Beautiful%20Array.go)

```go
// @desc see:https://leetcode.com/problems/beautiful-array/description/

func beautifulArray(n int) []int {
	if n == 1 {
		return []int{1}
	}
	left := beautifulArray((n + 1) >> 1)
	right := beautifulArray(n >> 1)
	var ans []int
	for _, x := range left {
		ans = append(ans, x*2-1)
	}
	for _, x := range right {
		ans = append(ans, x*2)
	}
	return ans
}
```

### Rust

> 源码：[932 Beautiful Array.rs](./932%20Beautiful%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/beautiful-array/description/

impl Solution {
    fn double_size(result: &mut Vec<i32>) {
        for value in &mut *result {
            *value = *value * 2 - 1;
        }

        for i in 0..result.len() {
            result.push(result[i] + 1);
        }
    }

    pub fn beautiful_array(n: i32) -> Vec<i32> {
        let n = n.cast_unsigned();
        let target_1 = n >> (n.trailing_zeros() + 1);
        let mut left = Vec::with_capacity(target_1 as _);
        let mut right = Vec::with_capacity(n as _);

        right.push(1);

        // Generate arrays of sizes `target_1` and `target_1 + 1`.

        for i in (0..32 - target_1.leading_zeros()).rev() {
            if target_1 & (1 << i) == 0 {
                for value in &mut right {
                    *value = *value * 2 - 1;
                }

                right.extend(left.iter().map(|x| x * 2));

                Self::double_size(&mut left);
            } else {
                for value in &mut left {
                    *value *= 2;
                }

                left.splice(0..0, right.iter().map(|x| x * 2 - 1));

                Self::double_size(&mut right);
            }
        }

        // Generate array of size `target_1 * 2 + 1`.

        for value in &mut right {
            *value = *value * 2 - 1;
        }

        right.extend(left.iter().map(|x| x * 2));

        // Generate array of size `n`.

        for _ in 0..n.trailing_zeros() {
            Self::double_size(&mut right);
        }

        right
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #932](https://leetcode.cn/problems/beautiful-array/description/) · [LeetCode #932](https://leetcode.com/problems/beautiful-array/description/)。
