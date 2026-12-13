# [384. 打乱数组 (Shuffle an Array)](https://leetcode.cn/problems/shuffle-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`数学`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/shuffle-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shuffle-an-array/description/) | 源码：[JavaScript](./384%20Shuffle%20an%20Array.js) · [Go](./384%20Shuffle%20an%20Array.go) · [Rust](./384%20Shuffle%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，设计算法来打乱一个没有重复元素的数组。打乱后，数组的所有排列应该是&nbsp;<strong>等可能</strong>&nbsp;的。</p>

<p>实现 <code>Solution</code> class:</p>

<ul>
	<li><code>Solution(int[] nums)</code> 使用整数数组 <code>nums</code> 初始化对象</li>
	<li><code>int[] reset()</code> 重设数组到它的初始状态并返回</li>
	<li><code>int[] shuffle()</code> 返回数组随机打乱后的结果</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入</strong>
["Solution", "shuffle", "reset", "shuffle"]
[[[1, 2, 3]], [], [], []]
<strong>输出</strong>
[null, [3, 1, 2], [1, 2, 3], [1, 3, 2]]

<strong>解释</strong>
Solution solution = new Solution([1, 2, 3]);
solution.shuffle();    // 打乱数组 [1,2,3] 并返回结果。任何 [1,2,3]的排列返回的概率应该相同。例如，返回 [3, 1, 2]
solution.reset();      // 重设数组到它的初始状态 [1, 2, 3] 。返回 [1, 2, 3]
solution.shuffle();    // 随机返回数组 [1, 2, 3] 打乱后的结果。例如，返回 [1, 3, 2]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>-10<sup>6</sup> &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>nums</code> 中的所有元素都是 <strong>唯一的</strong></li>
	<li>最多可以调用 <code>10<sup>4</sup></code> 次 <code>reset</code> 和 <code>shuffle</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 实现重置与均匀乱序。重置须保留原数组副本。Fisher–Yates 从左到右把 $i$ 与 $[i,n)$ 中随机位置交换，每个排列等概。
>
> `reset` 从副本拷回；`shuffle` 就地洗牌后返回。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Reset and a uniform shuffle. Reset needs a copy of the original. Fisher–Yates swaps $i$ with a uniform index in $[i,n)$, so every permutation is equally likely.
>
> `reset` copies from the backup; `shuffle` permutes in place.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入初始数组 nums 并保存副本 original"]) --> A{"调用操作?"}
    A -->|"reset"| B(["返回 original 的浅拷贝还原数组"])
    A -->|"shuffle"| C["拷贝 original 至工作数组 arr"]
    C --> D["顺序枚举下标 i，在 [i, n) 随机选下标 j"]
    D --> E["交换 arr[i] 与 arr[j] 完成 Fisher-Yates 洗牌"]
    E --> Z(["返回乱序数组 arr"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[384 Shuffle an Array.js](./384%20Shuffle%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shuffle-an-array/description/
 */

/**
 * @param {number[]} nums
 */
var Solution = function (nums) {
  this.original = nums.slice();
};

/**
 * @return {number[]}
 */
Solution.prototype.reset = function () {
  return this.original.slice();
};

/**
 * @return {number[]}
 */
Solution.prototype.shuffle = function () {
  const nums = this.original.slice();
  for (let i = nums.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  return nums;
};
```

### Go

> 源码：[384 Shuffle an Array.go](./384%20Shuffle%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/shuffle-an-array/description/

type Solution struct {
	nums, original []int
}

func Constructor(nums []int) Solution {
	return Solution{nums, append([]int(nil), nums...)}
}

func (this *Solution) Reset() []int {
	copy(this.nums, this.original)
	return this.nums
}

func (this *Solution) Shuffle() []int {
	n := len(this.nums)
	for i := range this.nums {
		j := i + rand.Intn(n-i)
		this.nums[i], this.nums[j] = this.nums[j], this.nums[i]
	}
	return this.nums
}

/**
 * Your Solution object will be instantiated and called as such:
 * obj := Constructor(nums);
 * param_1 := obj.Reset();
 * param_2 := obj.Shuffle();
 */
```

### Rust

> 源码：[384 Shuffle an Array.rs](./384%20Shuffle%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/shuffle-an-array/description/

use std::cell::Cell;

pub struct Solution {
    original: Vec<i32>,
    rng: Cell<u64>,
}

impl Solution {
    pub fn new(nums: Vec<i32>) -> Self {
        Self {
            original: nums,
            rng: Cell::new(0x9E37_79B9_7F4A_7C15),
        }
    }

    fn next_rand(&self) -> u64 {
        let mut x = self.rng.get();
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        self.rng.set(x);
        x
    }

    pub fn reset(&self) -> Vec<i32> {
        self.original.clone()
    }

    pub fn shuffle(&self) -> Vec<i32> {
        let mut arr = self.original.clone();
        let n = arr.len();
        for i in 0..n {
            let j = i + (self.next_rand() % ((n - i) as u64)) as usize;
            arr.swap(i, j);
        }
        arr
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #384](https://leetcode.cn/problems/shuffle-an-array/description/) · [LeetCode #384](https://leetcode.com/problems/shuffle-an-array/description/)。
