# [3470. 全排列 IV (Permutations IV)](https://leetcode.cn/problems/permutations-iv/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`组合数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/permutations-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/permutations-iv/description/) | 源码：[JavaScript](./3470%20Permutations%20IV.js) · [Go](./3470%20Permutations%20IV.go) · [Rust](./3470%20Permutations%20IV.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>n</code> 和 <code>k</code>，一个&nbsp;<strong>交替排列&nbsp;</strong>是前 <code>n</code> 个正整数的排列，且任意相邻 <strong>两个</strong>&nbsp;元素不都为奇数或都为偶数。</p>

<p>返回第&nbsp;<strong>k&nbsp;</strong>个&nbsp;<strong>交替排列&nbsp;</strong>，并按 <strong>字典序</strong> 排序。如果有效的&nbsp;<strong>交替排列&nbsp;</strong>少于 <code>k</code> 个，则返回一个空列表。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 4, k = 6</span></p>

<p><strong>输出：</strong><span class="example-io">[3,4,1,2]</span></p>

<p><strong>解释：</strong></p>

<p><code>[1, 2, 3, 4]</code> 的交替排列按字典序排序后为：</p>

<ol>
	<li><code>[1, 2, 3, 4]</code></li>
	<li><code>[1, 4, 3, 2]</code></li>
	<li><code>[2, 1, 4, 3]</code></li>
	<li><code>[2, 3, 4, 1]</code></li>
	<li><code>[3, 2, 1, 4]</code></li>
	<li><code>[3, 4, 1, 2]</code> ← 第 6 个排列</li>
	<li><code>[4, 1, 2, 3]</code></li>
	<li><code>[4, 3, 2, 1]</code></li>
</ol>

<p>由于 <code>k = 6</code>，我们返回 <code>[3, 4, 1, 2]</code>。</p>
</div>

<p><strong class="example">示例 2</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3, k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">[3,2,1]</span></p>

<p><strong>解释：</strong></p>

<p><code>[1, 2, 3]</code> 的交替排列按字典序排序后为：</p>

<ol>
	<li><code>[1, 2, 3]</code></li>
	<li><code>[3, 2, 1]</code> ← 第 2 个排列</li>
</ol>

<p>由于 <code>k = 2</code>，我们返回 <code>[3, 2, 1]</code>。</p>
</div>

<p><strong class="example">示例 3</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 2, k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<p><code>[1, 2]</code> 的交替排列按字典序排序后为：</p>

<ol>
	<li><code>[1, 2]</code></li>
	<li><code>[2, 1]</code></li>
</ol>

<p>只有 2 个交替排列，但 <code>k = 3</code> 超出了范围。因此，我们返回一个空列表 <code>[]</code>。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 求第 $k$ 个相邻奇偶交替的 $1..n$ 排列。 $n$ 较大时不能先生成全部再取下标。
>
> 首位的奇偶一旦选定，其余位置的奇偶就固定，方案数可用阶乘与奇偶数个数相乘得到。
>
> 按位确定：枚举当前可放的数，用剩余交替排列数判断 $k$ 落在哪一支，减去该支数量后继续。构造出第 $k$ 个，不存在则返回空。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want the $k$-th permutation of $1..n$ with alternating parity. $n$ is too large to list them all.
>
> Once the first position's parity is fixed, the rest is determined, and the count is a product of factorials and the remaining odd/even cardinalities.
>
> Fill left to right: try each candidate, use the count of alternating suffixes to see whether $k$ falls there, subtract, and continue. Return empty if $k$ is too large.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与排名 k"]) --> A["预处理不同剩余长度的交替排列数 cnt"]
    A --> B["从左到右逐位确定排列元素"]
    B --> C["从小到大枚举未使用且奇偶合法的数字"]
    C --> D{"剩余分支排列数 小于 k?"}
    D -->|"是"| E["k 减去该分支数，继续尝试下一候选"]
    D -->|"否"| F["锁定当前数字并推进到下一位置"]
    E --> C
    F --> B
    B -->|"构造完成或无解"| Z(["返回第 k 个排列或空数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3470 Permutations IV.js](./3470%20Permutations%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/permutations-iv/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var permute = function(n, k) {
    let K = BigInt(k);
    const cnt = new Array(n);
    cnt[0] = 1n;
    for (let i = 0; i < n - 1; i++) {
        const v = cnt[i] * BigInt((i + 2) >> 1);
        cnt[i + 1] = v < K ? v : K;
    }
    const used = new Uint8Array(n);
    const result = [];
    for (let i = 0; i < n; i++) {
        const ways = cnt[n - 1 - i];
        const needParity = i === 0 ? 1 : ((result[i - 1] & 1) ^ 1);
        let picked = -1;
        for (let j = 0; j < n; j++) {
            if (used[j]) continue;
            if (!((i === 0 && n % 2 === 0) || (((j + 1) & 1) === needParity))) {
                continue;
            }
            if (K <= ways) {
                picked = j;
                break;
            }
            K -= ways;
        }
        if (picked === -1) return [];
        used[picked] = 1;
        result.push(picked + 1);
    }
    return result;
};
```

### Go

> 源码：[3470 Permutations IV.go](./3470%20Permutations%20IV.go)

```go
// @desc see:https://leetcode.com/problems/permutations-iv/description/

func permute(n int, k int64) []int {
	cnt := make([]int64, n)
	cnt[0] = 1
	for i := 0; i < n-1; i++ {
		mul := int64((i + 2) >> 1)
		if cnt[i] > k/mul {
			cnt[i+1] = k
		} else {
			cnt[i+1] = cnt[i] * mul
		}
	}

	used := make([]bool, n)
	result := make([]int, 0, n)
	for i := 0; i < n; i++ {
		ways := cnt[n-1-i]
		needParity := 1
		if i > 0 {
			needParity = (result[i-1] & 1) ^ 1
		}
		picked := -1
		for j := 0; j < n; j++ {
			if used[j] {
				continue
			}
			if !((i == 0 && n%2 == 0) || (((j + 1) & 1) == needParity)) {
				continue
			}
			if k <= ways {
				picked = j
				break
			}
			k -= ways
		}
		if picked == -1 {
			return []int{}
		}
		used[picked] = true
		result = append(result, picked+1)
	}
	return result
}
```

### Rust

> 源码：[3470 Permutations IV.rs](./3470%20Permutations%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/permutations-iv/description/

impl Solution {
    pub fn permute(n: i32, k: i64) -> Vec<i32> {
        let n = n as usize;
        let mut k_rem = k as i128;
        let mut cnt = vec![0i128; n];
        cnt[0] = 1;
        for i in 0..n - 1 {
            let v = cnt[i] * (((i + 2) >> 1) as i128);
            cnt[i + 1] = v.min(k_rem);
        }

        let mut used = vec![false; n];
        let mut result = Vec::with_capacity(n);
        for i in 0..n {
            let ways = cnt[n - 1 - i];
            let need_parity = if i == 0 { 1 } else { (result[i - 1] & 1) ^ 1 };
            let mut picked = None;
            for j in 0..n {
                if used[j] {
                    continue;
                }
                if !((i == 0 && n % 2 == 0) || ((((j + 1) as i32) & 1) == need_parity)) {
                    continue;
                }
                if k_rem <= ways {
                    picked = Some(j);
                    break;
                }
                k_rem -= ways;
            }
            match picked {
                Some(p) => {
                    used[p] = true;
                    result.push((p + 1) as i32);
                }
                None => return Vec::new(),
            }
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3470](https://leetcode.cn/problems/permutations-iv/description/) · [LeetCode #3470](https://leetcode.com/problems/permutations-iv/description/)。
