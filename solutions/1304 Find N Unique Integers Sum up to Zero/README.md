# [1304. 和为零的 N 个不同整数 (Find N Unique Integers Sum up to Zero)](https://leetcode.cn/problems/find-n-unique-integers-sum-up-to-zero/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-n-unique-integers-sum-up-to-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/description/) | 源码：[JavaScript](./1304%20Find%20N%20Unique%20Integers%20Sum%20up%20to%20Zero.js) · [Go](./1304%20Find%20N%20Unique%20Integers%20Sum%20up%20to%20Zero.go) · [Rust](./1304%20Find%20N%20Unique%20Integers%20Sum%20up%20to%20Zero.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>，请你返回 <strong>任意&nbsp;</strong>一个由 <code>n</code>&nbsp;个 <strong>各不相同&nbsp;</strong>的整数组成的数组，并且这 <code>n</code> 个数相加和为 <code>0</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 5
<strong>输出：</strong>[-7,-1,1,3,4]
<strong>解释：</strong>这些数组也是正确的 [-5,-1,1,2,3]，[-3,-1,2,-2,4]。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 3
<strong>输出：</strong>[-1,0,1]
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 1
<strong>输出：</strong>[0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：构造

> **思考**
>
> 需要 $n$ 个互不相同且和为 $0$ 的整数。随机选取后再调整容易破坏互异性。互为相反数的一对已经和为 $0$，因此放入 $1,-1,\ldots,k,-k$。若 $n$ 为奇数，再补一个 $0$，和与互异性同时成立。

我们可以从 $1$ 开始，依次将正数和负数交替放入结果数组中，一共循环 $\frac{n}{2}$ 次，如果 $n$ 为奇数，则最后再将 $0$ 放入结果数组中。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为给定的整数。

## Solution Explanation (English)

### Solution 1: Construction

> **Thinking**
>
> We need $n$ distinct integers that sum to $0$. Picking numbers at random and then adjusting them easily breaks uniqueness. A pair of opposite numbers already sums to $0$, so we emit $1,-1,\ldots,k,-k$. When $n$ is odd we append $0$, which preserves both the sum and distinctness.

We can start from $1$ and alternately add positive and negative numbers to the result array. We repeat this process $\frac{n}{2}$ times. If $n$ is odd, we add $0$ to the result array at the end.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["初始化长为 n 的全零数组 ans"]
    A --> B["循环 i 从 1 到 floor(n/2)"]
    B --> C["成对写入 +i 与 -i"]
    C --> D["若 n 为奇数则末位自然保留 0"]
    D --> Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1304 Find N Unique Integers Sum up to Zero.js](./1304%20Find%20N%20Unique%20Integers%20Sum%20up%20to%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
function sumZero(n) {
    const ans = Array(n).fill(0);
    for(let i = 1, j = 0; i <= n / 2; ++i){
        ans[j++] = i;
        ans[j++] = -i;
    }
    return ans;
}
```

### Go

> 源码：[1304 Find N Unique Integers Sum up to Zero.go](./1304%20Find%20N%20Unique%20Integers%20Sum%20up%20to%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/description/

func sumZero(n int) []int {
	ans := make([]int, n)
	for i, j := 1, 0; i <= n/2; i, j = i+1, j+1 {
		ans[j] = i
		j++
		ans[j] = -i
	}
	return ans
}
```

### Rust

> 源码：[1304 Find N Unique Integers Sum up to Zero.rs](./1304%20Find%20N%20Unique%20Integers%20Sum%20up%20to%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/description/

impl Solution {
    pub fn sum_zero(n: i32) -> Vec<i32> {
        let mut ans = vec![0; n as usize];
        let mut j = 0;
        for i in 1..=n / 2 {
            ans[j] = i;
            j += 1;
            ans[j] = -i;
            j += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1304](https://leetcode.cn/problems/find-n-unique-integers-sum-up-to-zero/description/) · [LeetCode #1304](https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/description/)。
