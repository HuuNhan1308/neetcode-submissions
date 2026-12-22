class DynamicArray {

    private capacity: number;
    private length: number;
    private arr: number[]
    /**
     * @constructor
     * @param {number} capacity
     */
    constructor(capacity: number) {
        this.capacity  = capacity;
        this.length = 0;
        this.arr = new Array(capacity);
    }

    /**
     * @param {number} i
     * @returns {number}
     */
    get(i: number): number {
        return this.arr[i];
    }

    /**
     * @param {number} i
     * @param {number} n
     * @returns {void}
     */
    set(i: number, n: number): void {
        this.arr[i] = n;
    }

    /**
     * @param {number} n
     * @returns {void}
     */
    pushback(n: number): void {
        if(this.length === this.capacity) this.resize();

        this.arr[this.length++] = n;
    }

    /**
     * @returns {number}
     */
    popback(): number {
        const value = this.arr[this.length - 1];
        this.length--;
        return value;
    }

    /**
     * @returns {void}
     */
    resize(): void {
        this.capacity = this.capacity * 2;
        const newArr = new Array(this.capacity)

        this.arr.forEach((value, index ) => {
            newArr[index] = value
        })

        this.arr = newArr;
    }

    /**
     * @returns {number}
     */
    getSize(): number {
        return this.length;
    }

    /**
     * @returns {number}
     */
    getCapacity(): number {
        return this.capacity
    }
}
