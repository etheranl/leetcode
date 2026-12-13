# [3265. 统计近似相等数对 I (Count Almost Equal Pairs I)](https://leetcode.cn/problems/count-almost-equal-pairs-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-almost-equal-pairs-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-almost-equal-pairs-i/description/) | 源码：[JavaScript](./3265%20Count%20Almost%20Equal%20Pairs%20I.js) · [Go](./3265%20Count%20Almost%20Equal%20Pairs%20I.go) · [Rust](./3265%20Count%20Almost%20Equal%20Pairs%20I.rs)

## 题目描述

<p>给你一个正整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>如果我们执行以下操作 <strong>至多一次</strong>&nbsp;可以让两个整数&nbsp;<code>x</code> 和&nbsp;<code>y</code>&nbsp;相等，那么我们称这个数对是 <strong>近似相等</strong>&nbsp;的：</p>

<ul>
	<li>选择&nbsp;<code>x</code> <strong>或者</strong>&nbsp;<code>y</code> &nbsp;之一，将这个数字中的两个数位交换。</li>
</ul>

<p>请你返回 <code>nums</code>&nbsp;中，下标 <code>i</code>&nbsp;和 <code>j</code>&nbsp;满足&nbsp;<code>i &lt; j</code>&nbsp;且&nbsp;<code>nums[i]</code> 和&nbsp;<code>nums[j]</code> <strong>近似相等</strong>&nbsp;的数对数目。</p>

<p><b>注意</b>&nbsp;，执行操作后一个整数可以有前导 0 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,12,30,17,21]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>近似相等数对包括：</p>

<ul>
	<li>3 和 30 。交换 30 中的数位 3 和 0 ，得到 3 。</li>
	<li>12 和 21 。交换12 中的数位 1 和 2 ，得到 21 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>10</span></p>

<p><strong>解释：</strong></p>

<p>数组中的任意两个元素都是近似相等的。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [123,231]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>我们无法通过交换 123&nbsp;或者 231 中的两个数位得到另一个数。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 枚举

> **思考**
>
> 两数至多交换一次数位后相等则算一对。 $n\le 100$、 $M\le 10^6$，枚举数对再检查交换可以过，但「小数」无法通过交换变成「大数」的前导零形式，单向枚举会漏。
>
> 先排序，对每个数生成至多一次交换后的所有值，向已经出现的计数表查询。较小的数先入表，较大的数用交换去对齐较小者。

我们可以枚举每一个数，然后对于每一个数，我们可以枚举每一对不同的数位，然后交换这两个数位，得到一个新的数，记录到一个哈希表 $\textit{vis}$ 中，表示这个数至多进行一次交换后的所有可能的数。然后计算前面枚举过的数中有多少个数在哈希表 $\textit{vis}$ 中，累加到答案中。接下来，我们将当前枚举的数加入到哈希表 $\textit{cnt}$ 中，表示当前枚举的数的个数。

这样枚举，会少统计一些数对，比如 $[100, 1]$，因为 $100$ 交换后的数是 $1$，而此前枚举过数不包含 $1$，因此会少统计一些数对。我们只需要在枚举之前，将数组排序，即可解决这个问题。

时间复杂度 $O(n(\log n + \log^3 M))$，空间复杂度 $O(n + \log^2 M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Sorting + Enumeration

> **Thinking**
>
> A pair counts if the numbers become equal after at most one digit swap. $n\le 100$ and $M\le 10^6$ would allow checking every pair, but a smaller number cannot grow leading zeros by swapping, so a one-way enum misses pairs.
>
> Sort first. For each value generate all numbers after at most one swap and query the counts of earlier values. Smaller numbers sit in the table; larger ones swap down to match them.

We can enumerate each number, and for each number, we can enumerate each pair of different digits, then swap these two digits to get a new number. We record this new number in a hash table $s$, representing all possible numbers after at most one swap. Then, we count how many numbers previously enumerated are in the hash table $s$ and add this count to the answer. Next, we add the currently enumerated number to the hash table $\textit{cnt}$, representing the count of the current number.

This enumeration method may miss some pairs, such as $[100, 1]$, because the number obtained by swapping digits in $100$ is $1$, and previously enumerated numbers do not include $1$, thus missing some pairs. We can solve this problem by sorting the array before enumeration.

The time complexity is $O(n(\log n + \log^3 M))$, and the space complexity is $O(n + \log^2 M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["将 nums 按数值升序排序，建计数表 cnt"]
    A --> B["遍历每个数 x，用集合 vis 存 x 及交换一对数位所得数"]
    B --> C["累加 vis 中各数在 cnt 中的历史出现频次"]
    C --> D["将 cnt[x] 加 1"]
    D --> E{"遍历完所有元素?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回近似相等数对总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3265 Count Almost Equal Pairs I.js](./3265%20Count%20Almost%20Equal%20Pairs%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-almost-equal-pairs-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countPairs(nums) {
    nums.sort((a, b)=>a - b);
    let ans = 0;
    const cnt = new Map();
    for (const x of nums){
        const vis = new Set();
        vis.add(x);
        const s = x.toString().split('');
        for(let j = 0; j < s.length; j++){
            for(let i = 0; i < j; i++){
                [s[i], s[j]] = [
                    s[j],
                    s[i]
                ];
                vis.add(+s.join(''));
                [s[i], s[j]] = [
                    s[j],
                    s[i]
                ];
            }
        }
        for (const y of vis){
            ans += cnt.get(y) || 0;
        }
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    return ans;
}
```

### Go

> 源码：[3265 Count Almost Equal Pairs I.go](./3265%20Count%20Almost%20Equal%20Pairs%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-almost-equal-pairs-i/description/

func countPairs(nums []int) (ans int) {
	sort.Ints(nums)
	cnt := make(map[int]int)

	for _, x := range nums {
		vis := make(map[int]struct{})
		vis[x] = struct{}{}
		s := []rune(strconv.Itoa(x))

		for j := 0; j < len(s); j++ {
			for i := 0; i < j; i++ {
				s[i], s[j] = s[j], s[i]
				y, _ := strconv.Atoi(string(s))
				vis[y] = struct{}{}
				s[i], s[j] = s[j], s[i]
			}
		}

		for y := range vis {
			ans += cnt[y]
		}
		cnt[x]++
	}

	return
}
```

### Rust

> 源码：[3265 Count Almost Equal Pairs I.rs](./3265%20Count%20Almost%20Equal%20Pairs%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-almost-equal-pairs-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_pairs(mut nums: Vec<i32>) -> i32 {
        nums.sort_unstable();
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut vis: Vec<i32> = Vec::with_capacity(32);
        let mut ans = 0;

        for &x in &nums {
            vis.clear();
            vis.push(x);
            let mut s = x.to_string().into_bytes();
            let m = s.len();
            for j in 0..m {
                for i in 0..j {
                    s.swap(i, j);
                    let y = s.iter().fold(0i32, |acc, &b| acc * 10 + (b - b'0') as i32);
                    vis.push(y);
                    s.swap(i, j);
                }
            }
            vis.sort_unstable();
            vis.dedup();
            for &y in &vis {
                if let Some(&c) = cnt.get(&y) {
                    ans += c;
                }
            }
            *cnt.entry(x).or_insert(0) += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3265](https://leetcode.cn/problems/count-almost-equal-pairs-i/description/) · [LeetCode #3265](https://leetcode.com/problems/count-almost-equal-pairs-i/description/)。
