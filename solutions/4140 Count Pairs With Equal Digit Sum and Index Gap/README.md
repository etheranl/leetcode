# [4140. 统计数位和相等且满足下标间距的数对 (Count Pairs With Equal Digit Sum and Index Gap)](https://leetcode.cn/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/) | 源码：[JavaScript](./4140%20Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap.js) · [Go](./4140%20Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap.go) · [Rust](./4140%20Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>d</code>。</p>

<p>如果下标对 <code>(i, j)</code> 满足以下条件，则称它是&nbsp;<strong>有效</strong>&nbsp;下标对：</p>


<ul>
	<li><code>0 &lt;= i &lt; j &lt;&nbsp;n</code></li>
	<li><code>j - i &gt;= d</code></li>
	<li><code>nums[i]</code> 和 <code>nums[j]</code> 的数位和相等。</li>
</ul>

<p>返回有效下标对的 <strong>数量</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [12,21,30,3], d = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中各元素的数位和依次为 <code>[3, 3, 3, 3]</code>。</p>

<p>如果下标对 <code>(i, j)</code> 对应的两个元素的数位和相等，且 <code>j - i &gt;= 1</code>，则该下标对是有效下标对。</p>

<p>有效下标对如下：</p>

<ul>
	<li>当 <code>i = 0</code> 时，有 <code>(0, 1)</code>、<code>(0, 2)</code>、<code>(0, 3)</code></li>
	<li>当 <code>i = 1</code> 时，有 <code>(1, 2)</code>、<code>(1, 3)</code></li>
	<li>当 <code>i = 2</code> 时，有 <code>(2, 3)</code></li>
</ul>

<p>因此，答案为 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [13,23,5,31], d = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中各元素的数位和依次为 <code>[4, 5, 5, 4]</code>。</p>

<p>如果下标对 <code>(i, j)</code> 对应的两个元素的数位和相等，且 <code>j - i &gt;= 2</code>，则该下标对是有效下标对。</p>

<p>唯一有效下标对是 <code>(0, 3)</code>。因此，答案为 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5], d = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>由于数组中只有一个元素，不存在满足 <code>0 &lt;= i &lt; j &lt; n</code> 的下标对 <code>(i, j)</code>。</p>

<p>因此，答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= d &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数数组 + 延迟入桶枚举右端点

> **思考**
>
> $n \le 10^5$，枚举所有数对需要 $O(n^2)$ 会超时。对于固定的右端点 $j$，合法的左端点恰好是区间 $[0, j - d]$ 中所有与 `nums[j]` 数位和相同的下标。
>
> 当 $j$ 从 $d$ 递增到 $n - 1$ 时，合法左端点集合每次只会新增一个元素 $j - d$；同时 $\textit{nums}[i] \le 10^9$，数位和最大不超过 $9 \times 9 = 81$，用长度 $82$ 的定长数组就能 $O(1)$ 统计。

1. 先预处理数组 `ds`（`Uint8Array`），算出每个 `nums[i]` 的十进制各位数字之和。
2. 开辟长度为 `82` 的计数数组 `cnt`（因为 $1 \le \textit{nums}[i] \le 10^9$，最大数位和为 $999{,}999{,}999$ 对应的 $81$），用于统计当前满足 $i \le j - d$ 的各数位和出现次数。
3. 枚举右端点 $j$ 从 $d$ 到 $n - 1$：
   - 将新进入合法范围的左端点 $j - d$ 计入：`cnt[ds[j - d]]++`；
   - 此时 `cnt[ds[j]]` 即为所有满足 $0 \le i \le j - d$ 且数位和等于 `ds[j]` 的下标 $i$ 的数量，累加至 `ans`。

遍历结束后返回 `ans`。

时间复杂度 $O(n \log U)$，空间复杂度 $O(n)$（计数数组 `cnt` 为固定大小 $82$）。其中 $n$ 是数组 `nums` 的长度，$U = \max(\textit{nums})$（十进制位数至多 $10$ 位）。

## Solution Explanation (English)

### Solution 1: Counting Array + Delayed Bucket Insertion (Enumerating Right Endpoint)

> **Thinking**
>
> With $n \le 10^5$, enumerating all pairs takes $O(n^2)$ and times out. For a fixed right endpoint $j$, the valid left endpoints are precisely those indices in $[0, j - d]$ whose digit sum equals that of `nums[j]`.
>
> As $j$ increases from $d$ to $n - 1$, the set of valid left endpoints gains only a single new element $j - d$ at each step. Furthermore, since $\textit{nums}[i] \le 10^9$, the digit sum is at most $9 \times 9 = 81$, so a fixed-size array of length $82$ suffices for $O(1)$ counting.

1. Precompute an array `ds` (`Uint8Array`) storing the base-10 digit sum of each `nums[i]`.
2. Allocate a counting array `cnt` of length `82` (since $1 \le \textit{nums}[i] \le 10^9$, the maximum digit sum is $81$, achieved by $999{,}999{,}999$) to track the frequency of each digit sum among indices $i \le j - d$.
3. Enumerate the right endpoint $j$ from $d$ to $n - 1$:
   - Insert the newly eligible left endpoint $j - d$ into the bucket: `cnt[ds[j - d]]++`;
   - Now `cnt[ds[j]]` gives the number of indices $i$ satisfying $0 \le i \le j - d$ with digit sum equal to `ds[j]`; add this count to `ans`.

Return `ans` after the loop.

The time complexity is $O(n \log U)$, and the space complexity is $O(n)$ (the counting array `cnt` has a fixed size of $82$), where $n$ is the length of `nums` and $U = \max(\textit{nums})$ (at most $10$ decimal digits).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与间距 d"]) --> A["预处理每个元素各位数字之和 ds[i] (0 到 81)"]
    A --> B["初始化定长频次桶 cnt[82] 与计数 ans = 0"]
    B --> C["右端点 j 从 d 遍历至 n - 1"]
    C --> D["将新达标的左端点 j - d 的数位和计入桶 cnt[ds[j-d]]"]
    D --> E["累加同数位和配对数 ans += cnt[ds[j]]"]
    E --> C
    C -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4140 Count Pairs With Equal Digit Sum and Index Gap.js](./4140%20Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/
 */

/**
 * @param {number[]} nums
 * @param {number} d
 * @return {number}
 */
var countPairs = function(nums, d) {
  const n = nums.length;
  const ds = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    let x = nums[i], sum = 0;
    while (x > 0) {
      sum += x % 10;
      x = Math.floor(x / 10);
    }
    ds[i] = sum;
  }

  const cnt = new Int32Array(82);
  let ans = 0;
  for (let j = d; j < n; j++) {
    cnt[ds[j - d]]++;
    ans += cnt[ds[j]];
  }
  return ans;
};
```

### Go

> 源码：[4140 Count Pairs With Equal Digit Sum and Index Gap.go](./4140%20Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap.go)

```go
// @desc see:https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/

func countPairs(nums []int, d int) int64 {
	n := len(nums)
	ds := make([]int, n)
	for i, x := range nums {
		sum := 0
		for x > 0 {
			sum += x % 10
			x /= 10
		}
		ds[i] = sum
	}

	var cnt [82]int
	var ans int64
	for j := d; j < n; j++ {
		cnt[ds[j-d]]++
		ans += int64(cnt[ds[j]])
	}
	return ans
}
```

### Rust

> 源码：[4140 Count Pairs With Equal Digit Sum and Index Gap.rs](./4140%20Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap.rs)

```rust
// @desc see:https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/

impl Solution {
    pub fn count_pairs(nums: Vec<i32>, d: i32) -> i64 {
        let n = nums.len();
        let ds: Vec<usize> = nums
            .iter()
            .map(|&val| {
                let mut x = val;
                let mut sum = 0usize;
                while x > 0 {
                    sum += (x % 10) as usize;
                    x /= 10;
                }
                sum
            })
            .collect();

        let mut cnt = [0i64; 83];
        let mut ans = 0i64;
        let d = d as usize;
        for j in d..n {
            cnt[ds[j - d]] += 1;
            ans += cnt[ds[j]];
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目来源：[力扣中文 #4140](https://leetcode.cn/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/) · [LeetCode #4140](https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/)。
