# [1806. 还原排列的最少操作步数 (Minimum Number of Operations to Reinitialize a Permutation)](https://leetcode.cn/problems/minimum-number-of-operations-to-reinitialize-a-permutation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-reinitialize-a-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/description/) | 源码：[JavaScript](./1806%20Minimum%20Number%20of%20Operations%20to%20Reinitialize%20a%20Permutation.js) · [Go](./1806%20Minimum%20Number%20of%20Operations%20to%20Reinitialize%20a%20Permutation.go) · [Rust](./1806%20Minimum%20Number%20of%20Operations%20to%20Reinitialize%20a%20Permutation.rs)

## 题目描述

<p>给你一个偶数 <code>n</code>​​​​​​ ，已知存在一个长度为 <code>n</code> 的排列 <code>perm</code> ，其中 <code>perm[i] == i</code>​（下标 <strong>从 0 开始</strong> 计数）。</p>

<p>一步操作中，你将创建一个新数组 <code>arr</code> ，对于每个 <code>i</code> ：</p>

<ul>
	<li>如果 <code>i % 2 == 0</code> ，那么 <code>arr[i] = perm[i / 2]</code></li>
	<li>如果 <code>i % 2 == 1</code> ，那么 <code>arr[i] = perm[n / 2 + (i - 1) / 2]</code></li>
</ul>

<p>然后将 <code>arr</code>​​ 赋值​​给 <code>perm</code> 。</p>

<p>要想使 <code>perm</code> 回到排列初始值，至少需要执行多少步操作？返回最小的 <strong>非零</strong> 操作步数。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>1
<strong>解释：</strong>最初，perm = [0,1]
第 1 步操作后，perm = [0,1]
所以，仅需执行 1 步操作</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 4
<strong>输出：</strong>2
<strong>解释：</strong>最初，perm = [0,1,2,3]
第 1 步操作后，perm = [0,2,1,3]
第 2 步操作后，perm = [0,1,2,3]
所以，仅需执行 2 步操作</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 6
<strong>输出：</strong>4
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= n <= 1000</code></li>
	<li><code>n</code>​​​​​​ 是一个偶数</li>
</ul>

## 解题思路（中文）

### 方法一：找规律 + 模拟

> **思考**
>
> 每次操作把前半段映射到偶数下标、后半段映射到奇数下标，问最少几次回到初始排列。若完整模拟整个数组，单轮为 $O(n)$，轮数最坏也是 $O(n)$ 量级，虽然可通过，但不必维护全部位置。
>
> 一次操作对每个下标的映射是固定的，除 $0$ 与 $n-1$ 外任意位置回到原处即意味着整个排列复原。跟踪下标 $1$：落在前半则变为 $i\ll 1$，否则变为 $(i-(n\gg 1))\ll 1\mid 1$，直至再次等于 $1$，步数即为答案。

我们观察数字的变化规律，发现：

1. 新数组的偶数位数字依次是原数组的前半段数字；
1. 新数组的奇数位数字依次是原数组的后半段数字。

即，如果原数组的某个数字下标 $i$ 在 `[0, n >> 1)` 范围内，那么这个数字的新下标就是 `i << 1`；否则，新下标就是 `(i - (n >> 1)) << 1 | 1`。

另外，每一轮操作，数字移动的路径都是一样的，只要有一个数字（数字 $0$ 和 $n-1$ 除外）回到了它原来的位置，那么整个序列就和之前的一致了。

因此，我们选择数字 $1$，初始时下标也是 $1$，每次将数字 $1$ 移动到新的位置，直到数字 $1$ 回到原来的位置，就可以得到最小的操作次数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Find Pattern + Simulation

> **Thinking**
>
> Each operation sends the first half of the array to even indices and the second half to odd indices. Simulating the whole permutation is $O(n)$ per round and there can be $\Theta(n)$ rounds; it would pass, but we need not store every position.
>
> The index map is the same every round. Except for $0$ and $n-1$, any index returning to its start restores the whole permutation. Track index $1$: if it lies in the first half it becomes $i\ll 1$, otherwise $(i-(n\gg 1))\ll 1\mid 1$. The number of steps until it is $1$ again is the answer.

We observe the change pattern of the numbers and find that:

1. The even-indexed numbers of the new array are the numbers in the first half of the original array in order;
1. The odd-indexed numbers of the new array are the numbers in the second half of the original array in order.

That is, if the index $i$ of a number in the original array is in the range `[0, n >> 1)`, then the new index of this number is `i << 1`; otherwise, the new index is `(i - (n >> 1)) << 1 | 1`.

In addition, the path of number movement is the same in each round of operation. As long as a number (except for numbers $0$ and $n-1$) returns to its original position, the entire sequence will be consistent with the previous one.

Therefore, we choose the number $1$, whose initial index is also $1$. Each time we move the number $1$ to a new position, until the number $1$ returns to its original position, we can get the minimum number of operations.

The time complexity is $O(n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数 n"]) --> A["初始化追踪下标 i = 1，步数 step = 0"]
    A --> B["根据下标奇偶性计算上一步/下一步映射"]
    B --> C{"i 为偶数?"}
    C -->|"是"| D["映射更新 i = i / 2"]
    C -->|"否"| E["映射更新 i = n / 2 + (i - 1) / 2"]
    D --> F["step 加 1"]
    E --> F
    F --> G{"i == 1?"}
    G -->|"否"| B
    G -->|"是"| Z(["返回最少步数 step"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1806 Minimum Number of Operations to Reinitialize a Permutation.js](./1806%20Minimum%20Number%20of%20Operations%20to%20Reinitialize%20a%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var reinitializePermutation = function(n) {
  let currentIndex = 1;
  let result = 0;

  do {
    if (currentIndex % 2 === 0) {
      currentIndex = currentIndex / 2;
    } else {
      currentIndex = n / 2 + (currentIndex - 1) / 2;
    }
    result++;
  } while (currentIndex !== 1);

  return result;
};
```

### Go

> 源码：[1806 Minimum Number of Operations to Reinitialize a Permutation.go](./1806%20Minimum%20Number%20of%20Operations%20to%20Reinitialize%20a%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/description/

func reinitializePermutation(n int) (ans int) {
	for i := 1; ; {
		ans++
		if i < (n >> 1) {
			i <<= 1
		} else {
			i = (i-(n>>1))<<1 | 1
		}
		if i == 1 {
			return ans
		}
	}
}
```

### Rust

> 源码：[1806 Minimum Number of Operations to Reinitialize a Permutation.rs](./1806%20Minimum%20Number%20of%20Operations%20to%20Reinitialize%20a%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/description/

impl Solution {
    pub fn reinitialize_permutation(n: i32) -> i32 {
        let n = n as u16;

        if n == 2 {
            1
        } else {
            let modulus = n - 1;
            let mut result = 2;
            let mut i = 4_u16;

            loop {
                i = i.checked_sub(modulus).unwrap_or(i);

                if i == 1 {
                    break;
                }

                result += 1;
                i *= 2;
            }

            result
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1806](https://leetcode.cn/problems/minimum-number-of-operations-to-reinitialize-a-permutation/description/) · [LeetCode #1806](https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/description/)。
