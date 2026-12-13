# [1889. 装包裹的最小浪费空间 (Minimum Space Wasted From Packaging)](https://leetcode.cn/problems/minimum-space-wasted-from-packaging/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-space-wasted-from-packaging/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-space-wasted-from-packaging/description/) | 源码：[JavaScript](./1889%20Minimum%20Space%20Wasted%20From%20Packaging.js) · [Go](./1889%20Minimum%20Space%20Wasted%20From%20Packaging.go) · [Rust](./1889%20Minimum%20Space%20Wasted%20From%20Packaging.rs)

## 题目描述

<p>给你 <code>n</code> 个包裹，你需要把它们装在箱子里，<strong>每个箱子装一个包裹</strong>。总共有 <code>m</code> 个供应商提供 <strong>不同尺寸</strong> 的箱子（每个规格都有无数个箱子）。如果一个包裹的尺寸 <strong>小于等于</strong> 一个箱子的尺寸，那么这个包裹就可以放入这个箱子之中。</p>

<p>包裹的尺寸用一个整数数组 <code>packages</code> 表示，其中 <code>packages[i]</code> 是第 <code>i</code> 个包裹的尺寸。供应商用二维数组 <code>boxes</code> 表示，其中 <code>boxes[j]</code> 是第 <code>j</code> 个供应商提供的所有箱子尺寸的数组。</p>

<p>你想要选择 <strong>一个供应商</strong> 并只使用该供应商提供的箱子，使得 <strong>总浪费空间最小</strong> 。对于每个装了包裹的箱子，我们定义 <strong>浪费的</strong> 空间等于 <code>箱子的尺寸 - 包裹的尺寸</code> 。<strong>总浪费空间</strong> 为 <strong>所有</strong> 箱子中浪费空间的总和。</p>

<ul>
	<li>比方说，如果你想要用尺寸数组为 <code>[4,8]</code> 的箱子装下尺寸为 <code>[2,3,5]</code> 的包裹，你可以将尺寸为 <code>2</code> 和 <code>3</code> 的两个包裹装入两个尺寸为 <code>4</code> 的箱子中，同时把尺寸为 <code>5</code> 的包裹装入尺寸为 <code>8</code> 的箱子中。总浪费空间为 <code>(4-2) + (4-3) + (8-5) = 6</code> 。</li>
</ul>

<p>请你选择 <strong>最优</strong> 箱子供应商，使得 <strong>总浪费空间最小</strong> 。如果 <strong>无法</strong> 将所有包裹放入箱子中，请你返回 <code>-1</code> 。由于答案可能会 <strong>很大</strong> ，请返回它对<strong> </strong><code>10<sup>9</sup> + 7</code> <b>取余</b> 的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>packages = [2,3,5], boxes = [[4,8],[2,8]]
<b>输出：</b>6
<b>解释：</b>选择第一个供应商最优，用两个尺寸为 4 的箱子和一个尺寸为 8 的箱子。
总浪费空间为 (4-2) + (4-3) + (8-5) = 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>packages = [2,3,5], boxes = [[1,4],[2,3],[3,4]]
<b>输出：</b>-1
<b>解释：</b>没有箱子能装下尺寸为 5 的包裹。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>packages = [3,5,8,10,11,12], boxes = [[12],[11,9],[10,5,14]]
<b>输出：</b>9
<b>解释：</b>选择第三个供应商最优，用两个尺寸为 5 的箱子，两个尺寸为 10 的箱子和两个尺寸为 14 的箱子。
总浪费空间为 (5-3) + (5-5) + (10-8) + (10-10) + (14-11) + (14-12) = 9 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == packages.length</code></li>
	<li><code>m == boxes.length</code></li>
	<li><code>1 <= n <= 10<sup>5</sup></code></li>
	<li><code>1 <= m <= 10<sup>5</sup></code></li>
	<li><code>1 <= packages[i] <= 10<sup>5</sup></code></li>
	<li><code>1 <= boxes[j].length <= 10<sup>5</sup></code></li>
	<li><code>1 <= boxes[j][k] <= 10<sup>5</sup></code></li>
	<li><code>sum(boxes[j].length) <= 10<sup>5</sup></code></li>
	<li><code>boxes[j]</code> 中的元素 <strong>互不相同</strong> 。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 每个供应商提供一组箱子，箱子只能装不大于其尺寸的包裹且每个箱子至多一个包裹，求最小浪费空间。包裹与箱子都可达 $10^5$，对每个箱子扫描包裹不可行。
>
> 包裹排序后，对每个供应商的箱子也排序。用二分把能装进当前箱子、尚未装箱的包裹一次性切出，累加 $b\times$ 个数。总空间减包裹总和即浪费，取各供应商的最小者。

我们首先对包裹的尺寸数组 $\textit{packages}$ 进行排序。

然后遍历每个供应商的箱子数组 $\textit{boxes}$，对于每个箱子数组 $\textit{boxes}$，我们也对其进行排序。

如果当前箱子数组中最大的箱子尺寸小于包裹数组中最大的包裹尺寸，那么我们就可以跳过这个供应商，因为这个供应商的箱子无法装下最大的包裹。否则，我们从小到大遍历当前供应商的每个箱子 $b$，用一个指针 $i$ 指向当前待装箱的包裹。

接下来，我们在数组 $\textit{packages}$ 中二分查找，找到第一个尺寸大于 $b$ 的包裹 $\textit{packages}[j]$。那么我们可以用箱子 $b$ 装下 $\textit{packages}[i..j-1]$ 中的所有包裹，此时总空间为 $b \times (j - i)$。然后我们将指针 $i$ 移动到 $j$，继续寻找下一个箱子的装包情况。

遍历完该供应商的所有箱子后，我们就可以得到该供应商所需的箱子总空间。我们遍历所有供应商，找到所需箱子的最小总空间，那么浪费的空间就是总空间减去所有包裹的总尺寸。

时间复杂度 $O(n \log n + l \log l + l \log n)$，空间复杂度 $O(\log n + \log l)$。其中 $n$ 是包裹的数量，而 $l$ 是所有箱子的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each supplier offers box sizes; a box holds at most one package that is no larger than the box. We want the minimum wasted space. Scanning packages per box is too slow.
>
> Sort the packages and each supplier's boxes. Binary search cuts out the next batch that fits the current box and adds $b$ times that count. Waste is total box space minus the package sum; take the best supplier.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["包裹 packages 升序排序并求总和, ans = ∞"]) --> A["遍历供应商并将箱子数组 box 升序排序"]
    A --> B{"最大箱子 小于 最大包裹?"}
    B -->|"是"| A
    B -->|"否"| C["对每个箱子二分划出新覆盖包裹数 cnt, 累加 b × cnt"]
    C --> D["用总箱容积减包裹总和更新最小浪费 ans"]
    D --> A
    A -->|"全部结束"| Z(["无可行方案返回 -1, 否则返回 ans % (10⁹+7)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1889 Minimum Space Wasted From Packaging.js](./1889%20Minimum%20Space%20Wasted%20From%20Packaging.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-space-wasted-from-packaging/description/
 */

/**
 * @param {number[]} packages
 * @param {number[][]} boxes
 * @return {number}
 */
function minWastedSpace(packages, boxes) {
    const n = packages.length;
    const inf = Infinity;
    packages.sort((a, b)=>a - b);
    let ans = inf;
    for (const box of boxes){
        box.sort((a, b)=>a - b);
        if (packages[n - 1] > box[box.length - 1]) {
            continue;
        }
        let s = 0;
        let i = 0;
        for (const b of box){
            const j = search(packages, b, i);
            s += (j - i) * b;
            i = j;
        }
        ans = Math.min(ans, s);
    }
    if (ans === inf) {
        return -1;
    }
    const s = packages.reduce((a, b)=>a + b, 0);
    return (ans - s) % 1000000007;
}
function search(nums, x, l) {
    let r = nums.length;
    while(l < r){
        const mid = l + r >> 1;
        if (nums[mid] > x) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
```

### Go

> 源码：[1889 Minimum Space Wasted From Packaging.go](./1889%20Minimum%20Space%20Wasted%20From%20Packaging.go)

```go
// @desc see:https://leetcode.com/problems/minimum-space-wasted-from-packaging/description/

func minWastedSpace(packages []int, boxes [][]int) int {
	n := len(packages)
	inf := 1 << 62
	sort.Ints(packages)
	ans := inf
	for _, box := range boxes {
		sort.Ints(box)
		if packages[n-1] > box[len(box)-1] {
			continue
		}
		s, i := 0, 0
		for _, b := range box {
			j := sort.SearchInts(packages[i:], b+1) + i
			s += (j - i) * b
			i = j
		}
		ans = min(ans, s)
	}
	if ans == inf {
		return -1
	}
	s := 0
	for _, p := range packages {
		s += p
	}
	const mod = 1e9 + 7
	return (ans - s) % mod
}
```

### Rust

> 源码：[1889 Minimum Space Wasted From Packaging.rs](./1889%20Minimum%20Space%20Wasted%20From%20Packaging.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-space-wasted-from-packaging/description/

impl Solution {
    fn sort_as_u32(values: Vec<i32>) -> Vec<u32> {
        let mut values = values.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        values.sort_unstable();

        values
    }

    pub fn min_wasted_space(packages: Vec<i32>, boxes: Vec<Vec<i32>>) -> i32 {
        let max_package = packages.iter().fold(0, |max, &size| max.max(size.cast_unsigned()));
        let mut sums = vec![0_u64; max_package as usize + 1].into_boxed_slice();
        let mut required_space = 0;

        for &package in &packages {
            let package = package.cast_unsigned();

            required_space += u64::from(package);
            sums[package as usize] += 1;
        }

        let mut sum = 0;

        for target in &mut *sums {
            sum += *target;
            *target = sum;
        }

        let mut result = u64::MAX;

        for boxes in boxes {
            let boxes = Self::sort_as_u32(boxes);

            if boxes.last().is_some_and(|&box_size| box_size >= max_package) {
                let mut used = 0;
                let mut prev_count = 0;

                for size in boxes {
                    if let Some(&current_count) = sums.get(size as usize) {
                        used += u64::from(size) * (current_count - prev_count);
                        prev_count = current_count;
                    } else {
                        used += u64::from(size) * (sum - prev_count);

                        break;
                    }
                }

                result = result.min(used);
            }
        }

        if result != u64::MAX {
            result -= required_space;
            result %= 1_000_000_007;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1889](https://leetcode.cn/problems/minimum-space-wasted-from-packaging/description/) · [LeetCode #1889](https://leetcode.com/problems/minimum-space-wasted-from-packaging/description/)。
