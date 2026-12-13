# [3752. 字典序最小和为目标值且绝对值是排列的数组 (Lexicographically Smallest Negated Permutation that Sums to Target)](https://leetcode.cn/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/description/) | 源码：[JavaScript](./3752%20Lexicographically%20Smallest%20Negated%20Permutation%20that%20Sums%20to%20Target.js) · [Go](./3752%20Lexicographically%20Smallest%20Negated%20Permutation%20that%20Sums%20to%20Target.go) · [Rust](./3752%20Lexicographically%20Smallest%20Negated%20Permutation%20that%20Sums%20to%20Target.rs)

## 题目描述

<p>给你一个正整数 <code>n</code> 和一个整数 <code>target</code>。</p>

<p>请返回一个大小为 <code>n</code> 的 <strong>字典序最小</strong> 的整数数组，并满足：</p>

<ul>
	<li>其元素 <strong>和</strong> 等于 <code>target</code>。</li>
	<li>其元素的 <strong>绝对值</strong> 组成一个大小为 <code>n</code> 的 <strong>排列</strong>。</li>
</ul>

<p>如果不存在这样的数组，则返回一个空数组。</p>

<p>如果数组 <code>a</code> 和 <code>b</code> 在第一个不同的位置上，数组 <code>a</code> 的元素小于 <code>b</code> 的对应元素，则认为数组 <code>a</code> <strong>字典序小于</strong> 数组 <code>b</code>。</p>

<p>大小为 <code>n</code> 的 <strong>排列</strong> 是对整数 <code>1, 2, ..., n</code> 的重新排列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, target = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">[-3,1,2]</span></p>

<p><strong>解释：</strong></p>

<p>和为 0 且绝对值组成大小为 3 的排列的数组有：</p>

<ul>
	<li><code>[-3, 1, 2]</code></li>
	<li><code>[-3, 2, 1]</code></li>
	<li><code>[-2, -1, 3]</code></li>
	<li><code>[-2, 3, -1]</code></li>
	<li><code>[-1, -2, 3]</code></li>
	<li><code>[-1, 3, -2]</code></li>
	<li><code>[1, -3, 2]</code></li>
	<li><code>[1, 2, -3]</code></li>
	<li><code>[2, -3, 1]</code></li>
	<li><code>[2, 1, -3]</code></li>
	<li><code>[3, -2, -1]</code></li>
	<li><code>[3, -1, -2]</code></li>
</ul>

<p>字典序最小的是 <code>[-3, 1, 2]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1, target = 10000000000</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<p>不存在和为 <span class="example-io">10000000000 且绝对值组成大小为 1 的排列的数组。因此，答案是 <code>[]</code>。</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>10</sup> &lt;= target &lt;= 10<sup>10</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 绝对值必须是 $1\ldots n$ 的排列，和为 $\textit{target}$。全体取正时和为 $S=n(n+1)/2$，把 $x$ 改成 $-x$ 会使总和减少 $2x$，故需 $S-\textit{target}$ 为非负偶数。从大到小尽量翻转，可使剩下的正数靠前，从而字典序最小。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The absolute values must be a permutation of $1\ldots n$ summing to $\textit{target}$. The all-positive sum is $S=n(n+1)/2$; negating $x$ decreases the sum by $2x$, so $S-\textit{target}$ must be a nonnegative even number. Negating from large to small leaves the smallest positives in front and yields the lexicographically smallest array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 target"]) --> A["算全正总和 total = n*(n+1)/2"]
    A --> B{"abs(target) 大于 total 或差为奇数?"}
    B -->|"是"| C(["无解，返回空数组"])
    B -->|"否"| D{"从大到小枚举 i = n..1?"}
    D -->|"是"| E{"翻为负号后剩余和仍能补足 target?"}
    E -->|"是"| F["左端填 -i 以减小字典序，target += i"]
    F --> D
    E -->|"否"| G["右端填 +i，target -= i"]
    G --> D
    D -->|"否"| Z(["返回构造的排列数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3752 Lexicographically Smallest Negated Permutation that Sums to Target.js](./3752%20Lexicographically%20Smallest%20Negated%20Permutation%20that%20Sums%20to%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/description/
 */

/**
 * @param {number} n
 * @param {number} target
 * @return {number[]}
 */
var lexSmallestNegatedPerm = function(n, target) {
    const total = (n * (n + 1)) / 2;
    if (Math.abs(target) > total || (target - total) % 2 !== 0) return [];

    const res = new Array(n);
    let left = 0, right = n - 1;
    for (let i = n; i >= 1; i--) {
        if (target + i <= ((i - 1) * i) / 2) {
            target += i;
            res[left++] = -i;
        } else {
            target -= i;
            res[right--] = i;
        }
    }
    return res;
};
```

### Go

> 源码：[3752 Lexicographically Smallest Negated Permutation that Sums to Target.go](./3752%20Lexicographically%20Smallest%20Negated%20Permutation%20that%20Sums%20to%20Target.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/description/

func lexSmallestNegatedPerm(n int, target int64) []int {
	t := int(target)
	mx := n * (n + 1) / 2
	if t > mx || -t > mx || (mx-t)%2 != 0 {
		return nil
	}
	negS := (mx - t) / 2 // 取负号的元素（的绝对值）之和

	ans := make([]int, n)
	l, r := 0, n-1
	// 从 1,2,...,n 中选一些数，元素和等于 neg
	// 为了让取反后字典序尽量小，从大往小选
	for x := n; x > 0; x-- {
		if negS >= x {
			negS -= x
			ans[l] = -x
			l++
		} else {
			// 大的正数填在末尾
			ans[r] = x
			r--
		}
	}

	return ans
}
```

### Rust

> 源码：[3752 Lexicographically Smallest Negated Permutation that Sums to Target.rs](./3752%20Lexicographically%20Smallest%20Negated%20Permutation%20that%20Sums%20to%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/description/

impl Solution {
    pub fn lex_smallest_negated_perm(n: i32, target: i64) -> Vec<i32> {
        let n_i64 = n as i64;
        let mx = n_i64 * (n_i64 + 1) / 2;
        if target > mx || -target > mx || (mx - target) % 2 != 0 {
            return Vec::new();
        }
        let mut neg_s = (mx - target) / 2;
        let n_usize = n as usize;
        let mut ans = vec![0i32; n_usize];
        let (mut l, mut r) = (0usize, n_usize - 1);
        for x in (1..=n_i64).rev() {
            if neg_s >= x {
                neg_s -= x;
                ans[l] = -(x as i32);
                l += 1;
            } else {
                ans[r] = x as i32;
                r = r.saturating_sub(1);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3752](https://leetcode.cn/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/description/) · [LeetCode #3752](https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/description/)。
