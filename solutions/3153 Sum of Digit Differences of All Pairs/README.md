# [3153. 所有数对中数位差之和 (Sum of Digit Differences of All Pairs)](https://leetcode.cn/problems/sum-of-digit-differences-of-all-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-digit-differences-of-all-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-digit-differences-of-all-pairs/description/) | 源码：[JavaScript](./3153%20Sum%20of%20Digit%20Differences%20of%20All%20Pairs.js) · [Go](./3153%20Sum%20of%20Digit%20Differences%20of%20All%20Pairs.go) · [Rust](./3153%20Sum%20of%20Digit%20Differences%20of%20All%20Pairs.rs)

## 题目描述

<p>你有一个数组&nbsp;<code>nums</code>&nbsp;，它只包含 <strong>正</strong>&nbsp;整数，所有正整数的数位长度都 <strong>相同</strong>&nbsp;。</p>

<p>两个整数的 <strong>数位差</strong>&nbsp;指的是两个整数 <b>相同</b>&nbsp;位置上不同数字的数目。</p>

<p>请你返回 <code>nums</code>&nbsp;中 <strong>所有</strong>&nbsp;整数对里，<strong>数位差之和。</strong></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [13,23,12]</span></p>

<p><b>输出：</b>4</p>

<p><strong>解释：</strong><br />
计算过程如下：<br />
-&nbsp;<strong>1</strong>3 和&nbsp;<strong>2</strong>3 的数位差为&nbsp;1 。<br />
- 1<strong>3</strong> 和 1<strong>2</strong>&nbsp;的数位差为&nbsp;1 。<br />
-&nbsp;<strong>23</strong> 和&nbsp;<strong>12</strong>&nbsp;的数位差为&nbsp;2 。<br />
所以所有整数数对的数位差之和为&nbsp;<code>1 + 1 + 2 = 4</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [10,10,10,10]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong><br />
数组中所有整数都相同，所以所有整数数对的数位不同之和为 0 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt; 10<sup>9</sup></code></li>
	<li><code>nums</code>&nbsp;中的整数都有相同的数位长度。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 所有数对在各位上的不同次数之和。两两比较是 $O(n^2m)$， $n$ 可达 $10^5$。
>
> 各位独立：同一数位上，值为 $v$ 的数与其余 $n-v$ 个数各贡献 $1$，再除以 $2$ 避免重复。
>
> 按位从低到高取模 $10$，用计数器统计 $0..9$，累加 $v(n-v)/2$。位数 $m$ 为常数级。

我们先获取数组中数字的位数 $m$，然后对于每一位，我们统计数组 $\textit{nums}$ 中每个数字在该位上的出现次数，记为 $\textit{cnt}$。那么在该位上，所有数对的数位不同之和为：

$$
\sum_{v \in \textit{cnt}} v \times (n - v)
$$

其中 $n$ 是数组的长度。我们将所有位的数位不同之和相加，再除以 $2$ 即可得到答案。

时间复杂度 $O(nm)$，空间复杂度 $O(C)$。其中 $n$ 和 $m$ 分别是数组的长度和数字的位数；而 $C$ 是常数，本题中 $C = 10$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Sum digit-wise mismatches over every pair. Pairwise comparison is $O(n^2m)$ and $n$ can be $10^5$.
>
> Digits are independent. In one place, $v$ copies of a digit mismatch the other $n-v$ numbers; divide by two to uncount pairs twice.
>
> Peel the last digit of every value, count $0..9$, and add $v(n-v)/2$. There are only a few digit places.

First, we get the number of digits $m$ in the array. Then for each digit, we count the occurrence of each number at this digit in the array `nums`, denoted as $\textit{cnt}$. Therefore, the sum of the digit differences of all number pairs at this digit is:

$$
\sum_{v \in \textit{cnt}} v \times (n - v)
$$

where $n$ is the length of the array. We add up the digit differences of all digits and divide by $2$ to get the answer.

The time complexity is $O(nm)$, and the space complexity is $O(C)$, where $n$ and $m$ are the length of the array and the number of digits in the numbers, respectively; and $C$ is a constant, in this problem $C = 10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["计算位数 m 并初始化 ans = 0"]
    A --> B["按十进制数位 k 遍历 0 至 m-1"]
    B --> C["统计 nums[i] % 10 到 cnt[0..9]"]
    C --> D["nums[i] 整除 10"]
    D --> E["累加 cnt[v] * (n - cnt[v]) / 2"]
    E --> B
    B --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3153 Sum of Digit Differences of All Pairs.js](./3153%20Sum%20of%20Digit%20Differences%20of%20All%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-digit-differences-of-all-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumDigitDifferences(nums) {
    const n = nums.length;
    const m = Math.floor(Math.log10(nums[0])) + 1;
    let ans = BigInt(0);
    for(let k = 0; k < m; ++k){
        const cnt = Array(10).fill(0);
        for(let i = 0; i < n; ++i){
            ++cnt[nums[i] % 10];
            nums[i] = Math.floor(nums[i] / 10);
        }
        for(let i = 0; i < 10; ++i){
            ans += BigInt(cnt[i]) * BigInt(n - cnt[i]);
        }
    }
    ans /= BigInt(2);
    return Number(ans);
}
```

### Go

> 源码：[3153 Sum of Digit Differences of All Pairs.go](./3153%20Sum%20of%20Digit%20Differences%20of%20All%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-digit-differences-of-all-pairs/description/

func sumDigitDifferences(nums []int) (ans int64) {
	n := len(nums)
	m := int(math.Floor(math.Log10(float64(nums[0])))) + 1
	for k := 0; k < m; k++ {
		cnt := [10]int{}
		for i, x := range nums {
			cnt[x%10]++
			nums[i] /= 10
		}
		for _, v := range cnt {
			ans += int64(v) * int64(n-v)
		}
	}
	ans /= 2
	return
}
```

### Rust

> 源码：[3153 Sum of Digit Differences of All Pairs.rs](./3153%20Sum%20of%20Digit%20Differences%20of%20All%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-digit-differences-of-all-pairs/description/

impl Solution {
    pub fn sum_digit_differences(nums: Vec<i32>) -> i64 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut cache = [(0_u32, [0_u32; 10]); 10];

        let cache = nums
            .first()
            .copied()
            .and_then(|first| cache.get_mut(..first.checked_ilog10()? as usize + 1))
            .unwrap_or(&mut []);

        let mut result = 0;

        for mut num in nums {
            for (total, details) in &mut *cache {
                let digit = num % 10;

                num /= 10;

                let digit = digit as usize;
                let digit_count = &mut details[digit];

                result += u64::from(*total - *digit_count);
                *total += 1;
                *digit_count += 1;
            }
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3153](https://leetcode.cn/problems/sum-of-digit-differences-of-all-pairs/description/) · [LeetCode #3153](https://leetcode.com/problems/sum-of-digit-differences-of-all-pairs/description/)。
