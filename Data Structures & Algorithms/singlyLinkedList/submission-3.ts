class ListNode {
    public value: number;
    public next: ListNode;

    constructor(value: number) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    private head: ListNode = null;
    private tail: ListNode = null;
    private length: number;

    constructor() {
        this.length = 0;
    }

    /**
     * @param {number} index
     * @return {number}
     */
    get(index: number): number {
        if (index >= this.length) return -1;

        let node = this.head;
        for (let i = 0; i < index; ++i) {
            node = node.next;
        }

        return node.value;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertHead(val: number): void {
        const newNode = new ListNode(val);
        newNode.next = this.head;
        this.head = newNode;
        if (!this.tail) this.tail = newNode;
        this.length++;

        console.log(`From insertHead: ${this.getValues()}`)
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertTail(val: number): void {
        const newNode = new ListNode(val);
        if (!this.head && !this.tail) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.length++;

        console.log(`From insertTail: ${this.getValues()}`)
    }

    /**
     * @param {number} index
     * @return {boolean}
     */
    remove(index: number): boolean {
        if (this.length <= index) return false;

        if (index === 0) {
            this.head = this.head.next;
            if (this.length === 1) {
                this.tail = null;
            }
            this.length--;
            return true;
        }

        let prevIndexNode = this.head;
        for (let i = 0; i < this.length; ++i) {
            if (i == index - 1) {
                break;
            }
            prevIndexNode = prevIndexNode.next;
        }
        console.log(this.length, index)

        if (index === this.length - 1) {
            this.tail = prevIndexNode;
            this.tail.next = null;
            this.length--;
            return true;
        }

        prevIndexNode.next = prevIndexNode.next.next;
        this.length--;
        console.log(`From remove: ${this.getValues()}`)
        return true;

    }

    /**
     * @return {number[]}
     */
    getValues(): number[] {
        const result: number[] = [];

        let currentNode = this.head;
        for (let i = 0; i < this.length; i++) {
            result.push(currentNode.value);
            currentNode = currentNode.next;
        }

        return result;
    }
}
