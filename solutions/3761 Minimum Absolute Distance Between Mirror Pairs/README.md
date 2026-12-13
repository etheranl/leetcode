# [3761. 镜像对之间最小绝对距离 (Minimum Absolute Distance Between Mirror Pairs)](https://leetcode.cn/problems/minimum-absolute-distance-between-mirror-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-absolute-distance-between-mirror-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-absolute-distance-between-mirror-pairs/description/) | 源码：[JavaScript](./3761%20Minimum%20Absolute%20Distance%20Between%20Mirror%20Pairs.js) · [Go](./3761%20Minimum%20Absolute%20Distance%20Between%20Mirror%20Pairs.go) · [Rust](./3761%20Minimum%20Absolute%20Distance%20Between%20Mirror%20Pairs.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p><strong>镜像对&nbsp;</strong>是指一对满足下述条件的下标&nbsp;<code>(i, j)</code>：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; nums.length</code>，并且</li>
	<li><code>reverse(nums[i]) == nums[j]</code>，其中 <code>reverse(x)</code> 表示将整数 <code>x</code> 的数字反转后形成的整数。反转后会忽略前导零，例如 <code>reverse(120) = 21</code>。</li>
</ul>

<p>返回任意镜像对的下标之间的&nbsp;<strong>最小绝对距离</strong>。下标&nbsp;<code>i</code> 和 <code>j</code> 之间的绝对距离为 <code>abs(i - j)</code>。</p>

<p>如果不存在镜像对，返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [12,21,45,33,54]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>镜像对为：</p>

<ul>
	<li>(0, 1)，因为 <code>reverse(nums[0]) = reverse(12) = 21 = nums[1]</code>，绝对距离为 <code>abs(0 - 1) = 1</code>。</li>
	<li>(2, 4)，因为 <code>reverse(nums[2]) = reverse(45) = 54 = nums[4]</code>，绝对距离为 <code>abs(2 - 4) = 2</code>。</li>
</ul>

<p>所有镜像对中的最小绝对距离是 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [120,21]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>只有一个镜像对 (0, 1)，因为 <code>reverse(nums[0]) = reverse(120) = 21 = nums[1]</code>。</p>

<p>最小绝对距离是 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [21,120]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>数组中不存在镜像对。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 镜像对要求 $\textit{reverse}(\textit{nums}[i])=\textit{nums}[j]$。最近的 $j$ 一定来自该反转值最近一次出现的位置，从左到右扫描并用哈希表记下 $\textit{reverse}(x)$ 的最后下标即可。

我们可以用一个哈希表 $\textit{pos}$ 来记录每个反转后的数字最后一次出现的位置。

我们首先初始化答案 $\textit{ans} = n + 1$，其中 $n$ 是数组 $\textit{nums}$ 的长度。

接下来，遍历数组 $\textit{nums}$，对于每个下标 $i$ 和对应的数字 $x = \textit{nums}[i]$，如果 $\textit{pos}$ 中存在键 $x$，则说明存在一个下标 $j$ 满足 $\textit{nums}[j]$ 反转后等于 $x$，此时我们更新答案为 $\min(\textit{ans}, i - \textit{pos}[x])$。然后，我们将 $\textit{pos}[\textit{reverse}(x)]$ 更新为 $i$。继续这个过程直到遍历完整个数组。

最后，如果答案 $\textit{ans}$ 仍然等于 $n + 1$，则说明不存在镜像对，我们返回 $-1$；否则，返回答案 $\textit{ans}$。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组中数字的最大值。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A mirror pair satisfies $\textit{reverse}(\textit{nums}[i])=\textit{nums}[j]$. The closest $j$ is the latest previous index of that reversed value, so a left-to-right scan with a map from $\textit{reverse}(x)$ to its last index suffices.

We can use a hash table $\textit{pos}$ to record the last occurrence position of each reversed number.

We first initialize the answer $\textit{ans} = n + 1$, where $n$ is the length of the array $\textit{nums}$.

Next, we iterate through the array $\textit{nums}$. For each index $i$ and its corresponding number $x = \textit{nums}[i]$, if the key $x$ exists in $\textit{pos}$, it means there exists an index $j$ such that $\textit{nums}[j]$ reversed equals $x$. In this case, we update the answer to $\min(\textit{ans}, i - \textit{pos}[x])$. Then, we update $\textit{pos}[\textit{reverse}(x)]$ to $i$. Continue this process until we finish iterating through the entire array.

Finally, if the answer $\textit{ans}$ is still equal to $n + 1$, it means no mirror pair exists, and we return $-1$; otherwise, we return the answer $\textit{ans}$.

The time complexity is $O(n \log M)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化哈希表 pos 记反转值末次下标，ans = n+1"]
    A --> B{"遍历元素 nums[i]?"}
    B -->|"是"| C{"nums[i] 是否在 pos 中?"}
    C -->|"是"| D["更新最小距离 ans = min(ans, i - pos[nums[i]])"]
    D --> E["计算 rev = reverse(nums[i]) 并更新 pos[rev] = i"]
    C -->|"否"| E
    E --> B
    B -->|"否"| Z(["若 ans 大于 n 返回 -1，否则返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3761 Minimum Absolute Distance Between Mirror Pairs.js](./3761%20Minimum%20Absolute%20Distance%20Between%20Mirror%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-absolute-distance-between-mirror-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minMirrorPairDistance(nums) {
    const n = nums.length;
    const pos = new Map();
    let ans = n + 1;
    const reverse = (x)=>{
        let y = 0;
        for(; x > 0; x = Math.floor(x / 10)){
            y = y * 10 + x % 10;
        }
        return y;
    };
    for(let i = 0; i < n; ++i){
        if (pos.has(nums[i])) {
            const j = pos.get(nums[i]);
            ans = Math.min(ans, i - j);
        }
        pos.set(reverse(nums[i]), i);
    }
    return ans > n ? -1 : ans;
}
```

### Go

> 源码：[3761 Minimum Absolute Distance Between Mirror Pairs.go](./3761%20Minimum%20Absolute%20Distance%20Between%20Mirror%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/minimum-absolute-distance-between-mirror-pairs/description/

func minMirrorPairDistance(nums []int) int {
	n := len(nums)
	pos := map[int]int{}
	ans := n + 1
	reverse := func(x int) int {
		y := 0
		for ; x > 0; x /= 10 {
			y = y*10 + x%10
		}
		return y
	}
	for i, x := range nums {
		if j, ok := pos[x]; ok {
			ans = min(ans, i-j)
		}
		pos[reverse(x)] = i
	}
	if ans > n {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[3761 Minimum Absolute Distance Between Mirror Pairs.rs](./3761%20Minimum%20Absolute%20Distance%20Between%20Mirror%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-absolute-distance-between-mirror-pairs/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_mirror_pair_distance(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = n as i32 + 1;
        let mut pos: HashMap<i32, i32> = HashMap::new();

        fn reverse(mut x: i32) -> i32 {
            let mut y = 0;
            while x > 0 {
                y = y * 10 + x % 10;
                x /= 10;
            }
            y
        }

        for (i, &v) in nums.iter().enumerate() {
            if let Some(&j) = pos.get(&v) {
                ans = ans.min(i as i32 - j);
            }
            pos.insert(reverse(v), i as i32);
        }

        if ans > n as i32 {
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
- 题目来源：[力扣中文 #3761](https://leetcode.cn/problems/minimum-absolute-distance-between-mirror-pairs/description/) · [LeetCode #3761](https://leetcode.com/problems/minimum-absolute-distance-between-mirror-pairs/description/)。
