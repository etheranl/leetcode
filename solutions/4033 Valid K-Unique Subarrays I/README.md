# [4033. 有效 K 个不同元素子数组 I (Valid K-Unique Subarrays I)](https://leetcode.cn/problems/valid-k-unique-subarrays-i/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树状数组`、`线段树`、`数组`、`哈希表`、`前缀和`、`滑动窗口`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-k-unique-subarrays-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-k-unique-subarrays-i/description/) | 源码：[JavaScript](./4033%20Valid%20K-Unique%20Subarrays%20I.js) · [Go](./4033%20Valid%20K-Unique%20Subarrays%20I.go) · [Rust](./4033%20Valid%20K-Unique%20Subarrays%20I.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>同时给定一个二维整数数组 <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code> 表示子数组 <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code>。</p>

<p>对于每个查询，如果子数组 <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code> 满足以下条件，则认为该&nbsp;<strong>子数组&nbsp;</strong>是&nbsp;<strong>有效的</strong>：</p>

<ul>
	<li>它&nbsp;<strong>恰好&nbsp;</strong>包含 <code>k</code> 个&nbsp;<strong>不同&nbsp;</strong>的数字，并且</li>
	<li>子数组中每个数字出现的&nbsp;<strong>频率&nbsp;</strong>都是&nbsp;<strong>偶数</strong>。</li>
</ul>

<p>返回一个布尔数组 <code>ans</code>，其中如果 <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code> 是&nbsp;<strong>有效的</strong>，则 <code>ans[i]</code> 为 <code>true</code>，否则为 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,2,1], k = 2, queries = [[0,1],[0,3],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[false,true,false]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>[l<sub>i</sub>, r<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">不同的数字</th>
			<th style="border: 1px solid black;">频率</th>
			<th style="border: 1px solid black;">有效性检查</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[0, 1]</td>
			<td style="border: 1px solid black;">[1, 2]</td>
			<td style="border: 1px solid black;">{1, 2} → 2</td>
			<td style="border: 1px solid black;">{1: 1, 2: 1}</td>
			<td style="border: 1px solid black;"><code>false</code>：元素出现的次数不是偶数。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0, 3]</td>
			<td style="border: 1px solid black;">[1, 2, 2, 1]</td>
			<td style="border: 1px solid black;">{1, 2} → 2</td>
			<td style="border: 1px solid black;">{1: 2, 2: 2}</td>
			<td style="border: 1px solid black;"><code>true</code>：恰好有 <code>k = 2</code> 个不同的元素，并且所有元素出现的次数都是偶数。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1, 2]</td>
			<td style="border: 1px solid black;">[2, 2]</td>
			<td style="border: 1px solid black;">{2} → 1</td>
			<td style="border: 1px solid black;">{2: 2}</td>
			<td style="border: 1px solid black;"><code>false</code>：不同元素的数量小于 <code>k = 2</code>。</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [false, true, false]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,3,3], k = 1, queries = [[1,2],[0,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[true,false]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>[l<sub>i</sub>, r<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">不同的数字</th>
			<th style="border: 1px solid black;">频率</th>
			<th style="border: 1px solid black;">有效性检查</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[1, 2]</td>
			<td style="border: 1px solid black;">[3, 3]</td>
			<td style="border: 1px solid black;">{3} → 1</td>
			<td style="border: 1px solid black;">{3: 2}</td>
			<td style="border: 1px solid black;"><code>true</code>：恰好有 <code>k = 1</code> 个不同的元素，并且该元素出现的次数为偶数。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0, 2]</td>
			<td style="border: 1px solid black;">[3, 3, 3]</td>
			<td style="border: 1px solid black;">{3} → 1</td>
			<td style="border: 1px solid black;">{3: 3}</td>
			<td style="border: 1px solid black;"><code>false</code>：数字 3 出现的次数不是偶数。</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [true, false]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] == [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt; r<sub>i</sub> &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 询问子数组是否恰好含 $k$ 个不同值且每个值出现偶数次， $n$ 与询问均为 $10^5$，不能每次再扫一遍区间。
>
> 频次全为偶数等价于区间内每个值的出现次数模 $2$ 为 $0$，可用前缀异或哈希在 $O(1)$ 判断；不同值个数则需要另一套前缀或分块信息。
>
> 两者结合后，每个询问可以在对数或接近常数的时间内回答。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each query asks whether a subarray has exactly $k$ distinct values and even frequencies. Both $n$ and the number of queries are $10^5$, so we cannot scan every range.
>
> All-even frequencies mean every value appears an even number of times, which a prefix XOR-hash tests in $O(1)$; the distinct-count constraint needs a second prefix or counter structure.
>
> Combined, each query can be answered in logarithmic or near-constant time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, k 与查询列表 queries"]) --> A["分配随机权值计算前缀异或哈希判全偶次"]
    A --> B["滑窗预处理各右端点含 k 与 k-1 个不同值边界"]
    B --> C["遍历每条询问 [l, r]"]
    C --> D{"异或相等且 l 落入 k 个不同值左边界?"}
    D -->|"是"| E["记录本条询问结果为 true"]
    D -->|"否"| F["记录本条询问结果为 false"]
    E --> Z(["返回所有询问布尔结果"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4033 Valid K-Unique Subarrays I.js](./4033%20Valid%20K-Unique%20Subarrays%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-k-unique-subarrays-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var validSubarrays = function(nums, k, queries) {
    const n = nums.length;
    let maxVal = 0;
    for (let i = 0; i < n; i++) {
        if (nums[i] > maxVal) maxVal = nums[i];
    }

    const cnt = new Int32Array(maxVal + 1);
    const minLeft = (targetK) => {
        cnt.fill(0);
        const res = new Int32Array(n);
        res.fill(n);
        let distinct = 0;
        let l = 0;
        for (let r = 0; r < n; r++) {
            if (cnt[nums[r]]++ === 0) distinct++;
            while (distinct === targetK + 1) {
                if (--cnt[nums[l]] === 0) distinct--;
                l++;
            }
            if (distinct === targetK) {
                res[r] = l;
            }
        }
        return res;
    };

    const left = minLeft(k);
    const right = minLeft(k - 1);

    const h1 = new Uint32Array(maxVal + 1);
    const h2 = new Uint32Array(maxVal + 1);
    const pref1 = new Uint32Array(n + 1);
    const pref2 = new Uint32Array(n + 1);
    for (let i = 0; i < n; i++) {
        const v = nums[i];
        if (h1[v] === 0) {
            h1[v] = ((Math.random() * 0xFFFFFFFF) >>> 0) + 1;
            h2[v] = ((Math.random() * 0xFFFFFFFF) >>> 0) + 1;
        }
        pref1[i + 1] = (pref1[i] ^ h1[v]) >>> 0;
        pref2[i + 1] = (pref2[i] ^ h2[v]) >>> 0;
    }

    const ans = new Array(queries.length);
    for (let i = 0; i < queries.length; i++) {
        const l = queries[i][0];
        const r = queries[i][1];
        ans[i] =
            ((r - l + 1) & 1) === 0 &&
            pref1[r + 1] === pref1[l] &&
            pref2[r + 1] === pref2[l] &&
            left[r] <= l &&
            l < right[r];
    }
    return ans;
};
```

### Go

> 源码：[4033 Valid K-Unique Subarrays I.go](./4033%20Valid%20K-Unique%20Subarrays%20I.go)

```go
// @desc see:https://leetcode.com/problems/valid-k-unique-subarrays-i/description/

import "math/rand/v2"
func validSubarrays(nums []int, k int, l0 int, r0 int, q int) []bool {
	n := len(nums)
	sum := make([]uint64, n+1)
	hash := map[int]uint64{}
	for i, x := range nums {
		// 把 nums[i] 映射成一个随机的 uint64
		if _, ok := hash[x]; !ok {
			hash[x] = rand.Uint64()
		}
		sum[i+1] = sum[i] ^ hash[x]
	}

	calcLeft := func(k int) []int {
		lefts := make([]int, n)
		cnt := map[int]int{}
		l := 0
		for i, x := range nums {
			cnt[x]++
			for len(cnt) >= k {
				v := nums[l]
				if cnt[v] > 1 {
					cnt[v]--
				} else {
					delete(cnt, v) // 保证 len(cnt) 是窗口内的不同元素个数
				}
				l++
			}
			lefts[i] = l
		}
		return lefts
	}

	l1 := calcLeft(k + 1)
	l2 := calcLeft(k)

	ans := make([]bool, q)
	l, r := l0, r0
	for i := range ans {
		if i > 0 {
			g := r - l
			if ans[i-1] {
				g = l + r
			}
			l = (l ^ g) % n
			r = (r ^ g) % n
			if l > r {
				l, r = r, l
			}
		}
		ans[i] = sum[r+1] == sum[l] && l1[r] <= l && l < l2[r]
	}
	return ans
}
```

### Rust

> 源码：[4033 Valid K-Unique Subarrays I.rs](./4033%20Valid%20K-Unique%20Subarrays%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-k-unique-subarrays-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn valid_subarrays(nums: Vec<i32>, k: i32, queries: Vec<Vec<i32>>) -> Vec<bool> {
        let n = nums.len();
        let mut seed: u64 = 0x9e37_79b9_7f4a_7c15;
        let mut next_u64 = || -> u64 {
            seed ^= seed << 13;
            seed ^= seed >> 7;
            seed ^= seed << 17;
            seed
        };

        let mut sum = vec![0_u64; n + 1];
        let mut hash: HashMap<i32, u64> = HashMap::new();
        for (i, &x) in nums.iter().enumerate() {
            let h = *hash.entry(x).or_insert_with(&mut next_u64);
            sum[i + 1] = sum[i] ^ h;
        }

        let calc_left = |target: usize| -> Vec<usize> {
            let mut lefts = vec![0usize; n];
            let mut cnt: HashMap<i32, usize> = HashMap::new();
            let mut l = 0usize;
            for (i, &x) in nums.iter().enumerate() {
                *cnt.entry(x).or_insert(0) += 1;
                while cnt.len() >= target && l <= i {
                    let v = nums[l];
                    if let Some(c) = cnt.get_mut(&v) {
                        if *c > 1 {
                            *c -= 1;
                        } else {
                            cnt.remove(&v);
                        }
                    }
                    l += 1;
                }
                lefts[i] = l;
            }
            lefts
        };

        let k = k as usize;
        let l1 = calc_left(k + 1);
        let l2 = calc_left(k);

        queries
            .into_iter()
            .map(|q| {
                let l = q[0] as usize;
                let r = q[1] as usize;
                sum[r + 1] == sum[l] && l1[r] <= l && l < l2[r]
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #4033](https://leetcode.cn/problems/valid-k-unique-subarrays-i/description/) · [LeetCode #4033](https://leetcode.com/problems/valid-k-unique-subarrays-i/description/)。
