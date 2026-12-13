# [1646. 获取生成数组中的最大值 (Get Maximum in Generated Array)](https://leetcode.cn/problems/get-maximum-in-generated-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/get-maximum-in-generated-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/get-maximum-in-generated-array/description/) | 源码：[JavaScript](./1646%20Get%20Maximum%20in%20Generated%20Array.js) · [Go](./1646%20Get%20Maximum%20in%20Generated%20Array.go) · [Rust](./1646%20Get%20Maximum%20in%20Generated%20Array.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 。按下述规则生成一个长度为 <code>n + 1</code> 的数组 <code>nums</code> ：</p>

<ul>
	<li><code>nums[0] = 0</code></li>
	<li><code>nums[1] = 1</code></li>
	<li>当 <code>2 <= 2 * i <= n</code> 时，<code>nums[2 * i] = nums[i]</code></li>
	<li>当 <code>2 <= 2 * i + 1 <= n</code> 时，<code>nums[2 * i + 1] = nums[i] + nums[i + 1]</code></li>
</ul>

<p>返回生成数组 <code>nums</code> 中的 <strong>最大</strong> 值。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 7
<strong>输出：</strong>3
<strong>解释：</strong>根据规则：
  nums[0] = 0
  nums[1] = 1
  nums[(1 * 2) = 2] = nums[1] = 1
  nums[(1 * 2) + 1 = 3] = nums[1] + nums[2] = 1 + 1 = 2
  nums[(2 * 2) = 4] = nums[2] = 1
  nums[(2 * 2) + 1 = 5] = nums[2] + nums[3] = 1 + 2 = 3
  nums[(3 * 2) = 6] = nums[3] = 2
  nums[(3 * 2) + 1 = 7] = nums[3] + nums[4] = 2 + 1 = 3
因此，nums = [0,1,1,2,1,3,2,3]，最大值 3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>1
<strong>解释：</strong>根据规则，nums[0]、nums[1] 和 nums[2] 之中的最大值是 1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>2
<strong>解释：</strong>根据规则，nums[0]、nums[1]、nums[2] 和 nums[3] 之中的最大值是 2
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 <= n <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 数组由下标奇偶的递推定义， $n$ 不超过百级，按定义填表后取最大值即可。
>
> $n<2$ 时答案就是 $n$；否则令 $\textit{nums}[0]=0,\textit{nums}[1]=1$，偶数下标抄一半处，奇数下标取相邻两项之和。

我们先判断 $n$ 的值，如果 $n < 2$，则直接返回 $n$。

否则，我们创建一个长度为 $n + 1$ 的数组 $\textit{nums}$，并初始化 $\textit{nums}[0] = 0$ 以及 $\textit{nums}[1] = 1$。

然后从下标 $2$ 开始遍历，如果当前下标 $i$ 为偶数，则 $\textit{nums}[i] = \textit{nums}[i / 2]$，否则 $\textit{nums}[i] = \textit{nums}[i / 2] + \textit{nums}[i / 2 + 1]$。

最后返回数组 $\textit{nums}$ 中的最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为给定的整数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The array is defined by a parity recurrence and $n$ is tiny, so fill it and take the maximum.
>
> For $n<2$ return $n$. Otherwise set $\textit{nums}[0]=0,\textit{nums}[1]=1$, copy $\textit{nums}[i/2]$ on even $i$, and add the two half-indices on odd $i$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A{"n 小于 2?"}
    A -->|"是"| B(["直接返回 n"])
    A -->|"否"| C["建数组 nums[n+1], 设 nums[0]=0, nums[1]=1"]
    C --> D["遍历 i = 2 到 n 区分奇偶填表"]
    D --> E["偶数取 nums[i/2], 奇数取两邻项之和"]
    E --> Z(["返回 nums 中的最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1646 Get Maximum in Generated Array.js](./1646%20Get%20Maximum%20in%20Generated%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/get-maximum-in-generated-array/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function getMaximumGenerated(n) {
    if (n === 0) {
        return 0;
    }
    const nums = new Array(n + 1).fill(0);
    nums[1] = 1;
    for(let i = 2; i < n + 1; ++i){
        nums[i] = i % 2 === 0 ? nums[i >> 1] : nums[i >> 1] + nums[(i >> 1) + 1];
    }
    return Math.max(...nums);
}
```

### Go

> 源码：[1646 Get Maximum in Generated Array.go](./1646%20Get%20Maximum%20in%20Generated%20Array.go)

```go
// @desc see:https://leetcode.com/problems/get-maximum-in-generated-array/description/

func getMaximumGenerated(n int) int {
	if n < 2 {
		return n
	}
	nums := make([]int, n+1)
	nums[1] = 1
	for i := 2; i <= n; i++ {
		if i%2 == 0 {
			nums[i] = nums[i/2]
		} else {
			nums[i] = nums[i/2] + nums[i/2+1]
		}
	}
	return slices.Max(nums)
}
```

### Rust

> 源码：[1646 Get Maximum in Generated Array.rs](./1646%20Get%20Maximum%20in%20Generated%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/get-maximum-in-generated-array/description/

impl Solution {
    pub fn get_maximum_generated(n: i32) -> i32 {
        let n = n as u8;

        i32::from(if n < 7 {
            n.div_ceil(2)
        } else {
            let mut cache = [0_u8; 101];

            cache[0] = 0;
            cache[1] = 1;
            cache[2] = 1;
            cache[3] = 2;
            cache[4] = 1;
            cache[5] = 3;
            cache[6] = 2;
            cache[7] = 3;

            let cache = &mut cache[..=usize::from(n)];
            let mut i = 8;
            let mut result = 3;

            while i < cache.len() {
                // Even index.

                let value = cache[i / 2];

                cache[i] = value;
                result = result.max(value);

                i += 1;

                if i < cache.len() {
                    // Odd index.

                    let value = cache[i / 2] + cache[i / 2 + 1];

                    cache[i] = value;
                    result = result.max(value);

                    i += 1;
                } else {
                    break;
                }
            }

            result
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1646](https://leetcode.cn/problems/get-maximum-in-generated-array/description/) · [LeetCode #1646](https://leetcode.com/problems/get-maximum-in-generated-array/description/)。
