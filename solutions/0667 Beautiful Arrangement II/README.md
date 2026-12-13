# [667. 优美的排列 II (Beautiful Arrangement II)](https://leetcode.cn/problems/beautiful-arrangement-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/beautiful-arrangement-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/beautiful-arrangement-ii/description/) | 源码：[JavaScript](./667%20Beautiful%20Arrangement%20II.js) · [Go](./667%20Beautiful%20Arrangement%20II.go) · [Rust](./667%20Beautiful%20Arrangement%20II.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>k</code> ，请你构造一个答案列表 <code>answer</code> ，该列表应当包含从 <code>1</code> 到 <code>n</code> 的 <code>n</code> 个不同正整数，并同时满足下述条件：</p>

<ul>
	<li>假设该列表是 <code>answer = [a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>, ... , a<sub>n</sub>]</code> ，那么列表 <code>[|a<sub>1</sub> - a<sub>2</sub>|, |a<sub>2</sub> - a<sub>3</sub>|, |a<sub>3</sub> - a<sub>4</sub>|, ... , |a<sub>n-1</sub> - a<sub>n</sub>|]</code> 中应该有且仅有 <code>k</code> 个不同整数。</li>
</ul>

<p>返回列表 <code>answer</code> 。如果存在多种答案，只需返回其中 <strong>任意一种</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, k = 1
<strong>输出：</strong>[1, 2, 3]
<strong>解释：</strong>[1, 2, 3] 包含 3 个范围在 1-3 的不同整数，并且 [1, 1] 中有且仅有 1 个不同整数：1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3, k = 2
<strong>输出：</strong>[1, 3, 2]
<strong>解释：</strong>[1, 3, 2] 包含 3 个范围在 1-3 的不同整数，并且 [2, 1] 中有且仅有 2 个不同整数：1 和 2
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= k < n <= 10<sup>4</sup></code></li>
</ul>

<p> </p>

## 解题思路（中文）

### 方法一：构造

> **思考**
>
> $1..n$ 的排列要使相邻差恰好出现 $k$ 种。随机搜索不可靠。
>
> 前 $k$ 项按 $1,n,2,n-1,\ldots$ 交错，先产生 $k-1$ 个不同差；余下按 $k$ 的奇偶沿当前左端或右端单调填完，不再引入新差。

先按照 `1, n, 2, n-1, 3,...` 构造答案数据 `ans` 的前 $k$ 个数，共产生 $k-1$ 个不同的整数。然后根据 $k$ 的奇偶性确定从哪个数开始构造下一个数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A permutation of $1..n$ should use exactly $k$ distinct adjacent differences. Random search is unreliable.
>
> Zigzag $1,n,2,n-1,\ldots$ for the first $k$ entries to create $k-1$ differences; fill the rest monotonically from the remaining left or right end so no new difference appears.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列长度 n 与目标差值数 k"]) --> A["初始化左指针 l = 1, 右指针 r = n"]
    A --> B["前 k 位按位置奇偶交替填入 l++ 与 r--"]
    B --> C{"k 为偶数?"}
    C -->|"是"| D["剩余位置从当前 r 连续递减填至结束"]
    C -->|"否"| E["剩余位置从当前 l 连续递增填至结束"]
    D --> Z(["返回构造排列 ans"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[667 Beautiful Arrangement II.js](./667%20Beautiful%20Arrangement%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/beautiful-arrangement-ii/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
function constructArray(n, k) {
    let l = 1;
    let r = n;
    const ans = new Array(n);
    for(let i = 0; i < k; ++i){
        ans[i] = i % 2 == 0 ? l++ : r--;
    }
    for(let i = k; i < n; ++i){
        ans[i] = k % 2 == 0 ? r-- : l++;
    }
    return ans;
}
```

### Go

> 源码：[667 Beautiful Arrangement II.go](./667%20Beautiful%20Arrangement%20II.go)

```go
// @desc see:https://leetcode.com/problems/beautiful-arrangement-ii/description/

func constructArray(n int, k int) []int {
	l, r := 1, n
	ans := make([]int, n)
	for i := 0; i < k; i++ {
		if i%2 == 0 {
			ans[i] = l
			l++
		} else {
			ans[i] = r
			r--
		}
	}
	for i := k; i < n; i++ {
		if k%2 == 0 {
			ans[i] = r
			r--
		} else {
			ans[i] = l
			l++
		}
	}
	return ans
}
```

### Rust

> 源码：[667 Beautiful Arrangement II.rs](./667%20Beautiful%20Arrangement%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/beautiful-arrangement-ii/description/

impl Solution {
    pub fn construct_array(n: i32, k: i32) -> Vec<i32> {
        let mut result = vec![0; n as _];
        let (left, right) = result.split_at_mut((n - k) as _);
        let mut x = 1;

        for target in left {
            *target = x;
            x += 1;
        }

        for target in right.iter_mut().skip(1).step_by(2) {
            *target = x;
            x += 1;
        }

        x = n;

        for target in right.iter_mut().step_by(2) {
            *target = x;
            x -= 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #667](https://leetcode.cn/problems/beautiful-arrangement-ii/description/) · [LeetCode #667](https://leetcode.com/problems/beautiful-arrangement-ii/description/)。
