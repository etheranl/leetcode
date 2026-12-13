# [1652. 拆炸弹 (Defuse the Bomb)](https://leetcode.cn/problems/defuse-the-bomb/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/defuse-the-bomb/description/) · [LeetCode 英文题面](https://leetcode.com/problems/defuse-the-bomb/description/) | 源码：[JavaScript](./1652%20Defuse%20the%20Bomb.js) · [Go](./1652%20Defuse%20the%20Bomb.go) · [Rust](./1652%20Defuse%20the%20Bomb.rs)

## 题目描述

<p>你有一个炸弹需要拆除，时间紧迫！你的情报员会给你一个长度为 <code>n</code> 的 <strong>循环</strong> 数组 <code>code</code> 以及一个密钥 <code>k</code> 。</p>

<p>为了获得正确的密码，你需要替换掉每一个数字。所有数字会 <strong>同时</strong> 被替换。</p>

<ul>
	<li>如果 <code>k > 0</code> ，将第 <code>i</code> 个数字用 <strong>接下来</strong> <code>k</code> 个数字之和替换。</li>
	<li>如果 <code>k < 0</code> ，将第 <code>i</code> 个数字用 <strong>之前</strong> <code>k</code> 个数字之和替换。</li>
	<li>如果 <code>k == 0</code> ，将第 <code>i</code> 个数字用 <code>0</code> 替换。</li>
</ul>

<p>由于 <code>code</code> 是循环的， <code>code[n-1]</code> 下一个元素是 <code>code[0]</code> ，且 <code>code[0]</code> 前一个元素是 <code>code[n-1]</code> 。</p>

<p>给你 <strong>循环</strong> 数组 <code>code</code> 和整数密钥 <code>k</code> ，请你返回解密后的结果来拆除炸弹！</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>code = [5,7,1,4], k = 3
<b>输出：</b>[12,10,16,13]
<b>解释：</b>每个数字都被接下来 3 个数字之和替换。解密后的密码为 [7+1+4, 1+4+5, 4+5+7, 5+7+1]。注意到数组是循环连接的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>code = [1,2,3,4], k = 0
<b>输出：</b>[0,0,0,0]
<b>解释：</b>当 k 为 0 时，所有数字都被 0 替换。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>code = [2,4,9,3], k = -2
<b>输出：</b>[12,5,6,13]
<b>解释：</b>解密后的密码为 [3+9, 2+3, 4+2, 9+4] 。注意到数组是循环连接的。如果 k 是负数，那么和为 <strong>之前</strong> 的数字。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == code.length</code></li>
	<li><code>1 <= n <= 100</code></li>
	<li><code>1 <= code[i] <= 100</code></li>
	<li><code>-(n - 1) <= k <= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 环形数组上每个位置替换为后 $k$ 项或前 $\lvert k \rvert$ 项之和， $k=0$ 则全零。 $n$ 与 $\lvert k \rvert$ 都很小，直接按定义累加即可。
>
> 下标对 $n$ 取模处理环；正 $k$ 扫 $[i+1,i+k]$，负 $k$ 扫 $[i+k,i)$。

我们定义一个长度为 $n$ 的答案数组 $\textit{ans}$，初始时所有元素都为 $0$。根据题意，若 $k$ 为 $0$，直接返回 $\textit{ans}$。

否则，遍历每个位置 $i$：

若 $k$ 为正数，那么 $i$ 位置的值为 $i$ 位置后 $k$ 个位置的值之和，即：

$$
\textit{ans}[i] = \sum_{j=i+1}^{i+k} \textit{code}[j \bmod n]
$$

若 $k$ 为负数，那么 $i$ 位置的值为 $i$ 位置前 $|k|$ 个位置的值之和，即：

$$
\textit{ans}[i] = \sum_{j=i+k}^{i-1} \textit{code}[(j+n) \bmod n]
$$

时间复杂度 $O(n|k|)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each entry becomes the sum of the next $k$ or previous $\lvert k \rvert$ values on a circle, or zero if $k=0$. Both $n$ and $\lvert k \rvert$ are small, so the definition is enough.
>
> Indices wrap modulo $n$: a positive $k$ sums $[i+1,i+k]$, a negative $k$ sums $[i+k,i)$.

We define an answer array $\textit{ans}$ of length `n`, initially all elements are `0`. According to the problem, if `k` is `0`, return $\textit{ans}$ directly.

Otherwise, we traverse each position `i`:

- If `k` is a positive number, then the value at position `i` is the sum of the values at the `k` positions after position `i`, that is:

$$
\textit{ans}[i] = \sum_{j=i+1}^{i+k} \textit{code}[j \bmod n]
$$

- If `k` is a negative number, then the value at position `i` is the sum of the values at the `|k|` positions before position `i`, that is:

$$
\textit{ans}[i] = \sum_{j=i+k}^{i-1} \textit{code}[(j+n) \bmod n]
$$

The time complexity is $O(n|k|)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环形数组 code 与密钥 k"]) --> A["建全 0 结果数组 ans"]
    A --> B{"k 是否等于 0?"}
    B -->|"是"| Z(["直接返回全 0 数组 ans"])
    B -->|"否"| C["遍历下标 i = 0..n-1"]
    C --> D{"k 大于 0?"}
    D -->|"是"| E["累加后续 k 个元素 code[(i+j) mod n]"]
    D -->|"否"| F["累加前方 |k| 个元素 code[(i+j+n) mod n]"]
    E --> G{"所有位置计算完成?"}
    F --> G
    G -->|"否"| C
    G -->|"是"| Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1652 Defuse the Bomb.js](./1652%20Defuse%20the%20Bomb.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/defuse-the-bomb/description/
 */

/**
 * @param {number[]} code
 * @param {number} k
 * @return {number[]}
 */
function decrypt(code, k) {
    const n = code.length;
    const ans = Array(n).fill(0);
    if (k === 0) {
        return ans;
    }
    for(let i = 0; i < n; ++i){
        if (k > 0) {
            for(let j = i + 1; j < i + k + 1; ++j){
                ans[i] += code[j % n];
            }
        } else {
            for(let j = i + k; j < i; ++j){
                ans[i] += code[(j + n) % n];
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1652 Defuse the Bomb.go](./1652%20Defuse%20the%20Bomb.go)

```go
// @desc see:https://leetcode.com/problems/defuse-the-bomb/description/

func decrypt(code []int, k int) []int {
	n := len(code)
	ans := make([]int, n)
	if k == 0 {
		return ans
	}
	for i := 0; i < n; i++ {
		if k > 0 {
			for j := i + 1; j < i+k+1; j++ {
				ans[i] += code[j%n]
			}
		} else {
			for j := i + k; j < i; j++ {
				ans[i] += code[(j+n)%n]
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1652 Defuse the Bomb.rs](./1652%20Defuse%20the%20Bomb.rs)

```rust
// @desc see:https://leetcode.com/problems/defuse-the-bomb/description/

use std::mem;

impl Solution {
    pub fn decrypt(code: Vec<i32>, k: i32) -> Vec<i32> {
        if k == 0 {
            let mut result = code;

            result.fill(0);

            result
        } else {
            let n = code.len();

            if k < 0 {
                let k = (-k).cast_unsigned() as usize;
                let mut sum = code[n - k..].iter().sum::<i32>();

                code[n - k..]
                    .iter()
                    .chain(&code)
                    .zip(&code)
                    .map(|(old, new)| {
                        let new_sum = sum - old + new;

                        mem::replace(&mut sum, new_sum)
                    })
                    .collect()
            } else {
                let k = k.cast_unsigned() as usize;
                let mut sum = code[..k].iter().sum::<i32>();

                code.iter()
                    .zip(code[k..].iter().chain(&code))
                    .map(|(old, new)| {
                        sum -= old;
                        sum += new;

                        sum
                    })
                    .collect()
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1652](https://leetcode.cn/problems/defuse-the-bomb/description/) · [LeetCode #1652](https://leetcode.com/problems/defuse-the-bomb/description/)。
