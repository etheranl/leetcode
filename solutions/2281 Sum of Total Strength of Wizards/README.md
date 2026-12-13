# [2281. 巫师的总力量和 (Sum of Total Strength of Wizards)](https://leetcode.cn/problems/sum-of-total-strength-of-wizards/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`前缀和`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-total-strength-of-wizards/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-total-strength-of-wizards/description/) | 源码：[JavaScript](./2281%20Sum%20of%20Total%20Strength%20of%20Wizards.js) · [Go](./2281%20Sum%20of%20Total%20Strength%20of%20Wizards.go) · [Rust](./2281%20Sum%20of%20Total%20Strength%20of%20Wizards.rs)

## 题目描述

<p>作为国王的统治者，你有一支巫师军队听你指挥。</p>

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>strength</code>&nbsp;，其中&nbsp;<code>strength[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;位巫师的力量值。对于连续的一组巫师（也就是这些巫师的力量值是&nbsp;<code>strength</code>&nbsp;的&nbsp;<strong>子数组</strong>），<strong>总力量</strong>&nbsp;定义为以下两个值的&nbsp;<strong>乘积</strong>&nbsp;：</p>

<ul>
	<li>巫师中 <strong>最弱</strong>&nbsp;的能力值。</li>
	<li>组中所有巫师的个人力量值 <strong>之和</strong>&nbsp;。</li>
</ul>

<p>请你返回 <strong>所有</strong>&nbsp;巫师组的 <strong>总</strong>&nbsp;力量之和。由于答案可能很大，请将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p><strong>子数组</strong>&nbsp;是一个数组里 <strong>非空</strong>&nbsp;连续子序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>strength = [1,3,1,2]
<b>输出：</b>44
<b>解释：</b>以下是所有连续巫师组：
- [<em><strong>1</strong></em>,3,1,2] 中 [1] ，总力量值为 min([1]) * sum([1]) = 1 * 1 = 1
- [1,<em><strong>3</strong></em>,1,2] 中 [3] ，总力量值为 min([3]) * sum([3]) = 3 * 3 = 9
- [1,3,<em><strong>1</strong></em>,2] 中 [1] ，总力量值为 min([1]) * sum([1]) = 1 * 1 = 1
- [1,3,1,<em><strong>2</strong></em>] 中 [2] ，总力量值为 min([2]) * sum([2]) = 2 * 2 = 4
- [<em><strong>1,3</strong></em>,1,2] 中 [1,3] ，总力量值为 min([1,3]) * sum([1,3]) = 1 * 4 = 4
- [1,<em><strong>3,1</strong></em>,2] 中 [3,1] ，总力量值为 min([3,1]) * sum([3,1]) = 1 * 4 = 4
- [1,3,<em><strong>1,2</strong></em>] 中 [1,2] ，总力量值为 min([1,2]) * sum([1,2]) = 1 * 3 = 3
- [<em><strong>1,3,1</strong></em>,2] 中 [1,3,1] ，总力量值为 min([1,3,1]) * sum([1,3,1]) = 1 * 5 = 5
- [1,<em><strong>3,1,2</strong></em>] 中 [3,1,2] ，总力量值为 min([3,1,2]) * sum([3,1,2]) = 1 * 6 = 6
- [<em><strong>1,3,1,2</strong></em>] 中 [1,3,1,2] ，总力量值为 min([1,3,1,2]) * sum([1,3,1,2]) = 1 * 7 = 7
所有力量值之和为 1 + 9 + 1 + 4 + 4 + 4 + 3 + 5 + 6 + 7 = 44 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>strength = [5,4,6]
<b>输出：</b>213
<b>解释：</b>以下是所有连续巫师组：
- [<em><strong>5</strong></em>,4,6] 中 [5] ，总力量值为 min([5]) * sum([5]) = 5 * 5 = 25
- [5,<em><strong>4</strong></em>,6] 中 [4] ，总力量值为 min([4]) * sum([4]) = 4 * 4 = 16
- [5,4,<em><strong>6</strong></em>] 中 [6] ，总力量值为 min([6]) * sum([6]) = 6 * 6 = 36
- [<em><strong>5,4</strong></em>,6] 中 [5,4] ，总力量值为 min([5,4]) * sum([5,4]) = 4 * 9 = 36
- [5,<em><strong>4,6</strong></em>] 中 [4,6] ，总力量值为 min([4,6]) * sum([4,6]) = 4 * 10 = 40
- [<em><strong>5,4,6</strong></em>] 中 [5,4,6] ，总力量值为 min([5,4,6]) * sum([5,4,6]) = 4 * 15 = 60
所有力量值之和为 25 + 16 + 36 + 36 + 40 + 60 = 213 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= strength.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= strength[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈 + 前缀和

> **思考**
>
> 子数组强度是「最小值乘上子数组和」，要求和。 $n \le 10^5$，枚举子数组不可行。把贡献按最小值位置拆开：对每个 $i$，找到它作为严格最小（左侧大于等于、右侧严格大于）的管辖区间 $[l,r]$，再乘上这些子数组的和的总和。
>
> 单调栈求出 $\textit{left}[i]$、 $\textit{right}[i]$。子数组和的区间求和可用前缀和的前缀和 $ss$ 在常数时间算：右侧各段和乘左段个数，减去左侧各段和乘右段个数。最后乘 $\textit{strength}[i]$ 累加取模。

相似题目：

- [907. 子数组的最小值之和](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0907.Sum%20of%20Subarray%20Minimums/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subarray's strength is its minimum times its sum; we want the total. $n \le 10^5$ forbids enumerating subarrays. Charge each index $i$ as the minimum on the range where it is the leftmost minimum: $[\textit{left}[i]+1, \textit{right}[i]-1]$.
>
> Monotonic stacks give those bounds. The sum of subarray sums over that rectangle is a combination of prefix-of-prefix sums $ss$, computed in constant time, then multiplied by $\textit{strength}[i]$ modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入巫师力量 strength"]) --> A["单调栈求各点作最小值的左右管辖界 L, R"]
    A --> B["预处理前缀和 s 及前缀和的前缀和 ss"]
    B --> C["枚举中心下标 i ∈ [0, n-1]"]
    C --> D["用 ss 常数算过 i 全部子数组元素总和"]
    D --> E["乘以 strength[i] 累加并取模"]
    E --> C
    C -->|"枚举结束"| Z(["返回总力量和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2281 Sum of Total Strength of Wizards.js](./2281%20Sum%20of%20Total%20Strength%20of%20Wizards.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-total-strength-of-wizards/description/
 */

/**
 * @param {number[]} strength
 * @return {number}
 */
var totalStrength = function(strength) {
  const n = strength.length;
  const mod = BigInt(1e9 + 7);
  const left = new Array(n).fill(-1);
  const right = new Array(n).fill(n);

  const stack = [];

  for (let i = 0; i < n; ++i) {
    while (stack.length > 0 && strength[stack[stack.length - 1]] >= strength[i]) {
      stack.pop();
    }
    if (stack.length > 0) {
      left[i] = stack[stack.length - 1];
    }
    stack.push(i);
  }

  stack.length = 0;

  for (let i = n - 1; i >= 0; --i) {
    while (stack.length > 0 && strength[stack[stack.length - 1]] > strength[i]) {
      stack.pop();
    }
    if (stack.length > 0) {
      right[i] = stack[stack.length - 1];
    }
    stack.push(i);
  }

  const prefixSum = new Array(n + 1).fill(0n);
  for (let i = 0; i < n; ++i) {
    prefixSum[i + 1] = (prefixSum[i] + BigInt(strength[i])) % mod;
  }

  const prefixSumOfPrefixSum = new Array(n + 2).fill(0n);
  for (let i = 0; i < n + 1; ++i) {
    prefixSumOfPrefixSum[i + 1] = (prefixSumOfPrefixSum[i] + prefixSum[i]) % mod;
  }

  let result = 0n;
  for (let i = 0; i < n; ++i) {
    const value = BigInt(strength[i]);
    const l = left[i] + 1;
    const r = right[i] - 1;
    const leftSum = (prefixSumOfPrefixSum[i + 1] - prefixSumOfPrefixSum[l] + mod) % mod;
    const rightSum = (prefixSumOfPrefixSum[r + 2] - prefixSumOfPrefixSum[i + 1] + mod) % mod;
    const leftCount = BigInt(i - l + 1);
    const rightCount = BigInt(r - i + 1);
    const leftPart = (rightSum * leftCount) % mod;
    const rightPart = (leftSum * rightCount) % mod;
    const contribution = (value * ((leftPart - rightPart + mod) % mod)) % mod;

    result = (result + contribution) % mod;
  }

  return Number(result);
};
```

### Go

> 源码：[2281 Sum of Total Strength of Wizards.go](./2281%20Sum%20of%20Total%20Strength%20of%20Wizards.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-total-strength-of-wizards/description/

func totalStrength(strength []int) int {
	n := len(strength)
	left := make([]int, n)
	right := make([]int, n)
	for i := range left {
		left[i] = -1
		right[i] = n
	}
	stk := []int{}
	for i, v := range strength {
		for len(stk) > 0 && strength[stk[len(stk)-1]] >= v {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			left[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	stk = []int{}
	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 && strength[stk[len(stk)-1]] > strength[i] {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			right[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	mod := int(1e9) + 7
	s := make([]int, n+1)
	for i, v := range strength {
		s[i+1] = (s[i] + v) % mod
	}
	ss := make([]int, n+2)
	for i, v := range s {
		ss[i+1] = (ss[i] + v) % mod
	}
	ans := 0
	for i, v := range strength {
		l, r := left[i]+1, right[i]-1
		a := (ss[r+2] - ss[i+1]) * (i - l + 1)
		b := (ss[i+1] - ss[l]) * (r - i + 1)
		ans = (ans + v*((a-b)%mod)) % mod
	}
	return (ans + mod) % mod
}
```

### Rust

> 源码：[2281 Sum of Total Strength of Wizards.rs](./2281%20Sum%20of%20Total%20Strength%20of%20Wizards.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-total-strength-of-wizards/description/

impl Solution {
    pub fn total_strength(strength: Vec<i32>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2281](https://leetcode.cn/problems/sum-of-total-strength-of-wizards/description/) · [LeetCode #2281](https://leetcode.com/problems/sum-of-total-strength-of-wizards/description/)。
