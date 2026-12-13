# [2251. 花期内花的数目 (Number of Flowers in Full Bloom)](https://leetcode.cn/problems/number-of-flowers-in-full-bloom/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`有序集合`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-flowers-in-full-bloom/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-flowers-in-full-bloom/description/) | 源码：[JavaScript](./2251%20Number%20of%20Flowers%20in%20Full%20Bloom.js) · [Go](./2251%20Number%20of%20Flowers%20in%20Full%20Bloom.go) · [Rust](./2251%20Number%20of%20Flowers%20in%20Full%20Bloom.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>flowers</code>&nbsp;，其中&nbsp;<code>flowers[i] = [start<sub>i</sub>, end<sub>i</sub>]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;朵花的 <strong>花期</strong>&nbsp;从&nbsp;<code>start<sub>i</sub></code>&nbsp;到&nbsp;<code>end<sub>i</sub></code>&nbsp;（都 <strong>包含</strong>）。同时给你一个下标从 <strong>0</strong>&nbsp;开始大小为 <code>n</code>&nbsp;的整数数组&nbsp;<code>people</code> ，<code>people[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;个人来看花的时间。</p>

<p>请你返回一个大小为 <code>n</code>&nbsp;的整数数组<em>&nbsp;</em><code>answer</code>&nbsp;，其中&nbsp;<code>answer[i]</code>是第&nbsp;<code>i</code>&nbsp;个人到达时在花期内花的&nbsp;<strong>数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1new.jpg" style="width: 550px; height: 216px;" /></p>

<pre>
<b>输入：</b>flowers = [[1,6],[3,7],[9,12],[4,13]], people = [2,3,7,11]
<b>输出：</b>[1,2,2,2]
<strong>解释：</strong>上图展示了每朵花的花期时间，和每个人的到达时间。
对每个人，我们返回他们到达时在花期内花的数目。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2new.jpg" style="width: 450px; height: 195px;" /></p>

<pre>
<b>输入：</b>flowers = [[1,10],[3,3]], people = [3,3,2]
<b>输出：</b>[2,2,1]
<b>解释：</b>上图展示了每朵花的花期时间，和每个人的到达时间。
对每个人，我们返回他们到达时在花期内花的数目。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= flowers.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>flowers[i].length == 2</code></li>
	<li><code>1 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= people.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= people[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 每位访客到达时，统计仍在花期的花数。花与人均为 $5\times 10^4$，时间戳达 $10^9$，不能按天模拟。一朵花在 $t$ 开放当且仅当 $\textit{start} \le t \le \textit{end}$，即「已开放数减去已凋谢数」。
>
> 把所有 $\textit{start}$、 $\textit{end}$ 分别排序。对到达时刻 $p$，用 $\textit{bisect\_right}$ 数出已开放的花，用 $\textit{bisect\_left}$ 数出结束时间小于 $p$ 的花，二者之差即答案。

我们将花按照开始时间和结束时间分别排序，然后对于每个人，我们可以使用二分查找来找到他们到达时在花期内花的数目。就是说，找出在每个人到达时，已经开花的花的数目，减去在每个人到达时，已经凋谢的花的数目，即可得到答案。

时间复杂度 $O((m + n) \log n)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是数组 $\textit{flowers}$ 和 $\textit{people}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> For each arrival time, count flowers still in bloom. Both arrays can have $5\times 10^4$ entries and times go to $10^9$. A flower is open at $t$ iff $\textit{start} \le t \le \textit{end}$, i.e. opened-so-far minus already-wilted.
>
> Sort all start times and all end times. For arrival $p$, $\textit{bisect\_right}$ on starts minus $\textit{bisect\_left}$ on ends is the count.

We sort the flowers by their start and end times. Then, for each person, we can use binary search to find the number of flowers in bloom when they arrive. This means finding the number of flowers that have started blooming by the time each person arrives, minus the number of flowers that have wilted by that time, to get the answer.

The time complexity is $O((m + n) \log n)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of the arrays $\textit{flowers}$ and $\textit{people}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入花期 flowers 与访客 people"]) --> A["分离花开时刻 start 与凋谢时刻 end"]
    A --> B["分别对 start 与 end 升序排序"]
    B --> C["遍历访客到达时刻 p"]
    C --> D["二分统计已开数 bisect_right(start, p)"]
    D --> E["减去已谢数 bisect_left(end, p)"]
    E --> C
    C -->|"遍历结束"| Z(["返回每位访客所见花数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2251 Number of Flowers in Full Bloom.js](./2251%20Number%20of%20Flowers%20in%20Full%20Bloom.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-flowers-in-full-bloom/description/
 */

/**
 * @param {number[][]} flowers
 * @param {number[]} people
 * @return {number[]}
 */
function fullBloomFlowers(flowers, people) {
    const n = flowers.length;
    const start = new Array(n).fill(0);
    const end = new Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        start[i] = flowers[i][0];
        end[i] = flowers[i][1];
    }
    start.sort((a, b)=>a - b);
    end.sort((a, b)=>a - b);
    const ans = [];
    for (const p of people){
        const r = search(start, p + 1);
        const l = search(end, p);
        ans.push(r - l);
    }
    return ans;
}
function search(nums, x) {
    let l = 0;
    let r = nums.length;
    while(l < r){
        const mid = l + r >> 1;
        if (nums[mid] >= x) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
```

### Go

> 源码：[2251 Number of Flowers in Full Bloom.go](./2251%20Number%20of%20Flowers%20in%20Full%20Bloom.go)

```go
// @desc see:https://leetcode.com/problems/number-of-flowers-in-full-bloom/description/

func fullBloomFlowers(flowers [][]int, people []int) (ans []int) {
	n := len(flowers)
	start := make([]int, n)
	end := make([]int, n)
	for i, f := range flowers {
		start[i] = f[0]
		end[i] = f[1]
	}
	sort.Ints(start)
	sort.Ints(end)
	for _, p := range people {
		r := sort.SearchInts(start, p+1)
		l := sort.SearchInts(end, p)
		ans = append(ans, r-l)
	}
	return
}
```

### Rust

> 源码：[2251 Number of Flowers in Full Bloom.rs](./2251%20Number%20of%20Flowers%20in%20Full%20Bloom.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-flowers-in-full-bloom/description/

use std::collections::BTreeMap;

impl Solution {
    #[allow(dead_code)]
    pub fn full_bloom_flowers(flowers: Vec<Vec<i32>>, people: Vec<i32>) -> Vec<i32> {
        let n = people.len();

        // First sort the people vector based on the first item
        let mut people: Vec<(usize, i32)> = people.into_iter().enumerate().map(|x| x).collect();

        people.sort_by(|lhs, rhs| lhs.1.cmp(&rhs.1));

        // Initialize the difference vector
        let mut diff = BTreeMap::new();
        let mut ret = vec![0; n];

        for f in flowers {
            let (left, right) = (f[0], f[1]);
            diff.entry(left)
                .and_modify(|x| {
                    *x += 1;
                })
                .or_insert(1);

            diff.entry(right + 1)
                .and_modify(|x| {
                    *x -= 1;
                })
                .or_insert(-1);
        }

        let mut sum = 0;
        let mut i = 0;
        for (k, v) in diff {
            while i < n && people[i].1 < k {
                ret[people[i].0] += sum;
                i += 1;
            }
            sum += v;
        }

        ret
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2251](https://leetcode.cn/problems/number-of-flowers-in-full-bloom/description/) · [LeetCode #2251](https://leetcode.com/problems/number-of-flowers-in-full-bloom/description/)。
