# [379. 电话目录管理系统 (Design Phone Directory) 🔒](https://leetcode.cn/problems/design-phone-directory/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`队列`、`数组`、`哈希表`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/design-phone-directory/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-phone-directory/description/) | 源码：[JavaScript](./379%20Design%20Phone%20Directory.js) · [Go](./379%20Design%20Phone%20Directory.go) · [Rust](./379%20Design%20Phone%20Directory.rs)

## 题目描述

<p>设计一个电话目录管理系统，一开始有&nbsp;<code>maxNumbers</code>&nbsp;个位置能够储存号码。系统应该存储号码，检查某个位置是否为空，并清空给定的位置。</p>

<p>实现&nbsp;<code>PhoneDirectory</code>&nbsp;类：</p>

<ul>
	<li><code>PhoneDirectory(int maxNumbers)</code>&nbsp;电话目录初始有 <code>maxNumbers</code> 个可用位置。</li>
	<li><code>int get()</code> 提供一个未分配给任何人的号码。如果没有可用号码则返回&nbsp;<code>-1</code>。</li>
	<li><code>bool check(int number)</code>&nbsp;如果位置&nbsp;<code>number</code>&nbsp;可用返回 <code>true</code>&nbsp;否则返回&nbsp;<code>false</code>。</li>
	<li><code>void release(int number)</code> 回收或释放位置&nbsp;<code>number</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["PhoneDirectory", "get", "get", "check", "get", "check", "release", "check"]
[[3], [], [], [2], [], [2], [2], [2]]
<strong>输出：</strong>
[null, 0, 1, true, 2, false, null, true]

<strong>解释：</strong>
PhoneDirectory phoneDirectory = new PhoneDirectory(3);
phoneDirectory.get();      // 它可以返回任意可用的数字。这里我们假设它返回 0。
phoneDirectory.get();      // 假设它返回 1。
phoneDirectory.check(2);   // 数字 2 可用，所以返回 true。
phoneDirectory.get();      // 返回剩下的唯一一个数字 2。
phoneDirectory.check(2);   // 数字 2 不再可用，所以返回 false。
phoneDirectory.release(2); // 将数字 2 释放回号码池。
phoneDirectory.check(2);   // 数字 2 重新可用，返回 true。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= maxNumbers &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= number &lt; maxNumbers</code></li>
	<li><code>get</code>，<code>check</code>&nbsp;和&nbsp;<code>release</code>&nbsp;最多被调用&nbsp;<code>2 * 10<sup>4</sup></code>&nbsp;次。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 号码池：取号、查询空闲、归还，均须均摊常数。数组扫描找空号过慢。
>
> 哈希集合存未分配号码。`get` 弹出任一元素，`check` 查是否仍在集合，`release` 加回。空集合返回 $-1$。

我们可以使用一个哈希集合 `available` 来存储未被分配的电话号码，初始时，哈希表中存储的是 `[0, 1, 2, ..., maxNumbers - 1]`。

调用 $\textit{get}$ 方法时，我们从 $\textit{available}$ 中取出一个未被分配的电话号码，如果 $\textit{available}$ 为空，则返回 `-1`。时间复杂度 $O(1)$。

调用 $\textit{check}$ 方法时，我们只需要判断 $\textit{number}$ 是否在 $\textit{available}$ 中即可。时间复杂度 $O(1)$。

调用 $\textit{release}$ 方法时，我们将 $\textit{number}$ 添加到 $\textit{available}$ 中。时间复杂度 $O(1)$。

空间复杂度 $O(n)$。其中 $n$ 是 $\textit{maxNumbers}$ 的值。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A pool of numbers: allocate, query free, release, all in expected constant time. Scanning an array for a free slot is slow.
>
> A hash set holds unused numbers. `get` pops any element, `check` tests membership, `release` inserts. An empty set yields $-1$.

We can use a hash set `available` to store unallocated phone numbers. Initially, the hash set contains `[0, 1, 2, ..., maxNumbers - 1]`.

When the $\textit{get}$ method is called, we take an unallocated phone number from $\textit{available}$. If $\textit{available}$ is empty, we return `-1`. The time complexity is $O(1)$.

When the $\textit{check}$ method is called, we just need to check whether $\textit{number}$ is in $\textit{available}$. The time complexity is $O(1)$.

When the $\textit{release}$ method is called, we add $\textit{number}$ to $\textit{available}$. The time complexity is $O(1)$.

The space complexity is $O(n)$, where $n$ is the value of $\textit{maxNumbers}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 maxNumbers 个号码至空闲集合 available"]) --> A{"接收调用操作?"}
    A -->|"get"| B{"available 是否为空?"}
    B -->|"是"| C(["返回 -1"])
    B -->|"否"| D(["取出并删除首元素返回"])
    A -->|"check(num)"| E(["返回 num 是否在 available 中"])
    A -->|"release(num)"| F(["将 num 重新放回 available 集合"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[379 Design Phone Directory.js](./379%20Design%20Phone%20Directory.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-phone-directory/description/
 */

class PhoneDirectory {
    available = new Set();
    constructor(maxNumbers){
        for(let i = 0; i < maxNumbers; ++i){
            this.available.add(i);
        }
    }
    get() {
        const [x] = this.available;
        if (x === undefined) {
            return -1;
        }
        this.available.delete(x);
        return x;
    }
    check(number) {
        return this.available.has(number);
    }
    release(number) {
        this.available.add(number);
    }
}
```

### Go

> 源码：[379 Design Phone Directory.go](./379%20Design%20Phone%20Directory.go)

```go
// @desc see:https://leetcode.com/problems/design-phone-directory/description/

type PhoneDirectory struct {
	available map[int]bool
}

func Constructor(maxNumbers int) PhoneDirectory {
	available := make(map[int]bool)
	for i := 0; i < maxNumbers; i++ {
		available[i] = true
	}
	return PhoneDirectory{available}
}

func (this *PhoneDirectory) Get() int {
	for k := range this.available {
		delete(this.available, k)
		return k
	}
	return -1
}

func (this *PhoneDirectory) Check(number int) bool {
	_, ok := this.available[number]
	return ok
}

func (this *PhoneDirectory) Release(number int) {
	this.available[number] = true
}

/**
 * Your PhoneDirectory object will be instantiated and called as such:
 * obj := Constructor(maxNumbers);
 * param_1 := obj.Get();
 * param_2 := obj.Check(number);
 * obj.Release(number);
 */
```

### Rust

> 源码：[379 Design Phone Directory.rs](./379%20Design%20Phone%20Directory.rs)

```rust
// @desc see:https://leetcode.com/problems/design-phone-directory/description/

use std::collections::HashSet;

struct PhoneDirectory {
    available: HashSet<i32>,
}

impl PhoneDirectory {
    fn new(max_numbers: i32) -> Self {
        let available = (0..max_numbers).collect();
        PhoneDirectory { available }
    }

    fn get(&mut self) -> i32 {
        if let Some(&x) = self.available.iter().next() {
            self.available.remove(&x);
            x
        } else {
            -1
        }
    }

    fn check(&self, number: i32) -> bool {
        self.available.contains(&number)
    }

    fn release(&mut self, number: i32) {
        self.available.insert(number);
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #379](https://leetcode.cn/problems/design-phone-directory/description/) · [LeetCode #379](https://leetcode.com/problems/design-phone-directory/description/)。
