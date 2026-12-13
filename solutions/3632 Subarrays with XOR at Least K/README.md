# [3632. 异或至少为 K 的子数组数目 (Subarrays with XOR at Least K) 🔒](https://leetcode.cn/problems/subarrays-with-xor-at-least-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`字典树`、`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/subarrays-with-xor-at-least-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subarrays-with-xor-at-least-k/description/) | 源码：[JavaScript](./3632%20Subarrays%20with%20XOR%20at%20Least%20K.js) · [Go](./3632%20Subarrays%20with%20XOR%20at%20Least%20K.go) · [Rust](./3632%20Subarrays%20with%20XOR%20at%20Least%20K.rs)

## 题目描述

<p>给你一个长度为 <code data-end="128" data-start="125">n</code> 的正整数数组 <code data-end="114" data-start="109">nums</code> 和一个非负整数 <code data-end="159" data-start="156">k</code>。</p>

<p>返回所有元素按位异或结果&nbsp;<strong>大于&nbsp;</strong>或&nbsp;<strong>等于</strong> <code data-end="268" data-start="265">k</code> 的&nbsp;<strong>连续子数组&nbsp;</strong>的数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [3,1,2,3], k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<p>满足 <code>XOR &gt;= 2</code> 的子数组包括：下标&nbsp;0 处的 <code>[3]</code>，下标&nbsp;0 - 1 处的 <code>[3, 1]</code>，下标&nbsp;0 - 3 处的 <code>[3, 1, 2, 3]</code>，下标&nbsp;1 - 2 处的 <code>[1, 2]</code>，下标&nbsp;2 处的 <code>[2]</code>，以及下标&nbsp;3 处的 <code>[3]</code>；总共有 6 个。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [0,0,0], k = 0</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<p>每个连续子数组的 <code>XOR = 0</code>，满足 <code>k = 0</code>。总共有 6 个这样的子数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li data-end="49" data-start="21"><code data-end="47" data-start="21">1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li data-end="76" data-start="52"><code data-end="74" data-start="52">0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li data-end="97" data-start="79"><code data-end="95" data-start="79">0 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子数组异或等于前缀异或之差。若对每个右端点扫描左端点， $n$ 较大时不可行。需要统计有多少前缀 $p$ 满足 $p\oplus \textit{pre}[r]\ge k$。
>
> 二进制位从高到低看， $x\oplus y\ge k$ 可由字典树判定：在已插入的前缀上，按 $k$ 的位决定哪些分支全部计入、哪些继续往下。
>
> 从左到右插入前缀异或，每步先在 01-Trie 中查询与当前前缀异或至少为 $k$ 的个数，再插入当前前缀。每位独立决策使查询为 $O(\log A)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subarray XOR is a difference of prefix XORs. Scanning every left end for each right end is too slow. We need how many prefixes $p$ satisfy $p\oplus \textit{pre}[r]\ge k$.
>
> Bit by bit, $x\oplus y\ge k$ is decided on a binary trie: some branches are counted in full, others are descended, according to the bits of $k$.
>
> Insert prefix XORs left to right. Before each insertion, query the 01-trie for the number of stored prefixes whose XOR with the current value is at least $k$. Each query is $O(\log A)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与阈值 k"]) --> A["初始化 01-Trie 插入前缀异或 0"]
    A --> B["扫描元素维护当前前缀异或 pre"]
    B --> C["按二进制位从高到低在 Trie 中查询异或 ≥ k 的个数"]
    C --> D["若 k 当前位为 0 则累加异或为 1 分支的子树计数"]
    D --> E["沿与 k 匹配路径继续向下并将结果累加到 ans"]
    E --> F["将当前 pre 插入 01-Trie 后处理下一元素"]
    F --> Z(["返回子数组总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3632 Subarrays with XOR at Least K.js](./3632%20Subarrays%20with%20XOR%20at%20Least%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subarrays-with-xor-at-least-k/description/
 */

var countXorSubarrays = function(nums, k) {
  const n = nums.length;
  let mx = k > 1 ? k : 1;
  for (let i = 0; i < n; i++) {
    if (nums[i] > mx) mx = nums[i];
  }
  const bitLen = 32 - Math.clz32(mx);
  const maxNodes = 1 + (n + 1) * bitLen;
  const left = new Int32Array(maxNodes);
  const right = new Int32Array(maxNodes);
  const cnt = new Int32Array(maxNodes);
  let nodeCount = 1;

  const add = (num) => {
    let curr = 0;
    for (let i = bitLen - 1; i >= 0; i--) {
      if (((num >> i) & 1) === 0) {
        if (left[curr] === 0) left[curr] = nodeCount++;
        curr = left[curr];
      } else {
        if (right[curr] === 0) right[curr] = nodeCount++;
        curr = right[curr];
      }
      cnt[curr]++;
    }
  };

  const query = (prefix) => {
    let res = 0;
    let curr = 0;
    let reachedEnd = true;
    for (let i = bitLen - 1; i >= 0; i--) {
      const t = (k >> i) & 1;
      const x = (prefix >> i) & 1;
      if (t === 0) {
        const alt = (x ^ 1) === 0 ? left[curr] : right[curr];
        if (alt !== 0) res += cnt[alt];
      }
      curr = (t ^ x) === 0 ? left[curr] : right[curr];
      if (curr === 0) {
        reachedEnd = false;
        break;
      }
    }
    if (reachedEnd) res += cnt[curr];
    return res;
  };

  let result = 0;
  let prefix = 0;
  add(0);
  for (let i = 0; i < n; i++) {
    prefix ^= nums[i];
    result += query(prefix);
    add(prefix);
  }
  return result;
};
```

### Go

> 源码：[3632 Subarrays with XOR at Least K.go](./3632%20Subarrays%20with%20XOR%20at%20Least%20K.go)

```go
// @desc see:https://leetcode.com/problems/subarrays-with-xor-at-least-k/description/

import "math/bits"

func countXorSubarrays(nums []int, k int) int64 {
	n := len(nums)
	mx := max(k, 1)
	for _, v := range nums {
		if v > mx {
			mx = v
		}
	}
	bitLen := bits.Len(uint(mx))
	maxNodes := 1 + (n+1)*bitLen
	left := make([]int32, maxNodes)
	right := make([]int32, maxNodes)
	cnt := make([]int32, maxNodes)
	var nodeCount int32 = 1

	add := func(num int) {
		var curr int32
		for i := bitLen - 1; i >= 0; i-- {
			if ((num >> i) & 1) == 0 {
				if left[curr] == 0 {
					left[curr] = nodeCount
					nodeCount++
				}
				curr = left[curr]
			} else {
				if right[curr] == 0 {
					right[curr] = nodeCount
					nodeCount++
				}
				curr = right[curr]
			}
			cnt[curr]++
		}
	}

	query := func(prefix int) int64 {
		var res int64
		var curr int32
		reachedEnd := true
		for i := bitLen - 1; i >= 0; i-- {
			t := (k >> i) & 1
			x := (prefix >> i) & 1
			if t == 0 {
				var alt int32
				if (x ^ 1) == 0 {
					alt = left[curr]
				} else {
					alt = right[curr]
				}
				if alt != 0 {
					res += int64(cnt[alt])
				}
			}
			if (t ^ x) == 0 {
				curr = left[curr]
			} else {
				curr = right[curr]
			}
			if curr == 0 {
				reachedEnd = false
				break
			}
		}
		if reachedEnd {
			res += int64(cnt[curr])
		}
		return res
	}

	var result int64
	prefix := 0
	add(0)
	for _, v := range nums {
		prefix ^= v
		result += query(prefix)
		add(prefix)
	}
	return result
}
```

### Rust

> 源码：[3632 Subarrays with XOR at Least K.rs](./3632%20Subarrays%20with%20XOR%20at%20Least%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/subarrays-with-xor-at-least-k/description/

impl Solution {
    pub fn count_xor_subarrays(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let mx = k.max(1).max(*nums.iter().max().unwrap_or(&0)) as u32;
        let bit_len = (32 - mx.leading_zeros()) as usize;
        let max_nodes = 1 + (n + 1) * bit_len;

        let mut left = vec![0usize; max_nodes];
        let mut right = vec![0usize; max_nodes];
        let mut cnt = vec![0i64; max_nodes];
        let mut node_count = 1usize;

        let add = |num: i32,
                   left: &mut [usize],
                   right: &mut [usize],
                   cnt: &mut [i64],
                   node_count: &mut usize| {
            let mut curr = 0usize;
            for i in (0..bit_len).rev() {
                if ((num >> i) & 1) == 0 {
                    if left[curr] == 0 {
                        left[curr] = *node_count;
                        *node_count += 1;
                    }
                    curr = left[curr];
                } else {
                    if right[curr] == 0 {
                        right[curr] = *node_count;
                        *node_count += 1;
                    }
                    curr = right[curr];
                }
                cnt[curr] += 1;
            }
        };

        let query = |prefix: i32, left: &[usize], right: &[usize], cnt: &[i64]| -> i64 {
            let mut res = 0i64;
            let mut curr = 0usize;
            let mut reached_end = true;
            for i in (0..bit_len).rev() {
                let t = (k >> i) & 1;
                let x = (prefix >> i) & 1;
                if t == 0 {
                    let alt = if (x ^ 1) == 0 { left[curr] } else { right[curr] };
                    if alt != 0 {
                        res += cnt[alt];
                    }
                }
                curr = if (t ^ x) == 0 { left[curr] } else { right[curr] };
                if curr == 0 {
                    reached_end = false;
                    break;
                }
            }
            if reached_end {
                res += cnt[curr];
            }
            res
        };

        let mut result = 0i64;
        let mut prefix = 0i32;
        add(0, &mut left, &mut right, &mut cnt, &mut node_count);
        for x in nums {
            prefix ^= x;
            result += query(prefix, &left, &right, &cnt);
            add(prefix, &mut left, &mut right, &mut cnt, &mut node_count);
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3632](https://leetcode.cn/problems/subarrays-with-xor-at-least-k/description/) · [LeetCode #3632](https://leetcode.com/problems/subarrays-with-xor-at-least-k/description/)。
