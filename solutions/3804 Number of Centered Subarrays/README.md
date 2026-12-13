# [3804. 中心子数组的数量 (Number of Centered Subarrays)](https://leetcode.cn/problems/number-of-centered-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-centered-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-centered-subarrays/description/) | 源码：[JavaScript](./3804%20Number%20of%20Centered%20Subarrays.js) · [Go](./3804%20Number%20of%20Centered%20Subarrays.go) · [Rust](./3804%20Number%20of%20Centered%20Subarrays.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果一个 <strong>子数组</strong> 的元素之和&nbsp;<strong>等于</strong>&nbsp;该子数组中的<strong>&nbsp;至少一个元素</strong>，则该子数组被称为<strong>&nbsp;中心子数组</strong>。</p>

<p>返回数组 <code>nums</code> 中&nbsp;<strong>中心子数组</strong>&nbsp;的数量。</p>

<p><strong>子数组</strong> 是数组中的一个连续、非空元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [-1,1,0]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>所有单元素子数组（<code>[-1]</code>，<code>[1]</code>，<code>[0]</code>）都是中心子数组。</li>
	<li>子数组 <code>[1, 0]</code> 的元素之和为 1，且 1 存在于该子数组中。</li>
	<li>子数组 <code>[-1, 1, 0]</code> 的元素之和为 0，且 0 存在于该子数组中。</li>
	<li>因此，答案是 5。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,-3]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>只有单元素子数组（<code>[2]</code>，<code>[-3]</code>）是中心子数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 500</code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 中心子数组要求区间和等于区间内某个元素。 $n \le 500$，三重循环枚举左右端点再查找元素仍偏重。
>
> 固定左端点后向右延伸时，区间和与元素集合均可增量维护。
>
> 为此枚举起点 $i$，用累加和 $s$ 与哈希集合记录 $\textit{nums}[i..j]$ 中的值，若 $s$ 落在集合中则计数。
>
> $O(n^2)$ 枚举全部子数组，哈希判断将内层查找降为均摊常数。

我们枚举所有子数组的起始下标 $i$，然后从下标 $i$ 开始枚举子数组的结束下标 $j$，计算子数组 $\textit{nums}[i \ldots j]$ 的元素之和 $s$，并将子数组中的所有元素加入哈希表 $st$ 中。每次枚举结束后，判断 $s$ 是否在哈希表 $st$ 中出现过，如果出现过，则说明子数组 $\textit{nums}[i \ldots j]$ 是一个中心子数组，答案加 $1$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> A centered subarray has sum equal to one of its elements. $n \le 500$ makes a triple loop with a linear search heavier than needed.
>
> Fixing the left endpoint and extending right lets both the sum and the value set grow incrementally.
>
> We enumerate start $i$, maintain running sum $s$ and a hash set of $\textit{nums}[i..j]$, and count when $s$ appears in the set.
>
> All $O(n^2)$ subarrays are visited; the hash test makes the inner check amortized constant time.

We enumerate all starting indices $i$ of subarrays, then starting from index $i$, we enumerate the ending index $j$ of the subarray, calculate the sum $s$ of elements in the subarray $\textit{nums}[i \ldots j]$, and add all elements in the subarray to the hash table $st$. After each enumeration, we check if $s$ appears in the hash table $st$. If it does, it means the subarray $\textit{nums}[i \ldots j]$ is a centered subarray, and we increment the answer by $1$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["外层枚举子数组左端点 i"]
    A --> B["初始化哈希集合 st 与累加和 sum = 0"]
    B --> C["内层向右枚举右端点 j"]
    C --> D["更新 sum += nums[j] 并将其加入 st"]
    D --> E{"sum 是否存在于 st 中?"}
    E -->|"是"| F["中心子数组计数 ans 加一"]
    E -->|"否"| C
    F --> C
    C -->|"内层结束继续下一 i"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3804 Number of Centered Subarrays.js](./3804%20Number%20of%20Centered%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-centered-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function centeredSubarrays(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; i++){
        const st = new Set();
        let s = 0;
        for(let j = i; j < n; j++){
            s += nums[j];
            st.add(nums[j]);
            if (st.has(s)) {
                ans++;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3804 Number of Centered Subarrays.go](./3804%20Number%20of%20Centered%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/number-of-centered-subarrays/description/

func centeredSubarrays(nums []int) int {
	n := len(nums)
	ans := 0
	for i := 0; i < n; i++ {
		st := make(map[int]struct{})
		s := 0
		for j := i; j < n; j++ {
			s += nums[j]
			st[nums[j]] = struct{}{}
			if _, ok := st[s]; ok {
				ans++
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3804 Number of Centered Subarrays.rs](./3804%20Number%20of%20Centered%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-centered-subarrays/description/

impl Solution {
    fn contains(seen: &[usize], num: i32) -> bool {
        let key = (num + 100_000).cast_unsigned();

        seen.get((key / usize::BITS) as usize)
            .is_some_and(|&bucket| bucket & (1 << (key % usize::BITS)) != 0)
    }

    fn insert(seen: &mut [usize], seen_buckets: &mut Vec<u16>, num: i32) {
        let key = (num + 100_000).cast_unsigned();
        let bucket_index = key / usize::BITS;
        let bit = 1 << (key % usize::BITS);
        let bucket = &mut seen[bucket_index as usize];

        if *bucket & bit == 0 {
            if *bucket == 0 {
                seen_buckets.push(bucket_index as _);
            }

            *bucket |= bit;
        }
    }

    pub fn centered_subarrays(nums: Vec<i32>) -> i32 {
        #[expect(clippy::large_stack_arrays, reason = "by design")]
        let mut seen = [0_usize; usize::div_ceil(200_001, usize::BITS as _)];

        let mut seen_buckets = Vec::new();
        let mut iter = nums.iter().copied();
        let mut result = nums.len() as _;

        while let Some(mut sum) = iter.next() {
            Self::insert(&mut seen, &mut seen_buckets, sum);

            for num in iter.clone() {
                sum += num;
                Self::insert(&mut seen, &mut seen_buckets, num);
                result += i32::from(Self::contains(&seen, sum));
            }

            while let Some(bucket) = seen_buckets.pop() {
                seen[usize::from(bucket)] = 0;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3804](https://leetcode.cn/problems/number-of-centered-subarrays/description/) · [LeetCode #3804](https://leetcode.com/problems/number-of-centered-subarrays/description/)。
