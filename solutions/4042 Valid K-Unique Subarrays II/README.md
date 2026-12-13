# [4042. 有效 K 个不同元素子数组 II (Valid K-Unique Subarrays II) 🔒](https://leetcode.cn/problems/valid-k-unique-subarrays-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树状数组`、`线段树`、`数组`、`哈希表`、`前缀和`、`滑动窗口`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-k-unique-subarrays-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-k-unique-subarrays-ii/description/) | 源码：[JavaScript](./4042%20Valid%20K-Unique%20Subarrays%20II.js) · [Go](./4042%20Valid%20K-Unique%20Subarrays%20II.go) · [Rust](./4042%20Valid%20K-Unique%20Subarrays%20II.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>同时给定整数 <code>l0</code> 和 <code>r0</code>，它们定义了第一个查询，以及一个整数 <code>q</code>，表示需要处理的查询总数。</p>

<p>如果一个&nbsp;<strong><span data-keyword="subarray-nonempty">子数组</span></strong> <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code> 满足以下条件，则称其为&nbsp;<strong>有效&nbsp;</strong>子数组：</p>

<ul>
	<li>它恰好包含 <code>k</code> 个<strong>不同</strong>的数字，并且</li>
	<li>其中每个不同数字出现的次数都是&nbsp;<strong>偶数</strong>。</li>
</ul>

<p>对于查询 0，令 <code>l<sub>0</sub> = l0</code>，<code>r<sub>0</sub> = r0</code>。</p>

<p>令 <code>ans<sub>i</sub></code> 表示第 <code>i</code> 个查询的结果，其中：</p>

<ul>
	<li>如果 <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code> 是有效子数组，则 <code>ans<sub>i</sub> = 1</code>；</li>
	<li>否则 <code>ans<sub>i</sub> = 0</code>。</li>
</ul>

<p>对于每个 <code>i &gt; 0</code>，按照以下方式生成下一个查询：</p>

<ul>
	<li>如果 <code>ans<sub>i-1</sub> = 1</code>，则令 <code>g<sub>i-1</sub> = l<sub>i-1</sub> + r<sub>i-1</sub></code>；否则令 <code>g<sub>i-1</sub> = r<sub>i-1</sub> - l<sub>i-1</sub></code>。</li>
	<li>计算 <code>l<sub>i</sub> = (l<sub>i-1</sub> XOR g<sub>i-1</sub>) % n</code>，以及 <code>r<sub>i</sub> = (r<sub>i-1</sub> XOR g<sub>i-1</sub>) % n</code>。</li>
	<li>如果 <code>l<sub>i</sub> &gt; r<sub>i</sub></code>，则交换二者。</li>
</ul>

<p>返回一个布尔数组 <code>ans</code>，其中 <code>ans[i]</code> 在 <code>ans<sub>i</sub> = 1</code> 时为 <code>true</code>，否则为 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,2,1], k = 2, l0 = 1, r0 = 2, q = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[false,true]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th><code>i</code></th>
			<th><code>[l<sub>i</sub>, r<sub>i</sub>]</code></th>
			<th>子数组</th>
			<th>不同数字</th>
			<th>出现次数</th>
			<th>有效性判断</th>
			<th><code>ans[i]</code></th>
			<th><code>[l<sub>i+1</sub>, r<sub>i+1</sub>]</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>[1, 2]</td>
			<td>[2, 2]</td>
			<td>{2} → 1</td>
			<td>{2:2}</td>
			<td><code>false</code>：该子数组包含的不同数字少于 <code>k</code> 个。</td>
			<td><code>ans<sub>0</sub> = 0</code></td>
			<td><code>g<sub>0</sub> = 2 - 1 = 1<br />
			l<sub>1</sub> = (1 XOR 1) % 4 = 0<br />
			r<sub>1</sub> = (2 XOR 1) % 4 = 3 </code></td>
		</tr>
		<tr>
			<td>1</td>
			<td>[0, 3]</td>
			<td>[1, 2, 2, 1]</td>
			<td>{1,2} → 2</td>
			<td>{1:2,2:2}</td>
			<td><code>true</code>：该子数组恰好包含 <code>k</code> 个不同数字，并且每个数字出现的次数都是偶数。</td>
			<td><code>ans<sub>1</sub> = 1</code></td>
			<td>-</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [false, true]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,3,4], k = 1, l0 = 2, r0 = 3, q = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[true,false]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th><code>i</code></th>
			<th><code>[l<sub>i</sub>, r<sub>i</sub>]</code></th>
			<th>子数组</th>
			<th>不同数字</th>
			<th>出现次数</th>
			<th>有效性判断</th>
			<th><code>ans[i]</code></th>
			<th><code>[l<sub>i+1</sub>, r<sub>i+1</sub>]</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>[2, 3]</td>
			<td>[3, 3]</td>
			<td>{3} → 1</td>
			<td>{3:2}</td>
			<td><code>true</code>：该子数组恰好包含 <code>k</code> 个不同数字，并且每个数字出现的次数都是偶数。</td>
			<td><code>ans<sub>0</sub> = 1</code></td>
			<td><code>g<sub>0</sub> = 2 + 3 = 5<br />
			l<sub>1</sub> = (2 XOR 5) % 5 = 7 % 5 = 2<br />
			r<sub>1</sub> = (3 XOR 5) % 5 = 6 % 5 = 1 </code><br />
			由于 <code>l<sub>1</sub> &gt; r<sub>1</sub></code>，交换二者，得到 <code>[l<sub>1</sub>, r<sub>1</sub>] = [1, 2]</code>。</td>
		</tr>
		<tr>
			<td>1</td>
			<td>[1, 2]</td>
			<td>[2, 3]</td>
			<td>{2,3} → 2</td>
			<td>{2:1,3:1}</td>
			<td><code>false</code>：该子数组包含 2 个不同数字，而不是恰好 <code>k = 1</code> 个。</td>
			<td><code>ans<sub>1</sub> = 0</code></td>
			<td>-</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [true, false]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 5 × 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 5 × 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li><code>0 &lt;= l<sub>0</sub> &lt; r<sub>0</sub> &lt;= n - 1</code></li>
	<li><code>1 &lt;= q &lt;= 5 × 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 判定条件与 I 相同，但询问由上一次答案在线生成，且 $n,q$ 达 $5\times 10^5$，连较高的对数复杂度都偏紧。
>
> 生成式询问不能离线重排，必须支持在线。频次全为偶数仍可用线性预处理的前缀异或哈希在常数时间判断；不同值个数则依赖每种值的出现位置或预计算的前缀结构。
>
> 单次判定应降到常数或极短对数，再按规则推出下一对端点。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The predicate is the same as in part I, but queries are generated online from the previous answer, and both $n$ and $q$ reach $5\times 10^5$, which is tight even for heavier log factors.
>
> Generated queries cannot be reordered offline. All-even frequencies still fall to a prefix XOR-hash after linear preprocessing; the distinct-count side uses occurrence lists or prefix structures per value.
>
> Each test should be constant-time or a very short logarithm, after which the next endpoints are derived from the rule.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, k 及在线生成参数"]) --> A["线性预处理前缀异或哈希与各值出现界 minLeft"]
    A --> B["按上一轮结果解码当前在线询问 [l, r]"]
    B --> C["O(1) 检验异或相等且 l 处于 k 个不同值区间"]
    C --> D["累计当前查询布尔结果"]
    D --> E{"是否完成 q 次在线查询?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回总有效查询统计"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4042 Valid K-Unique Subarrays II.js](./4042%20Valid%20K-Unique%20Subarrays%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-k-unique-subarrays-ii/description/
 */

var validSubarrays = function(nums, k, l0, r0, q) {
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

    const ans = new Array(q);
    let l = l0;
    let r = r0;
    for (let i = 0; i < q; i++) {
        const ok =
            ((r - l + 1) & 1) === 0 &&
            pref1[r + 1] === pref1[l] &&
            pref2[r + 1] === pref2[l] &&
            left[r] <= l &&
            l < right[r];
        ans[i] = ok;
        const g = ok ? l + r : r - l;
        let nl = (l ^ g) % n;
        let nr = (r ^ g) % n;
        if (nl > nr) {
            l = nr;
            r = nl;
        } else {
            l = nl;
            r = nr;
        }
    }
    return ans;
};
```

### Go

> 源码：[4042 Valid K-Unique Subarrays II.go](./4042%20Valid%20K-Unique%20Subarrays%20II.go)

```go
// @desc see:https://leetcode.com/problems/valid-k-unique-subarrays-ii/description/

import (
	"math/rand"
	"slices"
)

func validSubarrays(nums []int, k int, l0 int, r0 int, q int) []bool {
	n := len(nums)
	maxVal := slices.Max(nums)

	cnt := make([]int, maxVal+1)
	minLeft := func(targetK int) []int {
		clear(cnt)
		res := make([]int, n)
		for i := range res {
			res[i] = n
		}
		distinct := 0
		l := 0
		for r := 0; r < n; r++ {
			if cnt[nums[r]] == 0 {
				distinct++
			}
			cnt[nums[r]]++
			for distinct == targetK+1 {
				cnt[nums[l]]--
				if cnt[nums[l]] == 0 {
					distinct--
				}
				l++
			}
			if distinct == targetK {
				res[r] = l
			}
		}
		return res
	}

	left := minLeft(k)
	right := minLeft(k - 1)

	h := make([]uint64, maxVal+1)
	pref := make([]uint64, n+1)
	for i, v := range nums {
		if h[v] == 0 {
			h[v] = rand.Uint64() | 1
		}
		pref[i+1] = pref[i] ^ h[v]
	}

	ans := make([]bool, q)
	l, r := l0, r0
	for i := 0; i < q; i++ {
		ok := ((r-l+1)&1) == 0 &&
			pref[r+1] == pref[l] &&
			left[r] <= l &&
			l < right[r]
		ans[i] = ok
		var g int
		if ok {
			g = l + r
		} else {
			g = r - l
		}
		nl := (l ^ g) % n
		nr := (r ^ g) % n
		if nl > nr {
			l, r = nr, nl
		} else {
			l, r = nl, nr
		}
	}
	return ans
}
```

### Rust

> 源码：[4042 Valid K-Unique Subarrays II.rs](./4042%20Valid%20K-Unique%20Subarrays%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-k-unique-subarrays-ii/description/

impl Solution {
    pub fn valid_subarrays(nums: Vec<i32>, k: i32, l0: i32, r0: i32, q: i32) -> Vec<bool> {
        let n = nums.len();
        let max_val = *nums.iter().max().unwrap_or(&0) as usize;

        let mut cnt = vec![0i32; max_val + 1];
        let mut min_left = |target_k: i32| -> Vec<usize> {
            cnt.fill(0);
            let mut res = vec![n; n];
            let mut distinct = 0i32;
            let mut l = 0usize;
            for r in 0..n {
                let vr = nums[r] as usize;
                if cnt[vr] == 0 {
                    distinct += 1;
                }
                cnt[vr] += 1;
                while distinct == target_k + 1 {
                    let vl = nums[l] as usize;
                    cnt[vl] -= 1;
                    if cnt[vl] == 0 {
                        distinct -= 1;
                    }
                    l += 1;
                }
                if distinct == target_k {
                    res[r] = l;
                }
            }
            res
        };

        let left = min_left(k);
        let right = min_left(k - 1);

        let mut seed: u64 = 0x9e37_79b9_7f4a_7c15;
        let mut next_u32 = || -> u32 {
            seed ^= seed << 13;
            seed ^= seed >> 7;
            seed ^= seed << 17;
            ((seed as u32) % u32::MAX) + 1
        };

        let mut h1 = vec![0u32; max_val + 1];
        let mut h2 = vec![0u32; max_val + 1];
        let mut pref1 = vec![0u32; n + 1];
        let mut pref2 = vec![0u32; n + 1];
        for i in 0..n {
            let v = nums[i] as usize;
            if h1[v] == 0 {
                h1[v] = next_u32();
                h2[v] = next_u32();
            }
            pref1[i + 1] = pref1[i] ^ h1[v];
            pref2[i + 1] = pref2[i] ^ h2[v];
        }

        let q = q as usize;
        let mut ans = Vec::with_capacity(q);
        let mut l = l0 as usize;
        let mut r = r0 as usize;
        for _ in 0..q {
            let ok = ((r - l + 1) & 1) == 0
                && pref1[r + 1] == pref1[l]
                && pref2[r + 1] == pref2[l]
                && left[r] <= l
                && l < right[r];
            ans.push(ok);
            let g = if ok { l + r } else { r - l };
            let nl = (l ^ g) % n;
            let nr = (r ^ g) % n;
            if nl > nr {
                l = nr;
                r = nl;
            } else {
                l = nl;
                r = nr;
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
- 题目来源：[力扣中文 #4042](https://leetcode.cn/problems/valid-k-unique-subarrays-ii/description/) · [LeetCode #4042](https://leetcode.com/problems/valid-k-unique-subarrays-ii/description/)。
