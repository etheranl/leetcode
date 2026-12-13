# [3740. 三个相等元素之间的最小距离 I (Minimum Distance Between Three Equal Elements I)](https://leetcode.cn/problems/minimum-distance-between-three-equal-elements-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-distance-between-three-equal-elements-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/description/) | 源码：[JavaScript](./3740%20Minimum%20Distance%20Between%20Three%20Equal%20Elements%20I.js) · [Go](./3740%20Minimum%20Distance%20Between%20Three%20Equal%20Elements%20I.go) · [Rust](./3740%20Minimum%20Distance%20Between%20Three%20Equal%20Elements%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果满足 <code>nums[i] == nums[j] == nums[k]</code>，且 <code>(i, j, k)</code> 是 3 个&nbsp;<strong>不同&nbsp;</strong>下标，那么三元组 <code>(i, j, k)</code> 被称为&nbsp;<strong>有效三元组&nbsp;</strong>。</p>

<p><strong>有效三元组&nbsp;</strong>的&nbsp;<strong>距离&nbsp;</strong>被定义为 <code>abs(i - j) + abs(j - k) + abs(k - i)</code>，其中 <code>abs(x)</code> 表示 <code>x</code> 的&nbsp;<strong>绝对值&nbsp;</strong>。</p>

<p>返回一个整数，表示 <strong>有效三元组&nbsp;</strong>的&nbsp;<strong>最小&nbsp;</strong>可能距离。如果不存在&nbsp;<strong>有效三元组&nbsp;</strong>，返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,1,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>最小距离对应的有效三元组是&nbsp;<code>(0, 2, 3)</code>&nbsp;。</p>

<p><code>(0, 2, 3)</code> 是一个有效三元组，因为 <code>nums[0] == nums[2] == nums[3] == 1</code>。它的距离为 <code>abs(0 - 2) + abs(2 - 3) + abs(3 - 0) = 2 + 1 + 3 = 6</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,2,3,2,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>最小距离对应的有效三元组是&nbsp;<code>(2, 4, 6)</code>&nbsp;。</p>

<p><code>(2, 4, 6)</code> 是一个有效三元组，因为 <code>nums[2] == nums[4] == nums[6] == 2</code>。它的距离为 <code>abs(2 - 4) + abs(4 - 6) + abs(6 - 2) = 2 + 2 + 4 = 8</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>不存在有效三元组，因此答案为 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 三元组距离在下标有序时等于 $2(k-i)$，因此同一值的最优三元组必是下标列表中相邻的三个。按值收集下标后，对每条长度至少为 $3$ 的列表滑动窗口即可； $n\le 100$ 足够。

我们可以使用一个哈希表 $g$ 来存储数组中每个数字对应的下标列表。遍历数组时，将每个数字的下标添加到哈希表中对应的列表中。定义一个变量 $\textit{ans}$ 来存储答案，初始值设为无穷大 $\infty$。

接下来，我们遍历哈希表中的每个下标列表。如果某个数字的下标列表长度大于等于 $3$，则说明存在有效三元组。要使得距离最小，我们可以选择该数字下标列表中相邻的三个下标 $i$、 $j$ 和 $k$，假设 $i \lt; j \lt; k$，则该三元组的距离为 $j - i + k - j + k - i = 2 \times (k - i)$。我们遍历该下表列表所有相邻的三个下标组合，计算距离并更新答案。

最终，如果答案仍然是初始值 $\infty$，则说明不存在有效三元组，返回 $-1$；否则返回计算得到的最小距离。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> For sorted indices the triple distance equals $2(k-i)$, so the best triple of one value is three consecutive occurrences. Group indices by value and slide a window of length $3$ on each list; $n\le 100$ is ample.

We can use a hash table $g$ to store the list of indices for each number in the array. While traversing the array, we add each number's index to its corresponding list in the hash table. Define a variable $\textit{ans}$ to store the answer, with an initial value of infinity $\infty$.

Next, we iterate through each index list in the hash table. If the length of an index list for a particular number is greater than or equal to $3$, it means there exists a valid triplet. To minimize the distance, we can choose three consecutive indices $i$, $j$, and $k$ from that number's index list, where $i < j < k$. The distance of this triplet is $j - i + k - j + k - i = 2 \times (k - i)$. We traverse all combinations of three consecutive indices in the list, calculate the distance, and update the answer.

Finally, if the answer is still the initial value $\infty$, it means no valid triplet exists, so we return $-1$; otherwise, we return the calculated minimum distance.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["遍历 nums 按值收集下标列表存入哈希表 g"]
    A --> B["初始化最小距离 ans = INF"]
    B --> C{"遍历每个值的下标列表 ls?"}
    C -->|"是"| D["对相邻三下标计算距离 2 * (ls[j+2] - ls[j])"]
    D --> E["更新最小距离 ans"]
    E --> C
    C -->|"否"| Z(["若 ans==INF 返回 -1，否则返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3740 Minimum Distance Between Three Equal Elements I.js](./3740%20Minimum%20Distance%20Between%20Three%20Equal%20Elements%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumDistance(nums) {
    const n = nums.length;
    const g = new Map();
    for(let i = 0; i < n; i++){
        if (!g.has(nums[i])) {
            g.set(nums[i], []);
        }
        g.get(nums[i]).push(i);
    }
    const inf = 1 << 30;
    let ans = inf;
    for (const ls of g.values()){
        const m = ls.length;
        for(let h = 0; h < m - 2; h++){
            const i = ls[h];
            const k = ls[h + 2];
            const t = (k - i) * 2;
            ans = Math.min(ans, t);
        }
    }
    return ans === inf ? -1 : ans;
}
```

### Go

> 源码：[3740 Minimum Distance Between Three Equal Elements I.go](./3740%20Minimum%20Distance%20Between%20Three%20Equal%20Elements%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/description/

func minimumDistance(nums []int) int {
	g := make(map[int][]int)
	for i, x := range nums {
		g[x] = append(g[x], i)
	}

	inf := 1 << 30
	ans := inf

	for _, ls := range g {
		m := len(ls)
		for h := 0; h < m-2; h++ {
			i := ls[h]
			k := ls[h+2]
			t := (k - i) * 2
			ans = min(ans, t)
		}
	}

	if ans == inf {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[3740 Minimum Distance Between Three Equal Elements I.rs](./3740%20Minimum%20Distance%20Between%20Three%20Equal%20Elements%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn minimum_distance(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut g: HashMap<i32, Vec<usize>> = HashMap::new();
        for (i, &num) in nums.iter().enumerate() {
            g.entry(num).or_insert_with(Vec::new).push(i);
        }

        let inf = 1 << 30;
        let mut ans = inf;
        for ls in g.values() {
            let m = ls.len();
            if m < 3 {
                continue;
            }
            for h in 0..m - 2 {
                let i = ls[h];
                let k = ls[h + 2];
                let t = (k - i) as i32 * 2;
                ans = ans.min(t);
            }
        }

        if ans == inf {
            -1
        } else {
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3740](https://leetcode.cn/problems/minimum-distance-between-three-equal-elements-i/description/) · [LeetCode #3740](https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/description/)。
