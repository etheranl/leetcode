# [3489. 零数组变换 IV (Zero Array Transformation IV)](https://leetcode.cn/problems/zero-array-transformation-iv/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/zero-array-transformation-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/zero-array-transformation-iv/description/) | 源码：[JavaScript](./3489%20Zero%20Array%20Transformation%20IV.js) · [Go](./3489%20Zero%20Array%20Transformation%20IV.go) · [Rust](./3489%20Zero%20Array%20Transformation%20IV.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个二维数组 <code>queries</code>&nbsp;，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>, val<sub>i</sub>]</code>。</p>

<p>每个 <code>queries[i]</code> 表示以下操作在 <code>nums</code> 上执行：</p>

<ul>
	<li>从数组 <code>nums</code> 中选择范围 <code>[l<sub>i</sub>, r<sub>i</sub>]</code> 内的一个下标子集。</li>
	<li>将每个选中下标处的值减去 <strong>正好</strong> <code>val<sub>i</sub></code>。</li>
</ul>

<p><strong>零数组</strong> 是指所有元素都等于 0 的数组。</p>

<p>返回使得经过前 <code>k</code> 个查询（按顺序执行）后，<code>nums</code> 转变为 <strong>零数组</strong> 的最小可能 <strong>非负</strong> 值 <code>k</code>。如果不存在这样的 <code>k</code>，返回 -1。</p>

<p>数组的 <strong>子集</strong> 是指从数组中选择的一些元素（可能为空）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,0,2], queries = [[0,2,1],[0,2,1],[1,1,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>对于查询 0 （l = 0, r = 2, val = 1）：</strong>
	<ul>
		<li>将下标&nbsp;<code>[0, 2]</code> 的值减 1。</li>
		<li>数组变为 <code>[1, 0, 1]</code>。</li>
	</ul>
	</li>
	<li><strong>对于查询 1 （l = 0, r = 2, val = 1）：</strong>
	<ul>
		<li>将下标&nbsp;<code>[0, 2]</code> 的值减 1。</li>
		<li>数组变为 <code>[0, 0, 0]</code>，这就是一个零数组。因此，最小的 <code>k</code> 值为 2。</li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,3,2,1], queries = [[1,3,2],[0,2,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>即使执行完所有查询，也无法使 <code>nums</code> 变为零数组。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,2,1], queries = [[0,1,1],[1,2,1],[2,3,2],[3,4,1],[4,4,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>对于查询 0 （l = 0, r = 1, val = 1）：</strong>
	<ul>
		<li>将下标&nbsp;<code>[0, 1]</code> 的值减 1。</li>
		<li>数组变为 <code>[0, 1, 3, 2, 1]</code>。</li>
	</ul>
	</li>
	<li><strong>对于查询 1 （l = 1, r = 2, val = 1）：</strong>
	<ul>
		<li>将下标&nbsp;<code>[1, 2]</code> 的值减 1。</li>
		<li>数组变为 <code>[0, 0, 2, 2, 1]</code>。</li>
	</ul>
	</li>
	<li><strong>对于查询 2 （l = 2, r = 3, val = 2）：</strong>
	<ul>
		<li>将下标&nbsp;<code>[2, 3]</code> 的值减 2。</li>
		<li>数组变为 <code>[0, 0, 0, 0, 1]</code>。</li>
	</ul>
	</li>
	<li><strong>对于查询 3 （l = 3, r = 4, val = 1）：</strong>
	<ul>
		<li>将下标&nbsp;<code>4</code> 的值减 1。</li>
		<li>数组变为 <code>[0, 0, 0, 0, 0]</code>。因此，最小的 <code>k</code> 值为 4。</li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,2,6], queries = [[0,1,1],[0,2,1],[1,4,2],[4,4,4],[3,4,1],[4,4,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= queries.length &lt;= 1000</code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>, val<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; nums.length</code></li>
	<li><code>1 &lt;= val<sub>i</sub> &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次查询把 $[l,r]$ 中每个下标至多减 $\textit{val}$（选或不选）。 $n\le 10$，询问 $\le 1000$，可对每个下标单独做背包。
>
> 下标 $i$ 必须用覆盖它的若干 $\textit{val}$ 恰好凑出 $\textit{nums}[i]$（或任意不超过的组合，视题面「至多减到零」而定）。询问有序，要最小前缀使全体下标都能凑齐。
>
> 对每个位置维护可达和的布尔数组，按询问顺序加入 $\textit{val}$，一旦所有位置都能表示目标值，该询问下标即答案；始终不能则 $-1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A query may subtract $\textit{val}$ from any subset of $[l,r]$. $n\le 10$ and at most $1000$ queries, so each index is its own knapsack.
>
> Index $i$ must form $\textit{nums}[i]$ from the $\textit{val}$s that cover it. Queries are prefix-closed: we want the shortest prefix that works for every index.
>
> A boolean reachability array per index absorbs each covering $\textit{val}$ in order. The first prefix that can form every target is the answer; otherwise $-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["逐个下标 i 维护可达减量之和的位集 bitset"]
    A --> B["初始仅 0 可达，按序遍历覆盖 i 的询问并左移 val 合并"]
    B --> C["找到首个使 nums[i] 位变为 1 的最小询问长度"]
    C --> D{"存在下标始终无法凑齐 nums[i]?"}
    D -->|"是"| E(["返回 -1"])
    D -->|"否"| Z(["返回所有下标所需最大前缀长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3489 Zero Array Transformation IV.js](./3489%20Zero%20Array%20Transformation%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/zero-array-transformation-iv/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var minZeroArray = function(nums, queries) {
    const n = nums.length;
    const q = queries.length;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const target = nums[i];
        if (target === 0) continue;
        const targetBit = 1n << BigInt(target);
        const limitMask = (targetBit << 1n) - 1n;
        let mask = 1n;
        let found = -1;
        for (let k = 0; k < q; k++) {
            const [l, r, val] = queries[k];
            if (l <= i && i <= r) {
                mask = (mask | (mask << BigInt(val))) & limitMask;
                if ((mask & targetBit) !== 0n) {
                    found = k + 1;
                    break;
                }
            }
        }
        if (found === -1) return -1;
        if (found > ans) ans = found;
    }
    return ans;
};
```

### Go

> 源码：[3489 Zero Array Transformation IV.go](./3489%20Zero%20Array%20Transformation%20IV.go)

```go
// @desc see:https://leetcode.com/problems/zero-array-transformation-iv/description/

import "math/big"

func minZeroArray(nums []int, queries [][]int) int {
	ans := 0
	one := big.NewInt(1)
	shifted := new(big.Int)
	limitMask := new(big.Int)

	for i, target := range nums {
		if target == 0 {
			continue
		}
		limitMask.Lsh(one, uint(target+1))
		limitMask.Sub(limitMask, one)
		mask := big.NewInt(1)
		found := -1

		for k, q := range queries {
			l, r, val := q[0], q[1], q[2]
			if l <= i && i <= r {
				shifted.Lsh(mask, uint(val))
				mask.Or(mask, shifted)
				mask.And(mask, limitMask)
				if mask.Bit(target) == 1 {
					found = k + 1
					break
				}
			}
		}
		if found == -1 {
			return -1
		}
		if found > ans {
			ans = found
		}
	}
	return ans
}
```

### Rust

> 源码：[3489 Zero Array Transformation IV.rs](./3489%20Zero%20Array%20Transformation%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/zero-array-transformation-iv/description/

impl Solution {
    pub fn min_zero_array(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> i32 {
        let n = nums.len();
        let mut ans = 0i32;

        for i in 0..n {
            let target = nums[i] as usize;
            if target == 0 {
                continue;
            }
            let w_len = target / 64 + 1;
            let mut bs = vec![0u64; w_len];
            bs[0] = 1;
            let target_word = target / 64;
            let target_bit = 1u64 << (target % 64);

            let mut found = -1i32;
            for (k, q) in queries.iter().enumerate() {
                if q[0] as usize <= i && i <= q[1] as usize {
                    let val = q[2] as usize;
                    let sw = val / 64;
                    let sb = val % 64;
                    if sw < w_len {
                        for idx in (sw..w_len).rev() {
                            let mut v = bs[idx - sw] << sb;
                            if sb > 0 && idx > sw {
                                v |= bs[idx - sw - 1] >> (64 - sb);
                            }
                            bs[idx] |= v;
                        }
                    }
                    if (bs[target_word] & target_bit) != 0 {
                        found = (k + 1) as i32;
                        break;
                    }
                }
            }
            if found == -1 {
                return -1;
            }
            ans = ans.max(found);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3489](https://leetcode.cn/problems/zero-array-transformation-iv/description/) · [LeetCode #3489](https://leetcode.com/problems/zero-array-transformation-iv/description/)。
