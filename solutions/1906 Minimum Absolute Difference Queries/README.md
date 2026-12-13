# [1906. 查询差绝对值的最小值 (Minimum Absolute Difference Queries)](https://leetcode.cn/problems/minimum-absolute-difference-queries/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-absolute-difference-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-absolute-difference-queries/description/) | 源码：[JavaScript](./1906%20Minimum%20Absolute%20Difference%20Queries.js) · [Go](./1906%20Minimum%20Absolute%20Difference%20Queries.go) · [Rust](./1906%20Minimum%20Absolute%20Difference%20Queries.rs)

## 题目描述

<p>一个数组 <code>a</code> 的 <strong>差绝对值的最小值</strong> 定义为：<code>0 <= i < j < a.length</code> 且 <code>a[i] != a[j]</code> 的<strong> </strong><code><span style="">|a[i] - a[j]|</span></code> 的 <strong>最小值</strong>。如果 <code>a</code> 中所有元素都 <strong>相同</strong> ，那么差绝对值的最小值为 <code>-1</code> 。</p>

<ul>
	<li>比方说，数组 <code>[5,<strong>2</strong>,<strong>3</strong>,7,2]</code> 差绝对值的最小值是 <code>|2 - 3| = 1</code> 。注意答案不为 <code>0</code> ，因为 <code>a[i]</code> 和 <code>a[j]</code> 必须不相等。</li>
</ul>

<p>给你一个整数数组 <code>nums</code> 和查询数组 <code>queries</code> ，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code> 。对于每个查询 <code>i</code> ，计算 <strong>子数组</strong> <code>nums[l<sub>i</sub>...r<sub>i</sub>]</code> 中 <strong>差绝对值的最小值</strong> ，子数组 <code>nums[l<sub>i</sub>...r<sub>i</sub>]</code> 包含 <code>nums</code> 数组（下标从 <strong>0</strong> 开始）中下标在 <code>l<sub>i</sub></code> 和 <code>r<sub>i</sub></code> 之间的所有元素（包含 <code>l<sub>i</sub></code> 和 <code>r<sub>i</sub></code> 在内）。</p>

<p>请你返回 <code>ans</code> <strong>数组</strong>，其中 <code>ans[i]</code> 是第 <code>i</code> 个查询的答案。</p>

<p><strong>子数组</strong> 是一个数组中连续的一段元素。</p>

<p><code>|x|</code> 的值定义为：</p>

<ul>
	<li>如果 <code>x >= 0</code> ，那么值为 <code>x</code> 。</li>
	<li>如果 <code>x < 0</code> ，那么值为 <code>-x</code> 。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,3,4,8], queries = [[0,1],[1,2],[2,3],[0,3]]
<b>输出：</b>[2,1,4,1]
<b>解释：</b>查询结果如下：
- queries[0] = [0,1]：子数组是 [<strong>1</strong>,<strong>3</strong>] ，差绝对值的最小值为 |1-3| = 2 。
- queries[1] = [1,2]：子数组是 [<strong>3</strong>,<strong>4</strong>] ，差绝对值的最小值为 |3-4| = 1 。
- queries[2] = [2,3]：子数组是 [<strong>4</strong>,<strong>8</strong>] ，差绝对值的最小值为 |4-8| = 4 。
- queries[3] = [0,3]：子数组是 [1,<strong>3</strong>,<strong>4</strong>,8] ，差的绝对值的最小值为 |3-4| = 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [4,5,2,2,7,10], queries = [[2,3],[0,2],[0,5],[3,5]]
<b>输出：</b>[-1,1,1,3]
<strong>解释：</strong>查询结果如下：
- queries[0] = [2,3]：子数组是 [2,2] ，差绝对值的最小值为 -1 ，因为所有元素相等。
- queries[1] = [0,2]：子数组是 [<strong>4</strong>,<strong>5</strong>,2] ，差绝对值的最小值为 |4-5| = 1 。
- queries[2] = [0,5]：子数组是 [<strong>4</strong>,<strong>5</strong>,2,2,7,10] ，差绝对值的最小值为 |4-5| = 1 。
- queries[3] = [3,5]：子数组是 [2,<strong>7</strong>,<strong>10</strong>] ，差绝对值的最小值为 |7-10| = 3 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= nums[i] <= 100</code></li>
	<li><code>1 <= queries.length <= 2 * 10<sup>4</sup></code></li>
	<li><code>0 <= l<sub>i</sub> < r<sub>i</sub> < nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 单次查询若排序再扫相邻差，代价为 $O((r-l) \log(r-l))$。 $n\le 10^5$、 $q\le 2\times 10^4$ 时，最坏会达到约 $O(qn \log n)$，不可接受。
>
> 值域仅为 $[1,100]$，区间内不同值的个数至多 $100$，最小绝对差必是区间内两个相邻不同取值之差。只需快速判断每个取值是否在 $[l,r]$ 中出现。
>
> 为此对每个取值维护前缀出现次数。查询时用前缀差得到区间内出现过的取值，按 $1$ 到 $100$ 顺序扫一遍相邻出现值即可。单次查询 $O(100)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Sorting a query range to scan adjacent gaps costs $O((r-l) \log(r-l))$. With $n\le 10^5$ and $q\le 2\times 10^4$ that is too slow.
>
> Values lie in $[1,100]$, so the minimum distinct gap is the difference of two consecutive values that actually appear in $[l,r]$. We only need presence of each of the $100$ numbers.
>
> Prefix counts of every value answer presence in $O(1)$ per value; a query then walks $1\ldots 100$ and records the minimum gap between successive present numbers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["预处理前 i 项中数值 1..100 的出现次数前缀和 pre"]
    A --> B["遍历每次查询区间 [l, r]"]
    B --> C["按值 v 从 1 到 100 用 pre[r+1][v]-pre[l][v] 判断是否出现"]
    C --> D["维护上一个出现值 prev，计算相邻出现值最小差"]
    D --> E["若无两个不同值记为 -1，写入结果数组"]
    E --> F{"所有查询处理完?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回全部查询结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1906 Minimum Absolute Difference Queries.js](./1906%20Minimum%20Absolute%20Difference%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-absolute-difference-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
function minDifference(nums, queries) {
    let m = nums.length, n = queries.length;
    let max = 100;
    let pre = [];
    pre.push(new Array(max + 1).fill(0));
    for(let i = 0; i < m; ++i){
        let num = nums[i];
        pre.push(pre[i].slice());
        pre[i + 1][num] += 1;
    }
    let ans = [];
    for (let [left, right] of queries){
        let last = -1;
        let min = Infinity;
        for(let j = 1; j < max + 1; ++j){
            if (pre[left][j] < pre[right + 1][j]) {
                if (last != -1) {
                    min = Math.min(min, j - last);
                }
                last = j;
            }
        }
        ans.push(min == Infinity ? -1 : min);
    }
    return ans;
}
```

### Go

> 源码：[1906 Minimum Absolute Difference Queries.go](./1906%20Minimum%20Absolute%20Difference%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/minimum-absolute-difference-queries/description/

func minDifference(nums []int, queries [][]int) []int {
	m, n := len(nums), len(queries)
	preSum := make([][101]int, m+1)
	for i := 1; i <= m; i++ {
		for j := 1; j <= 100; j++ {
			t := 0
			if nums[i-1] == j {
				t = 1
			}
			preSum[i][j] = preSum[i-1][j] + t
		}
	}

	ans := make([]int, n)
	for i := 0; i < n; i++ {
		left, right := queries[i][0], queries[i][1]+1
		t, last := 101, -1
		for j := 1; j <= 100; j++ {
			if preSum[right][j]-preSum[left][j] > 0 {
				if last != -1 {
					if t > j-last {
						t = j - last
					}
				}
				last = j
			}
		}
		if t == 101 {
			t = -1
		}
		ans[i] = t
	}
	return ans
}
```

### Rust

> 源码：[1906 Minimum Absolute Difference Queries.rs](./1906%20Minimum%20Absolute%20Difference%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-absolute-difference-queries/description/

impl Solution {
    pub fn min_difference(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut counts = vec![[0_u32; 100]; nums.len()];
        let mut count = [0; 100];

        for (target, num) in counts.iter_mut().zip(nums) {
            count[(num - 1).cast_unsigned() as usize] += 1;

            *target = count;
        }

        queries
            .into_iter()
            .map(|query| {
                let [left, right] = query.try_into().ok().unwrap();
                let left_count = counts.get((left - 1).cast_unsigned() as usize).unwrap_or(&[0; 100]);
                let right_count = &counts[right.cast_unsigned() as usize];
                let mut result = u32::MAX;

                let mut iter = (0_u32..)
                    .zip(left_count.iter().zip(right_count))
                    .filter_map(|(i, (&x, &y))| (x != y).then_some(i));

                let mut prev = iter.next().unwrap();

                for i in iter {
                    result = result.min(i - prev);
                    prev = i;
                }

                result as _
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1906](https://leetcode.cn/problems/minimum-absolute-difference-queries/description/) · [LeetCode #1906](https://leetcode.com/problems/minimum-absolute-difference-queries/description/)。
