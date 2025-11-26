// task 1
function Car (marka, model, year,color){
    this.marka = marka;
    this.model = model;
    this.year = year;
    this.color = color;
}

const BMW = new Car ("BMW", "X5", 2018, "black");
const Audi = new Car ("Audi", "A8", 2019, "white");
const Mercedes = new Car ("Mercedes", "C63", 2020, "red");
console.log(BMW);
console.log(Audi);
console.log(Mercedes);


// task 2
const user1 = {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    address: {
        street: "Kulas Light",
        suite: "Apt. 556",
        city: "Gwenborough",
        zipcode: "92998-3874",
        geo: {
            lat: "-37.3159",
            lng: "81.1496"
        }
    }
}

const user2= user1;
user2.name = "Efsane";
user1.username = "Afsana";

console.log("user1:",user1);
console.log("user2:",user2);


// task 3
// Object.assign => bir obyektin xususiyyetlerini diger yeni bir obyektin icersine kopyalamaq demekdir
const user3 = {
    name: "Efsane",
    username: "Elieva",
    address: {
        country: "Azerbaijan",
        city: "Baku"
    }
}

const user4 = Object.assign({}, user3);

console.log("user3:",user3);
console.log("user4:",user4);


// task 4
// Spread => bir obyektin icindekileri yayir bir nov object.assign isini gorur az kodla
//  rest=> ise bir obyektin icindekileri yigir bir araya

// spead
const number =[1,2,3,4,5];
const number2 = [...number];
console.log(number2);

// rest
const sum =(...numbers) => {
    return numbers
}
const result = sum(1,2,3,4,5);
console.log(result);


// task 5
function propertyTaker(obj, propertyName) {
  console.log(obj[propertyName]);
}
propertyTaker({ continent: 'Asia', country: 'Japan' }, 'continent');
propertyTaker({ country: 'Sweden', continent: 'Europe' }, 'country');
propertyTaker({ name: 'roma', age: 12 }, 'name'); 



// task 6
