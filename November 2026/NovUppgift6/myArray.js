// file contains my class myArray which
// Simulates a static array without the use of any methods
// from JS own array-struktures

class MyArray {
    constructor(capacity=10) {
        this.size = 0;
        this.capacity = capacity;
        this.array = new Array(capacity);
    }

    length() {
        return this.size;
    }

    push(val) {
        if (this.size == this.capacity)
        {
            console.log("array is full");
            return;
        }
        this.array[this.size++] = val;
    }

    clear() {
        return this.size = 0;
    }

    pop() {
        return --this.size;
    }

    popHead() {    
        for (let i = 1; i < this.length(); i++)
            {
                this.array[i - 1] = this.array[i];
            }
            --this.size;
    }

    at(location) {
        return this.array[location];
    }

    fill(value) {
        for (let i = 0; i < this.size ; i++) {
            this.array[i] = value;
        }
    }

    min() {
        let minVal = this.array[0];
        for (let i = 0; i < this.size ; i++) {
            if (this.array[i] < minVal)
                {
                    console.log(this.array[i])
                    lowVal = this.array[i];
                }
        }
        return minVal;
    }

    max() {
        let maxVal = this.array[0];
        for (let i = 0; i < this.size ; i++) {
            if (this.array[i] > maxVal)
                {
                    console.log(this.array[i])
                    maxVal = this.array[i];
                }
        }
        return maxVal;
    }

    mean() {
        let meanVal = 0;
        for (let i = 0; i < this.size ; i++) {
            meanVal = meanVal + this.array[i]
        }
        return meanVal/this.size;
    }

    fastRandom(min, max) {
        let rng;
        max += 1;
        for (let i = 0; i < this.size ; i++) {
            rng = Math.floor(Math.random() * (max-min));
            rng += min;
            this.array[i] = rng;
            console.log(rng);
        } 
    }
}

let myArray = new MyArray(30);

for (let i = 0; i < 30; i++) {
    // console.log("added item " + i);
    myArray.push(i);
}

console.log(myArray.fastRandom(30,40)); 

console.log(myArray);