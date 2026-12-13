# [3768. 固定长度子数组中的最小逆序对数目 (Minimum Inversion Count in Subarrays of Fixed Length)](https://leetcode.cn/problems/minimum-inversion-count-in-subarrays-of-fixed-length/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-inversion-count-in-subarrays-of-fixed-length/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-inversion-count-in-subarrays-of-fixed-length/description/) | 源码：[JavaScript](./3768%20Minimum%20Inversion%20Count%20in%20Subarrays%20of%20Fixed%20Length.js) · [Go](./3768%20Minimum%20Inversion%20Count%20in%20Subarrays%20of%20Fixed%20Length.go) · [Rust](./3768%20Minimum%20Inversion%20Count%20in%20Subarrays%20of%20Fixed%20Length.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p><strong>逆序对</strong> 是指 <code>nums</code> 中满足 <code>i &lt; j</code> 且 <code>nums[i] &gt; nums[j]</code> 的一对下标 <code>(i, j)</code>。</p>

<p><strong>子数组</strong> 的 <strong>逆序对数量</strong> 是指该子数组内逆序对的个数。</p>

<p>返回 <code>nums</code> 中所有长度为 <code>k</code> 的 <strong>子数组</strong> 中的 <strong>最小</strong> 逆序对数量。</p>

<p><strong>子数组</strong> 是数组中一个连续的非空元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,1,2,5,4], k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>我们考虑所有长度为 <code>k = 3</code> 的子数组（下面的下标是相对于每个子数组而言的）：</p>

<ul>
	<li><code>[3, 1, 2]</code> 有 2 个逆序对：<code>(0, 1)</code> 和 <code>(0, 2)</code>。</li>
	<li><code>[1, 2, 5]</code> 有 0 个逆序对。</li>
	<li><code>[2, 5, 4]</code> 有 1 个逆序对：<code>(1, 2)</code>。</li>
</ul>

<p>所有长度为 <code>3</code> 的子数组中，最小的逆序对数量是 0，由子数组 <code>[1, 2, 5]</code> 获得。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [5,3,2,1], k = 4</span></p>

<p><strong>输出：</strong><span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>只有一个长度为 <code>k = 4</code> 的子数组：<code>[5, 3, 2, 1]</code>。<br />
在该子数组中，逆序对为：<code>(0, 1)</code>, <code>(0, 2)</code>, <code>(0, 3)</code>, <code>(1, 2)</code>, <code>(1, 3)</code>, 和 <code>(2, 3)</code>。<br />
逆序对总数为 6，因此最小逆序对数量是 6。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,1], k = 1</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>所有长度为 <code>k = 1</code> 的子数组只包含一个元素，因此不可能存在逆序对。<br />
因此最小逆序对数量为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 长度为 $k$ 的窗口有 $n-k+1$ 个， $n\le 10^5$ 不能每个窗口暴力数逆序。相邻窗口只进出一个元素，用树状数组维护窗口内的值，移入时查更大元素个数，移出时查更小元素个数，即可滑动更新逆序数并取最小。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> There are $n-k+1$ windows of length $k$, and $n\le 10^5$ forbids counting inversions from scratch. Consecutive windows differ by one insertion and one deletion. A Fenwick tree over window values updates the inversion count when a new maximum-from-the-left or minimum-from-the-right arrives, and we keep the minimum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与窗口长度 k"]) --> A["对 nums 离散化值域并初始化树状数组 BIT"]
    A --> B["先插入前 k 个元素，统计初始窗口逆序对数 inv"]
    B --> C{"窗口右滑移除 nums[i-k] 并加入 nums[i]?"}
    C -->|"是"| D["BIT 中删左端并减去窗口内更小元素数"]
    D --> E["BIT 中加右端并加上窗口内更大元素数，更新 minInv"]
    E --> C
    C -->|"否"| Z(["返回最小逆序对数目 minInv"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3768 Minimum Inversion Count in Subarrays of Fixed Length.js](./3768%20Minimum%20Inversion%20Count%20in%20Subarrays%20of%20Fixed%20Length.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-inversion-count-in-subarrays-of-fixed-length/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minInversionCount = function(nums, k) {
    if (k <= 1) return 0;
    const n = nums.length;
    const sorted = nums.slice().sort((a, b) => a - b);
    const valToIdx = new Map();
    let m = 0;
    for (let i = 0; i < n; i++) {
        if (i === 0 || sorted[i] !== sorted[i - 1]) {
            valToIdx.set(sorted[i], ++m);
        }
    }

    const bit = new Int32Array(m + 1);
    const add = (i, delta) => {
        for (; i <= m; i += i & -i) bit[i] += delta;
    };
    const query = (i) => {
        let s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    };

    let ans = Infinity;
    let cnt = 0;
    for (let i = 0; i < n; i++) {
        const idx = valToIdx.get(nums[i]);
        const curSize = i < k - 1 ? i : k - 1;
        cnt += curSize - query(idx);
        add(idx, 1);
        if (i < k - 1) continue;
        if (cnt < ans) ans = cnt;
        const outIdx = valToIdx.get(nums[i - k + 1]);
        cnt -= query(outIdx - 1);
        add(outIdx, -1);
    }
    return ans;
};
```

### Go

> 源码：[3768 Minimum Inversion Count in Subarrays of Fixed Length.go](./3768%20Minimum%20Inversion%20Count%20in%20Subarrays%20of%20Fixed%20Length.go)

```go
// @desc see:https://leetcode.com/problems/minimum-inversion-count-in-subarrays-of-fixed-length/description/

import (
	"math"
	"slices"
	"sort"
)
type fenwick []int

func (t fenwick) update(i, val int) {
	for ; i < len(t); i += i & -i {
		t[i] += val
	}
}

func (t fenwick) pre(i int) (res int) {
	for ; i > 0; i &= i - 1 {
		res += t[i]
	}
	return
}

func minInversionCount(nums []int, k int) int64 {
	// 离散化
	sorted := slices.Clone(nums)
	slices.Sort(sorted)
	sorted = slices.Compact(sorted)
	for i, x := range nums {
		nums[i] = sort.SearchInts(sorted, x) + 1
	}

	t := make(fenwick, len(sorted)+1)
	inv := 0
	ans := math.MaxInt

	for i, in := range nums {
		// 1. 入
		t.update(in, 1)
		inv += min(i+1, k) - t.pre(in) // 窗口大小 - (<=x 的元素个数) = (>x 的元素个数)

		left := i + 1 - k
		if left < 0 { // 尚未形成第一个窗口
			continue
		}

		// 2. 更新答案
		ans = min(ans, inv)
		if ans == 0 { // 已经最小了，无需再计算
			break
		}

		// 3. 出
		out := nums[left]
		inv -= t.pre(out - 1)
		t.update(out, -1)
	}
	return int64(ans)
}
```

### Rust

> 源码：[3768 Minimum Inversion Count in Subarrays of Fixed Length.rs](./3768%20Minimum%20Inversion%20Count%20in%20Subarrays%20of%20Fixed%20Length.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-inversion-count-in-subarrays-of-fixed-length/description/

impl Solution {
    pub fn min_inversion_count(nums: Vec<i32>, k: i32) -> i64 {
        let mut sorted = nums.clone();
        sorted.sort_unstable();
        sorted.dedup();
        let comp: Vec<usize> = nums
            .iter()
            .map(|x| sorted.binary_search(x).unwrap() + 1)
            .collect();

        let m = sorted.len();
        let mut bit = vec![0i64; m + 1];
        let add = |bit: &mut [i64], mut i: usize, val: i64| {
            while i < bit.len() {
                bit[i] += val;
                i += i & i.wrapping_neg();
            }
        };
        let pre = |bit: &[i64], mut i: usize| -> i64 {
            let mut res = 0i64;
            while i > 0 {
                res += bit[i];
                i &= i - 1;
            }
            res
        };

        let k = k as usize;
        let mut inv = 0i64;
        let mut ans = i64::MAX;
        for (i, &in_v) in comp.iter().enumerate() {
            add(&mut bit, in_v, 1);
            inv += (i + 1).min(k) as i64 - pre(&bit, in_v);
            if i + 1 < k {
                continue;
            }
            ans = ans.min(inv);
            if ans == 0 {
                break;
            }
            let out = comp[i + 1 - k];
            inv -= pre(&bit, out - 1);
            add(&mut bit, out, -1);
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
- 题目来源：[力扣中文 #3768](https://leetcode.cn/problems/minimum-inversion-count-in-subarrays-of-fixed-length/description/) · [LeetCode #3768](https://leetcode.com/problems/minimum-inversion-count-in-subarrays-of-fixed-length/description/)。
