var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var stdId = 1111;
var stdName = "kim";
var age = 26;
var gender = 'male';
var course = 'typescript';
var completed = false;
var GenderType;
(function (GenderType) {
    GenderType["Male"] = "male";
    GenderType["Female"] = "female";
    GenderType["GenderNeutral"] = "nue";
})(GenderType || (GenderType = {}));
var MyStudent = /** @class */ (function () {
    function MyStudent() {
        this.stdId = 9999;
        this.stdName = "park";
        this.age = 23;
        this.gender = 'male';
        this.course = 'node';
        this.completed = true;
    }
    MyStudent.prototype.setName = function (name) {
        this.stdName = name;
        console.log('이름 설정 :  ' + this.stdName);
    };
    return MyStudent;
}());
var myInstance = new MyStudent();
myInstance.setName("김재우");
function getInfo(id) {
    return {
        stdId: id,
        stdName: "kim",
        age: 26,
        gender: 'female',
        course: 'typescript',
        completed: false
    };
}
var std = {
    stdId: 9999,
    stdName: "park",
    age: 23,
    gender: 'male',
    course: 'node',
    completed: true
};
function setInfo(student) {
    console.log(student);
}
//setInfo(std);
console.log(getInfo(5678));
var numStr = '100';
var item;
function convertToString(val) {
    if (typeof val === 'string') {
        item = 0;
    }
    else {
        item = val;
    }
    return String(val);
}
function convertToNumber(val) {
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
var firstArr = [1, 2, 3];
var secondArr = [4, 5, 6];
var combinedArr = __spreadArray(__spreadArray([], firstArr, true), secondArr, true);
for (var i = 0; i < combinedArr.length; i++) {
    console.log(combinedArr[i]);
}
