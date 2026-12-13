# [2449. 使数组相似的最少操作次数 (Minimum Number of Operations to Make Arrays Similar)](https://leetcode.cn/problems/minimum-number-of-operations-to-make-arrays-similar/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-make-arrays-similar/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-make-arrays-similar/description/) | 源码：[JavaScript](./2449%20Minimum%20Number%20of%20Operations%20to%20Make%20Arrays%20Similar.js) · [Go](./2449%20Minimum%20Number%20of%20Operations%20to%20Make%20Arrays%20Similar.go) · [Rust](./2449%20Minimum%20Number%20of%20Operations%20to%20Make%20Arrays%20Similar.rs)

## 题目描述

<p>给你两个正整数数组&nbsp;<code>nums</code> 和&nbsp;<code>target</code>&nbsp;，两个数组长度相等。</p>

<p>在一次操作中，你可以选择两个 <strong>不同</strong>&nbsp;的下标&nbsp;<code>i</code> 和&nbsp;<code>j</code>&nbsp;，其中&nbsp;<code>0 &lt;= i, j &lt; nums.length</code>&nbsp;，并且：</p>

<ul>
	<li>令&nbsp;<code>nums[i] = nums[i] + 2</code>&nbsp;且</li>
	<li>令&nbsp;<code>nums[j] = nums[j] - 2</code>&nbsp;。</li>
</ul>

<p>如果两个数组中每个元素出现的频率相等，我们称两个数组是 <strong>相似</strong>&nbsp;的。</p>

<p>请你返回将 <code>nums</code>&nbsp;变得与 <code>target</code>&nbsp;相似的最少操作次数。测试数据保证 <code>nums</code>&nbsp;一定能变得与 <code>target</code>&nbsp;相似。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [8,12,6], target = [2,14,10]
<b>输出：</b>2
<b>解释：</b>可以用两步操作将 nums 变得与 target 相似：
- 选择 i = 0 和 j = 2 ，nums = [10,12,4] 。
- 选择 i = 1 和 j = 2 ，nums = [10,14,2] 。
2 次操作是最少需要的操作次数。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,5], target = [4,1,3]
<b>输出：</b>1
<b>解释：</b>一步操作可以使 nums 变得与 target 相似：
- 选择 i = 1 和 j = 2 ，nums = [1,4,3] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,1,1,1,1], target = [1,1,1,1,1]
<b>输出：</b>0
<b>解释：</b>数组 nums 已经与 target 相似。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length == target.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], target[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>nums</code>&nbsp;一定可以变得与&nbsp;<code>target</code> 相似。</li>
</ul>

## 解题思路（中文）

### 方法一：奇偶分类 + 排序

> **思考**
>
> 每次 $\pm 2$ 不改变奇偶，故奇数只能与奇数配对。 $n \le 10^5$，将两数组按「奇偶、数值」排序后逐对相减，总绝对差除以 $4$ 即为操作次数（一次操作同时改变两个位置各 $2$）。

注意到，由于每次操作，元素的值只会增加 $2$ 或减少 $2$，因此，元素的奇偶性不会改变。

因此，我们可以将数组 $\textit{nums}$ 和 $\textit{target}$ 分别按奇偶性分为两组，分别记为 $a_1$ 和 $a_2$，以及 $b_1$ 和 $b_2$。

那么，我们只需要将 $a_1$ 中的元素与 $b_1$ 中的元素配对，将 $a_2$ 中的元素与 $b_2$ 中的元素配对，然后进行操作。配对的过程中，我们可以使用贪心的策略，每次将 $a_i$ 中较小的元素与 $b_i$ 中较小的元素配对，这样可以保证操作的次数最少。这里可以直接通过排序来实现。

由于每次操作，都可以将对应位置的元素差值减少 $4$，因此，我们累计每个对应位置的差值，最后除以 $4$ 即可得到答案。

时间复杂度 $O(n \log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Odd-Even Classification + Sorting

> **Thinking**
>
> Adding or subtracting $2$ preserves parity, so odds pair with odds. At $n\le 10^5$, sort both arrays by (parity, value), sum absolute differences, and divide by $4$: one operation changes two positions by $2$ each.

Notice that, because each operation will only increase or decrease the value of an element by $2$, the parity of the element will not change.

Therefore, we can divide the arrays $\textit{nums}$ and $\textit{target}$ into two groups according to their parity, denoted as $a_1$ and $a_2$, and $b_1$ and $b_2$ respectively.

Then, we just need to pair the elements in $a_1$ with the elements in $b_1$, and pair the elements in $a_2$ with the elements in $b_2$, and then perform operations. During the pairing process, we can use a greedy strategy, pairing the smaller elements in $a_i$ with the smaller elements in $b_i$ each time, which can ensure the minimum number of operations. This can be directly implemented through sorting.

Since each operation can reduce the difference of the corresponding elements by $4$, we accumulate the difference of each corresponding position, and finally divide by $4$ to get the answer.

The time complexity is $O(n \log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 target"]) --> A["分别将 nums 与 target 升序排序"]
    A --> B["按元素奇偶性拆分为偶数数组与奇数数组两组"]
    B --> C["同奇偶分组内按排序位置一一配对"]
    C --> D["累加各组每对元素的绝对差 abs(a[i] - b[i])"]
    D --> Z(["每次 ±2 操作同时改变两数，返回总差值除以 4"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2449 Minimum Number of Operations to Make Arrays Similar.js](./2449%20Minimum%20Number%20of%20Operations%20to%20Make%20Arrays%20Similar.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-arrays-similar/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
function makeSimilar(nums, target) {
    nums.sort((a, b)=>a - b);
    target.sort((a, b)=>a - b);
    const a1 = [];
    const a2 = [];
    const b1 = [];
    const b2 = [];
    for (const v of nums){
        if (v % 2 === 0) {
            a1.push(v);
        } else {
            a2.push(v);
        }
    }
    for (const v of target){
        if (v % 2 === 0) {
            b1.push(v);
        } else {
            b2.push(v);
        }
    }
    let ans = 0;
    for(let i = 0; i < a1.length; ++i){
        ans += Math.abs(a1[i] - b1[i]);
    }
    for(let i = 0; i < a2.length; ++i){
        ans += Math.abs(a2[i] - b2[i]);
    }
    return ans / 4;
}
```

### Go

> 源码：[2449 Minimum Number of Operations to Make Arrays Similar.go](./2449%20Minimum%20Number%20of%20Operations%20to%20Make%20Arrays%20Similar.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-arrays-similar/description/

func makeSimilar(nums []int, target []int) int64 {
	sort.Ints(nums)
	sort.Ints(target)
	a1, a2, b1, b2 := []int{}, []int{}, []int{}, []int{}
	for _, v := range nums {
		if v%2 == 0 {
			a1 = append(a1, v)
		} else {
			a2 = append(a2, v)
		}
	}
	for _, v := range target {
		if v%2 == 0 {
			b1 = append(b1, v)
		} else {
			b2 = append(b2, v)
		}
	}
	ans := 0
	for i := 0; i < len(a1); i++ {
		ans += abs(a1[i] - b1[i])
	}
	for i := 0; i < len(a2); i++ {
		ans += abs(a2[i] - b2[i])
	}
	return int64(ans / 4)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2449 Minimum Number of Operations to Make Arrays Similar.rs](./2449%20Minimum%20Number%20of%20Operations%20to%20Make%20Arrays%20Similar.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-arrays-similar/description/

use std::mem;

impl Solution {
    fn partition(nums: &mut [u32]) -> (&mut [u32], &mut [u32]) {
        let mut iter = nums.iter_mut();
        let mut split = 0;

        while let Some(left) = iter.next() {
            if !left.is_multiple_of(2) {
                if let Some(right) = iter.rfind(|right| right.is_multiple_of(2)) {
                    mem::swap(left, right);
                } else {
                    break;
                }
            }

            split += 1;
        }

        nums.split_at_mut(split)
    }

    pub fn make_similar(nums: Vec<i32>, target: Vec<i32>) -> i64 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut target = target.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let (nums_left, nums_right) = Self::partition(&mut nums);
        let (target_left, target_right) = Self::partition(&mut target);

        let mut result = 0;

        for (nums, target) in [(nums_left, target_left), (nums_right, target_right)] {
            nums.sort_unstable();
            target.sort_unstable();

            nums.iter()
                .zip(&*target)
                .for_each(|(&num, &target)| result += u64::from(num.abs_diff(target)));
        }

        (result / 4).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2449](https://leetcode.cn/problems/minimum-number-of-operations-to-make-arrays-similar/description/) · [LeetCode #2449](https://leetcode.com/problems/minimum-number-of-operations-to-make-arrays-similar/description/)。
