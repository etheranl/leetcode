# [1797. 设计一个验证系统 (Design Authentication Manager)](https://leetcode.cn/problems/design-authentication-manager/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`链表`、`双向链表`
>
> [力扣中文题面](https://leetcode.cn/problems/design-authentication-manager/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-authentication-manager/description/) | 源码：[JavaScript](./1797%20Design%20Authentication%20Manager.js) · [Go](./1797%20Design%20Authentication%20Manager.go) · [Rust](./1797%20Design%20Authentication%20Manager.rs)

## 题目描述

<p>你需要设计一个包含验证码的验证系统。每一次验证中，用户会收到一个新的验证码，这个验证码在 <code>currentTime</code> 时刻之后 <code>timeToLive</code> 秒过期。如果验证码被更新了，那么它会在 <code>currentTime</code> （可能与之前的 <code>currentTime</code> 不同）时刻延长 <code>timeToLive</code> 秒。</p>

<p>请你实现 <code>AuthenticationManager</code> 类：</p>

<ul>
	<li><code>AuthenticationManager(int timeToLive)</code> 构造 <code>AuthenticationManager</code> 并设置 <code>timeToLive</code> 参数。</li>
	<li><code>generate(string tokenId, int currentTime)</code> 给定 <code>tokenId</code> ，在当前时间 <code>currentTime</code> 生成一个新的验证码。</li>
	<li><code>renew(string tokenId, int currentTime)</code> 将给定 <code>tokenId</code> 且 <strong>未过期</strong> 的验证码在 <code>currentTime</code> 时刻更新。如果给定 <code>tokenId</code> 对应的验证码不存在或已过期，请你忽略该操作，不会有任何更新操作发生。</li>
	<li><code>countUnexpiredTokens(int currentTime)</code> 请返回在给定 <code>currentTime</code> 时刻，<strong>未过期</strong> 的验证码数目。</li>
</ul>

<p>如果一个验证码在时刻 <code>t</code> 过期，且另一个操作恰好在时刻 <code>t</code> 发生（<code>renew</code> 或者 <code>countUnexpiredTokens</code> 操作），过期事件 <strong>优先于</strong> 其他操作。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/copy-of-pc68_q2.png" style="width: 500px; height: 287px;" />
<pre>
<strong>输入：</strong>
["AuthenticationManager", "<code>renew</code>", "generate", "<code>countUnexpiredTokens</code>", "generate", "<code>renew</code>", "<code>renew</code>", "<code>countUnexpiredTokens</code>"]
[[5], ["aaa", 1], ["aaa", 2], [6], ["bbb", 7], ["aaa", 8], ["bbb", 10], [15]]
<strong>输出：</strong>
[null, null, null, 1, null, null, null, 0]

<strong>解释：</strong>
AuthenticationManager authenticationManager = new AuthenticationManager(5); // 构造 AuthenticationManager ，设置 <code>timeToLive</code> = 5 秒。
authenticationManager.<code>renew</code>("aaa", 1); // 时刻 1 时，没有验证码的 tokenId 为 "aaa" ，没有验证码被更新。
authenticationManager.generate("aaa", 2); // 时刻 2 时，生成一个 tokenId 为 "aaa" 的新验证码。
authenticationManager.<code>countUnexpiredTokens</code>(6); // 时刻 6 时，只有 tokenId 为 "aaa" 的验证码未过期，所以返回 1 。
authenticationManager.generate("bbb", 7); // 时刻 7 时，生成一个 tokenId 为 "bbb" 的新验证码。
authenticationManager.<code>renew</code>("aaa", 8); // tokenId 为 "aaa" 的验证码在时刻 7 过期，且 8 >= 7 ，所以时刻 8 的renew 操作被忽略，没有验证码被更新。
authenticationManager.<code>renew</code>("bbb", 10); // tokenId 为 "bbb" 的验证码在时刻 10 没有过期，所以 renew 操作会执行，该 token 将在时刻 15 过期。
authenticationManager.<code>countUnexpiredTokens</code>(15); // tokenId 为 "bbb" 的验证码在时刻 15 过期，tokenId 为 "aaa" 的验证码在时刻 7 过期，所有验证码均已过期，所以返回 0 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= timeToLive <= 10<sup>8</sup></code></li>
	<li><code>1 <= currentTime <= 10<sup>8</sup></code></li>
	<li><code>1 <= tokenId.length <= 5</code></li>
	<li><code>tokenId</code> 只包含小写英文字母。</li>
	<li>所有 <code>generate</code> 函数的调用都会包含独一无二的 <code>tokenId</code> 值。</li>
	<li>所有函数调用中，<code>currentTime</code> 的值 <strong>严格递增</strong> 。</li>
	<li>所有函数的调用次数总共不超过 <code>2000</code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 验证码在生成或续期后于 $\textit{currentTime}+\textit{timeToLive}$ 过期。操作次数有限，用哈希表存过期时刻即可。
>
> 生成直接写入；续期仅当尚未过期；计数则扫表统计过期时刻大于查询时刻的条目。

我们可以简单维护一个哈希表 $d$，键为 `tokenId`，值为过期时间。

- `generate` 操作时，将 `tokenId` 作为键，`currentTime + timeToLive` 作为值存入哈希表 $d$ 中。
- `renew` 操作时，如果 `tokenId` 不在哈希表 $d$ 中，或者 `currentTime >= d[tokenId]`，则忽略该操作；否则，更新 `d[tokenId]` 为 `currentTime + timeToLive`。
- `countUnexpiredTokens` 操作时，遍历哈希表 $d$，统计未过期的 `tokenId` 个数。

时间复杂度方面， $\textit{generate}$ 和 $\textit{renew}$ 操作的时间复杂度均为 $O(1)$， $\textit{countUnexpiredTokens}$ 操作的时间复杂度为 $O(n)$，其中 $n$ 为哈希表 $d$ 的键值对个数。

空间复杂度 $O(n)$。其中 $n$ 为哈希表 $d$ 的键值对个数。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A token expires at $\textit{currentTime}+\textit{timeToLive}$ after generate or renew. The operation count is modest, so a hash map of expiry times suffices.
>
> Generate writes an expiry; renew updates only if still valid; count scans how many expiries are still in the future.

We can simply maintain a hash table $d$, where the key is `tokenId` and the value is the expiration time.

- During the `generate` operation, we store `tokenId` as the key and `currentTime + timeToLive` as the value in the hash table $d$.
- During the `renew` operation, if `tokenId` is not in the hash table $d$, or `currentTime >= d[tokenId]`, we ignore this operation; otherwise, we update `d[tokenId]` to `currentTime + timeToLive`.
- During the `countUnexpiredTokens` operation, we traverse the hash table $d$ and count the number of unexpired `tokenId`.

In terms of time complexity, both `generate` and `renew` operations have a time complexity of $O(1)$, and the `countUnexpiredTokens` operation has a time complexity of $O(n)$, where $n$ is the number of key-value pairs in the hash table $d$.

The space complexity is $O(n)$, where $n$ is the number of key-value pairs in the hash table $d$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 timeToLive 与哈希表 map"]) --> A["按调用接口分发操作"]
    A -->|"generate"| B["写入 map[tokenId] = currentTime + timeToLive"]
    A -->|"renew"| C{"token 存在且过期时刻大于 currentTime?"}
    C -->|"是"| D["更新过期时刻为 currentTime + timeToLive"]
    A -->|"countUnexpired"| E["遍历 map 统计过期时刻大于 currentTime 的数量"]
    B --> Z(["完成单次操作并返回"])
    C -->|"否"| Z
    D --> Z
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1797 Design Authentication Manager.js](./1797%20Design%20Authentication%20Manager.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-authentication-manager/description/
 */

/**
 * @param {number} timeToLive
 */
class AuthenticationManager {
    timeToLive;
    map;
    constructor(timeToLive){
        this.timeToLive = timeToLive;
        this.map = new Map();
    }
    generate(tokenId, currentTime) {
        this.map.set(tokenId, currentTime + this.timeToLive);
    }
    renew(tokenId, currentTime) {
        if ((this.map.get(tokenId) ?? 0) <= currentTime) {
            return;
        }
        this.map.set(tokenId, currentTime + this.timeToLive);
    }
    countUnexpiredTokens(currentTime) {
        let res = 0;
        for (const time of this.map.values()){
            if (time > currentTime) {
                res++;
            }
        }
        return res;
    }
}
```

### Go

> 源码：[1797 Design Authentication Manager.go](./1797%20Design%20Authentication%20Manager.go)

```go
// @desc see:https://leetcode.com/problems/design-authentication-manager/description/

type AuthenticationManager struct {
	t int
	d map[string]int
}

func Constructor(timeToLive int) AuthenticationManager {
	return AuthenticationManager{timeToLive, map[string]int{}}
}

func (this *AuthenticationManager) Generate(tokenId string, currentTime int) {
	this.d[tokenId] = currentTime + this.t
}

func (this *AuthenticationManager) Renew(tokenId string, currentTime int) {
	if v, ok := this.d[tokenId]; !ok || v <= currentTime {
		return
	}
	this.Generate(tokenId, currentTime)
}

func (this *AuthenticationManager) CountUnexpiredTokens(currentTime int) int {
	ans := 0
	for _, exp := range this.d {
		if exp > currentTime {
			ans++
		}
	}
	return ans
}

/**
 * Your AuthenticationManager object will be instantiated and called as such:
 * obj := Constructor(timeToLive);
 * obj.Generate(tokenId,currentTime);
 * obj.Renew(tokenId,currentTime);
 * param_3 := obj.CountUnexpiredTokens(currentTime);
 */
```

### Rust

> 源码：[1797 Design Authentication Manager.rs](./1797%20Design%20Authentication%20Manager.rs)

```rust
// @desc see:https://leetcode.com/problems/design-authentication-manager/description/

use std::collections::HashMap;
struct AuthenticationManager {
    time_to_live: i32,
    map: HashMap<String, i32>,
}

/**
 * `&self` means the method takes an immutable reference.
 * If you need a mutable reference, change it to `&mut self` instead.
 */
impl AuthenticationManager {
    fn new(timeToLive: i32) -> Self {
        Self {
            time_to_live: timeToLive,
            map: HashMap::new(),
        }
    }

    fn generate(&mut self, token_id: String, current_time: i32) {
        self.map.insert(token_id, current_time + self.time_to_live);
    }

    fn renew(&mut self, token_id: String, current_time: i32) {
        if self.map.get(&token_id).unwrap_or(&0) <= &current_time {
            return;
        }
        self.map.insert(token_id, current_time + self.time_to_live);
    }

    fn count_unexpired_tokens(&self, current_time: i32) -> i32 {
        self.map
            .values()
            .filter(|&time| *time > current_time)
            .count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1797](https://leetcode.cn/problems/design-authentication-manager/description/) · [LeetCode #1797](https://leetcode.com/problems/design-authentication-manager/description/)。
