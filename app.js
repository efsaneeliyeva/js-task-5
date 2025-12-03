// Array = Massivler


// task 1
// const users =["Efsane", "Lale", "Vefa"];
// users.push("Sevinc");
// users.shift("Efsane");

// console.log(users);


// task 2
// const users =["Efsane", "Lale", "Vefa"];
// users.splice(1,0,"Classified")

// console.log(users);



// task 3
/*
Massiv verilib. "Episode 4: New Hope" kimi mesajları ardıcıl olaraq konsola çıxarın. Massiv elementlərin düzün.
// let arr = ['New Hope', 'The Empire Strikes Back', 'Return of the Jdi'];
// */ 
// let arr = ['New Hope', 'The Empire Strikes Back', 'Return of the Jdi'];
// console.log("Episode 4:" + arr[0]);
// console.log("Episode 5" + arr[1]);
// console.log("Episode 6" + arr[2]);


// task 4
/*
4.İstifadəçidən vergüllə ayrılmış beş ədədi daxil etməyi xahiş edin və onları massivdə saxlayın. İstifadəçidən beş ədəd elementi daxil etməyi tələb edən, onları massivə yazan və ən kiçik ədədi konsola çıxaran proqram yazın.
*/ 
// const numbers = prompt("vergulle ayrilan 5 ededi daxil edin");
// const arr = numbers.split(",").map(Number);

// console.log(Math.min(...arr));



// task 5
/*
Verilən mətn tip dəyərdəki vergülləri nöqtəli vergüllə əvəz edin. '32, 31, 34, 36, 31' mətni verilmişdir ,İçindəki vergülləri nöqtəli vergüllə əvəz edin.(Massivden istifadə ederek
*/ 
// const string = "32, 31, 34, 36, 31";
// const arr = string.split(",").join(";");
// console.log(arr);




// task 6

// Boş array yaradın və sonuna 3 yeni element əlavə edin.
// const arr =[];
// arr.push(1,2, 3)

// console.log(arr);



// task 7
// Bir array-dən sonuncu elementi silin və silinən elementi ekrana yazın.
// const arr = [1,2,3,4,5];
// deleted = arr.pop();
// console.log("Silinen array:", deleted);



// task 8
// Bir array-in əvvəlinə iki yeni element əlavə edin.
// const arr = [1,2,3,4,5];
// arr.unshift(0, -1);
// console.log(arr);


// task 9
// Bir array-in ilk elementini silin və həmin elementi ekrana çap edin.
// const arr = [1,2,3,4,5];
// deleted = arr.shift();
// console.log("Silinen array:", deleted);


// task 10
// Adlardan ibarət array-i vergüllərlə ayrılmış bir string-ə çevirin.
// const arr = ["Efsane", "Lale", "Vefa"];
// const string = arr.join(",");
// console.log(string);


// task 11
// Vergüllə ayrılmış bir string-i array-ə çevirin.
// const string = "Efsane, Lale, Vefa";
// const arr = string.split(",");
// console.log(arr);


// task 12
// Sözlərdən ibarət array-i boşluq ilə birləşdirilərək cümlə halına gətirin.
// const arr = ["Efsane", "Lale", "Vefa"];
// const string = arr.join(" ");
// console.log(string);


// task 13
// İki ayrı array-i tək bir array halına gətirin.
// const arr1 = ["Efsane"];
// const arr2 = ["Lale"];
// const arr3 = arr1.concat(arr2);
// console.log(arr3);


// task 14
// Verilən array-dən 2-ci elementdən başlayaraq 4-cü elementə qədər olan hissəni kəsib yeni array kimi götürün.
// const arr = [1,2,3,4,5,6,7,8,9];
// const arr2 = arr.slice(2,6);
// console.log(arr2);


// task 15
// Xəbər siyahısından yalnız ilk 3 elementi götürərək yeni array yaradın.
// const arr = [1,2,3,4,5,6,7,8,9];
// const arr2 = arr.slice(0,3);
// console.log(arr2);


// task 16
// Rənglər siyahısından ortadan iki elementi silin.
// const colors = ["yasil", "sari", "mavi", "qirmizi", "qara"];
// colors.splice(1,2);
// console.log(colors);


// task 17
// Bir proqramlaşdırma dilləri siyahısının ortasına yeni bir element əlavə edin.
// const languages = ["Python", "Java", "C++"];
// languages.splice(1,0,"JavaScript");
// console.log(languages);


// task 18 
// Rəqəmlərdən ibarət array-i tərsinə çevirin.
// const arr = [1,2,3,4,5];
// const arr2 = arr.reverse();
// console.log(arr2);


// task 19
// Bir array-də müəyyən bir elementin olub-olmadığını yoxlayın və nəticəyə görə mesaj verin.
// const arr = [1,2,3,4,5];
// const arr2 = arr.includes(3);
// console.log(arr2);


// task 20
// Meyvə adlarından ibarət string-i array-ə çevirin, tərsinə çevirin, sonuna yeni meyvə əlavə edin və array-də "apple" olub-olmadığını yoxlayın.
// const arr = "orange, banana, pineapple";
// const arr2 =arr.split(",").reverse();
// arr2.push("apple");
// const result = arr2.includes("apple");

// console.log(result);



// task 21
// Ad siyahısından ilk iki adı silib, əvəzində yeni adlar əlavə edin.
// const arr = ["Efsane", "Lale", "Vefa"];
// arr.splice(0,2,"Sevinc", "Afet");
// console.log(arr);


// task 22
// Rəqəmlərdən ibarət array-in yalnız ortadakı 3 elementi ilə yeni array yaradın.
// const arr = [1,2,3,4,5,6,7,8,9];
// const arr2 = arr.slice(3,6);
// console.log(arr2);


// task 23
// Bir cümləni söz-söz bölüb array halına gətirin və sonra yenidən birləşdirib mətni tərsinə çevirin.
// const string = "Heyat cox qeribedir";
// const arr = string.split(" ");
// const arr2 = arr.reverse().join(" ");
// console.log(arr2);

// task 24
// İki array-i birləşdirin və alınan yeni array-in ilk 4 elementini götürün.
// const arr1 = ["Efsane", "Lale", "Vefa"]; 
// const arr2 = ["Sevinc", "Afet"];
// const arr3 = arr1.concat(arr2);
// const arr4 = arr3.slice(0,4);
// console.log(arr4);


// task 25
// Bir array-i tamamilə tərsinə çevirin, sonra ilk elementi silin və sonuna yeni element əlavə edin.
// const arr = [1,2,3,4,5];
// const arr2 = arr.reverse();
// arr2.shift();
// arr2.push(6);
// console.log(arr2);