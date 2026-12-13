// @desc see:https://leetcode.com/problems/add-two-polynomials-represented-as-linked-lists/description/

#[derive(PartialEq, Eq, Clone, Debug)]
pub struct PolyNode {
    pub coefficient: i32,
    pub power: i32,
    pub next: Option<Box<PolyNode>>,
}

impl PolyNode {
    #[inline]
    pub fn new(coefficient: i32, power: i32) -> Self {
        PolyNode {
            coefficient,
            power,
            next: None,
        }
    }
}

impl Solution {
    pub fn add_poly(
        mut poly1: Option<Box<PolyNode>>,
        mut poly2: Option<Box<PolyNode>>,
    ) -> Option<Box<PolyNode>> {
        let mut dummy = Box::new(PolyNode::new(0, 0));
        let mut curr = &mut dummy;

        while poly1.is_some() && poly2.is_some() {
            let p1_pow = poly1.as_ref().unwrap().power;
            let p2_pow = poly2.as_ref().unwrap().power;
            if p1_pow > p2_pow {
                let mut node = poly1.unwrap();
                poly1 = node.next.take();
                curr.next = Some(node);
                curr = curr.next.as_mut().unwrap();
            } else if p1_pow < p2_pow {
                let mut node = poly2.unwrap();
                poly2 = node.next.take();
                curr.next = Some(node);
                curr = curr.next.as_mut().unwrap();
            } else {
                let mut n1 = poly1.unwrap();
                let mut n2 = poly2.unwrap();
                poly1 = n1.next.take();
                poly2 = n2.next.take();
                let c = n1.coefficient + n2.coefficient;
                if c != 0 {
                    curr.next = Some(Box::new(PolyNode::new(c, n1.power)));
                    curr = curr.next.as_mut().unwrap();
                }
            }
        }

        curr.next = if poly1.is_some() { poly1 } else { poly2 };
        dummy.next
    }
}
