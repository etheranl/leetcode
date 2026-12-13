# [3843. 频率唯一的第一个元素 (First Element with Unique Frequency)](https://leetcode.cn/problems/first-element-with-unique-frequency/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/first-element-with-unique-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-element-with-unique-frequency/description/) | 源码：[JavaScript](./3843%20First%20Element%20with%20Unique%20Frequency.js) · [Go](./3843%20First%20Element%20with%20Unique%20Frequency.go) · [Rust](./3843%20First%20Element%20with%20Unique%20Frequency.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>返回数组中第一个（从左到右扫描）<strong>出现频率与众不同</strong><strong>&nbsp;</strong>的元素。如果不存在这样的元素，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [20,10,30,30]</span></p>

<p><strong>输出：</strong> <span class="example-io">30</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>20 出现了 1 次。</li>
	<li>10 出现了 1 次。</li>
	<li>30 出现了 2 次。</li>
	<li>30 的出现频率是唯一的，因为没有其他整数恰好出现 2 次。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [20,20,10,30,30,30]</span></p>

<p><strong>输出：</strong> <span class="example-io">20</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>20 出现了 2 次。</li>
	<li>10 出现了 1 次。</li>
	<li>30 出现了 3 次。</li>
	<li>20、10 和 30 的出现频率各不相同。第一个出现频率唯一的元素是 20。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [10,10,20,20]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>10 出现了 2 次。</li>
	<li>20 出现了 2 次。</li>
	<li>没有任何元素的出现频率是唯一的。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 求从左到右第一个「其出现次数在全局也只出现一次」的元素。 $n \le 10^5$，需线性。
>
> 先要知道每个值的频次，再知道每个频次被多少个值占用。
>
> 两次计数：值到次数，次数到「有多少个值取该次数」。再按原序扫描，遇到次数的占用为 $1$ 即返回。
>
> 若无则 $-1$。

我们用一个哈希表 $\textit{cnt}$ 来统计每个元素出现的次数，然后用另一个哈希表 $\textit{freq}$ 来统计每个出现次数的频率。最后我们再次遍历数组 $\textit{nums}$，对于每个元素 $x$，如果 $\textit{freq}[\textit{cnt}[x]]$ 的值为 1，说明 $x$ 的出现频率是唯一的，我们返回 $x$。如果遍历结束后没有找到这样的元素，返回 -1。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> We want the leftmost value whose frequency is unique among all frequencies. $n \le 10^5$ needs a linear solution.
>
> First obtain each value's count, then how many values share each count.
>
> Two counters suffice: value $\to$ frequency and frequency $\to$ occupancy. Scan in original order and return the first value whose occupancy is $1$.
>
> If none exists, return $-1$.

We use a hash table $\textit{cnt}$ to count the occurrences of each element, and then use another hash table $\textit{freq}$ to count the frequency of each occurrence count. Finally, we traverse the array $\textit{nums}$ again. For each element $x$, if the value of $\textit{freq}[\textit{cnt}[x]]$ is 1, it means the occurrence frequency of $x$ is unique, and we return $x$. If no such element is found after traversing, return -1.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["第一遍遍历：哈希表 cnt 统计每个值的出现次数"]
    A --> B["第二遍遍历：哈希表 freq 统计每个频次的出现次数"]
    B --> C["第三遍按原数组顺序扫描元素 x"]
    C --> D{"freq[cnt[x]] 是否等于 1?"}
    D -->|"是"| Z(["返回首个频率唯一元素 x"])
    D -->|"否"| C
    C -->|"未找到任何元素"| E(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3843 First Element with Unique Frequency.js](./3843%20First%20Element%20with%20Unique%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/first-element-with-unique-frequency/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function firstUniqueFreq(nums) {
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) ?? 0) + 1);
    }
    const freq = new Map();
    for (const v of cnt.values()){
        freq.set(v, (freq.get(v) ?? 0) + 1);
    }
    for (const x of nums){
        if (freq.get(cnt.get(x)) === 1) {
            return x;
        }
    }
    return -1;
}
```

### Go

> 源码：[3843 First Element with Unique Frequency.go](./3843%20First%20Element%20with%20Unique%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/first-element-with-unique-frequency/description/

func firstUniqueFreq(nums []int) int {
	cnt := make(map[int]int)
	for _, x := range nums {
		cnt[x]++
	}

	freq := make(map[int]int)
	for _, v := range cnt {
		freq[v]++
	}

	for _, x := range nums {
		if freq[cnt[x]] == 1 {
			return x
		}
	}

	return -1
}
```

### Rust

> 源码：[3843 First Element with Unique Frequency.rs](./3843%20First%20Element%20with%20Unique%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/first-element-with-unique-frequency/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn first_unique_freq(nums: Vec<i32>) -> i32 {
        let mut frequencies = HashMap::new();

        for &num in &nums {
            match frequencies.entry(num) {
                Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() += 1,
                Entry::Vacant(vacant_entry) => {
                    vacant_entry.insert(0);
                }
            }
        }

        let mut frequency_frequencies = HashMap::new();

        for &frequency in frequencies.values() {
            match frequency_frequencies.entry(frequency) {
                Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() = true,
                Entry::Vacant(vacant_entry) => {
                    vacant_entry.insert(false);
                }
            }
        }

        nums.iter()
            .copied()
            .find(|num| !frequency_frequencies[&frequencies[num]])
            .unwrap_or(-1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3843](https://leetcode.cn/problems/first-element-with-unique-frequency/description/) · [LeetCode #3843](https://leetcode.com/problems/first-element-with-unique-frequency/description/)。
