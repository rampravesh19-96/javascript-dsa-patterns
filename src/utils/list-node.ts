export class ListNode<T = number> {
  val: T;
  next: ListNode<T> | null;

  constructor(val: T, next: ListNode<T> | null = null) {
    this.val = val;
    this.next = next;
  }
}

export function createLinkedList<T>(values: T[]): ListNode<T> | null {
  if (values.length === 0) {
    return null;
  }

  const head = new ListNode(values[0]);
  let current = head;

  for (let index = 1; index < values.length; index += 1) {
    current.next = new ListNode(values[index]);
    current = current.next;
  }

  return head;
}

export function linkedListToArray<T>(head: ListNode<T> | null): T[] {
  const values: T[] = [];
  let current = head;

  while (current) {
    values.push(current.val);
    current = current.next;
  }

  return values;
}
