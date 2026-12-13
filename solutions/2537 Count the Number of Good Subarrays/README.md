# [2537. 统计好子数组的数目 (Count the Number of Good Subarrays)](https://leetcode.cn/problems/count-the-number-of-good-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-good-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-good-subarrays/description/) | 源码：[JavaScript](./2537%20Count%20the%20Number%20of%20Good%20Subarrays.js) · [Go](./2537%20Count%20the%20Number%20of%20Good%20Subarrays.go) · [Rust](./2537%20Count%20the%20Number%20of%20Good%20Subarrays.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>&nbsp;和一个整数 <code>k</code>&nbsp;，请你返回 <code>nums</code>&nbsp;中 <strong>好</strong>&nbsp;子数组的数目。</p>

<p>一个子数组 <code>arr</code>&nbsp;如果有 <strong>至少</strong>&nbsp;<code>k</code>&nbsp;对下标 <code>(i, j)</code>&nbsp;满足 <code>i &lt; j</code>&nbsp;且 <code>arr[i] == arr[j]</code>&nbsp;，那么称它是一个 <strong>好</strong>&nbsp;子数组。</p>

<p><strong>子数组</strong>&nbsp;是原数组中一段连续 <strong>非空</strong>&nbsp;的元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,1,1,1,1], k = 10
<b>输出：</b>1
<b>解释：</b>唯一的好子数组是这个数组本身。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [3,1,4,3,2,2,4], k = 2
<b>输出：</b>4
<b>解释：</b>总共有 4 个不同的好子数组：
- [3,1,4,3,2,2] 有 2 对。
- [3,1,4,3,2,2,4] 有 3 对。
- [1,4,3,2,2,4] 有 2 对。
- [4,3,2,2,4] 有 2 对。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 双指针

> **思考**
>
> 子数组“好”当且仅当其中相同元素对不少于 $k$。枚举左右端点再统计对数是立方或平方级， $n\le 10^5$ 不可行。
>
> 对数随窗口增大而单调不减。右端点右移时，新元素 $x$ 贡献已有的 $\textit{cnt}[x]$ 对。左端点尽量右移，只要移出后对数仍至少为 $k$。此时 $[0,i]$ 都可作为左端，答案加上 $i+1$。

如果一个子数组中包含 $k$ 对相同的元素，那么这个子数组一定包含至少 $k$ 对相同的元素。

我们用一个哈希表 $\textit{cnt}$ 统计窗口内数组元素出现的次数，用 $\textit{cur}$ 统计窗口内相同元素的对数，用 $i$ 维护窗口的左端点。

遍历数组 $\textit{nums}$，我们将当前元素 $x$ 作为右端点，那么窗口内相同元素的对数将增加 $\textit{cnt}[x]$，同时将 $x$ 的出现次数加一，即 $\textit{cnt}[x] \leftarrow \textit{cnt}[x] + 1$。接下来，我们循环判断移出左端点后窗口内相同元素的对数是否大于等于 $k$，如果大于等于 $k$，那么我们将左端点元素的出现次数减一，即 $\textit{cnt}[\textit{nums}[i]] \leftarrow \textit{cnt}[\textit{nums}[i]] - 1$，同时将窗口内相同元素的对数减去 $\textit{cnt}[\textit{nums}[i]]$，即 $\textit{cur} \leftarrow \textit{cur} - \textit{cnt}[\textit{nums}[i]]$，同时将左端点右移，即 $i \leftarrow i + 1$。此时窗口左端点以及左侧的所有元素都可以作为当前右端点的左端点，因此答案加上 $i + 1$。

最后，我们返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Two Pointers

> **Thinking**
>
> A subarray is good when it contains at least $k$ equal pairs. Checking every $[l,r]$ is quadratic or worse at $n\le 10^5$.
>
> The pair count is monotone in the window size. Inserting $x$ adds the current $\textit{cnt}[x]$ pairs. Advance the left pointer while the count would remain at least $k$ after removal. Then every index in $[0,i]$ is a valid left end, so add $i+1$.

If a subarray contains $k$ pairs of identical elements, then this subarray must contain at least $k$ pairs of identical elements.

We use a hash table $\textit{cnt}$ to count the occurrences of elements within the sliding window, a variable $\textit{cur}$ to count the number of identical pairs within the window, and a pointer $i$ to maintain the left boundary of the window.

As we iterate through the array $\textit{nums}$, we treat the current element $x$ as the right boundary of the window. The number of identical pairs in the window increases by $\textit{cnt}[x]$, and we increment the count of $x$ by 1, i.e., $\textit{cnt}[x] \leftarrow \textit{cnt}[x] + 1$. Next, we repeatedly check if the number of identical pairs in the window is greater than or equal to $k$ after removing the leftmost element. If it is, we decrement the count of the leftmost element, i.e., $\textit{cnt}[\textit{nums}[i]] \leftarrow \textit{cnt}[\textit{nums}[i]] - 1$, reduce the number of identical pairs in the window by $\textit{cnt}[\textit{nums}[i]]$, i.e., $\textit{cur} \leftarrow \textit{cur} - \textit{cnt}[\textit{nums}[i]]$, and move the left boundary to the right, i.e., $i \leftarrow i + 1$. At this point, all elements to the left of and including the left boundary can serve as the left boundary for the current right boundary, so we add $i + 1$ to the answer.

Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与对数下限 k"]) --> A["初始化频次表 cnt、左指针 i=0、对数 cur=0"]
    A --> B{"遍历右指针元素 x?"}
    B -->|"是"| C["cur 累加 cnt[x]，并令 cnt[x] 加 1"]
    C --> D{"移出左端 nums[i] 后对数仍 ≥ k?"}
    D -->|"是"| E["扣减左端频次与对数并令 i 加 1"]
    E --> D
    D -->|"否"| F["若 cur ≥ k 则 ans 累加左端个数 i + 1"]
    F --> B
    B -->|"否"| Z(["遍历结束返回好子数组总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2537 Count the Number of Good Subarrays.js](./2537%20Count%20the%20Number%20of%20Good%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-good-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countGood(nums, k) {
    const cnt = new Map();
    let [ans, cur, i] = [
        0,
        0,
        0
    ];
    for (const x of nums){
        const count = cnt.get(x) || 0;
        cur += count;
        cnt.set(x, count + 1);
        while(cur - (cnt.get(nums[i]) - 1) >= k){
            const countI = cnt.get(nums[i]);
            cnt.set(nums[i], countI - 1);
            cur -= countI - 1;
            i += 1;
        }
        if (cur >= k) {
            ans += i + 1;
        }
    }
    return ans;
}
```

### Go

> 源码：[2537 Count the Number of Good Subarrays.go](./2537%20Count%20the%20Number%20of%20Good%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-good-subarrays/description/

func countGood(nums []int, k int) int64 {
	cnt := map[int]int{}
	ans, cur := 0, 0
	i := 0
	for _, x := range nums {
		cur += cnt[x]
		cnt[x]++
		for cur-cnt[nums[i]]+1 >= k {
			cnt[nums[i]]--
			cur -= cnt[nums[i]]
			i++
		}
		if cur >= k {
			ans += i + 1
		}
	}
	return int64(ans)
}
```

### Rust

> 源码：[2537 Count the Number of Good Subarrays.rs](./2537%20Count%20the%20Number%20of%20Good%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-good-subarrays/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_good(nums: Vec<i32>, k: i32) -> i64 {
        let mut cnt = HashMap::new();
        let (mut ans, mut cur, mut i) = (0i64, 0i64, 0);

        for &x in &nums {
            cur += *cnt.get(&x).unwrap_or(&0);
            *cnt.entry(x).or_insert(0) += 1;

            while cur - (cnt[&nums[i]] - 1) >= k as i64 {
                *cnt.get_mut(&nums[i]).unwrap() -= 1;
                cur -= cnt[&nums[i]];
                i += 1;
            }

            if cur >= k as i64 {
                ans += (i + 1) as i64;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2537](https://leetcode.cn/problems/count-the-number-of-good-subarrays/description/) · [LeetCode #2537](https://leetcode.com/problems/count-the-number-of-good-subarrays/description/)。
