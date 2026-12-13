# [2584. 分割数组使乘积互质 (Split the Array to Make Coprime Products)](https://leetcode.cn/problems/split-the-array-to-make-coprime-products/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`数论`、`质因数分解`
>
> [力扣中文题面](https://leetcode.cn/problems/split-the-array-to-make-coprime-products/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-the-array-to-make-coprime-products/description/) | 源码：[JavaScript](./2584%20Split%20the%20Array%20to%20Make%20Coprime%20Products.js) · [Go](./2584%20Split%20the%20Array%20to%20Make%20Coprime%20Products.go) · [Rust](./2584%20Split%20the%20Array%20to%20Make%20Coprime%20Products.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> ，下标从 <strong>0</strong> 开始。</p>

<p>如果在下标 <code>i</code> 处 <strong>分割</strong> 数组，其中 <code>0 &lt;= i &lt;= n - 2</code> ，使前 <code>i + 1</code> 个元素的乘积和剩余元素的乘积互质，则认为该分割 <strong>有效</strong> 。</p>

<ul>
	<li>例如，如果 <code>nums = [2, 3, 3]</code> ，那么在下标 <code>i = 0</code> 处的分割有效，因为 <code>2</code> 和 <code>9</code> 互质，而在下标 <code>i = 1</code> 处的分割无效，因为 <code>6</code> 和 <code>3</code> 不互质。在下标 <code>i = 2</code> 处的分割也无效，因为 <code>i == n - 1</code> 。</li>
</ul>

<p>返回可以有效分割数组的最小下标 <code>i</code> ，如果不存在有效分割，则返回 <code>-1</code> 。</p>

<p>当且仅当 <code>gcd(val1, val2) == 1</code> 成立时，<code>val1</code> 和 <code>val2</code> 这两个值才是互质的，其中 <code>gcd(val1, val2)</code> 表示 <code>val1</code> 和 <code>val2</code> 的最大公约数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/second.png" style="width: 450px; height: 211px;" /></p>

<pre>
<strong>输入：</strong>nums = [4,7,8,15,3,5]
<strong>输出：</strong>2
<strong>解释：</strong>上表展示了每个下标 i 处的前 i + 1 个元素的乘积、剩余元素的乘积和它们的最大公约数的值。
唯一一个有效分割位于下标 2 。</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/capture.png" style="width: 450px; height: 215px;" /></p>

<pre>
<strong>输入：</strong>nums = [4,7,15,8,3,5]
<strong>输出：</strong>-1
<strong>解释：</strong>上表展示了每个下标 i 处的前 i + 1 个元素的乘积、剩余元素的乘积和它们的最大公约数的值。
不存在有效分割。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：质因数分解

> **思考**
>
> 找最小下标 $i$，使前缀乘积与后缀乘积互质。直接算乘积会溢出，互质等价于两侧没有公共质因子。
>
> 每个质因子第一次出现的位置必须与它最后一次出现的位置落在切点同侧。记录每个因子首次下标，并把该下标的“必须覆盖到”更新为最后出现位置。从左扫描这些覆盖右端，若在到达某下标前覆盖已经结束，该处即可切开。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Find the leftmost $i$ such that the prefix product is coprime to the suffix product. The products overflow; coprimality means the two sides share no prime.
>
> The first and last occurrences of each prime must lie on the same side of the cut. Record the first index of every prime and extend that index's cover to the last occurrence. Scan these covers: if the running right end ends before index $i$, $i-1$ is a valid split.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化下标右界 last[i]=i 与质因子首见表 first"]
    A --> B["对每个元素 nums[i] 执行质因数分解"]
    B --> C["记录首次下标 f=first[p] 并更新 last[f] = i"]
    C --> D["从左扫过区间并维护当前最大覆盖右界 mx"]
    D --> E{"当前位置 i 超过此前最大右界 mx?"}
    E -->|"是"| Z1(["前后缀乘积互质，返回最小切分点 mx"])
    E -->|"否"| F["更新 mx = max(mx, last[i]) 并继续前进"]
    F --> D
    D --> Z2(["整段重叠无法互质切分，返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2584 Split the Array to Make Coprime Products.js](./2584%20Split%20the%20Array%20to%20Make%20Coprime%20Products.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-the-array-to-make-coprime-products/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findValidSplit = function(nums) {
  const n = nums.length;
  const first = new Map();
  const last = new Int32Array(n);
  for (let i = 0; i < n; i++) last[i] = i;

  for (let i = 0; i < n; i++) {
    let x = nums[i];
    for (let j = 2; j * j <= x; j++) {
      if (x % j === 0) {
        const f = first.get(j);
        if (f !== undefined) {
          last[f] = i;
        } else {
          first.set(j, i);
        }
        while (x % j === 0) x /= j;
      }
    }
    if (x > 1) {
      const f = first.get(x);
      if (f !== undefined) {
        last[f] = i;
      } else {
        first.set(x, i);
      }
    }
  }

  let mx = last[0];
  for (let i = 0; i < n; i++) {
    if (mx < i) return mx;
    if (last[i] > mx) mx = last[i];
  }
  return -1;
};
```

### Go

> 源码：[2584 Split the Array to Make Coprime Products.go](./2584%20Split%20the%20Array%20to%20Make%20Coprime%20Products.go)

```go
// @desc see:https://leetcode.com/problems/split-the-array-to-make-coprime-products/description/

func findValidSplit(nums []int) int {
	first := map[int]int{}
	n := len(nums)
	last := make([]int, n)
	for i := range last {
		last[i] = i
	}
	for i, x := range nums {
		for j := 2; j <= x/j; j++ {
			if x%j == 0 {
				if k, ok := first[j]; ok {
					last[k] = i
				} else {
					first[j] = i
				}
				for x%j == 0 {
					x /= j
				}
			}
		}
		if x > 1 {
			if k, ok := first[x]; ok {
				last[k] = i
			} else {
				first[x] = i
			}
		}
	}
	mx := last[0]
	for i, x := range last {
		if mx < i {
			return mx
		}
		mx = max(mx, x)
	}
	return -1
}
```

### Rust

> 源码：[2584 Split the Array to Make Coprime Products.rs](./2584%20Split%20the%20Array%20to%20Make%20Coprime%20Products.rs)

```rust
// @desc see:https://leetcode.com/problems/split-the-array-to-make-coprime-products/description/

impl Solution {
    pub fn find_valid_split(nums: Vec<i32>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2584](https://leetcode.cn/problems/split-the-array-to-make-coprime-products/description/) · [LeetCode #2584](https://leetcode.com/problems/split-the-array-to-make-coprime-products/description/)。
