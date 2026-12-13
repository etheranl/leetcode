# [3994. 划分数组的最少相邻交换次数 (Minimum Adjacent Swaps to Partition Array)](https://leetcode.cn/problems/minimum-adjacent-swaps-to-partition-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-adjacent-swaps-to-partition-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/description/) | 源码：[JavaScript](./3994%20Minimum%20Adjacent%20Swaps%20to%20Partition%20Array.js) · [Go](./3994%20Minimum%20Adjacent%20Swaps%20to%20Partition%20Array.go) · [Rust](./3994%20Minimum%20Adjacent%20Swaps%20to%20Partition%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>a</code> 和 <code>b</code>，满足 <code>a &lt; b</code>。</p>

<p>如果一个数组可以按顺序分成三个 <strong>连续</strong> 的部分，并且满足以下条件，则称其为 <strong>好数组</strong>：</p>

<ul>
	<li>第一部分中的每个元素都 <strong>小于</strong> <code>a</code>。</li>
	<li>第二部分中的每个元素都 <strong>在</strong> 闭区间 <code>[a, b]</code> 内。</li>
	<li>第三部分中的每个元素都 <strong>大于</strong> <code>b</code>。</li>
</ul>

<p>这三个部分中的任意一个都 <strong>可以</strong> 为空。</p>

<p>在一次 <strong>相邻交换</strong> 中，你可以交换 <code>nums</code> 的两个 <strong>相邻</strong> 元素。</p>

<p>返回使 <code>nums</code> 成为好数组所需的 <strong>最少</strong> 相邻交换次数。由于答案可能非常大，请将其对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,2,4,5,6], a = 3, b = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>交换 <code>nums[1]</code> 和 <code>nums[2]</code>。数组变为 <code>[1, 2, 3, 4, 5, 6]</code>。</li>
	<li>这个数组是好数组，因为它可以分为 <code>[1, 2]</code>、<code>[3, 4]</code> 和 <code>[5, 6]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [9,7,5,3], a = 4, b = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>一种最佳交换序列如下：</p>

<ul>
	<li>交换 <code>nums[2]</code> 和 <code>nums[3]</code>。数组变为 <code>[9, 7, 3, 5]</code>。</li>
	<li>交换 <code>nums[1]</code> 和 <code>nums[2]</code>。数组变为 <code>[9, 3, 7, 5]</code>。</li>
	<li>交换 <code>nums[0]</code> 和 <code>nums[1]</code>。数组变为 <code>[3, 9, 7, 5]</code>。</li>
	<li>交换 <code>nums[1]</code> 和 <code>nums[2]</code>。数组变为 <code>[3, 7, 9, 5]</code>。</li>
	<li>交换 <code>nums[2]</code> 和 <code>nums[3]</code>。数组变为 <code>[3, 7, 5, 9]</code>。</li>
	<li>这个数组是好数组，因为它可以分为 <code>[3]</code>、<code>[7, 5]</code> 和 <code>[9]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,7,5,9], a = 4, b = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>该数组已经是好数组。不需要交换。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= a &lt; b &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 相邻交换的次数等于各元素到达目标相对次序的逆序。三个桶是 $(-\infty,a)$、 $[a,b]$、 $(b,+\infty)$，目标是这三类从左到右排好，同类内部相对次序可保持。
>
> 把每个元素映射为类型 $0/1/2$，问题化为把类型序列用相邻交换变成有序，答案为需要越过的逆序对数。 $n$ 较大时用树状数组统计即可。
>
> 仓库中该题尚无实现代码，思考止于「三类型排序的逆序数」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Adjacent swaps count inversions relative to a target order. The three buckets are $(-\infty,a)$, $[a,b]$, $(b,+\infty)$, and they must appear in that order; order inside a bucket may stay.
>
> Map every value to a type $0/1/2$. Sorting that type sequence by adjacent swaps costs the number of type inversions, which a Fenwick tree can count.
>
> This directory has no implemented solution yet; the walkthrough stops at inversions of three types.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, a, b"]) --> A["初始化 result = 0, cnt1 = 0, cnt2 = 0"]
    A --> B{"遍历元素 x = nums[i]?"}
    B -->|"否"| Z(["返回 result mod 1000000007"])
    B -->|"是"| C{"x 处于哪个区间?"}
    C -->|"x 小于 a"| D["result 累加 cnt1 + cnt2"]
    C -->|"a ≤ x ≤ b"| E["cnt1 加 1, result 累加 cnt2"]
    C -->|"x 大于 b"| F["cnt2 加 1"]
    D --> B
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3994 Minimum Adjacent Swaps to Partition Array.js](./3994%20Minimum%20Adjacent%20Swaps%20to%20Partition%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var minAdjacentSwaps = function(nums, a, b) {
    const MOD = 1000000007;
    let result = 0;
    let cnt1 = 0;
    let cnt2 = 0;
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        if (x < a) {
            result = (result + cnt1 + cnt2) % MOD;
        } else if (x <= b) {
            cnt1++;
            result = (result + cnt2) % MOD;
        } else {
            cnt2++;
        }
    }
    return result;
};
```

### Go

> 源码：[3994 Minimum Adjacent Swaps to Partition Array.go](./3994%20Minimum%20Adjacent%20Swaps%20to%20Partition%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/description/

// 模板来源 https://leetcode.cn/discuss/post/3583665/
type fenwick []int

// a[i] 增加 val
// 1 <= i <= n
// 时间复杂度 O(log n)
func (f fenwick) update(i int, val int) {
	for ; i < len(f); i += i & -i {
		f[i] += val
	}
}

// 求前缀和 a[1] + ... + a[i]
// 1 <= i <= n
// 时间复杂度 O(log n)
func (f fenwick) pre(i int) (res int) {
	for ; i > 0; i &= i - 1 {
		res += f[i]
	}
	return
}

// 求区间和 a[l] + ... + a[r]
// 1 <= l <= r <= n
// 时间复杂度 O(log n)
func (f fenwick) query(l, r int) int {
	return f.pre(r) - f.pre(l-1)
}

func minOperations(nums, locked []int, k int) (ans int) {
	n := len(nums)
	t := make(fenwick, n+1)
	for i := 0; i < n; {
		if nums[i] == i+1 { // nums[i] 已在正确位置上
			i++
			continue
		}
		mx := -1
		for ; i < n && mx != i; i++ {
			if locked[i] > 0 {
				if k == 0 { // 无法解锁
					return -1
				}
				k--
				ans++
			}
			x := nums[i]
			v := n + 1 - x
			ans += t.pre(v) // x 与其左侧元素的逆序对个数
			t.update(v, 1)
			mx = max(mx, x)
		}
	}
	return
}
```

### Rust

> 源码：[3994 Minimum Adjacent Swaps to Partition Array.rs](./3994%20Minimum%20Adjacent%20Swaps%20to%20Partition%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/description/

impl Solution {
    pub fn min_adjacent_swaps(nums: Vec<i32>, a: i32, b: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut result = 0i64;
        let mut cnt1 = 0i64;
        let mut cnt2 = 0i64;
        for &x in &nums {
            if x < a {
                result = (result + cnt1 + cnt2) % MOD;
            } else if x <= b {
                cnt1 += 1;
                result = (result + cnt2) % MOD;
            } else {
                cnt2 += 1;
            }
        }
        result as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3994](https://leetcode.cn/problems/minimum-adjacent-swaps-to-partition-array/description/) · [LeetCode #3994](https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/description/)。
