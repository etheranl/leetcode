# [3766. 将数字变成二进制回文数的最少操作 (Minimum Operations to Make Binary Palindrome)](https://leetcode.cn/problems/minimum-operations-to-make-binary-palindrome/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`双指针`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-binary-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-binary-palindrome/description/) | 源码：[JavaScript](./3766%20Minimum%20Operations%20to%20Make%20Binary%20Palindrome.js) · [Go](./3766%20Minimum%20Operations%20to%20Make%20Binary%20Palindrome.go) · [Rust](./3766%20Minimum%20Operations%20to%20Make%20Binary%20Palindrome.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>对于每个元素 <code>nums[i]</code>，你可以执行以下操作 <strong>任意</strong> 次（包括零次）：</p>

<ul>
	<li>将 <code>nums[i]</code> 加 1，或者</li>
	<li>将 <code>nums[i]</code> 减 1。</li>
</ul>

<p>如果一个数的二进制表示（不包含前导零）正读和反读都一样，则称该数为 <strong>二进制回文数</strong>。</p>

<p>你的任务是返回一个整数数组 <code>ans</code>，其中 <code>ans[i]</code> 表示将 <code>nums[i]</code> 转换为 <strong>二进制回文数</strong> 所需的 <strong>最小</strong> 操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2,4]</span></p>

<p><strong>输出：</strong><span class="example-io">[0,1,1]</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作集合如下：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>nums[i]</code></th>
			<th style="border: 1px solid black;"><code>nums[i]</code> 的二进制</th>
			<th style="border: 1px solid black;">最近的<br />
			回文数</th>
			<th style="border: 1px solid black;">回文数的<br />
			二进制</th>
			<th style="border: 1px solid black;">所需操作</th>
			<th style="border: 1px solid black;"><code>ans[i]</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">已经是回文数</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">10</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">11</td>
			<td style="border: 1px solid black;">加 1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">100</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">11</td>
			<td style="border: 1px solid black;">减 1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [0, 1, 1]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [6,7,12]</span></p>

<p><strong>输出：</strong><span class="example-io">[1,0,3]</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作集合如下：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>nums[i]</code></th>
			<th style="border: 1px solid black;"><code>nums[i]</code> 的二进制</th>
			<th style="border: 1px solid black;">最近的<br />
			回文数</th>
			<th style="border: 1px solid black;">回文数的<br />
			二进制</th>
			<th style="border: 1px solid black;">所需操作</th>
			<th style="border: 1px solid black;"><code>ans[i]</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">110</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">101</td>
			<td style="border: 1px solid black;">减 1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">111</td>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">111</td>
			<td style="border: 1px solid black;">已经是回文数</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">12</td>
			<td style="border: 1px solid black;">1100</td>
			<td style="border: 1px solid black;">15</td>
			<td style="border: 1px solid black;">1111</td>
			<td style="border: 1px solid black;">加 3</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [1, 0, 3]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5000</code></li>
	<li><code>1 &lt;= nums[i] &lt;=<sup> </sup>5000</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 二分查找

> **思考**
>
> $\textit{nums}[i]\le 5000$，加一减一后的目标二进制回文不会太远。预处理 $2^{14}$ 以内的全部二进制回文，对每个 $x$ 二分最近的两个回文，取绝对差的较小者。

我们注意到，题目中给定的数字范围仅为 $[1, 5000]$，因此，我们直接预处理 $[0, 2^{14})$ 范围内的所有二进制回文数，并将其存储在一个数组中，记为 $p$。

接下来，对于每个数字 $x$，我们使用二分查找在数组 $p$ 中找到第一个大于等于 $x$ 的回文数 $p[i]$，以及第一个小于 $x$ 的回文数 $p[i - 1]$。然后，我们计算将 $x$ 转换为这两个回文数所需的操作次数，并取其中的最小值作为答案。

时间复杂度 $O(n \log M)$，空间复杂度 $O(M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是预处理的二进制回文数的数量。

## Solution Explanation (English)

### Solution 1: Preprocessing + Binary Search

> **Thinking**
>
> $\textit{nums}[i]\le 5000$, so the nearest binary palindrome stays in a modest range. We precompute every binary palindrome below $2^{14}$ and, for each $x$, binary-search the two neighbors and take the smaller absolute difference.

We observe that the range of numbers given in the problem is only $[1, 5000]$. Therefore, we directly preprocess all binary palindromic numbers in the range $[0, 2^{14})$ and store them in an array, denoted as $p$.

Next, for each number $x$, we use binary search to find the first palindromic number greater than or equal to $x$ in the array $p$, denoted as $p[i]$, as well as the first palindromic number less than $x$, denoted as $p[i - 1]$. Then, we calculate the number of operations required to convert $x$ to these two palindromic numbers and take the minimum value as the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the number of preprocessed binary palindromic numbers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["预处理 [0, 2^14) 内全部二进制回文数存入有序表 p"]
    A --> B{"遍历目标数字 x?"}
    B -->|"是"| C["在 p 中二分查找首个 ≥ x 的位置 idx"]
    C --> D["取与 p[idx] 及 p[idx-1] 绝对差的较小者"]
    D --> B
    B -->|"否"| Z(["返回各数字的最少操作数列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3766 Minimum Operations to Make Binary Palindrome.js](./3766%20Minimum%20Operations%20to%20Make%20Binary%20Palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-binary-palindrome/description/
 */

const p = (()=>{
    const res = [];
    const N = 1 << 14;
    for(let i = 0; i < N; i++){
        const s = i.toString(2);
        if (s === s.split('').reverse().join('')) {
            res.push(i);
        }
    }
    return res;
})();
/**
 * @param {number[]} nums
 * @return {number[]}
 */
function minOperations(nums) {
    const ans = Array(nums.length).fill(Number.MAX_SAFE_INTEGER);
    for(let k = 0; k < nums.length; k++){
        const x = nums[k];
        const i = _sortedIndex(p, x);
        if (i < p.length) {
            ans[k] = p[i] - x;
        }
        if (i >= 1) {
            ans[k] = Math.min(ans[k], x - p[i - 1]);
        }
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
```

### Go

> 源码：[3766 Minimum Operations to Make Binary Palindrome.go](./3766%20Minimum%20Operations%20to%20Make%20Binary%20Palindrome.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-binary-palindrome/description/

var p []int

func init() {
	N := 1 << 14
	for i := 0; i < N; i++ {
		s := strconv.FormatInt(int64(i), 2)
		if isPalindrome(s) {
			p = append(p, i)
		}
	}
}

func isPalindrome(s string) bool {
	runes := []rune(s)
	for i := 0; i < len(runes)/2; i++ {
		if runes[i] != runes[len(runes)-1-i] {
			return false
		}
	}
	return true
}

func minOperations(nums []int) []int {
	ans := make([]int, len(nums))
	for k, x := range nums {
		i := sort.SearchInts(p, x)
		t := math.MaxInt32
		if i < len(p) {
			t = p[i] - x
		}
		if i >= 1 {
			t = min(t, x-p[i-1])
		}
		ans[k] = t
	}
	return ans
}
```

### Rust

> 源码：[3766 Minimum Operations to Make Binary Palindrome.rs](./3766%20Minimum%20Operations%20to%20Make%20Binary%20Palindrome.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-binary-palindrome/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> Vec<i32> {
        use std::sync::OnceLock;
        static PALS: OnceLock<Vec<i32>> = OnceLock::new();
        let pals = PALS.get_or_init(|| {
            let mut p = Vec::new();
            for i in 0i32..(1 << 14) {
                if i == 0 {
                    p.push(0);
                    continue;
                }
                let bits = 32 - i.leading_zeros();
                let rev = (i as u32).reverse_bits() >> (32 - bits);
                if rev == i as u32 {
                    p.push(i);
                }
            }
            p
        });

        nums.into_iter()
            .map(|x| {
                let i = pals.partition_point(|&v| v < x);
                let mut best = i32::MAX;
                if i < pals.len() {
                    best = best.min(pals[i] - x);
                }
                if i >= 1 {
                    best = best.min(x - pals[i - 1]);
                }
                best
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3766](https://leetcode.cn/problems/minimum-operations-to-make-binary-palindrome/description/) · [LeetCode #3766](https://leetcode.com/problems/minimum-operations-to-make-binary-palindrome/description/)。
