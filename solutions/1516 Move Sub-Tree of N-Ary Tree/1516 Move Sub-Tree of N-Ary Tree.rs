// @desc see:https://leetcode.com/problems/move-sub-tree-of-n-ary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub children: Vec<Option<Rc<RefCell<Node>>>>,
}

impl Solution {
    pub fn move_sub_tree(
        root: Option<Rc<RefCell<Node>>>,
        p: Option<Rc<RefCell<Node>>>,
        q: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<Node>>> {
        fn find_parent(
            node: &Rc<RefCell<Node>>,
            target: &Rc<RefCell<Node>>,
        ) -> Option<Rc<RefCell<Node>>> {
            let borrowed = node.borrow();
            for child_opt in &borrowed.children {
                if let Some(child) = child_opt {
                    if Rc::ptr_eq(child, target) {
                        return Some(Rc::clone(node));
                    }
                    if let Some(found) = find_parent(child, target) {
                        return Some(found);
                    }
                }
            }
            None
        }

        fn is_descendant(target: &Rc<RefCell<Node>>, node: &Rc<RefCell<Node>>) -> bool {
            if Rc::ptr_eq(node, target) {
                return true;
            }
            let borrowed = node.borrow();
            borrowed
                .children
                .iter()
                .flatten()
                .any(|child| is_descendant(target, child))
        }

        let (Some(root_rc), Some(p_rc), Some(q_rc)) = (root.clone(), p, q) else {
            return root;
        };

        if q_rc
            .borrow()
            .children
            .iter()
            .flatten()
            .any(|c| Rc::ptr_eq(c, &p_rc))
        {
            return Some(root_rc);
        }

        let p_parent = find_parent(&root_rc, &p_rc);
        let q_parent = find_parent(&root_rc, &q_rc);

        if is_descendant(&q_rc, &p_rc) {
            if let Some(qp) = q_parent {
                qp.borrow_mut()
                    .children
                    .retain(|c| !c.as_ref().is_some_and(|rc| Rc::ptr_eq(rc, &q_rc)));
            }
            q_rc.borrow_mut().children.push(Some(Rc::clone(&p_rc)));
            let Some(pp) = p_parent else {
                return Some(q_rc);
            };
            let mut pp_mut = pp.borrow_mut();
            for c in &mut pp_mut.children {
                if c.as_ref().is_some_and(|rc| Rc::ptr_eq(rc, &p_rc)) {
                    *c = Some(Rc::clone(&q_rc));
                    break;
                }
            }
        } else {
            q_rc.borrow_mut().children.push(Some(Rc::clone(&p_rc)));
            if let Some(pp) = p_parent {
                pp.borrow_mut()
                    .children
                    .retain(|c| !c.as_ref().is_some_and(|rc| Rc::ptr_eq(rc, &p_rc)));
            }
        }

        Some(root_rc)
    }
}
