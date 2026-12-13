# [3404. 统计特殊子序列的数目 (Count Special Subsequences)](https://leetcode.cn/problems/count-special-subsequences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-special-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-special-subsequences/description/) | 源码：[JavaScript](./3404%20Count%20Special%20Subsequences.js) · [Go](./3404%20Count%20Special%20Subsequences.go) · [Rust](./3404%20Count%20Special%20Subsequences.rs)

## 题目描述

<p>给你一个只包含正整数的数组&nbsp;<code>nums</code>&nbsp;。</p>

<p><strong>特殊子序列</strong>&nbsp;是一个长度为 4 的子序列，用下标&nbsp;<code>(p, q, r, s)</code>&nbsp;表示，它们满足&nbsp;<code>p &lt; q &lt; r &lt; s</code>&nbsp;，且这个子序列 <strong>必须</strong>&nbsp;满足以下条件：</p>

<ul>
	<li><code>nums[p] * nums[r] == nums[q] * nums[s]</code></li>
	<li>相邻坐标之间至少间隔&nbsp;<strong>一个</strong>&nbsp;数字。换句话说，<code>q - p &gt; 1</code>&nbsp;，<code>r - q &gt; 1</code> 且&nbsp;<code>s - r &gt; 1</code>&nbsp;。</li>
</ul>

<p>子序列指的是从原数组中删除零个或者更多元素后，剩下元素不改变顺序组成的数字序列。</p>

<p>请你返回 <code>nums</code>&nbsp;中不同 <strong>特殊子序列</strong>&nbsp;的数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4,3,6,1]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p><code>nums</code>&nbsp;中只有一个特殊子序列。</p>

<ul>
	<li><code>(p, q, r, s) = (0, 2, 4, 6)</code>&nbsp;：
	<ul>
		<li>对应的元素为&nbsp;<code>(1, 3, 3, 1)</code>&nbsp;。</li>
		<li><code>nums[p] * nums[r] = nums[0] * nums[4] = 1 * 3 = 3</code></li>
		<li><code>nums[q] * nums[s] = nums[2] * nums[6] = 3 * 1 = 3</code></li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,4,3,4,3,4,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><b>解释：</b></p>

<p><code>nums</code>&nbsp;中共有三个特殊子序列。</p>

<ul>
	<li><code>(p, q, r, s) = (0, 2, 4, 6)</code>&nbsp;：
	<ul>
		<li>对应元素为&nbsp;<code>(3, 3, 3, 3)</code>&nbsp;。</li>
		<li><code>nums[p] * nums[r] = nums[0] * nums[4] = 3 * 3 = 9</code></li>
		<li><code>nums[q] * nums[s] = nums[2] * nums[6] = 3 * 3 = 9</code></li>
	</ul>
	</li>
	<li><code>(p, q, r, s) = (1, 3, 5, 7)</code>&nbsp;：
	<ul>
		<li>对应元素为&nbsp;<code>(4, 4, 4, 4)</code>&nbsp;。</li>
		<li><code>nums[p] * nums[r] = nums[1] * nums[5] = 4 * 4 = 16</code></li>
		<li><code>nums[q] * nums[s] = nums[3] * nums[7] = 4 * 4 = 16</code></li>
	</ul>
	</li>
	<li><code>(p, q, r, s) = (0, 2, 5, 7)</code>&nbsp;：
	<ul>
		<li>对应元素为&nbsp;<code>(3, 3, 4, 4)</code>&nbsp;。</li>
		<li><code>nums[p] * nums[r] = nums[0] * nums[5] = 3 * 4 = 12</code></li>
		<li><code>nums[q] * nums[s] = nums[2] * nums[7] = 3 * 4 = 12</code></li>
	</ul>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>7 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 特殊子序列要求下标满足间隔条件，且 $a/b=c/d$。直接四重枚举在 $n\le 1000$ 时为 $O(n^4)$，不可行；即使枚举两对端点也需避免重复的比例判断。
>
> 比例相等等价于约分后的有序对相同。若先固定右侧对 $(c,d)$ 的约分结果，再查左侧对 $(a,b)$，则每次查询为 $O(1)$。
>
> 为此先统计所有合法 $(r,s)$ 的约分键 $(\lfloor d/g\rfloor,\lfloor c/g\rfloor)$。随后按 $q$ 从左向右扫描：用已有计数回答以 $q$ 为第二元的询问，再把将要越过的 $(c,d)$ 从计数中删去，保证 $p<q<r<s$ 的间隔。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A special subsequence needs spaced indices and $a/b=c/d$. A four-fold enumeration is $O(n^4)$ for $n\le 1000$. Even pairing the two ends twice still needs a cheap equality test for ratios.
>
> Equal ratios mean the reduced ordered pairs coincide. If we index every valid right pair $(c,d)$ by its reduced key, a left pair $(a,b)$ can be queried in $O(1)$.
>
> We first count all legal $(r,s)$ under the key $(\lfloor d/g\rfloor,\lfloor c/g\rfloor)$. Then we scan $q$ from left to right: answer queries that use this $q$ as the second term, and remove $(c,d)$ pairs that would violate $p<q<r<s$ after $q$ advances.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["预处理右侧合法对 (r, s) 的约分键 (d/g, c/g) 计数"]
    A --> B["从左到右扫描中间下标 q"]
    B --> C["从计数表移除与 q 间距不足的右侧对"]
    C --> D["枚举左侧下标 p ≤ q-2 算出约分键 (a/g, b/g)"]
    D --> E["查询哈希表对应右侧计数累加到 ans"]
    E --> Z(["返回特殊子序列总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3404 Count Special Subsequences.js](./3404%20Count%20Special%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-special-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function numberOfSubsequences(nums) {
    const n = nums.length;
    const cnt = new Map();
    function gcd(a, b) {
        while(b !== 0){
            [a, b] = [
                b,
                a % b
            ];
        }
        return a;
    }
    for(let r = 4; r < n - 2; r++){
        const c = nums[r];
        for(let s = r + 2; s < n; s++){
            const d = nums[s];
            const g = gcd(c, d);
            const key = d / g << 12 | c / g;
            cnt.set(key, (cnt.get(key) || 0) + 1);
        }
    }
    let ans = 0;
    for(let q = 2; q < n - 4; q++){
        const b = nums[q];
        for(let p = 0; p < q - 1; p++){
            const a = nums[p];
            const g = gcd(a, b);
            const key = a / g << 12 | b / g;
            ans += cnt.get(key) || 0;
        }
        const c = nums[q + 2];
        for(let s = q + 4; s < n; s++){
            const d = nums[s];
            const g = gcd(c, d);
            const key = d / g << 12 | c / g;
            cnt.set(key, (cnt.get(key) || 0) - 1);
        }
    }
    return ans;
}
```

### Go

> 源码：[3404 Count Special Subsequences.go](./3404%20Count%20Special%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/count-special-subsequences/description/

func numberOfSubsequences(nums []int) (ans int64) {
	n := len(nums)
	cnt := make(map[int]int)
	gcd := func(a, b int) int {
		for b != 0 {
			a, b = b, a%b
		}
		return a
	}
	for r := 4; r < n-2; r++ {
		c := nums[r]
		for s := r + 2; s < n; s++ {
			d := nums[s]
			g := gcd(c, d)
			key := ((d / g) << 12) | (c / g)
			cnt[key]++
		}
	}
	for q := 2; q < n-4; q++ {
		b := nums[q]
		for p := 0; p < q-1; p++ {
			a := nums[p]
			g := gcd(a, b)
			key := ((a / g) << 12) | (b / g)
			ans += int64(cnt[key])
		}
		c := nums[q+2]
		for s := q + 4; s < n; s++ {
			d := nums[s]
			g := gcd(c, d)
			key := ((d / g) << 12) | (c / g)
			cnt[key]--
		}
	}
	return
}
```

### Rust

> 源码：[3404 Count Special Subsequences.rs](./3404%20Count%20Special%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/count-special-subsequences/description/

use std::collections::HashMap;

impl Solution {
    pub fn number_of_subsequences(nums: Vec<i32>) -> i64 {
        fn gcd(mut a: i32, mut b: i32) -> i32 {
            while b != 0 {
                let r = a % b;
                a = b;
                b = r;
            }
            a
        }

        let n = nums.len();
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        for r in 4..n.saturating_sub(2) {
            let c = nums[r];
            for s in (r + 2)..n {
                let d = nums[s];
                let g = gcd(c, d);
                let key = ((d / g) << 12) | (c / g);
                *cnt.entry(key).or_insert(0) += 1;
            }
        }

        let mut ans = 0i64;
        for q in 2..n.saturating_sub(4) {
            let b = nums[q];
            for p in 0..(q - 1) {
                let a = nums[p];
                let g = gcd(a, b);
                let key = ((a / g) << 12) | (b / g);
                ans += cnt.get(&key).copied().unwrap_or(0) as i64;
            }
            let c = nums[q + 2];
            for s in (q + 4)..n {
                let d = nums[s];
                let g = gcd(c, d);
                let key = ((d / g) << 12) | (c / g);
                if let Some(v) = cnt.get_mut(&key) {
                    *v -= 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3404](https://leetcode.cn/problems/count-special-subsequences/description/) · [LeetCode #3404](https://leetcode.com/problems/count-special-subsequences/description/)。
