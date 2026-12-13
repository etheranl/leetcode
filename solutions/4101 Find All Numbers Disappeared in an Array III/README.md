# [4101. 找到所有数组中消失的数字 III (Find All Numbers Disappeared in an Array III) 🔒](https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-iii/description/) | 源码：[JavaScript](./4101%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20III.js) · [Go](./4101%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20III.go) · [Rust](./4101%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20III.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code> 和两个整数 <code>lower</code> 和 <code>upper</code>。</p>

<p>如果一个整数位于闭区间 <code>[lower, upper]</code> 内，且没有出现在 <code>nums</code> 中，则称该整数为&nbsp;<strong>缺失整数</strong>。</p>

<p>返回一个二维整数数组，表示所有缺失整数按&nbsp;<strong>连续区间&nbsp;</strong>分组后的结果。每个区间表示为 <code>[start, end]</code>，包含两个端点，并按照 <code>start</code> 递增的顺序返回所有区间。</p>

<p>连续的缺失整数必须属于同一个区间。如果没有缺失整数，则返回一个空数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,9,7], lower = 1, upper = 12</span></p>

<p><strong>输出：</strong> <span class="example-io">[[1,2],[4,6],[8,8],[10,12]]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>缺失整数为 <code>[1, 2, 4, 5, 6, 8, 10, 11, 12]</code>。</li>
	<li>将这些缺失整数分组成最少数量的连续区间，得到 <code>[1, 2]</code>、<code>[4, 6]</code>、<code>[8, 8]</code> 和 <code>[10, 12]</code>。</li>
	<li>因此，答案为 <code>[[1, 2], [4, 6], [8, 8], [10, 12]]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1000000000], lower = 5, upper = 1000000000</span></p>

<p><strong>输出：</strong> <span class="example-io">[[5,999999999]]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>整数 1 位于 <code>[lower, upper]</code> 范围之外，因此不会影响该区间内的缺失整数。</li>
	<li>在指定范围内，唯一出现在 <code>nums</code> 中的整数是 1000000000。</li>
	<li>从 5 到 999999999 的所有整数均缺失，且它们是连续的，因此构成一个区间 <code>[5, 999999999]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,5], lower = 2, upper = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>整数 2 和 3 都出现在 <code>nums</code> 中，因此不存在缺失整数。</li>
	<li>所以，答案为 <code>[]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= lower &lt;= upper &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 区间 $[\textit{lower}, \textit{upper}]$ 的上界高达 $10^9$，逐个检查区间内的整数是否出现在 $\textit{nums}$ 中会直接超时。
>
> 数组长度最多为 $10^5$，真正把 $[\textit{lower}, \textit{upper}]$ 切开的只有落在这一范围内的数组元素。将 $\textit{nums}$ 排序后，可以用二分查找定位出落入 $[\textit{lower}, \textit{upper}]$ 的下标区间 $[l, r)$，相邻元素之间的空隙就是一段连续的缺失整数。
>
> 用 $\textit{pre}$ 表示当前待覆盖的最小整数（初始为 $\textit{lower}$），依次遍历下标区间 $[l, r)$ 内的元素 $\textit{cur}$：若 $\textit{pre} < \textit{cur}$，则 $[\textit{pre}, \textit{cur} - 1]$ 为一段缺失区间，随后将 $\textit{pre}$ 推进到 $\textit{cur} + 1$，最后再补上末尾可能剩余的 $[\textit{pre}, \textit{upper}]$。

我们先将数组 $\textit{nums}$ 升序排序，然后通过二分查找找到第一个大于等于 $\textit{lower}$ 的下标 $l$，以及第一个大于等于 $\textit{upper} + 1$ 的下标 $r$。此时下标区间 $[l, r)$ 内的元素即为 $\textit{nums}$ 中所有落在 $[\textit{lower}, \textit{upper}]$ 范围内的数。

我们用变量 $\textit{pre}$ 记录当前尚未被覆盖的最小整数，初始时 $\textit{pre} = \textit{lower}$。遍历 $i \in [l, r)$，设当前元素为 $\textit{cur} = \textit{nums}[i]$：

- 若 $\textit{pre} < \textit{cur}$，说明区间 $[\textit{pre}, \textit{cur} - 1]$ 内的整数均未出现，将其加入答案数组 $\textit{ans}$；
- 随后更新 $\textit{pre} = \textit{cur} + 1$（若存在重复元素，此时 $\textit{pre} > \textit{cur}$ 会自然跳过）。

遍历结束后，若仍有 $\textit{pre} \le \textit{upper}$，说明末尾区间 $[\textit{pre}, \textit{upper}]$ 内的整数也缺失，将其加入答案数组 $\textit{ans}$。最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> The upper bound $\textit{upper}$ can be up to $10^9$, so checking each integer in $[\textit{lower}, \textit{upper}]$ one by one will time out.
>
> Since $\textit{nums}$ has at most $10^5$ elements, only the elements that fall within $[\textit{lower}, \textit{upper}]$ split the range into missing segments. After sorting $\textit{nums}$, binary search locates the index range $[l, r)$ of elements in $[\textit{lower}, \textit{upper}]$, and each gap between consecutive elements forms a contiguous range of missing integers.
>
> Maintain $\textit{pre}$ as the smallest uncovered integer (initially $\textit{lower}$) and scan each element $\textit{cur}$ in $[l, r)$: whenever $\textit{pre} < \textit{cur}$, $[\textit{pre}, \textit{cur} - 1]$ is a missing range, then advance $\textit{pre}$ to $\textit{cur} + 1$, and finally append $[\textit{pre}, \textit{upper}]$ if $\textit{pre} \le \textit{upper}$.

We first sort the array $\textit{nums}$ in ascending order, and then use binary search to find the first index $l$ where $\textit{nums}[l] \ge \textit{lower}$ and the first index $r$ where $\textit{nums}[r] \ge \textit{upper} + 1$. The elements in the index range $[l, r)$ are all the numbers in $\textit{nums}$ that fall within $[\textit{lower}, \textit{upper}]$.

We maintain a variable $\textit{pre}$ representing the smallest integer not yet covered, initialized to $\textit{pre} = \textit{lower}$. We iterate through $i \in [l, r)$ and let $\textit{cur} = \textit{nums}[i]$:

- If $\textit{pre} < \textit{cur}$, all integers in $[\textit{pre}, \textit{cur} - 1]$ are missing, so we append $[\textit{pre}, \textit{cur} - 1]$ to the answer list $\textit{ans}$;
- We then update $\textit{pre} = \textit{cur} + 1$ (duplicate values naturally have $\textit{pre} > \textit{cur}$ and are skipped).

After the loop, if $\textit{pre} \le \textit{upper}$, the trailing range $[\textit{pre}, \textit{upper}]$ is also missing, so we append it to $\textit{ans}$. Finally, we return $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、lower 与 upper"]) --> A["将 nums 升序排序并二分定位 [lower, upper] 的下标范围 [l, r)"]
    A --> B["初始化期望起点 pre = lower 与结果列表 ans"]
    B --> C["扫描 i 从 l 到 r - 1 取出 cur = nums[i]"]
    C --> D{"pre 小于 cur?"}
    D -->|"是"| E["加入缺失区间 [pre, cur - 1] 并更新 pre = cur + 1"]
    D -->|"否"| F["更新 pre = max(pre, cur + 1)"]
    E --> C
    F --> C
    C -->|"扫描结束"| G["若 pre ≤ upper 则补充尾部区间 [pre, upper]"]
    G --> Z(["返回缺失区间列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4101 Find All Numbers Disappeared in an Array III.js](./4101%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-iii/description/
 */

function findDisappearedNumbers(nums, lower, upper) {
    nums.sort((a, b)=>a - b);
    const l = _sortedIndex(nums, lower);
    const r = _sortedIndex(nums, upper + 1);
    const ans = [];
    let pre = lower;
    for(let i = l; i < r; i++){
        const cur = nums[i];
        if (pre < cur) {
            ans.push([
                pre,
                cur - 1
            ]);
        }
        pre = cur + 1;
    }
    if (pre <= upper) {
        ans.push([
            pre,
            upper
        ]);
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
```

### Go

> 源码：[4101 Find All Numbers Disappeared in an Array III.go](./4101%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20III.go)

```go
// @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-iii/description/

func findDisappearedNumbers(nums []int, lower int, upper int) [][]int {
	sort.Ints(nums)
	l := sort.SearchInts(nums, lower)
	r := sort.Search(len(nums), func(i int) bool {
		return nums[i] > upper
	})
	ans := [][]int{}
	pre := lower
	for i := l; i < r; i++ {
		cur := nums[i]
		if pre < cur {
			ans = append(ans, []int{pre, cur - 1})
		}
		pre = cur + 1
	}
	if pre <= upper {
		ans = append(ans, []int{pre, upper})
	}
	return ans
}
```

### Rust

> 源码：[4101 Find All Numbers Disappeared in an Array III.rs](./4101%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-iii/description/

impl Solution {
    pub fn find_disappeared_numbers(mut nums: Vec<i32>, lower: i32, upper: i32) -> Vec<Vec<i32>> {
        nums.sort_unstable();
        let l = nums.partition_point(|&x| x < lower);
        let r = nums.partition_point(|&x| x <= upper);
        let mut ans = Vec::new();
        let mut pre = lower as i64;

        for &cur in &nums[l..r] {
            let cur = cur as i64;
            if pre < cur {
                ans.push(vec![pre as i32, (cur - 1) as i32]);
            }
            pre = cur + 1;
        }
        if pre <= upper as i64 {
            ans.push(vec![pre as i32, upper]);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4101](https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array-iii/description/) · [LeetCode #4101](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-iii/description/)。
