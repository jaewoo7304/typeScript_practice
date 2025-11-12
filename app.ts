let stdId : number = 1111;
let stdName : string = "kim";
let age : number = 26;
let gender : string = 'male';
let course : string = 'typescript';
let completed : boolean = false;

enum GenderType {
    Male = 'male',
    Female = 'female',
    GenderNeutral = 'nue'
}

interface Student {
    stdId : number;
    stdName? : string;
    age? : number;
    gender? : 'male' | 'female';
    course? : string;
    completed? : boolean;
    setName? : (name : string) => void;
    getName? : () => string; 
}

class MyStudent implements Student {
    stdId = 9999;
    stdName = "park";
    age = 23;
    gender : 'male' | 'female' = 'male';
    course = 'node';
    completed = true;

    setName(name: string) : void {
        this.stdName = name;
        console.log('이름 설정 :  ' + this.stdName);
    }       
}

const myInstance = new MyStudent();
myInstance.setName("김재우");

function getInfo(id : number) : Student
{
    return {
        stdId : id,
        stdName : "kim",
        age : 26,
        gender : 'female',
        course : 'typescript',
        completed : false
    };
}

let std = {
    stdId : 9999,
    stdName : "park",
    age : 23,
    gender : 'male',
    course : 'node',
    completed : true
};

function setInfo(student : Student) : void{
    console.log(student);
}

//setInfo(std);

console.log(getInfo(5678));

// function Plus(a: number, b: number) : number {
//     return a + b;
// }

type strOrNum = string | number;

let numStr : strOrNum = '100';
let item : number;

function convertToString(val : strOrNum) : string {
    if(typeof val === 'string') {
        item = 0;
    } else {
        item = val;
    }
    return String(val);
}

function convertToNumber(val : strOrNum) : number {
    return Number(val);
}

console.log(convertToString(numStr));
console.log(convertToNumber(numStr));

// let numbers : number[] = [1,2,3,4,5];
// let fruits : string[] = ['apple', 'banana', 'orange'];

// for(let i = 0; i <numbers.length; i++) {
//     console.log(numbers[i]);
// }

// for(let i = 0; i <fruits.length; i++) {
//     console.log(fruits[i]);
// }

// let mixedArr : (number | string)[] = [1, 'two', 3, 'four'];

// for (let i = 0; i < mixedArr.length; i++) {
//     console.log(mixedArr[i]);
// }

// let infer = [1,2,3];

// for(let i =0; i < infer.length; i++) {
//     console.log(infer[i]);
// }

//let readonlyArr : ReadonlyArray<number> = [1,2,3];

// let greeting : [number, string, boolean] = [1, 'hello', true];
// for (let i =0; i < greeting.length; i++) {
//     console.log(greeting[i]);
// }

let firstArr = [1,2,3];
let secondArr = [4,5,6];

let combinedArr = [...firstArr, ...secondArr];

for (let i =0; i < combinedArr.length; i++) {
    console.log(combinedArr[i]);
}