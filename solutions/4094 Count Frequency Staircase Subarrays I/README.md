# [4094. 统计频次阶梯子数组的数目 I (Count Frequency Staircase Subarrays I)](https://leetcode.cn/problems/count-frequency-staircase-subarrays-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/count-frequency-staircase-subarrays-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-frequency-staircase-subarrays-i/description/) | 源码：[JavaScript](./4094%20Count%20Frequency%20Staircase%20Subarrays%20I.js) · [Go](./4094%20Count%20Frequency%20Staircase%20Subarrays%20I.go) · [Rust](./4094%20Count%20Frequency%20Staircase%20Subarrays%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>考虑一个<strong>子数组</strong>中的所有<strong>不同值</strong>，并按它们首次出现的顺序排列。</p>

<p>如果其中有 <code>k</code> 个不同值，且第一个不同值<strong>恰好出现一次</strong>，第二个不同值<strong>恰好出现两次</strong>，以此类推，第 <code>k</code>&nbsp;个不同值<strong>恰好</strong>出现 <code>k</code> 次，则称该子数组为<strong>频次阶梯</strong>。</p>

<p>即，按首次出现的顺序排列的各个不同值，其出现次数必须恰好为 <code>1, 2, 3, ..., k</code>。</p>

<p>返回 <code>nums</code> 中频次阶梯子数组的<strong>数量</strong>。</p>

<p><strong>子数组</strong>是数组中一段连续且<strong>非空</strong>的元素序列。</p>

<p>一个值在子数组中的<strong>频次</strong>，是指它在该子数组中出现的次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,8,8,2,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>每个单元素子数组的频次序列都是 <code>[1]</code>，这样的子数组共有 6 个。另外还有 3 个更长的子数组符合条件：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">子数组</th>
			<th scope="col" style="text-align:center;">按首次出现顺序排列的值</th>
			<th scope="col" style="text-align:center;">频次</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;"><code>nums[0...2] = [5, 8, 8]</code></td>
			<td style="text-align:center;">先 5，后 8</td>
			<td style="text-align:center;">[1, 2]</td>
		</tr>
		<tr>
			<td style="text-align:center;"><code>nums[2...4] = [8, 2, 2]</code></td>
			<td style="text-align:center;">先 8，后 2</td>
			<td style="text-align:center;">[1, 2]</td>
		</tr>
		<tr>
			<td style="text-align:center;"><code>nums[0...5] = [5, 8, 8, 2, 2, 2]</code></td>
			<td style="text-align:center;">依次为 5、8、2</td>
			<td style="text-align:center;">[1, 2, 3]</td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 <code>6 + 3 = 9</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,6,9,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>每个单元素子数组的频次序列都是 <code>[1]</code>，这样的子数组共有 4 个。另外还有 1 个更长的子数组符合条件：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">子数组</th>
			<th scope="col" style="text-align:center;">按首次出现顺序排列的值</th>
			<th scope="col" style="text-align:center;">频次</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;"><code>nums[1...3] = [6, 9, 9]</code></td>
			<td style="text-align:center;">先 6，后 9</td>
			<td style="text-align:center;">[1, 2]</td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 <code>4 + 1 = 5</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,4,4,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>每个单元素子数组的频次序列都是 <code>[1]</code>，这样的子数组共有 6 个。另外还有 2 个更长的子数组符合条件：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">子数组</th>
			<th scope="col" style="text-align:center;">按首次出现顺序排列的值</th>
			<th scope="col" style="text-align:center;">频次</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;"><code>nums[1...3] = [3, 4, 4]</code></td>
			<td style="text-align:center;">先 3，后 4</td>
			<td style="text-align:center;">[1, 2]</td>
		</tr>
		<tr>
			<td style="text-align:center;"><code>nums[0...5] = [2, 3, 4, 4, 3, 4]</code></td>
			<td style="text-align:center;">依次为 2、3、4</td>
			<td style="text-align:center;">[1, 2, 3]</td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 <code>6 + 2 = 8</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1500</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举左端点

> **思考**
>
> $n$ 不超过 $1500$，把每个子数组从头统计一遍频次是立方级的。固定左端点后，右端点每向右一步只多一个元素，频次和首次出现次序都可以增量维护。
>
> 第 $m$ 个新值必须恰好出现 $m$ 次。次数只会增加，一旦某个值超过自己的次序，从这个左端点继续向右延伸仍然包含这次多余出现。
>
> 用 $ok$ 记录已经恰好达到自身次序的值的个数。它等于当前不同值个数时，按首次出现顺序的频次就是 $1,2,\ldots,k$。因此每个左端点配两张哈希表，从左到右扩展，超限就停止。

枚举子数组左端点 $i$。哈希表 $\textit{orders}$ 记录每个值在 $\textit{nums}[i..j]$ 中的首次出现次序，从 $1$ 开始编号；哈希表 $\textit{cnt}$ 记录出现次数。 $ok$ 是次数已经恰好等于自身次序的值的个数。

右端点 $j$ 从 $i$ 向右移动。若 $\textit{nums}[j]$ 是新值，它的次序等于当前不同值个数加一，然后把它的次数加一。次数超过次序时，更长的子数组仍然含有这次多余出现，这一左端点停止扩展。次数刚好等于次序时， $ok$ 加一。 $ok$ 等于不同值个数时，这些值按首次出现顺序的频次恰好是 $1,2,\ldots,k$，答案加一。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Enumerate Left Endpoints

> **Thinking**
>
> $n$ is at most $1500$, so recounting every subarray from scratch is cubic. With the left endpoint fixed, each step of the right endpoint adds one element, and both the frequencies and the first-occurrence order can be updated incrementally.
>
> The $m$-th new value must occur exactly $m$ times. Counts only increase, so once a value exceeds its order, every longer subarray from this left endpoint still contains that extra occurrence.
>
> $ok$ counts how many values have reached exactly their own order. When it equals the number of distinct values, the frequencies in first-occurrence order are $1,2,\ldots,k$. Each left endpoint therefore keeps two hash maps and expands to the right, stopping at the first excess.

Enumerate the left endpoint $i$. The hash map $\textit{orders}$ stores the first-occurrence rank of each value in $\textit{nums}[i..j]$, numbered from $1$. The hash map $\textit{cnt}$ stores the occurrence counts. $ok$ is the number of values whose count is exactly equal to their rank.

Move the right endpoint $j$ from $i$ toward the right. If $\textit{nums}[j]$ is new, its rank is one more than the current number of distinct values; then increment its count. When a count exceeds its rank, every longer subarray from this left endpoint still contains that extra occurrence, so the scan stops. When a count becomes equal to its rank, increment $ok$. When $ok$ equals the number of distinct values, those frequencies in first-occurrence order are exactly $1,2,\ldots,k$, and the answer increases by one.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["枚举左端点 i 并初始化 orders、cnt 与达标数 ok = 0"]
    A --> B["右端点 j 从 i 向右扩展读取 x = nums[j]"]
    B --> C["若 x 首次出现则记录次序 orders[x] = orders.size + 1"]
    C --> D["频次 cnt[x] 加 1 后检查与次序关系"]
    D --> E{"cnt[x] 大于 orders[x]?"}
    E -->|"是"| F["超限跳出当前左端点循环"]
    E -->|"否"| G["若 cnt[x] == orders[x] 则 ok 加 1，若 ok == orders.size 则 ans 加 1"]
    G --> B
    F --> A
    A -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4094 Count Frequency Staircase Subarrays I.js](./4094%20Count%20Frequency%20Staircase%20Subarrays%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-frequency-staircase-subarrays-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countStaircase(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const orders = new Map();
        const cnt = new Map();
        let ok = 0;
        for(let j = i; j < n; ++j){
            const x = nums[j];
            if (!orders.has(x)) {
                orders.set(x, orders.size + 1);
            }
            const count = cnt.set(x, (cnt.get(x) ?? 0) + 1).get(x);
            const order = orders.get(x);
            if (count > order) {
                break;
            }
            if (count === order && ++ok === cnt.size) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[4094 Count Frequency Staircase Subarrays I.go](./4094%20Count%20Frequency%20Staircase%20Subarrays%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-frequency-staircase-subarrays-i/description/

func countStaircase(nums []int) int {
	n := len(nums)
	ans := 0
	for i := 0; i < n; i++ {
		orders := map[int]int{}
		cnt := map[int]int{}
		ok := 0
		for j := i; j < n; j++ {
			x := nums[j]
			if _, exists := orders[x]; !exists {
				orders[x] = len(orders) + 1
			}
			cnt[x]++
			count := cnt[x]
			order := orders[x]
			if count > order {
				break
			}
			if count == order && func() int { ok++; return ok }() == len(cnt) {
				ans++
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[4094 Count Frequency Staircase Subarrays I.rs](./4094%20Count%20Frequency%20Staircase%20Subarrays%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-frequency-staircase-subarrays-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_staircase(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 0i32;

        for i in 0..n {
            let mut map: HashMap<i32, (usize, usize)> = HashMap::new();
            let mut ok = 0usize;
            for &x in &nums[i..] {
                let next_order = map.len() + 1;
                let entry = map.entry(x).or_insert((next_order, 0));
                entry.1 += 1;
                let (order, count) = *entry;
                if count > order {
                    break;
                }
                if count == order {
                    ok += 1;
                    if ok == map.len() {
                        ans += 1;
                    }
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4094](https://leetcode.cn/problems/count-frequency-staircase-subarrays-i/description/) · [LeetCode #4094](https://leetcode.com/problems/count-frequency-staircase-subarrays-i/description/)。
