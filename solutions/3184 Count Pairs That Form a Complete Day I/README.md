# [3184. 构成整天的下标对数目 I (Count Pairs That Form a Complete Day I)](https://leetcode.cn/problems/count-pairs-that-form-a-complete-day-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-pairs-that-form-a-complete-day-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-pairs-that-form-a-complete-day-i/description/) | 源码：[JavaScript](./3184%20Count%20Pairs%20That%20Form%20a%20Complete%20Day%20I.js) · [Go](./3184%20Count%20Pairs%20That%20Form%20a%20Complete%20Day%20I.go) · [Rust](./3184%20Count%20Pairs%20That%20Form%20a%20Complete%20Day%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>hours</code>，表示以 <strong>小时 </strong>为单位的时间，返回一个整数，表示满足 <code>i &lt; j</code> 且 <code>hours[i] + hours[j]</code> 构成 <strong>整天 </strong>的下标对&nbsp;<code>i</code>, <code>j</code> 的数目。</p>

<p><strong>整天 </strong>定义为时间持续时间是 24 小时的 <strong>整数倍 </strong>。</p>

<p>例如，1 天是 24 小时，2 天是 48 小时，3 天是 72 小时，以此类推。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">hours = [12,12,30,24,24]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>构成整天的下标对分别是 <code>(0, 1)</code> 和 <code>(3, 4)</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">hours = [72,48,24,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>构成整天的下标对分别是 <code>(0, 1)</code>、<code>(0, 2)</code> 和 <code>(1, 2)</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= hours.length &lt;= 100</code></li>
	<li><code>1 &lt;= hours[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 两时间之和为 $24$ 的倍数。双重枚举在 I 的长度下可行，但模 $24$ 后只有 $24$ 个桶。
>
> 扫到 $x$ 时，与它配对的余数是 $(24-x\bmod 24)\bmod 24$，查已出现次数即可。
>
> 先累加再把 $x\bmod 24$ 入表，保证下标 $i<j$。空间为常数 $24$。

我们可以用一个哈希表或者一个长度为 $24$ 的数组 $\textit{cnt}$ 来记录每个小时数模 $24$ 的出现次数。

遍历数组 $\textit{hours}$，对于每个小时数 $x$，我们可以得出与 $x$ 相加为 $24$ 的倍数，且模 $24$ 之后的数为 $(24 - x \bmod 24) \bmod 24$。累加这个数在哈希表或者数组中的出现次数即可。然后我们将 $x$ 的模 $24$ 的出现次数加一。

遍历完数组 $\textit{hours}$ 后，我们就可以得到满足题意的下标对数目。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为数组 $\textit{hours}$ 的长度，而 $C=24$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> A pair sums to a multiple of $24$. A double loop works for part I, but residues live in only $24$ buckets.
>
> When $x$ arrives, pairs come from the already-seen remainder $(24-x\bmod 24)\bmod 24$.
>
> Add that count first, then increment $x\bmod 24$, so only pairs with $i<j$ are taken.

We can use a hash table or an array $\textit{cnt}$ of length $24$ to record the occurrence count of each hour modulo $24$.

Iterate through the array $\textit{hours}$. For each hour $x$, we can find the number that, when added to $x$, results in a multiple of $24$, and after modulo $24$, this number is $(24 - x \bmod 24) \bmod 24$. We then accumulate the occurrence count of this number from the hash table or array. After that, we increment the occurrence count of $x$ modulo $24$ by one.

After iterating through the array $\textit{hours}$, we can obtain the number of index pairs that meet the problem requirements.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the array $\textit{hours}$, and $C=24$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 hours"]) --> A["初始化长 24 的余数计数 cnt"]
    A --> B["遍历小时数 x"]
    B --> C["计算配对余数 r = (24 - x % 24) % 24"]
    C --> D["将 cnt[r] 累加进答案 ans"]
    D --> E["令 cnt[x % 24] 自增 1"]
    E --> B
    B --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3184 Count Pairs That Form a Complete Day I.js](./3184%20Count%20Pairs%20That%20Form%20a%20Complete%20Day%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-pairs-that-form-a-complete-day-i/description/
 */

/**
 * @param {number[]} hours
 * @return {number}
 */
function countCompleteDayPairs(hours) {
    const cnt = Array(24).fill(0);
    let ans = 0;
    for (const x of hours){
        ans += cnt[(24 - x % 24) % 24];
        ++cnt[x % 24];
    }
    return ans;
}
```

### Go

> 源码：[3184 Count Pairs That Form a Complete Day I.go](./3184%20Count%20Pairs%20That%20Form%20a%20Complete%20Day%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-pairs-that-form-a-complete-day-i/description/

func countCompleteDayPairs(hours []int) (ans int) {
	cnt := [24]int{}
	for _, x := range hours {
		ans += cnt[(24-x%24)%24]
		cnt[x%24]++
	}
	return
}
```

### Rust

> 源码：[3184 Count Pairs That Form a Complete Day I.rs](./3184%20Count%20Pairs%20That%20Form%20a%20Complete%20Day%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-pairs-that-form-a-complete-day-i/description/

impl Solution {
    pub fn count_complete_day_pairs(hours: Vec<i32>) -> i32 {
        let mut counts = [0; 24];
        let mut result = 0;

        for hour in hours {
            let hour = (hour.cast_unsigned() % 24) as usize;

            result += counts[if hour == 0 { 0 } else { 24 - hour }];
            counts[hour] += 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3184](https://leetcode.cn/problems/count-pairs-that-form-a-complete-day-i/description/) · [LeetCode #3184](https://leetcode.com/problems/count-pairs-that-form-a-complete-day-i/description/)。
