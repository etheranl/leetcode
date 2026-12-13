# [982. 按位与为零的三元组 (Triples with Bitwise AND Equal To Zero)](https://leetcode.cn/problems/triples-with-bitwise-and-equal-to-zero/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/triples-with-bitwise-and-equal-to-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/description/) | 源码：[JavaScript](./982%20Triples%20with%20Bitwise%20AND%20Equal%20To%20Zero.js) · [Go](./982%20Triples%20with%20Bitwise%20AND%20Equal%20To%20Zero.go) · [Rust](./982%20Triples%20with%20Bitwise%20AND%20Equal%20To%20Zero.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，返回其中 <strong>按位与三元组</strong> 的数目。</p>

<p><strong>按位与三元组</strong> 是由下标 <code>(i, j, k)</code> 组成的三元组，并满足下述全部条件：</p>

<ul>
	<li><code>0 &lt;= i &lt; nums.length</code></li>
	<li><code>0 &lt;= j &lt; nums.length</code></li>
	<li><code>0 &lt;= k &lt; nums.length</code></li>
	<li><code>nums[i] &amp; nums[j] &amp; nums[k] == 0</code> ，其中 <code>&amp;</code> 表示按位与运算符。</li>
</ul>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1,3]
<strong>输出：</strong>12
<strong>解释：</strong>可以选出如下 i, j, k 三元组：
(i=0, j=0, k=1) : 2 &amp; 2 &amp; 1
(i=0, j=1, k=0) : 2 &amp; 1 &amp; 2
(i=0, j=1, k=1) : 2 &amp; 1 &amp; 1
(i=0, j=1, k=2) : 2 &amp; 1 &amp; 3
(i=0, j=2, k=1) : 2 &amp; 3 &amp; 1
(i=1, j=0, k=0) : 1 &amp; 2 &amp; 2
(i=1, j=0, k=1) : 1 &amp; 2 &amp; 1
(i=1, j=0, k=2) : 1 &amp; 2 &amp; 3
(i=1, j=1, k=0) : 1 &amp; 1 &amp; 2
(i=1, j=2, k=0) : 1 &amp; 3 &amp; 2
(i=2, j=0, k=1) : 3 &amp; 2 &amp; 1
(i=2, j=1, k=0) : 3 &amp; 1 &amp; 2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,0,0]
<strong>输出：</strong>27
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt; 2<sup>16</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 计数

> **思考**
>
> 统计 $x\& y\& z=0$ 的三元组， $n\le 1000$，三重循环偏紧。先枚举前两个数，用计数表记下 $x\& y$；再枚举该与值与 $z$，若再与为 $0$ 则累加次数。值域小于 $2^{16}$，表的规模可接受。

我们可以先枚举任意两个数 $x$ 和 $y$，用哈希表或数组 $\textit{cnt}$ 统计它们的按位与结果 $x \& y$ 出现的次数。

然后我们枚举 $x$ 和 $y$ 的按位与结果 $xy$，再枚举 $z$，如果 $xy \& z = 0$，则将 $\textit{cnt}[xy]$ 的值加入答案。

最后返回答案即可。

时间复杂度 $O(n^2 + n \times M)$，空间复杂度 $O(M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度；而 $M$ 是数组 $\textit{nums}$ 中的最大值，本题中 $M \leq 2^{16}$。

## Solution Explanation (English)

### Solution 1: Enumeration + Counting

> **Thinking**
>
> Count triples with $x\& y\& z=0$. $n\le 1000$, so three nested loops are tight. Enumerate the first two values and count each $x\& y$, then pair that mask with every $z$ and add the frequency when the AND is zero. The universe is smaller than $2^{16}$, so the table is affordable.

First, we enumerate any two numbers $x$ and $y$, and use a hash table or array $\textit{cnt}$ to count the occurrences of their bitwise AND result $x \& y$.

Then, we enumerate the bitwise AND result $xy$, and enumerate $z$. If $xy \& z = 0$, then we add the value of $\textit{cnt}[xy]$ to the answer.

Finally, we return the answer.

The time complexity is $O(n^2 + n \times M)$, and the space complexity is $O(M)$, where $n$ is the length of the array $\textit{nums}$; and $M$ is the maximum value in the array $\textit{nums}$, with $M \leq 2^{16}$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["二重循环枚举 x, y 统计 cnt[x & y]"]
    A --> B["初始化 ans = 0 并枚举非零频次的 xy"]
    B --> C["枚举 nums 中的 z"]
    C --> D{"(xy & z) 等于 0?"}
    D -->|"是"| E["累加 ans += cnt[xy]"]
    D -->|"否"| F["跳过当前 z"]
    E --> C
    F --> C
    C -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[982 Triples with Bitwise AND Equal To Zero.js](./982%20Triples%20with%20Bitwise%20AND%20Equal%20To%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countTriplets(nums) {
    const mx = Math.max(...nums);
    const cnt = Array(mx + 1).fill(0);
    for (const x of nums){
        for (const y of nums){
            cnt[x & y]++;
        }
    }
    let ans = 0;
    for(let xy = 0; xy <= mx; ++xy){
        for (const z of nums){
            if ((xy & z) === 0) {
                ans += cnt[xy];
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[982 Triples with Bitwise AND Equal To Zero.go](./982%20Triples%20with%20Bitwise%20AND%20Equal%20To%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/description/

func countTriplets(nums []int) (ans int) {
	mx := slices.Max(nums)
	cnt := make([]int, mx+1)
	for _, x := range nums {
		for _, y := range nums {
			cnt[x&y]++
		}
	}
	for xy := 0; xy <= mx; xy++ {
		for _, z := range nums {
			if xy&z == 0 {
				ans += cnt[xy]
			}
		}
	}
	return
}
```

### Rust

> 源码：[982 Triples with Bitwise AND Equal To Zero.rs](./982%20Triples%20with%20Bitwise%20AND%20Equal%20To%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/description/

impl Solution {
    pub fn count_triplets(nums: Vec<i32>) -> i32 {
        let nums = || nums.iter().map(|&num| num as u16);

        #[expect(clippy::large_stack_arrays, reason = "by-design")]
        let mut counts = [0_u32; 65536];

        for left in nums() {
            for right in nums() {
                counts[usize::from(left & right)] += 1;
            }
        }

        let mut result = 0;

        for left in nums() {
            let mut right = 0_u16;

            for &count in &counts {
                if right & left == 0 {
                    result += count;
                }

                right = right.wrapping_add(1);
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #982](https://leetcode.cn/problems/triples-with-bitwise-and-equal-to-zero/description/) · [LeetCode #982](https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/description/)。
