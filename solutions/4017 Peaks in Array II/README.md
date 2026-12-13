# [4017. 数组中的峰值 II (Peaks in Array II)](https://leetcode.cn/problems/peaks-in-array-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`分治`
>
> [力扣中文题面](https://leetcode.cn/problems/peaks-in-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/peaks-in-array-ii/description/) | 源码：[JavaScript](./4017%20Peaks%20in%20Array%20II.js) · [Go](./4017%20Peaks%20in%20Array%20II.go) · [Rust](./4017%20Peaks%20in%20Array%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个二维整数数组 <code>queries</code>。</p>

<p>如果满足以下条件，<strong>子数组</strong> <code>nums[i..j]</code> 被称为 <strong>峰值子数组</strong>：</p>

<ul>
	<li>其长度 <strong>至少</strong> 为 3。</li>
	<li>存在一个下标 <code>k</code> 使得 <code>i &lt; k &lt; j</code> 且：
	<ul>
		<li><code>nums[k] &gt; nums[k - 1]</code></li>
		<li><code>nums[k] &gt; nums[k + 1]</code></li>
	</ul>
	</li>
</ul>

<p>你需要处理以下两种类型的查询：</p>

<ul>
	<li><code>[1, l<sub>i</sub>, r<sub>i</sub>]</code>：计算完全包含在 <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code> 中的 <strong>峰值子数组</strong> 的数量。</li>
	<li><code>[2, index<sub>i</sub>, val<sub>i</sub>]</code>：将 <code>nums[index<sub>i</sub>]</code> 更新为 <code>val<sub>i</sub></code>。此更新适用于所有后续查询。</li>
</ul>

<p>返回一个数组 <code>answer</code>，其中 <code>answer[i]</code> 是按出现顺序排列的第 <code>i</code> 个类型 1 查询的答案。</p>

<p><strong>子数组</strong> 是数组中连续的 <strong>非空</strong> 元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,2,4], queries = [[1,0,3],[2,1,1],[1,0,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>查询 <code>[1, 0, 3]</code>：
	<ul>
		<li><code>[1, 3, 2]</code>：选择 <code>k = 1</code>。则 <code>nums[k] = 3</code>，<code>nums[k - 1] = 1</code>，且 <code>nums[k + 1] = 2</code>。因为 <code>3 &gt; 1</code> 且 <code>3 &gt; 2</code>，这是一个峰值子数组。</li>
		<li><code>[1, 3, 2, 4]</code>：选择 <code>k = 1</code>。则 <code>nums[k] = 3</code>，<code>nums[k - 1] = 1</code>，且 <code>nums[k + 1] = 2</code>。因为 <code>3 &gt; 1</code> 且 <code>3 &gt; 2</code>，这是一个峰值子数组。</li>
	</ul>
	</li>
	<li>查询 <code>[2, 1, 1]</code>：将 <code>nums[1]</code> 更新为 1。数组变为 <code>[1, 1, 2, 4]</code>。</li>
	<li>查询 <code>[1, 0, 3]</code>：现在没有峰值子数组。</li>
	<li>因此，<code>answer = [2, 0]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [9,8,9,8], queries = [[1,1,3],[2,2,1],[1,0,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>查询 <code>[1, 1, 3]</code>：
	<ul>
		<li><code>nums[1..3] = [8, 9, 8]</code>：选择 <code>k = 2</code>。则 <code>nums[k] = 9</code>，<code>nums[k - 1] = 8</code>，且 <code>nums[k + 1] = 8</code>。因为 <code>9 &gt; 8</code> 且 <code>9 &gt; 8</code>，这是一个峰值子数组。</li>
	</ul>
	</li>
	<li>查询 <code>[2, 2, 1]</code>：将 <code>nums[2]</code> 更新为 1。数组变为 <code>[9, 8, 1, 8]</code>。</li>
	<li>查询 <code>[1, 0, 2]</code>：没有峰值子数组。</li>
	<li>因此，<code>answer = [1, 0]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,6,2,7,1], queries = [[1,1,3],[2,3,0],[1,0,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,3]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>查询 <code>[1, 1, 3]</code>：唯一长度至少为 3 的子数组是 <code>[6, 2, 7]</code>。其唯一可能的峰值下标是 <code>k = 2</code>，但 <code>nums[2] = 2</code> 小于 <code>nums[1] = 6</code> 和 <code>nums[3] = 7</code>，因此它不是一个峰值子数组。</li>
	<li>查询 <code>[2, 3, 0]</code>：将 <code>nums[3]</code> 更新为 0。数组变为 <code>[3, 6, 2, 0, 1]</code>。</li>
	<li>查询 <code>[1, 0, 4]</code>：
	<ul>
		<li><code>[3, 6, 2]</code>：选择 <code>k = 1</code>。则 <code>nums[k] = 6</code>，<code>nums[k - 1] = 3</code>，且 <code>nums[k + 1] = 2</code>。因为 <code>6 &gt; 3</code> 且 <code>6 &gt; 2</code>，这是一个峰值子数组。</li>
		<li><code>[3, 6, 2, 0]</code>：选择 <code>k = 1</code>。则 <code>nums[k] = 6</code>，<code>nums[k - 1] = 3</code>，且 <code>nums[k + 1] = 2</code>。因为 <code>6 &gt; 3</code> 且 <code>6 &gt; 2</code>，这是一个峰值子数组。</li>
		<li><code>[3, 6, 2, 0, 1]</code>：选择 <code>k = 1</code>。则 <code>nums[k] = 6</code>，<code>nums[k - 1] = 3</code>，且 <code>nums[k + 1] = 2</code>。因为 <code>6 &gt; 3</code> 且 <code>6 &gt; 2</code>，这是一个峰值子数组。</li>
	</ul>
	</li>
	<li>因此，<code>answer = [0, 3]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] = [1, l<sub>i</sub>, r<sub>i</sub>]</code> 或 <code>queries[i] = [2, index<sub>i</sub>, val<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt; r<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>0 &lt;= index<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>0 &lt;= val<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 查询与单点修改均为 $10^5$，不能对每个区间再扫描寻找峰值。
>
> 子数组 $[i,j]$ 是峰值子数组，当且仅当开区间 $(i,j)$ 内存在峰，因此区间答案只依赖其中的峰位置。单点修改至多改变相邻三个下标是否成峰。
>
> 用线段树维护峰的分布以及「覆盖至少一个峰的子数组个数」，即可在修改后局部更新，并在 $[l,r]$ 上直接合并出询问答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Both queries and point updates reach $10^5$, so we cannot scan every queried range for peaks.
>
> A subarray $[i,j]$ is a peak subarray if and only if a peak lies in the open interval $(i,j)$, so the answer depends only on peak positions inside the range. A point update changes whether at most three neighboring indices are peaks.
>
> A segment tree that stores the peaks and the number of subarrays covering at least one peak can refresh those three positions and merge the answer on $[l,r]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与查询修改 queries"]) --> A["用树状数组维护峰值标记与位置贡献"]
    A --> B{"当前操作类型?"}
    B -->|"单点修改"| C["重算 idx-1, idx, idx+1 是否成峰并更新树状数组"]
    B -->|"区间查询"| D["利用开区间 (l, r) 内峰值分布算出子数组数"]
    C --> E{"还有剩余操作?"}
    D --> E
    E -->|"是"| B
    E -->|"否"| Z(["返回全部区间查询结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4017 Peaks in Array II.js](./4017%20Peaks%20in%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/peaks-in-array-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var countOfPeaks = function(nums, queries) {
    const n = nums.length;
    const bit1 = new Int32Array(n + 1);
    const bit2 = new Float64Array(n + 1);
    const maxPow = 1 << (31 - Math.clz32(n));

    const add1 = (i, val) => {
        for (let x = i + 1; x <= n; x += x & -x) bit1[x] += val;
    };
    const query1 = (i) => {
        let total = 0;
        for (let x = i + 1; x > 0; x -= x & -x) total += bit1[x];
        return total;
    };
    const kth1 = (k) => {
        if (k <= 0) return -1;
        let total = 0;
        let pos = 0;
        for (let step = maxPow; step > 0; step >>= 1) {
            if (pos + step <= n && total + bit1[pos + step] < k) {
                total += bit1[pos + step];
                pos += step;
            }
        }
        return pos;
    };

    const add2 = (i, val) => {
        for (let x = i + 1; x <= n; x += x & -x) bit2[x] += val;
    };
    const query2 = (i) => {
        let total = 0;
        for (let x = i + 1; x > 0; x -= x & -x) total += bit2[x];
        return total;
    };

    const count = (x) => (x * (x - 1)) / 2;

    const lookup = new Uint8Array(n);
    let prev = -1;
    for (let i = 1; i < n - 1; i++) {
        if (nums[i - 1] < nums[i] && nums[i] > nums[i + 1]) {
            lookup[i] = 1;
            add1(i, 1);
            if (prev >= 0) add2(prev, count(i - prev));
            prev = i;
        }
    }

    const update = (i) => {
        if (i <= 0 || i >= n - 1) return;
        const x = nums[i - 1] < nums[i] && nums[i] > nums[i + 1] ? 1 : 0;
        if (lookup[i] === x) return;
        const d = x - lookup[i];
        lookup[i] = x;
        add1(i, d);
        const j = kth1(query1(i - 1));
        if (j >= 0) add2(j, d * count(i - j));
        const k = kth1(query1(i) + 1);
        if (k < n) add2(i, d * count(k - i));
        if (j >= 0 && k < n) add2(j, -d * count(k - j));
    };

    const result = [];
    for (let qIdx = 0; qIdx < queries.length; qIdx++) {
        const q = queries[qIdx];
        if (q[0] === 1) {
            const l = q[1];
            const r = q[2];
            const base = query1(l);
            const cnt = query1(r - 1) - base;
            if (cnt === 0) {
                result.push(0);
                continue;
            }
            const left = kth1(base + 1);
            const right = kth1(base + cnt);
            result.push(
                count(r - l) -
                (count(left - l) + (query2(right - 1) - query2(left - 1)) + count(r - right))
            );
        } else {
            const idx = q[1];
            nums[idx] = q[2];
            update(idx - 1);
            update(idx);
            update(idx + 1);
        }
    }
    return result;
};
```

### Go

> 源码：[4017 Peaks in Array II.go](./4017%20Peaks%20in%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/peaks-in-array-ii/description/

import "math/bits"

func countOfPeaks(nums []int, queries [][]int) []int64 {
	n := len(nums)
	bit1 := make([]int, n+1)
	bit2 := make([]int64, n+1)
	maxPow := 0
	if n > 0 {
		maxPow = 1 << (bits.Len(uint(n)) - 1)
	}

	add1 := func(i, val int) {
		for x := i + 1; x <= n; x += x & -x {
			bit1[x] += val
		}
	}
	query1 := func(i int) int {
		total := 0
		for x := i + 1; x > 0; x -= x & -x {
			total += bit1[x]
		}
		return total
	}
	kth1 := func(k int) int {
		if k <= 0 {
			return -1
		}
		total := 0
		pos := 0
		for step := maxPow; step > 0; step >>= 1 {
			if pos+step <= n && total+bit1[pos+step] < k {
				total += bit1[pos+step]
				pos += step
			}
		}
		return pos
	}

	add2 := func(i int, val int64) {
		for x := i + 1; x <= n; x += x & -x {
			bit2[x] += val
		}
	}
	query2 := func(i int) int64 {
		var total int64
		for x := i + 1; x > 0; x -= x & -x {
			total += bit2[x]
		}
		return total
	}

	count := func(x int) int64 {
		return int64(x) * int64(x-1) / 2
	}

	lookup := make([]int, n)
	prev := -1
	for i := 1; i < n-1; i++ {
		if nums[i-1] < nums[i] && nums[i] > nums[i+1] {
			lookup[i] = 1
			add1(i, 1)
			if prev >= 0 {
				add2(prev, count(i-prev))
			}
			prev = i
		}
	}

	update := func(i int) {
		if i <= 0 || i >= n-1 {
			return
		}
		x := 0
		if nums[i-1] < nums[i] && nums[i] > nums[i+1] {
			x = 1
		}
		if lookup[i] == x {
			return
		}
		d := x - lookup[i]
		lookup[i] = x
		add1(i, d)
		j := kth1(query1(i - 1))
		if j >= 0 {
			add2(j, int64(d)*count(i-j))
		}
		k := kth1(query1(i) + 1)
		if k < n {
			add2(i, int64(d)*count(k-i))
		}
		if j >= 0 && k < n {
			add2(j, -int64(d)*count(k-j))
		}
	}

	result := make([]int64, 0)
	for _, q := range queries {
		if q[0] == 1 {
			l, r := q[1], q[2]
			base := query1(l)
			cnt := query1(r-1) - base
			if cnt <= 0 {
				result = append(result, 0)
				continue
			}
			left := kth1(base + 1)
			right := kth1(base + cnt)
			ans := count(r-l) - (count(left-l) + (query2(right-1) - query2(left-1)) + count(r-right))
			result = append(result, ans)
		} else {
			idx := q[1]
			nums[idx] = q[2]
			update(idx - 1)
			update(idx)
			update(idx + 1)
		}
	}
	return result
}
```

### Rust

> 源码：[4017 Peaks in Array II.rs](./4017%20Peaks%20in%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/peaks-in-array-ii/description/

impl Solution {
    pub fn count_of_peaks(mut nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let n = nums.len();
        let mut bit1 = vec![0i32; n + 1];
        let mut bit2 = vec![0i64; n + 1];
        let max_pow = 1usize << (usize::BITS - 1 - n.leading_zeros());

        let add1 = |bit1: &mut [i32], i: usize, val: i32| {
            let mut x = i + 1;
            while x <= n {
                bit1[x] += val;
                x += x & x.wrapping_neg();
            }
        };
        let query1 = |bit1: &[i32], i: isize| -> i32 {
            let mut total = 0;
            let mut x = i + 1;
            while x > 0 {
                total += bit1[x as usize];
                x -= x & (-x);
            }
            total
        };
        let kth1 = |bit1: &[i32], k: i32| -> isize {
            if k <= 0 {
                return -1;
            }
            let mut total = 0;
            let mut pos = 0usize;
            let mut step = max_pow;
            while step > 0 {
                if pos + step <= n && total + bit1[pos + step] < k {
                    total += bit1[pos + step];
                    pos += step;
                }
                step >>= 1;
            }
            pos as isize
        };
        let add2 = |bit2: &mut [i64], i: usize, val: i64| {
            let mut x = i + 1;
            while x <= n {
                bit2[x] += val;
                x += x & x.wrapping_neg();
            }
        };
        let query2 = |bit2: &[i64], i: isize| -> i64 {
            let mut total = 0i64;
            let mut x = i + 1;
            while x > 0 {
                total += bit2[x as usize];
                x -= x & (-x);
            }
            total
        };
        let count = |x: i64| -> i64 { x * (x - 1) / 2 };

        let mut lookup = vec![0u8; n];
        let mut prev: isize = -1;
        for i in 1..n.saturating_sub(1) {
            if nums[i - 1] < nums[i] && nums[i] > nums[i + 1] {
                lookup[i] = 1;
                add1(&mut bit1, i, 1);
                if prev >= 0 {
                    add2(&mut bit2, prev as usize, count((i as isize - prev) as i64));
                }
                prev = i as isize;
            }
        }

        let update = |nums: &[i32], lookup: &mut [u8], bit1: &mut [i32], bit2: &mut [i64], i: isize| {
            if i <= 0 || i >= n as isize - 1 {
                return;
            }
            let iu = i as usize;
            let x = u8::from(nums[iu - 1] < nums[iu] && nums[iu] > nums[iu + 1]);
            if lookup[iu] == x {
                return;
            }
            let d = x as i32 - lookup[iu] as i32;
            lookup[iu] = x;
            add1(bit1, iu, d);
            let j = kth1(bit1, query1(bit1, i - 1));
            if j >= 0 {
                add2(bit2, j as usize, d as i64 * count((i - j) as i64));
            }
            let k = kth1(bit1, query1(bit1, i) + 1);
            if k < n as isize {
                add2(bit2, iu, d as i64 * count((k - i) as i64));
            }
            if j >= 0 && k < n as isize {
                add2(bit2, j as usize, -(d as i64) * count((k - j) as i64));
            }
        };

        let mut result = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let l = q[1] as isize;
                let r = q[2] as isize;
                let base = query1(&bit1, l);
                let cnt = query1(&bit1, r - 1) - base;
                if cnt <= 0 {
                    result.push(0);
                    continue;
                }
                let left = kth1(&bit1, base + 1);
                let right = kth1(&bit1, base + cnt);
                let val = count((r - l) as i64)
                    - (count((left - l) as i64)
                        + (query2(&bit2, right - 1) - query2(&bit2, left - 1))
                        + count((r - right) as i64));
                result.push(val);
            } else {
                let idx = q[1] as isize;
                nums[idx as usize] = q[2];
                update(&nums, &mut lookup, &mut bit1, &mut bit2, idx - 1);
                update(&nums, &mut lookup, &mut bit1, &mut bit2, idx);
                update(&nums, &mut lookup, &mut bit1, &mut bit2, idx + 1);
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
- 题目来源：[力扣中文 #4017](https://leetcode.cn/problems/peaks-in-array-ii/description/) · [LeetCode #4017](https://leetcode.com/problems/peaks-in-array-ii/description/)。
