# [484. 寻找排列 (Find Permutation) 🔒](https://leetcode.cn/problems/find-permutation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-permutation/description/) | 源码：[JavaScript](./484%20Find%20Permutation.js) · [Go](./484%20Find%20Permutation.go) · [Rust](./484%20Find%20Permutation.rs)

## 题目描述

<p>由范围 <code>[1,n]</code> 内所有整数组成的 <code>n</code> 个整数的排列&nbsp;<code>perm</code>&nbsp;可以表示为长度为 <code>n - 1</code> 的字符串 <code>s</code> ，其中:</p>

<ul>
	<li>如果 <code>perm[i] &lt; perm[i + 1]</code> ，那么 <code>s[i] == 'I'</code></li>
	<li>如果&nbsp;<code>perm[i] &gt; perm[i + 1]</code>&nbsp;，那么 <code>s[i] == 'D'</code>&nbsp;。</li>
</ul>

<p>给定一个字符串 <code>s</code> ，重构字典序上最小的排列&nbsp;<code>perm</code>&nbsp;并返回它。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong> s = "I"
<strong>输出：</strong> [1,2]
<strong>解释：</strong> [1,2] 是唯一合法的可以生成秘密签名 "I" 的特定串，数字 1 和 2 构成递增关系。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong> s = "DI"
<strong>输出：</strong> [2,1,3]
<strong>解释：</strong> [2,1,3] 和 [3,1,2] 可以生成秘密签名 "DI"，
但是由于我们要找字典序最小的排列，因此你需要输出 [2,1,3]。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code>&nbsp;只会包含字符 <code>'D'</code> 和 <code>'I'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 由 $I/D$ 串构造最小的 $1..n+1$ 排列。字典序最小应尽量保持升序，只在必须下降的地方调整。
>
> 先写成 $1,2,\ldots,n+1$，再把每一段连续 $D$ 对应的区间翻转。 $I$ 处保持原相对顺序。
>
> 翻转一段 $D$ 恰好把该区间变成递减，且不增大未涉及的前缀，因此得到最小排列。

先初始化结果数组 `ans` 为 `[1, 2, 3, ..., n+1]`。

假定某个连续 `D` 子数组区间为 `[i, j)`，那么只要翻转 `ans[i: j + 1]` 即可。

因此，遍历字符串 `s`，找出所有的连续 `D` 子数组区间，将其翻转。

时间复杂度 $O(n)$。其中 $n$ 表示字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Build the lexicographically smallest permutation of $1..n+1$ matching an $I/D$ string. Smallest order wants an increasing sequence except where a descent is required.
>
> Start from $1,2,\ldots,n+1$ and reverse each segment that a run of $D$ covers. Positions with $I$ keep their relative order.
>
> Reversing a $D$-run makes that interval decreasing and does not enlarge an untouched prefix, so the permutation is the smallest one.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入模式串 s"]) --> A["初始化升序排列 result = [1..n+1]"]
    A --> B["遍历模式串 s"]
    B --> C{"当前字符是 'D'?"}
    C -->|"否"| B
    C -->|"是"| D["向右扫描找出连续 'D' 的区间 [start, end]"]
    D --> E["原地翻转 result[start..end] 区间使其递减"]
    E --> B
    B -->|"遍历完成"| Z(["返回字典序最小排列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[484 Find Permutation.js](./484%20Find%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-permutation/description/
 */

/**
 * @param {string} s
 * @return {number[]}
 */
var findPermutation = function(s) {
  const n = s.length + 1;
  const result = new Array(n).fill(0).map((_, i) => i + 1);

  for (let i = 0; i < s.length; i++) {
    if (s[i] === 'D') {
      let start = i;
      while (i < s.length && s[i] === 'D') {
        i++;
      }
      let end = i;
      while (start < end) {
        [result[start], result[end]] = [result[end], result[start]];
        start++;
        end--;
      }
      i--;
    }
  }

  return result;
};
```

### Go

> 源码：[484 Find Permutation.go](./484%20Find%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/find-permutation/description/

func findPermutation(s string) []int {
	n := len(s)
	ans := make([]int, n+1)
	for i := range ans {
		ans[i] = i + 1
	}
	i := 0
	for i < n {
		j := i
		for ; j < n && s[j] == 'D'; j++ {
		}
		reverse(ans, i, j)
		i = max(i+1, j)
	}
	return ans
}

func reverse(arr []int, i, j int) {
	for ; i < j; i, j = i+1, j-1 {
		arr[i], arr[j] = arr[j], arr[i]
	}
}
```

### Rust

> 源码：[484 Find Permutation.rs](./484%20Find%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/find-permutation/description/

impl Solution {
    pub fn find_permutation(s: String) -> Vec<i32> {
        let n = s.len();
        let mut res: Vec<i32> = (1..=(n + 1) as i32).collect();
        let s: Vec<char> = s.chars().collect();
        let mut l = 0;
        while l < n {
            if s[l] == 'D' {
                let mut r = l;
                while r < n && s[r] == 'D' {
                    r += 1;
                }
                res[l..=r].reverse();
                l = r;
            } else {
                l += 1;
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #484](https://leetcode.cn/problems/find-permutation/description/) · [LeetCode #484](https://leetcode.com/problems/find-permutation/description/)。
