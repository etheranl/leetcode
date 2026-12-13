# [2234. 花园的最大总美丽值 (Maximum Total Beauty of the Gardens)](https://leetcode.cn/problems/maximum-total-beauty-of-the-gardens/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`二分查找`、`枚举`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-beauty-of-the-gardens/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-beauty-of-the-gardens/description/) | 源码：[JavaScript](./2234%20Maximum%20Total%20Beauty%20of%20the%20Gardens.js) · [Go](./2234%20Maximum%20Total%20Beauty%20of%20the%20Gardens.go) · [Rust](./2234%20Maximum%20Total%20Beauty%20of%20the%20Gardens.rs)

## 题目描述

<p>Alice 是&nbsp;<code>n</code>&nbsp;个花园的园丁，她想通过种花，最大化她所有花园的总美丽值。</p>

<p>给你一个下标从 <strong>0</strong>&nbsp;开始大小为 <code>n</code>&nbsp;的整数数组&nbsp;<code>flowers</code>&nbsp;，其中&nbsp;<code>flowers[i]</code>&nbsp;是第 <code>i</code>&nbsp;个花园里已经种的花的数目。已经种了的花 <strong>不能</strong>&nbsp;移走。同时给你&nbsp;<code>newFlowers</code>&nbsp;，表示 Alice 额外可以种花的&nbsp;<strong>最大数目</strong>&nbsp;。同时给你的还有整数&nbsp;<code>target</code>&nbsp;，<code>full</code>&nbsp;和&nbsp;<code>partial</code>&nbsp;。</p>

<p>如果一个花园有 <strong>至少</strong>&nbsp;<code>target</code>&nbsp;朵花，那么这个花园称为 <strong>完善的</strong>&nbsp;，花园的 <strong>总美丽值</strong>&nbsp;为以下分数之 <strong>和</strong> ：</p>

<ul>
	<li><b>完善</b> 花园数目乘以&nbsp;<code>full</code>.</li>
	<li>剩余 <strong>不完善</strong>&nbsp;花园里，花的 <strong>最少数目</strong>&nbsp;乘以&nbsp;<code>partial</code>&nbsp;。如果没有不完善花园，那么这一部分的值为&nbsp;<code>0</code>&nbsp;。</li>
</ul>

<p>请你返回 Alice 种最多 <code>newFlowers</code>&nbsp;朵花以后，能得到的<strong>&nbsp;最大</strong>&nbsp;总美丽值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>flowers = [1,3,1,1], newFlowers = 7, target = 6, full = 12, partial = 1
<b>输出：</b>14
<b>解释：</b>Alice 可以按以下方案种花
- 在第 0 个花园种 2 朵花
- 在第 1 个花园种 3 朵花
- 在第 2 个花园种 1 朵花
- 在第 3 个花园种 1 朵花
花园里花的数目为 [3,6,2,2] 。总共种了 2 + 3 + 1 + 1 = 7 朵花。
只有 1 个花园是完善的。
不完善花园里花的最少数目是 2 。
所以总美丽值为 1 * 12 + 2 * 1 = 12 + 2 = 14 。
没有其他方案可以让花园总美丽值超过 14 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>flowers = [2,4,5,3], newFlowers = 10, target = 5, full = 2, partial = 6
<b>输出：</b>30
<b>解释：</b>Alice 可以按以下方案种花
- 在第 0 个花园种 3 朵花
- 在第 1 个花园种 0 朵花
- 在第 2 个花园种 0 朵花
- 在第 3 个花园种 2 朵花
花园里花的数目为 [5,4,5,5] 。总共种了 3 + 0 + 0 + 2 = 5 朵花。
有 3 个花园是完善的。
不完善花园里花的最少数目为 4 。
所以总美丽值为 3 * 2 + 4 * 6 = 6 + 24 = 30 。
没有其他方案可以让花园总美丽值超过 30 。
注意，Alice可以让所有花园都变成完善的，但这样她的总美丽值反而更小。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= flowers.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= flowers[i], target &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= newFlowers &lt;= 10<sup>10</sup></code></li>
	<li><code>1 &lt;= full, partial &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 二分查找

> **思考**
>
> 每种花园要么补到 $\textit{target}$ 成为完善花园，要么把不完善花园的最小值尽量抬高。 $n \le 10^5$，新花数量达 $10^{10}$，不能模拟每一朵。完善花园的个数确定后，剩余花朵应全部用于垫高一段最小前缀。
>
> 先排序并做前缀和。从已有的完善花园数起，枚举最终完善个数 $x$，扣掉补齐最贵的那几座所需的花。剩余花在未完善前缀上二分：把前 $l+1$ 座都抬到 $\textit{flowers}[l]$ 的代价为 $\textit{flowers}[l]\cdot(l+1)-s[l+1]$，再把多出的花均分，但不超过 $\textit{target}-1$。 $x\cdot\textit{full}+y\cdot\textit{partial}$ 取最大。

我们注意到，如果一个花园中种的花的数目已经大于等于 $\textit{target}$，那么这个花园就已经是完善的花园，不能再改变。而不完善的花园中，可以通过种更多的花来使得这个花园变成完善的花园。

我们不妨枚举有多少个花园最终成为完善的花园，假设初始时有 $x$ 个完善的花园，那么我们可以在 $[x, n]$ 范围内枚举。我们应该选择哪些不完善花园变成完善花园呢？实际上，我们应该选择那么花的数目较多的花园，这样才能使得最终剩下的可额外种植的花更多，将这些花用于提升不完善花园的最小值。因此，我们对数组 $\textit{flowers}$ 进行排序。

接下来，我们枚举完善花园的数目 $x$，那么当前要变成完善花园的是 $\textit{target}[n-x]$，需要种植的花的数量为 $\max(0, \textit{target} - \textit{flowers}[n - x])$。

我们更新剩余可种植的花 $\textit{newFlowers}$，如果小于 $0$，说明已经不能将更多的花园变成完善花园了，直接退出枚举。

否则，我们在 $[0,..n-x-1]$ 范围内，二分查找可以把不完善花园变成完善花园的最大下标。记下标为 $l$，那么所需要种植的花的数量为 $\textit{cost} = \textit{flowers}[l] \times (l + 1) - s[l + 1]$，其中 $s[i]$ 是 $\textit{flowers}$ 数组中前 $i$ 个数之和。如果此时还能提升最小值的大小，我们算出能提升的幅度 $\frac{\textit{newFlowers} - \textit{cost}}{l + 1}$，并且保证最终的最小值不超过 $\textit{target}-1$。即最小值 $y = \min(\textit{flowers}[l] + \frac{\textit{newFlowers} - \textit{cost}}{l + 1}, \textit{target} - 1)$。那么此时花园的美丽值为 $x \times \textit{full} + y \times \textit{partial}$。答案为所有美丽值的最大值。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{flowers}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Binary Search

> **Thinking**
>
> A garden is either filled to $\textit{target}$ (perfect) or left imperfect, in which case we want its minimum as large as possible. $n \le 10^5$ and $\textit{newFlowers}$ is up to $10^{10}$. Once the number of perfect gardens is fixed, leftover flowers should raise a prefix of the imperfect ones.
>
> Sort and prefix-sum. Enumerate the final perfect count $x$, pay to complete the most expensive gardens, then binary-search how far the remaining flowers can raise the imperfect prefix. The extra flowers are shared evenly but stay below $\textit{target}$. Maximize $x\cdot\textit{full}+y\cdot\textit{partial}$.

We note that if the number of flowers in a garden is already greater than or equal to $\textit{target}$, then this garden is already a perfect garden and cannot be changed. For imperfect gardens, we can plant more flowers to make them perfect gardens.

Let's enumerate how many gardens will eventually become perfect gardens. Suppose initially there are $x$ perfect gardens, then we can enumerate in the range $[x, n]$. Which imperfect gardens should we choose to become perfect gardens? In fact, we should choose the gardens with more flowers so that the remaining flowers can be used to increase the minimum value of the imperfect gardens. Therefore, we sort the array $\textit{flowers}$.

Next, we enumerate the number of perfect gardens $x$. The current garden to become a perfect garden is $\textit{target}[n-x]$, and the number of flowers needed is $\max(0, \textit{target} - \textit{flowers}[n - x])$.

We update the remaining flowers $\textit{newFlowers}$. If it is less than $0$, it means we can no longer make more gardens perfect, so we stop the enumeration.

Otherwise, we perform a binary search in the range $[0,..n-x-1]$ to find the maximum index of the imperfect gardens that can be turned into perfect gardens. Let the index be $l$, then the number of flowers needed is $\textit{cost} = \textit{flowers}[l] \times (l + 1) - s[l + 1]$, where $s[i]$ is the sum of the first $i$ numbers in the $\textit{flowers}$ array. If we can still increase the minimum value, we calculate the increase $\frac{\textit{newFlowers} - \textit{cost}}{l + 1}$, and ensure that the final minimum value does not exceed $\textit{target}-1$. That is, the minimum value $y = \min(\textit{flowers}[l] + \frac{\textit{newFlowers} - \textit{cost}}{l + 1}, \textit{target} - 1)$. Then the beauty value of the garden is $x \times \textit{full} + y \times \textit{partial}$. The answer is the maximum of all beauty values.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{flowers}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 flowers、newFlowers、target、full 与 partial"]) --> A["升序排序 flowers 并构造前缀和 s"]
    A --> B["枚举最终完善花园总数 x（从已有完善数到 n）"]
    B --> C["扣除补齐最贵未完善花园所需花朵，得剩余花数"]
    C --> D["在未完善前缀二分最大可抬平下标 l 并求最低花数"]
    D --> E["计算总美丽值 x × full + 最低花数 × partial 并更新最大值"]
    E --> B
    B -->|"枚举结束"| Z(["返回最大总美丽值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2234 Maximum Total Beauty of the Gardens.js](./2234%20Maximum%20Total%20Beauty%20of%20the%20Gardens.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-beauty-of-the-gardens/description/
 */

/**
 * @param {number[]} flowers
 * @param {number} newFlowers
 * @param {number} target
 * @param {number} full
 * @param {number} partial
 * @return {number}
 */
function maximumBeauty(flowers, newFlowers, target, full, partial) {
    flowers.sort((a, b)=>a - b);
    const n = flowers.length;
    const s = Array(n + 1).fill(0);
    for(let i = 1; i <= n; i++){
        s[i] = s[i - 1] + flowers[i - 1];
    }
    let x = flowers.filter((f)=>f >= target).length;
    let ans = 0;
    for(; x <= n; ++x){
        newFlowers -= x === 0 ? 0 : Math.max(target - flowers[n - x], 0);
        if (newFlowers < 0) {
            break;
        }
        let l = 0;
        let r = n - x - 1;
        while(l < r){
            const mid = l + r + 1 >> 1;
            if (flowers[mid] * (mid + 1) - s[mid + 1] <= newFlowers) {
                l = mid;
            } else {
                r = mid - 1;
            }
        }
        let y = 0;
        if (r !== -1) {
            const cost = flowers[l] * (l + 1) - s[l + 1];
            y = Math.min(flowers[l] + Math.floor((newFlowers - cost) / (l + 1)), target - 1);
        }
        ans = Math.max(ans, x * full + y * partial);
    }
    return ans;
}
```

### Go

> 源码：[2234 Maximum Total Beauty of the Gardens.go](./2234%20Maximum%20Total%20Beauty%20of%20the%20Gardens.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-beauty-of-the-gardens/description/

func maximumBeauty(flowers []int, newFlowers int64, target int, full int, partial int) int64 {
	sort.Ints(flowers)
	n := len(flowers)
	s := make([]int, n+1)
	for i, x := range flowers {
		s[i+1] = s[i] + x
	}
	ans := 0
	i := n - sort.SearchInts(flowers, target)
	for x := i; x <= n; x++ {
		if x > 0 {
			newFlowers -= int64(max(target-flowers[n-x], 0))
		}
		if newFlowers < 0 {
			break
		}
		l, r := 0, n-x-1
		for l < r {
			mid := (l + r + 1) >> 1
			if int64(flowers[mid]*(mid+1)-s[mid+1]) <= newFlowers {
				l = mid
			} else {
				r = mid - 1
			}
		}
		y := 0
		if r != -1 {
			cost := flowers[l]*(l+1) - s[l+1]
			y = min(flowers[l]+int((newFlowers-int64(cost))/int64(l+1)), target-1)
		}
		ans = max(ans, x*full+y*partial)
	}
	return int64(ans)
}
```

### Rust

> 源码：[2234 Maximum Total Beauty of the Gardens.rs](./2234%20Maximum%20Total%20Beauty%20of%20the%20Gardens.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-beauty-of-the-gardens/description/

use std::mem;

impl Solution {
    pub fn partition(values: &mut [u32], mut f: impl FnMut(u32) -> bool) -> usize {
        let mut result = 0;
        let mut iter = values.iter_mut();

        'outer: while let Some(left) = iter.next() {
            if !f(*left) {
                loop {
                    if let Some(right) = iter.next_back() {
                        if f(*right) {
                            mem::swap(left, right);

                            break;
                        }
                    } else {
                        break 'outer;
                    }
                }
            }

            result += 1;
        }

        result
    }

    fn helper(flowers: &[u32], new_flowers: u64, target: u32, full: u64, partial: u64) -> u64 {
        if flowers.is_empty() {
            return 0;
        }

        let n = flowers.len();
        let mut right_missing = 0;
        let mut i = n;

        loop {
            i = i.wrapping_sub(1);

            if let Some(&flower) = flowers.get(i) {
                right_missing += u64::from(target - flower);

                if right_missing > new_flowers {
                    break;
                }
            } else {
                return (partial * u64::from(target - 1) + full * (n - 1) as u64).max(full * n as u64);
            }
        }

        let mut left_sum = 0;
        let mut left_count = 0;
        let mut result = 0;

        while let Some(&right) = flowers.get(i) {
            i += 1;
            right_missing -= u64::from(target - right);

            let extra = new_flowers - right_missing;

            let left_min = loop {
                let new_left_sum = left_sum + u64::from(flowers[left_count]);
                let new_left_count = left_count + 1;
                let total = new_left_sum + extra;

                if new_left_count < i && total >= (u64::from(flowers[new_left_count]) + 1) * new_left_count as u64 {
                    left_sum = new_left_sum;
                    left_count = new_left_count;
                } else {
                    break total / new_left_count as u64;
                }
            };

            result = result.max(partial * left_min + full * (n - i) as u64);
        }

        result
    }

    pub fn maximum_beauty(flowers: Vec<i32>, new_flowers: i64, target: i32, full: i32, partial: i32) -> i64 {
        let mut flowers = flowers.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let new_flowers = new_flowers.cast_unsigned();
        let target = target.cast_unsigned();
        let full = u64::from(full.cast_unsigned());
        let partial = u64::from(partial.cast_unsigned());
        let split = Self::partition(&mut flowers, |x| x < target);
        let (left, right) = flowers.split_at_mut(split);
        let right_beauty = full * right.len() as u64;

        left.sort_unstable();

        (Self::helper(left, new_flowers, target, full, partial) + right_beauty) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2234](https://leetcode.cn/problems/maximum-total-beauty-of-the-gardens/description/) · [LeetCode #2234](https://leetcode.com/problems/maximum-total-beauty-of-the-gardens/description/)。
