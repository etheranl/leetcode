# [1603. 设计停车系统 (Design Parking System)](https://leetcode.cn/problems/design-parking-system/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`设计`、`计数`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/design-parking-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-parking-system/description/) | 源码：[JavaScript](./1603%20Design%20Parking%20System.js) · [Go](./1603%20Design%20Parking%20System.go) · [Rust](./1603%20Design%20Parking%20System.rs)

## 题目描述

<p>请你给一个停车场设计一个停车系统。停车场总共有三种不同大小的车位：大，中和小，每种尺寸分别有固定数目的车位。</p>

<p>请你实现 <code>ParkingSystem</code> 类：</p>

<ul>
	<li><code>ParkingSystem(int big, int medium, int small)</code> 初始化 <code>ParkingSystem</code> 类，三个参数分别对应每种停车位的数目。</li>
	<li><code>bool addCar(int carType)</code> 检查是否有 <code>carType</code> 对应的停车位。 <code>carType</code> 有三种类型：大，中，小，分别用数字 <code>1</code>， <code>2</code> 和 <code>3</code> 表示。<strong>一辆车只能停在</strong> <strong> </strong><code>carType</code> 对应尺寸的停车位中。如果没有空车位，请返回 <code>false</code> ，否则将该车停入车位并返回 <code>true</code> 。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["ParkingSystem", "addCar", "addCar", "addCar", "addCar"]
[[1, 1, 0], [1], [2], [3], [1]]
<strong>输出：</strong>
[null, true, true, false, false]

<strong>解释：</strong>
ParkingSystem parkingSystem = new ParkingSystem(1, 1, 0);
parkingSystem.addCar(1); // 返回 true ，因为有 1 个空的大车位
parkingSystem.addCar(2); // 返回 true ，因为有 1 个空的中车位
parkingSystem.addCar(3); // 返回 false ，因为没有空的小车位
parkingSystem.addCar(1); // 返回 false ，因为没有空的大车位，唯一一个大车位已经被占据了
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 <= big, medium, small <= 1000</code></li>
	<li><code>carType</code> 取值为 <code>1</code>， <code>2</code> 或 <code>3</code></li>
	<li>最多会调用 <code>addCar</code> 函数 <code>1000</code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 车型只有大、中、小三类，且 $\texttt{addCar}$ 至多调用 $1000$ 次，用三个计数器记录剩余车位即可在常数时间内判定。
>
> 每次到来一辆车，只需查看对应车型是否还有空位：若无则拒绝，否则减一并接受。
>
> 用长度为 $4$ 的数组 $\textit{cnt}$ 按下标 $1,2,3$ 存放三类余量，避免分支上的重复逻辑。

我们用一个长度为 $4$ 的数组 $\textit{cnt}$ 来表示停车场中每种车位的数量，其中 $\textit{cnt}[1]$, $\textit{cnt}[2]$, $\textit{cnt}[3]$ 分别表示大车位、中车位、小车位的数量。

在初始化时，我们将 $\textit{cnt}[1]$, $\textit{cnt}[2]$, $\textit{cnt}[3]$ 分别初始化为大车位、中车位、小车位的数量。

每次停车时，我们检查停车场中是否有对应车位，如果没有则返回 $\textit{false}$，否则将对应车位的数量减一，并返回 $\textit{true}$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> There are only three car types and at most $1000$ calls to $\texttt{addCar}$, so three remaining-slot counters decide each request in $O(1)$.
>
> On arrival, reject if that type has no slot left; otherwise decrement and accept.
>
> An array $\textit{cnt}$ of length $4$ stores the three remainders at indices $1,2,3$, avoiding duplicated branches.

We use an array $\textit{cnt}$ of length 4 to represent the number of parking spaces for each type of car, where $\textit{cnt}[1]$, $\textit{cnt}[2]$, and $\textit{cnt}[3]$ represent the number of large, medium, and small parking spaces, respectively.

During initialization, we set $\textit{cnt}[1]$, $\textit{cnt}[2]$, and $\textit{cnt}[3]$ to the number of large, medium, and small parking spaces, respectively.

Each time a car parks, we check if there is a corresponding parking space in the parking lot. If not, we return $\textit{false}$; otherwise, we decrement the number of corresponding parking spaces by one and return $\textit{true}$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["初始化大中小车位数组 cnt[1..3]"]) --> A["接收车辆请求 addCar(carType)"]
    A --> B{"剩余车位 cnt[carType] 大于 0?"}
    B -->|"是"| C(["cnt[carType] 减 1 并返回 true"])
    B -->|"否"| Z(["车位已满，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1603 Design Parking System.js](./1603%20Design%20Parking%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-parking-system/description/
 */

/**
 * @param {number} big
 * @param {number} medium
 * @param {number} small
 */
class ParkingSystem {
    cnt;
    constructor(big, medium, small){
        this.cnt = [
            0,
            big,
            medium,
            small
        ];
    }
    addCar(carType) {
        if (this.cnt[carType] === 0) {
            return false;
        }
        this.cnt[carType]--;
        return true;
    }
}
```

### Go

> 源码：[1603 Design Parking System.go](./1603%20Design%20Parking%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-parking-system/description/

type ParkingSystem struct {
	cnt []int
}

func Constructor(big int, medium int, small int) ParkingSystem {
	return ParkingSystem{[]int{0, big, medium, small}}
}

func (this *ParkingSystem) AddCar(carType int) bool {
	if this.cnt[carType] == 0 {
		return false
	}
	this.cnt[carType]--
	return true
}

/**
 * Your ParkingSystem object will be instantiated and called as such:
 * obj := Constructor(big, medium, small);
 * param_1 := obj.AddCar(carType);
 */
```

### Rust

> 源码：[1603 Design Parking System.rs](./1603%20Design%20Parking%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-parking-system/description/

struct ParkingSystem {
    cnt: [i32; 4],
}

impl ParkingSystem {
    fn new(big: i32, medium: i32, small: i32) -> Self {
        ParkingSystem {
            cnt: [0, big, medium, small],
        }
    }

    fn add_car(&mut self, car_type: i32) -> bool {
        if self.cnt[car_type as usize] == 0 {
            return false;
        }
        self.cnt[car_type as usize] -= 1;
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1603](https://leetcode.cn/problems/design-parking-system/description/) · [LeetCode #1603](https://leetcode.com/problems/design-parking-system/description/)。
