# [4125. 找出镜像例外 (Find the Mirror Exception)](https://leetcode.cn/problems/find-the-mirror-exception/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-mirror-exception/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-mirror-exception/description/) | 源码：[JavaScript](./4125%20Find%20the%20Mirror%20Exception.js) · [Go](./4125%20Find%20the%20Mirror%20Exception.go) · [Rust](./4125%20Find%20the%20Mirror%20Exception.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果将 <code>nums</code> 中某个整数的各位数字反转（忽略反转后的前导零）后，得到的整数不在 <code>nums</code> 中，那么该整数是一个 <strong>镜像例外</strong>。</p>

<p>返回镜像例外的 <strong>值</strong>。如果不存在镜像例外，则返回 -1。</p>

<p>题目保证，在 <code>nums</code> 中<strong>至多</strong>有一个值是镜像异常的，即使该值出现多次。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [19,18,18,18,91]</span></p>

<p><strong>输出：</strong> <span class="example-io">18</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 中不同的整数有 18、19 和 91。</li>
	<li>19 反转后得到 91，91 在 <code>nums</code> 中。</li>
	<li>91 反转后得到 19，19 在 <code>nums</code> 中。</li>
	<li>18 反转后得到 81，81 不在 <code>nums</code> 中。</li>
	<li>因此，18 是镜像例外。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>7 反转后仍为 7，7 在 <code>nums</code> 中。</li>
	<li>因此，不存在镜像例外，返回 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li>题目保证，按 <strong>不同的值</strong> 计，nums 中 <strong>至多</strong> 有一个镜像例外。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> $n$ 不超过 $100$，每个数也不超过 $100$。对每个数反转后再线性扫描数组，判断反转值是否出现，时间上也能通过。
>
> 扫描只为了回答同一个问题：反转后的整数在不在 $\textit{nums}$ 里。同一组数会被反复遍历。
>
> 把全部数值放进哈希集合后，存在性查询与数组长度无关。题目保证不同的镜像例外至多一个，第一次找不到就可以返回。
>
> 因此先建集合，再按输入顺序逐个反转。集合记下所有原值，取余和整除只负责生成当前数的反转值。

我们先把 $\textit{nums}$ 中的整数放入哈希集合。随后按原顺序枚举每个整数 $x$，用 $t$ 保存 $x$，反复把 $t$ 的末位接到 $y$ 的末尾，再令 $t$ 整除 $10$，直到 $t$ 变为 $0$，得到忽略前导零后的反转值 $y$。若 $y$ 不在集合中，则 $x$ 就是镜像例外，直接返回。若每个数的反转值都在集合中，返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度。每个数至多三位，反转可以看成常数时间。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> $n$ is at most $100$, and each value is at most $100$. Reversing a number and scanning the array for that reverse still fits the limits.
>
> The scan only answers whether the reversed integer occurs in $\textit{nums}$, and the same array is walked again for every value.
>
> A hash set of the values makes that test independent of the array length. At most one distinct mirror exception exists, so the first missing reverse is the answer.
>
> Build the set before the scan, then reverse each value in input order. The set records every original value, and the remainder-and-division loop only builds the reverse of the current number.

Put every integer of $\textit{nums}$ into a hash set. Then walk the array in its original order. For each integer $x$, copy it into $t$ and build $y$ by appending the last digit of $t$ and dividing $t$ by $10$ until $t$ becomes $0$. Leading zeros disappear because they are never written. If $y$ is absent from the set, return $x$. If every reverse is present, return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$. Each value has at most three digits, so reversing one number takes constant time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["将 nums 中全部整数存入哈希集合 st"]
    A --> B["按顺序遍历每个元素 x"]
    B --> C["通过取余与整除反转 x 的十进制数位得 y"]
    C --> D{"st 中不包含 y?"}
    D -->|"是"| E(["返回例外数 x"])
    D -->|"否"| B
    B -->|"全部匹配"| F(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4125 Find the Mirror Exception.js](./4125%20Find%20the%20Mirror%20Exception.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-mirror-exception/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findMirrorException(nums) {
    const st = new Set(nums);
    for (const x of nums){
        let y = 0;
        let t = x;
        while(t > 0){
            y = y * 10 + t % 10;
            t = Math.floor(t / 10);
        }
        if (!st.has(y)) {
            return x;
        }
    }
    return -1;
}
```

### Go

> 源码：[4125 Find the Mirror Exception.go](./4125%20Find%20the%20Mirror%20Exception.go)

```go
// @desc see:https://leetcode.com/problems/find-the-mirror-exception/description/

func findMirrorException(nums []int) int {
	st := make(map[int]bool)
	for _, x := range nums {
		st[x] = true
	}
	for _, x := range nums {
		y, t := 0, x
		for t > 0 {
			y = y*10 + t%10
			t /= 10
		}
		if !st[y] {
			return x
		}
	}
	return -1
}
```

### Rust

> 源码：[4125 Find the Mirror Exception.rs](./4125%20Find%20the%20Mirror%20Exception.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-mirror-exception/description/

impl Solution {
    fn reverse(mut x: u32) -> u32 {
        let mut result = 0;

        while x != 0 {
            result = result * 10 + x % 10;
            x /= 10;
        }

        result
    }

    pub fn find_mirror_exception(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut seen = [false; 100];

        for &num in &nums {
            seen[num as usize - 1] = true;
        }

        for &num in &nums {
            if !seen[Self::reverse(num) as usize - 1] {
                return num.cast_signed();
            }
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4125](https://leetcode.cn/problems/find-the-mirror-exception/description/) · [LeetCode #4125](https://leetcode.com/problems/find-the-mirror-exception/description/)。
